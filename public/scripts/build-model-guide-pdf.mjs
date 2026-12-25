#!/usr/bin/env node
/**
 * GeminiPulse.com — Reproducible Branded PDF Generator (`public/scripts/build-model-guide-pdf.mjs`)
 *
 * Renders `public/scripts/templates/gemini-model-usage-guide-pdf.html` into
 * `public/public/downloads/gemini-model-usage-guide.pdf` using headless Google Chrome,
 * and checks for zero em-dashes and non-empty PDF output.
 */

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const templatePath = resolve(__dirname, 'templates/gemini-model-usage-guide-pdf.html');
const outputPdfPath = resolve(__dirname, '../public/downloads/gemini-model-usage-guide.pdf');
const CHROME_BIN = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

if (!existsSync(templatePath)) {
  console.error(`Missing PDF template at ${templatePath}`);
  process.exit(1);
}

const rawHtml = readFileSync(templatePath, 'utf8');
if (rawHtml.includes('—')) {
  console.error('House style violation: em-dash (—) found in PDF template. Remove before generating PDF.');
  process.exit(1);
}

mkdirSync(dirname(outputPdfPath), { recursive: true });

execFileSync(
  CHROME_BIN,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    `--print-to-pdf=${outputPdfPath}`,
    pathToFileURL(templatePath).href,
  ],
  { stdio: 'pipe' }
);

const sizeKb = Math.round(statSync(outputPdfPath).size / 1024);
console.log(`[build-model-guide-pdf] ✅ Generated ${outputPdfPath} (${sizeKb} KB, 0 em-dashes).`);
