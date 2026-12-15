import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const repoRoot = resolve(__dirname, '..')

function buildVersionMetadata(mode = 'production') {
  const pkg = JSON.parse(readFileSync(resolve(__dirname, 'package.json'), 'utf8'))
  const safeGit = (cmd) => {
    try {
      return execSync(cmd, { cwd: repoRoot, encoding: 'utf8' }).trim()
    } catch {
      return ''
    }
  }
  const envSha = [
    process.env.FLUID_BUILD_SHA,
    process.env.GITHUB_SHA,
    process.env.CF_PAGES_COMMIT_SHA,
  ].find((v) => typeof v === 'string' && /^[0-9a-f]{7,40}$/i.test(v))
  const rawSha = envSha ? envSha.slice(0, 7).toLowerCase() : safeGit('git rev-parse --short=7 HEAD')
  const sha = /^[0-9a-f]{7,40}$/i.test(rawSha) ? rawSha.toLowerCase() : 'unknown'
  const date = process.env.FLUID_BUILD_DATE || safeGit('git log -1 --format=%cI') || null
  const env = process.env.FLUID_ENV || (mode === 'production' ? 'production' : mode)

  return {
    name: 'geminipulse-com',
    version: pkg.version || '2.0.0',
    sha,
    date,
    env,
  }
}

function versionJsonPlugin() {
  let resolvedMode = 'production'
  const serveMiddleware = (middlewares) => {
    middlewares.use((req, res, next) => {
      const pathname = (req.url || '').split('?')[0]
      if (pathname !== '/version.json') return next()
      const body = JSON.stringify(buildVersionMetadata(resolvedMode), null, 2) + '\n'
      res.statusCode = 200
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      res.setHeader('Cache-Control', 'no-cache')
      res.end(body)
    })
  }

  return {
    name: 'geminipulse-version-json',
    configResolved(config) {
      resolvedMode = config.mode || 'production'
    },
    configureServer(server) {
      serveMiddleware(server.middlewares)
    },
    configurePreviewServer(server) {
      serveMiddleware(server.middlewares)
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: JSON.stringify(buildVersionMetadata(resolvedMode), null, 2) + '\n',
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    versionJsonPlugin(),
  ],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        workbench: resolve(__dirname, 'workbench.html'),
      },
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'react-vendor'
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'icons-vendor'
          }
        },
      },
    },
  },
})
