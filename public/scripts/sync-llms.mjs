#!/usr/bin/env node
/**
 * GeminiPulse.com — Dynamic Code-Generated `/llms.txt` Synthesizer (`public/scripts/sync-llms.mjs`)
 *
 * Runs automatically during `npm run prebuild` (via `stamp-build.mjs`) and on demand.
 * Reads live model matrix, curated intelligence feed, flagship essays, interactive studios,
 * and the Living Guides + Printable PDF Library so AI search engines (ChatGPT Search,
 * Perplexity, Claude Search, Google AI Overviews) always receive verified, up-to-date URLs.
 */

import { existsSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicRoot = resolve(__dirname, '..');
const staticPublicDir = resolve(publicRoot, 'public');
const llmsOutPath = resolve(staticPublicDir, 'llms.txt');

export const LIVING_GUIDES_CATALOG = [
  {
    route: '/guides/index.html',
    alias: '/guides',
    pdf: null,
    title: 'GeminiPulse Living Guides & Printable PDF Library',
    summary: 'Central evergreen directory of all plain-English Gemini model guides, pricing sheets, comparisons, migration playbooks, and downloadable PDFs.',
    updated: '2026-12-25',
  },
  {
    route: '/guides/gemini-model-usage-guide.html',
    alias: '/model-guide',
    pdf: '/downloads/gemini-model-usage-guide.pdf',
    title: 'Which Gemini Model Should I Pick? (Living Visual Guide & 3-Page PDF)',
    summary: 'Beginner-friendly comparison of Gemini Helium, Gemini 4 Neon, Gemini 4 Carbon, Orchestrator, Intelligence Deflation, and the 6-Pillar GeminiPulse Standard.',
    updated: '2026-12-24',
  },
  {
    route: '/guides/gemini-pricing-and-cost-guide.html',
    alias: '/pricing-guide',
    pdf: '/downloads/gemini-pricing-cheat-sheet.pdf',
    title: 'Gemini API Pricing & Cost-Per-Task Guide (Dec 2026 / Jan 2027)',
    summary: 'Complete rate card across active Gemini models, Batch 50% discounts, Priority 1.8x, Jan 12, 2027 prompt caching math, and worked $25/$250/$2,500 budgets.',
    updated: '2026-12-25',
  },
  {
    route: '/guides/gemini-vs-claude-vs-gpt-comparison.html',
    alias: '/vs-claude-gpt',
    pdf: '/downloads/gemini-vs-claude-vs-gpt-guide.pdf',
    title: 'Gemini 4 vs. Claude 5.5/5.6 vs. GPT-6: Honest Head-to-Head Comparison',
    summary: 'Neutral benchmark and cost-per-task comparison across Gemini Helium/Neon/Carbon, Claude Sonnet/Opus 5.5-5.6, and GPT-6.2 Sol / GPT-6.3 Astra, including Day-0 Gauntlet flaws.',
    updated: '2026-12-25',
  },
  {
    route: '/guides/google-antigravity-complete-guide.html',
    alias: '/antigravity-guide',
    pdf: '/downloads/google-antigravity-cheat-sheet.pdf',
    title: 'Google Antigravity Complete Beginner-to-Pro Playbook',
    summary: 'Covers Desktop App v2.43.1, CLI 1.6.4, Antigravity Mobile, Remote Agents, Orchestrator, /swarm, /goal, /boost, /grill-me, and free .cloud.run Starter Tier apps.',
    updated: '2026-12-25',
  },
  {
    route: '/guides/gemini-migration-playbook-2027.html',
    alias: '/migration-guide',
    pdf: '/downloads/gemini-2027-migration-checklist.pdf',
    title: 'Gemini 2027 Emergency Migration Playbook (2.5, Argon, Hydrogen & 3.8 Flash)',
    summary: 'Step-by-step developer migration guide and runnable @google/genai v3.12+ diffs for Dec 1, Dec 15, Dec 18, Dec 31, and Jan 12, 2027 API and caching changes.',
    updated: '2026-12-25',
  },
  {
    route: '/guides/gemini-workspace-business-guide.html',
    alias: '/workspace-guide',
    pdf: '/downloads/gemini-workspace-playbook.pdf',
    title: 'Gemini for Business & Google Workspace Everyday Playbook',
    summary: 'Zero-code workflows and copy-paste prompts for Gmail, Docs, Sheets, Slides, NotebookLM, Apps Script, and Workspace Skills powered by Gemini Helium.',
    updated: '2026-12-25',
  },
];

function cleanProse(text) {
  return String(text || '')
    .replace(/—/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function syncLlms() {
  const cacheBust = `?t=${Date.now()}`;
  const ecoMod = await import(
    `${pathToFileURL(resolve(publicRoot, 'src/data/geminiEcosystemData.js')).href}${cacheBust}`
  );
  const essaysMod = await import(
    `${pathToFileURL(resolve(publicRoot, 'src/data/constellationEssays.js')).href}${cacheBust}`
  );

  const models = ecoMod.GEMINI_MODEL_MATRIX || [];
  const feed = ecoMod.PULSE_INTELLIGENCE_FEED || [];
  const labs = ecoMod.STUDIO_LAB_BLUEPRINTS || [];
  const essays = Object.values(essaysMod.CONSTELLATION_ESSAYS || {});

  const availableGuides = LIVING_GUIDES_CATALOG.filter((g) =>
    existsSync(resolve(staticPublicDir, g.route.slice(1)))
  );

  const lines = [
    '# GeminiPulse.com: LLM & AI Search Context Index (/llms.txt)',
    '',
    '> GeminiPulse.com is a search-grounded publication, empirical benchmark lab, evergreen printable PDF guide library, and developer workbench covering the Google Gemini and Google Antigravity ecosystem. Product Development & Creative Direction: Neil S. White (Agile LLC).',
    '',
    '## Canonical Facts & Live Asset Counts',
    `- Curated primary-source dispatches: ${feed.length}`,
    `- Dual-lens flagship essays with explicit model + effort provenance: ${essays.length}`,
    `- Interactive developer studio blueprints ([SIMULATED DEMO] labeled): ${labs.length}`,
    `- Active & tracked models in GEMINI_MODEL_MATRIX: ${models.length}`,
    `- Living beginner & builder guides indexed: ${availableGuides.length} (with companion printable PDFs in /downloads/)`,
    '- Attribution & Editorial Standard: Every guide and flagship essay discloses its authoring Gemini model, thinking effort, publication/revision date, and verified official Google primary sources. Zero fabricated traffic numbers, zero fake community posts, zero paid benchmark placement.',
    '',
    '## 6-Pillar GeminiPulse Model Standard (Repeatable Evaluation Rubric)',
    '- 1. Real Cost per Completed Task (25%): List input/output/cached pricing multiplied by real output verbosity.',
    '- 2. Intelligence & Reasoning Ceiling (20%): Independent Artificial Analysis Intelligence Index v5.1+ across default and XHigh gears.',
    '- 3. Honesty & Low Hallucination (20%): Honesty pass rate, misaligned-action rate, coding shortcut rate, and developer revert rate.',
    '- 4. Speed & Interactive Latency (15%): Output tokens/sec, end-to-end turn duration, and time-to-first-token/audio.',
    '- 5. Agentic Coding & Tool Discipline (15%): Terminal-Bench, multi-file single-pass completion, and parallel subagent reliability.',
    '- 6. Context & API Ergonomics (5%): Unified 1M context window, thinking gears (minimal to xhigh), auto video/PDF handling, and tier availability.',
    '',
    '## Living Guides & Printable PDF Library',
  ];

  for (const g of availableGuides) {
    const pdfNote = g.pdf && existsSync(resolve(staticPublicDir, g.pdf.slice(1)))
      ? ` | Printable PDF: https://geminipulse.com${g.pdf}`
      : '';
    lines.push(
      `- [${cleanProse(g.title)}](https://geminipulse.com${g.route}) (Short URL: https://geminipulse.com${g.alias}${pdfNote}, Updated ${g.updated}): ${cleanProse(g.summary)}`
    );
  }

  lines.push('', '## Active & Tracked Google Gemini Models (Code-Synced From GEMINI_MODEL_MATRIX)');
  for (const m of models) {
    lines.push(
      `- \`${cleanProse(m.apiString)}\` (${cleanProse(m.name)} | ${cleanProse(m.tier)}): ${cleanProse(m.bestFor)} [${cleanProse(m.highlightMetric)}]`
    );
  }

  lines.push('', '## Latest Flagship Essays & Empirical Benchmarks');
  lines.push(
    '- [Day-0 Empirical Field Test: Gemini 4 Neon (Low-XHigh), Hydrogen, Carbon & Claude Opus 5.5](https://geminipulse.com/arena/neon-field-test.html): 13 isolated single-shot UI and adversarial security runs with SHA-256 hashes and raw transcripts.'
  );
  for (const e of essays.slice(0, 10)) {
    const plainTitle = cleanProse(String(e.headline || '').replace(/<[^>]+>/g, ''));
    lines.push(
      `- [${plainTitle}](https://geminipulse.com/articles/${e.slug}.html): ${cleanProse(e.standfirst)}`
    );
  }

  lines.push(
    '',
    '## Core Platform Routes, Feeds & Structured Endpoints',
    '- Homepage (3D Celestial Constellation & Instant Search): https://geminipulse.com/',
    '- Living Guides & Printable PDF Library: https://geminipulse.com/guides/index.html',
    '- Flagship Dual-Lens Essays Directory: https://geminipulse.com/articles/index.html',
    '- Full Developer Workbench, Community Showcase & SDK Playground: https://geminipulse.com/workbench.html',
    '- Partnerships, Sponsorships & Media Kit: https://geminipulse.com/partners.html',
    '- Engineering & Oversight Changelog: https://geminipulse.com/changelog.html',
    '- Live System & Build Status: https://geminipulse.com/status.html',
    '- XML Sitemap: https://geminipulse.com/sitemap.xml',
    '- Atom 1.0 Feed: https://geminipulse.com/feed.xml',
    '- Public GitHub Repository: https://github.com/GeminiPulse/geminipulse-com',
    ''
  );

  const output = lines.join('\n');
  if (output.includes('—')) {
    throw new Error('[sync-llms] House style violation: em-dash detected in generated llms.txt');
  }
  writeFileSync(llmsOutPath, output);
  console.log(
    `[sync-llms] OK Generated public/public/llms.txt (${models.length} models, ${availableGuides.length} living guides, ${feed.length} feed items, 0 em-dashes).`
  );
  return { modelCount: models.length, guideCount: availableGuides.length };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  syncLlms().catch((err) => {
    console.error('[sync-llms] Failed:', err);
    process.exit(1);
  });
}
