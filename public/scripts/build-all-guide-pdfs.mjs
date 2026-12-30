#!/usr/bin/env node
/**
 * GeminiPulse.com — Reproducible Multi-Guide Branded PDF Generator (`public/scripts/build-all-guide-pdfs.mjs`)
 *
 * Renders every Living Guide PDF template in `public/scripts/templates/` into
 * `public/public/downloads/` using headless Google Chrome, enforces zero em-dashes,
 * and reports per-file and total PDF size (for Firebase Spark egress monitoring).
 */

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const templatesDir = resolve(__dirname, 'templates');
const downloadsDir = resolve(__dirname, '../public/downloads');
const CHROME_BIN = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ALLOW_MISSING = process.argv.includes('--allow-missing');

export const GUIDE_PDF_MANIFEST = [
  {
    id: 'model-usage',
    template: 'gemini-model-usage-guide-pdf.html',
    output: 'gemini-model-usage-guide.pdf',
    title: 'Which Gemini Model Should I Pick? (3-Page Visual Guide)',
  },
  {
    id: 'pricing',
    template: 'gemini-pricing-cheat-sheet-pdf.html',
    output: 'gemini-pricing-cheat-sheet.pdf',
    title: 'Gemini API Pricing & Cost-Per-Task Cheat Sheet (2-Page PDF)',
  },
  {
    id: 'migration-2027',
    template: 'gemini-2027-migration-checklist-pdf.html',
    output: 'gemini-2027-migration-checklist.pdf',
    title: 'Gemini 2027 Emergency Migration Checklist (2-Page PDF)',
  },
  {
    id: 'vs-claude-gpt',
    template: 'gemini-vs-claude-vs-gpt-pdf.html',
    output: 'gemini-vs-claude-vs-gpt-guide.pdf',
    title: 'Gemini 4 vs. Claude 5.5/5.6 vs. GPT-6 Comparison Matrix (2-Page PDF)',
  },
  {
    id: 'antigravity',
    template: 'google-antigravity-cheat-sheet-pdf.html',
    output: 'google-antigravity-cheat-sheet.pdf',
    title: 'Google Antigravity Beginner-to-Pro Slash-Command Cheat Sheet (2-Page PDF)',
  },
  {
    id: 'workspace',
    template: 'gemini-workspace-playbook-pdf.html',
    output: 'gemini-workspace-playbook.pdf',
    title: 'Gemini for Business & Google Workspace Team Playbook (2-Page PDF)',
  },
];

mkdirSync(downloadsDir, { recursive: true });

let renderedCount = 0;
let totalKb = 0;
const missing = [];

for (const item of GUIDE_PDF_MANIFEST) {
  const tplPath = resolve(templatesDir, item.template);
  const outPath = resolve(downloadsDir, item.output);

  if (!existsSync(tplPath)) {
    if (ALLOW_MISSING) {
      missing.push(item.template);
      continue;
    }
    console.error(`[build-all-guide-pdfs] Missing template: ${tplPath}`);
    process.exit(1);
  }

  const rawHtml = readFileSync(tplPath, 'utf8');
  if (rawHtml.includes('—')) {
    console.error(`[build-all-guide-pdfs] House style violation: em-dash found in ${item.template}`);
    process.exit(1);
  }

  execFileSync(
    CHROME_BIN,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-pdf-header-footer',
      `--print-to-pdf=${outPath}`,
      pathToFileURL(tplPath).href,
    ],
    { stdio: 'pipe' }
  );

  const sizeKb = Math.round(statSync(outPath).size / 1024);
  totalKb += sizeKb;
  renderedCount += 1;
  console.log(`[build-all-guide-pdfs] OK ${item.output} (${sizeKb} KB, 0 em-dashes)`);
}

if (missing.length > 0) {
  console.log(`[build-all-guide-pdfs] Skipped ${missing.length} pending template(s): ${missing.join(', ')}`);
}
console.log(`[build-all-guide-pdfs] Done: ${renderedCount} PDFs generated (${totalKb} KB total).`);
