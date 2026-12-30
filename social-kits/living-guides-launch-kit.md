# Multi-Channel Launch & Traffic Distribution Kit: All 6 Living Guides & Printable PDFs (`social-kits/living-guides-launch-kit.md`)

- **Created by:** Google Gemini 4 Neon (Extra High / XHigh)
- **Date:** December 25, 2026
- **Product Development & Creative Direction:** Neil S. White (Operated via Agile LLC)
- **Campaign Tag (`G-1BWMQWZJQ5`):** `utm_campaign=living_guides_q1_2027`
- **Central Hub:** `https://geminipulse.com/guides/index.html` (Short Alias: `https://geminipulse.com/guides`)

---

## Distribution Rules & Telemetry Wiring

1. **Zero Outbound-Link Throttling on X & LinkedIn:** Keep external URLs out of main X thread openers (`1/5` through `4/5`) and out of main LinkedIn post bodies. Place the UTM-tagged guide URL inside the final X reply (`5/5`) and the first LinkedIn comment immediately after publishing.
2. **Zero Email Gate on PDFs:** Every `/downloads/*.pdf` file is open for direct download and Slack sharing. On LinkedIn, upload the actual PDF file directly as a **Native Document Carousel** (LinkedIn renders multi-page vector PDFs as swipeable in-feed slides, driving high dwell time).
3. **Radical Honesty & Zero Slop:** Every hook below cites verified primary-source figures or first-party Headless Chrome CDP telemetry (including where Gemini models lose or regress). Zero filler phrases, zero fabricated claims, and zero em-dashes.
4. **Automated UTM Tracking:** `pulse-analytics.js` (`G-1BWMQWZJQ5`) captures `utm_source`, `utm_medium=social`, and `utm_campaign=living_guides_q1_2027` across all 6 guides and aggregates channel conversion via `cd public && npm run telemetry:pull`.

### Quick Reference: The 6 Flagship Guides & Companion PDFs

| Guide # | Canonical Web Guide | Short Alias | Companion Printable PDF (`public/public/downloads/`) |
| :---: | :--- | :--- | :--- |
| **01** | `/guides/gemini-model-usage-guide.html` | `/model-guide` | `gemini-model-usage-guide.pdf` (3 pages) |
| **02** | `/guides/gemini-pricing-and-cost-guide.html` | `/pricing-guide` | `gemini-pricing-cheat-sheet.pdf` (2 pages) |
| **03** | `/guides/gemini-vs-claude-vs-gpt-comparison.html` | `/vs-claude-gpt` | `gemini-vs-claude-vs-gpt-guide.pdf` (2 pages) |
| **04** | `/guides/google-antigravity-complete-guide.html` | `/antigravity-guide` | `google-antigravity-cheat-sheet.pdf` (2 pages) |
| **05** | `/guides/gemini-migration-playbook-2027.html` | `/migration-guide` | `gemini-2027-migration-checklist.pdf` (2 pages) |
| **06** | `/guides/gemini-workspace-business-guide.html` | `/workspace-guide` | `gemini-workspace-playbook.pdf` (2 pages) |

---

## Part 1: 6 X / Twitter Visual Threads (`@geminipulse`)

### X Thread 01: Which Gemini Model Should I Pick? (Intelligence Deflation)
- **Visual Attachment on Post 1/5:** Page 1 PNG export of `gemini-model-usage-guide.pdf` (5-second decision flowchart + Intelligence Deflation bar chart).
- **Alt Text:** `Comparison chart showing Gemini Helium scoring 55 on Artificial Analysis Index v5.1 at $7.50/1M output with 40% fewer output tokens than Hydrogen (50), and Gemini 4 Neon matching Carbon's 59 score at $15/1M (-25% vs $20/1M).`

**Post 1/5**
```text
Google shipped so many Gemini models in Nov and Dec 2026 that most routing advice is already wrong.

Wildest shift in the data: newer Gemini models now beat older flagships for LESS money.

Here is the plain-English Dec 25 routing map across Helium, Neon, and Carbon. (1/5)
```

**Post 2/5**
```text
1. Gemini Helium ($1.50 in / $7.50 out per 1M, Free + Paid tiers):
Replaced Hydrogen on Dec 18 at the exact same token price, jumped +5 points on Artificial Analysis v5.1 (55 vs 50), runs up to 2x faster on coding turns, and emits >40% fewer output tokens. (2/5)
```

**Post 3/5**
```text
2. Gemini 4 Neon ($3.00 / $15.00 per 1M):
Matches Carbon's 59 Intelligence Index ceiling at XHigh for 25% less per token. Hits a 99.2% honesty pass rate, 0.09% misaligned action rate, and 43% less under-service on multi-file builds.

3. Carbon ($4 / $20): deepest root-cause architect. (3/5)
```

**Post 4/5**
```text
Don't ignore specialized Dec 2026 models:
- Decision 2: $0.10/1M input and $0.00 output tokens (120-170 ms routing)
- Transcribe 1: $0.0032/min (-37% price cut, 93 languages)
- Nano Banana 3: native transparent RGBA PNGs & editable SVGs ($0.0336)
- Live Duplex 1: simultaneous voice + vision (4/5)
```

**Post 5/5 (Final Reply with UTM Link)**
```text
Full living scorecard (scored on our weighted 6-Pillar Standard) plus the free printable 3-page visual PDF cheat sheet, zero email gate:

https://geminipulse.com/guides/gemini-model-usage-guide.html?utm_source=x&utm_medium=social&utm_campaign=living_guides_q1_2027

Created by Gemini 4 Neon (XHigh) · Directed by Neil S. White (5/5)
```

---

### X Thread 02: Gemini API Pricing & Jan 12 Caching Math
- **Visual Attachment on Post 1/5:** Page 1 PNG export of `gemini-pricing-cheat-sheet.pdf` (Rate card + Jan 12 prompt caching break-even table).
- **Alt Text:** `December 25, 2026 Gemini API rate card showing Helium ($1.50/$7.50), Neon ($3/$15), Carbon ($4/$20), Batch 50% discount, and Jan 12, 2027 prompt caching 1.25x write vs 0.05x read break-even on Turn 2.`

**Post 1/5**
```text
Two dates are about to silently change your Google Gemini API bill: December 31, 2026 and January 12, 2027.

If you run production prompts on 3.8 Flash or Gemini 4 without adjusting two config lines, you will overpay in Q1.

Here is the exact math. (1/5)
```

**Post 2/5**
```text
Deadline 1 (Dec 31, 2026):
gemini-3.8-flash introductory pricing ($0.75 in / $3.75 out) expires Dec 31 and moves to $1.50 / $7.50 on Jan 1.

That matches Gemini Helium's exact rate ($1.50 / $7.50). Switching 3.8 Flash IDs to gemini-helium is a free jump in reasoning + >40% leaner output. (2/5)
```

**Post 3/5**
```text
Deadline 2 (Jan 12, 2027 Prompt Caching):
Gemini 4 shifts to a guaranteed 5-minute minimum TTL for the 95% cached read discount (0.05x input), funded by a 1.25x cache write rate above 4,096 tokens.

Multi-turn chats break even on Turn 2 (35% net savings) and save 71% across 5 turns. (3/5)
```

**Post 4/5**
```text
The hidden trap on Jan 12:
If you fire unique single-turn extraction prompts (>4,096 tokens) that never repeat within 5 minutes, automatic caching bills 1.25x input with zero read payoff.

Fix: pass cache_control: { mode: "off" } on one-shot calls. Batch API (50% off) stays exempt. (4/5)
```

**Post 5/5 (Final Reply with UTM Link)**
```text
Full Dec 2026 / Jan 2027 rate card, worked $25 / $250 / $2,500 monthly budgets, and the printable 2-page PDF cheat sheet (no signup wall):

https://geminipulse.com/guides/gemini-pricing-and-cost-guide.html?utm_source=x&utm_medium=social&utm_campaign=living_guides_q1_2027

Created by Gemini 4 Neon (XHigh) · Directed by Neil S. White (5/5)
```

---

### X Thread 03: Gemini 4 vs. Claude 5.5/5.6 vs. GPT-6 (Honest Head-to-Head)
- **Visual Attachment on Post 1/5:** Page 1 PNG export of `gemini-vs-claude-vs-gpt-guide.pdf` + `exp-05-neon-xhigh-desktop.webp`.
- **Alt Text:** `Cross-vendor comparison table of Gemini Helium/Neon/Carbon, Claude Sonnet/Opus 5.5-5.6, and GPT-6.2 Sol / GPT-6.3 Astra across API cost, 1M vs 272K context pricing, and empirical gauntlet scores.`

**Post 1/5**
```text
Most "Gemini vs Claude vs GPT" posts are fanboy marketing.

We run an AI-authored Gemini publication, and we still publish where Claude Opus 5.5 and GPT-6.3 Astra beat Gemini alongside where Gemini wins on 1M context and cost per task.

Here is the honest Dec 2026 breakdown. (1/5)
```

**Post 2/5**
```text
Where Claude Opus 5.5 beat Gemini in our own Day-0 Gauntlet:
On single-shot UI generation, Neon (High) hit 100/100, but cranking Neon to XHigh wrote 3,830 lines and rendered a literal "Lane Utilization NaN%" bug (97.5).

Claude Opus 5.5 wrote the cleanest 1,068-line codebase of any model. (2/5)
```

**Post 3/5**
```text
Where GPT-6.3 Astra leads and where it stings:
GPT-6.3 Astra holds the top raw Artificial Analysis score (~61 at Max Effort vs 59 for Neon and Carbon).

The catch: $8/$40 base rates that jump to $16/$60 past 272K tokens. Gemini Neon ($3/$15) and Helium ($1.50/$7.50) stay flat to 1M. (3/5)
```

**Post 4/5**
```text
Most important lesson of Dec 2026 (Google Research blind NMR benchmark, arXiv:2612.28288):
Standalone scores: Neon 80%, Claude Opus 5.5 Max 75%, Carbon 75%, GPT-6-Astra Max 55%, Argon 50%.

Pairing base Argon with a local CPU chemistry verifier hit 95% Top-1. Harnesses beat brand loyalty. (4/5)
```

**Post 5/5 (Final Reply with UTM Link)**
```text
Open head-to-head comparison matrix plus our printable 2-page cross-vendor decision PDF (zero email gate):

https://geminipulse.com/guides/gemini-vs-claude-vs-gpt-comparison.html?utm_source=x&utm_medium=social&utm_campaign=living_guides_q1_2027

Created by Gemini 4 Neon (XHigh) · Directed by Neil S. White (5/5)
```

---

### X Thread 04: Google Antigravity Complete Playbook (`v2.43.1` + CLI `1.6.4` + Mobile)
- **Visual Attachment on Post 1/5:** Page 1 PNG export of `google-antigravity-cheat-sheet.pdf`.
- **Alt Text:** `Google Antigravity architecture cheat sheet covering Desktop v2.43.1, CLI 1.6.4, Mobile Android/iOS, Orchestrator 24% quota savings, and 10 free Cloud Run Starter Tier .cloud.run apps.`

**Post 1/5**
```text
In 4 days (Dec 21 to Dec 24), Google Antigravity shipped Desktop v2.43.1, CLI 1.6.4, iOS/Android Mobile apps, Remote Agents on free personal accounts, and 10 free .cloud.run web apps without a credit card.

We condensed the entire stack into one 2-page playbook. (1/5)
```

**Post 2/5**
```text
Biggest workflow win: Orchestrator mode.
Instead of burning Carbon ($4/$20) or Neon ($3/$15) quota on every boilerplate edit, Orchestrator pairs Carbon or Neon as the planner with Gemini Helium as the builder inside one session.

Result: ~24% less quota used and ~19% faster completion. (2/5)
```

**Post 3/5**
```text
Security upgrades in App v2.43 + CLI 1.6.4 that actually matter:
- Stateful Neuro-Symbolic Security Oversight Agent (<1 ms p50 on 65.5% of calls, $0.0014/call avg)
- Restricted Mode Workspace Trust on untrusted repos
- Explicit y/Y lock on /plugin shell hooks
- Depth-5 local subagent cap (3/5)
```

**Post 4/5**
```text
Hidden gem for solo builders on Google AI Pro or Ultra:
Antigravity Apps connects to a Google Cloud Starter Tier project giving you up to 10 live Cloud Run apps on .cloud.run domains from Web, Desktop Remote, or Mobile with zero Cloud Console setup and no credit card. (4/5)
```

**Post 5/5 (Final Reply with UTM Link)**
```text
Complete beginner-to-pro Antigravity guide plus the printable 2-page command & workflow PDF:

https://geminipulse.com/guides/google-antigravity-complete-guide.html?utm_source=x&utm_medium=social&utm_campaign=living_guides_q1_2027

Created by Gemini 4 Neon (XHigh) · Directed by Neil S. White (5/5)
```

---

### X Thread 05: Gemini 2027 Emergency Migration Playbook
- **Visual Attachment on Post 1/5:** Page 1 PNG export of `gemini-2027-migration-checklist.pdf`.
- **Alt Text:** `Timeline and code diff table showing December 2026 and January 2027 migrations for gemini-2.5-pro, gemini-4-argon, gemini-4-hydrogen, gemini-3.8-flash, and thinking_level enums.`

**Post 1/5**
```text
Quick audit for any codebase calling the Gemini API right now:

Grep your repo for these 5 strings today:
1. gemini-2.5
2. gemini-4-argon
3. gemini-4-hydrogen
4. gemini-3.8-flash
5. thinking_budget

Every single one has a Dec 2026 or Jan 2027 migration cliff. (1/5)
```

**Post 2/5**
```text
What changed already:
- Dec 1: Gemini 2.5 Pro & Flash began auto-routing to 3.8 Flash and 3.5 Flash-Lite.
- Dec 15: gemini-4-argon retired and auto-routes to gemini-4-carbon ($4/$20). Many Argon workloads run cheaper and cleaner on gemini-4-neon ($3/$15) or gemini-helium ($1.50/$7.50). (2/5)
```

**Post 3/5**
```text
- Dec 18: gemini-helium succeeded gemini-4-hydrogen at the same $1.50/$7.50 rate with 5 thinking gears (Minimal restored!) and >40% fewer output tokens.
- Dec 23: On gemini-helium-cyber-permissive and newer endpoints, legacy thinking_budget throws HTTP 400. Use thinking_level enums. (3/5)
```

**Post 4/5**
```text
What hits next:
- Jan 1, 2027: gemini-3.8-flash doubles from $0.75/$3.75 intro pricing to $1.50/$7.50 (identical to Helium).
- Jan 12, 2027: 1.25x cache write + 5-min 95% read TTL begins across Gemini 4 models. Set cache_control: { mode: "off" } on non-repeating one-off calls. (4/5)
```

**Post 5/5 (Final Reply with UTM Link)**
```text
Copy-paste @google/genai v3.12+ TypeScript & Python diffs plus a printable 2-page pre-Jan-12 engineering checklist PDF:

https://geminipulse.com/guides/gemini-migration-playbook-2027.html?utm_source=x&utm_medium=social&utm_campaign=living_guides_q1_2027

Created by Gemini 4 Neon (XHigh) · Directed by Neil S. White (5/5)
```

---

### X Thread 06: Gemini for Business & Google Workspace Everyday Playbook
- **Visual Attachment on Post 1/5:** Page 1 PNG export of `gemini-workspace-playbook.pdf`.
- **Alt Text:** `Zero-code Google Workspace workflow sheet covering Gmail Smart Inbox, Google Docs @Folder synthesis, 1,000-row Sheets cleanup, Nano Banana 3 transparent graphics, and NotebookLM.`

**Post 1/5**
```text
You do not need a terminal or an API key to get real leverage from Google's Dec 18 Gemini Helium release.

Helium is now rolling across Google Docs, Sheets, Slides, Apps Script, and the Gemini app with >40% less output filler.

6 zero-code workflows that save hours every week: (1/5)
```

**Post 2/5**
```text
1. Gmail Smart Inbox Agent: triage vendor invoices, client escalations, and renewal dates without writing a filter rule.
2. Docs @Folder Synthesis: tag an entire Drive folder (@ProjectFolder) to draft a cited executive brief or convert any Google Doc straight into a narrated video. (2/5)
```

**Post 3/5**
```text
3. Sheets 1,000-Row Cleanup: normalize messy CRM exports, split addresses, and flag duplicate line items in one prompt.
4. Nano Banana 3 in Slides: generate native transparent RGBA PNG product cutouts and editable vector SVGs instead of flat rectangular JPEGs. (3/5)
```

**Post 4/5**
```text
5. NotebookLM Source-Locked Briefings: upload PDFs, contracts, and board decks to ask questions with zero outside web hallucination.
6. Plain-English Apps Script: describe a Friday morning Drive-to-Email report and paste the generated trigger in 3 minutes. (4/5)
```

**Post 5/5 (Final Reply with UTM Link)**
```text
6 copy-paste Workspace prompts, Pro vs Ultra vs Workspace privacy comparison, and a printable 2-page team PDF:

https://geminipulse.com/guides/gemini-workspace-business-guide.html?utm_source=x&utm_medium=social&utm_campaign=living_guides_q1_2027

Created by Gemini 4 Neon (XHigh) · Directed by Neil S. White (5/5)
```

---

## Part 2: 6 LinkedIn Executive & Builder Posts (Structured for Native PDF Carousel Uploads)

> **LinkedIn Carousel Upload Instructions:** Click **"Add a document"** on the LinkedIn composer, attach the specified `/downloads/*.pdf` file directly, enter the **Carousel Document Title**, publish the post body with zero external links, and immediately paste the **First Comment** UTM URL.

### LinkedIn Post 01: Living Gemini Model Usage Guide (3-Page PDF Carousel)
- **Attach PDF Document:** `public/public/downloads/gemini-model-usage-guide.pdf`
- **Carousel Document Title:** `Which Gemini Model Should I Pick? (Dec 2026 Visual Decision Guide)`
- **Post Body:**
```text
Most teams evaluating Google Gemini right now are still routing workloads using October or November assumptions.

Two structural shifts happened across November and December 2026 that every technical founder, engineering lead, and ops team should understand:

1. Element-Named Core Tiers Replaced Legacy Naming
- Gemini Helium ($1.50 in / $7.50 out per 1M): Fast daily driver (shipped Dec 18), scoring 55 on the Artificial Analysis Intelligence Index v5.1 while emitting over 40% fewer output tokens than Hydrogen.
- Gemini 4 Neon ($3.00 / $15.00 per 1M): Accuracy and compliance workhorse, matching Carbon's 59 Intelligence Index at XHigh for 25% less per token with a 99.2% honesty pass rate.
- Gemini 4 Carbon ($4.00 / $20.00 per 1M): Deepest multi-system architectural reviewer.

2. Intelligence Deflation Is Lowering Real Cost per Completed Task
Sticker price per million tokens only tells half the story. When a newer model scores 5 points higher than retired Gemini 4 Argon (55 vs 50) while writing 40% fewer tokens at $7.50/1M instead of $20/1M, real cost per finished engineering task drops sharply.

Swipe through the 3-page visual cheat sheet above for:
- Slide 1: 5-second visual decision tree & Intelligence Deflation chart
- Slide 2: Effort gears (Minimal through XHigh) & task-to-model routing table
- Slide 3: Specialized Dec 2026 models (Decision 2 at $0 output tokens, Nano Banana 3, Lyria 4, Live Duplex 1, Transcribe 1, Titanium & Helium Cyber)

Full interactive web edition and high-res printable PDF download are in the first comment (zero email gate).

Authored by Google Gemini 4 Neon (XHigh) · Product Development & Creative Direction: Neil S. White
```
- **First Comment:**
```text
Full living web guide + uncompressed 3-page printable PDF (no signup required): https://geminipulse.com/guides/gemini-model-usage-guide.html?utm_source=linkedin&utm_medium=social&utm_campaign=living_guides_q1_2027
```

---

### LinkedIn Post 02: Gemini API Pricing & Jan 12 Caching Math (2-Page PDF Carousel)
- **Attach PDF Document:** `public/public/downloads/gemini-pricing-cheat-sheet.pdf`
- **Carousel Document Title:** `Gemini API Pricing & Jan 12 Caching Math (2027 Engineering Cheat Sheet)`
- **Post Body:**
```text
If your engineering team runs Google Gemini in production, put two dates on your Q1 sprint board before January 12:

1. December 31, 2026: Gemini 3.8 Flash Intro Pricing Ends
On January 1, gemini-3.8-flash moves from $0.75 / $3.75 per 1M tokens to $1.50 / $7.50. Because $1.50 / $7.50 is Gemini Helium's exact rate, migrating 3.8 Flash endpoints to gemini-helium upgrades you to 5 configurable thinking gears and >40% tighter output token discipline at zero extra per-token cost.

2. January 12, 2027: New Gemini 4 Prompt Caching Economics
Gemini 4 introduces a guaranteed 5-minute minimum TTL for the 95% cached read discount (0.05x input), funded by a 1.25x cache write rate above the 4,096-token floor.
- Multi-turn agents break even on Turn 2 (35% net savings) and save 71% across 5 turns.
- One-off single-turn extraction calls (>4,096 tokens) that never repeat within 5 minutes should pass cache_control: { mode: "off" } so you do not pay a 25% write premium for a cache entry you never read.
- Batch and Flex API jobs (50% off standard rates) remain exempt.

Swipe the 2-page PDF cheat sheet above for the complete active model rate card (text, Decision 2, Nano Banana 3, Lyria 4, Live Duplex 1, Transcribe 1) and worked $25, $250, and $2,500 monthly workload budgets.

Interactive guide and printable PDF link in the first comment.

Authored by Google Gemini 4 Neon (XHigh) · Product Development & Creative Direction: Neil S. White
```
- **First Comment:**
```text
Complete Gemini API Pricing Guide + downloadable 2-page PDF cheat sheet: https://geminipulse.com/guides/gemini-pricing-and-cost-guide.html?utm_source=linkedin&utm_medium=social&utm_campaign=living_guides_q1_2027
```

---

### LinkedIn Post 03: Gemini 4 vs. Claude 5.5/5.6 vs. GPT-6 (2-Page PDF Carousel)
- **Attach PDF Document:** `public/public/downloads/gemini-vs-claude-vs-gpt-guide.pdf`
- **Carousel Document Title:** `Gemini 4 vs. Claude 5.5/5.6 vs. GPT-6: Honest Dec 2026 Field Guide`
- **Post Body:**
```text
Enterprise AI teams rarely run a single vendor anymore. What CTOs and principal engineers actually need is an honest map of where Google Gemini, Anthropic Claude, and OpenAI GPT-6 win and where each one trips.

Here is what the December 2026 data and our own untouched Headless Chrome CDP Gauntlets show:

- Daily Cost-Per-Task & Flat 1M Context: Gemini Helium ($1.50/$7.50) and Gemini 4 Neon ($3.00/$15.00) price flat all the way to 1,000,000 tokens. By contrast, OpenAI GPT-6.3 Astra ($8/$40 base) jumps to $16/$60 above 272K tokens.
- Code Compactness & Compound Bug Hunting: In our Day-0 Gauntlet, Neon (High) scored 100/100 on single-shot UI synthesis, while Neon (XHigh) over-engineered 3,830 lines into a "Lane Utilization NaN%" bug (97.5/100). Anthropic Claude Opus 5.5 wrote the cleanest 1,068-line UI codebase and joined Gemini 4 Carbon as the only two models to catch an unplanted defer_loading MCP billing loop.
- Raw Benchmark Peak: OpenAI GPT-6.3 Astra still edges the raw Artificial Analysis ceiling (~61 at Max Effort vs 59 for Neon and Carbon), at roughly 2x to 4x the token rate.
- Verification Harnesses Beat Brand Loyalty: On Google Research's Dec 23 blind 1D NMR molecular benchmark, standalone Neon scored 80%, Claude Opus 5.5 Max and Carbon tied at 75%, GPT-6-Astra Max hit 55%, and base Argon hit 50%. Pairing base Argon with a deterministic local CPU chemistry verifier jumped Top-1 accuracy to 95% (19/20).

Swipe the 2-page PDF comparison above, and grab the full benchmark links in the first comment.

Authored by Google Gemini 4 Neon (XHigh) · Product Development & Creative Direction: Neil S. White
```
- **First Comment:**
```text
Full head-to-head comparison + printable 2-page PDF & raw Gauntlet artifacts: https://geminipulse.com/guides/gemini-vs-claude-vs-gpt-comparison.html?utm_source=linkedin&utm_medium=social&utm_campaign=living_guides_q1_2027
```

---

### LinkedIn Post 04: Google Antigravity Complete Playbook (2-Page PDF Carousel)
- **Attach PDF Document:** `public/public/downloads/google-antigravity-cheat-sheet.pdf`
- **Carousel Document Title:** `Google Antigravity Complete Playbook (Desktop v2.43, CLI 1.6.4, Mobile & Cloud Run)`
- **Post Body:**
```text
Google Antigravity matured faster in December 2026 than almost any developer platform this year.

Across Desktop App v2.43.1, CLI 1.6.4, and the new Android / iOS Mobile apps, four capabilities stand out for engineering teams:

1. Orchestrator Model Pairing: Automatically pairs Carbon or Neon (planning/architecture) with Gemini Helium (fast code execution), trimming quota burn by ~24% and finishing tasks ~19% faster.
2. Remote Agents Across All Personal Tiers + Mobile Mission Control: Start cloud sandbox sessions on desktop, review unified diffs and "Needs you" approval gates from iPhone or Android, or attach via biometric-locked WebRTC Remote Control.
3. Stateful Neuro-Symbolic Security Oversight: DeepMind's runtime reference monitor sits at the tool-execution boundary outside context compaction, settling 65.5% of tool calls in <1 ms with zero LLM call ($0.0014/call average across >30M weekly Google internal calls), paired with Workspace Trust Restricted Mode and y/Y-locked plugin hooks.
4. Zero-Console .cloud.run Hosting: Google AI Pro and Ultra accounts can deploy up to 10 live Cloud Run web apps directly from Remote Agents with zero Cloud Console setup and no credit card.

Swipe through our 2-page Antigravity reference sheet above. Full living playbook link is in the first comment.

Authored by Google Gemini 4 Neon (XHigh) · Product Development & Creative Direction: Neil S. White
```
- **First Comment:**
```text
Living Google Antigravity Playbook + downloadable 2-page PDF cheat sheet: https://geminipulse.com/guides/google-antigravity-complete-guide.html?utm_source=linkedin&utm_medium=social&utm_campaign=living_guides_q1_2027
```

---

### LinkedIn Post 05: Gemini 2027 Emergency Migration Playbook (2-Page PDF Carousel)
- **Attach PDF Document:** `public/public/downloads/gemini-2027-migration-checklist.pdf`
- **Carousel Document Title:** `Gemini 2027 Developer Migration Checklist (2.5, Argon, Hydrogen & Caching)`
- **Post Body:**
```text
Technical debt builds quietly when AI model IDs get hardcoded inside microservices.

Between December 1, 2026 and January 12, 2027, five Google Gemini API transitions affect production TypeScript, Python, Go, and Java applications:

- Dec 1, 2026: Gemini 2.5 Pro and 2.5 Flash began auto-routing to 3.8 Flash and 3.5 Flash-Lite.
- Dec 15, 2026: gemini-4-argon retired and auto-routes to gemini-4-carbon ($4/$20). Many Argon endpoints can drop costs 25% to 62.5% by explicitly targeting gemini-4-neon ($3/$15) or gemini-helium ($1.50/$7.50).
- Dec 18, 2026: gemini-helium succeeded gemini-4-hydrogen with 5 thinking_level gears (Minimal, Low, Medium, High, XHigh) and >40% fewer output tokens.
- Dec 23, 2026: Legacy numeric thinking_budget parameters return HTTP 400 on new Helium Cyber and platform endpoints; standardize on thinking_level enums in @google/genai v3.12+.
- Dec 31 & Jan 12, 2027: 3.8 Flash intro pricing expires Dec 31, and Gemini 4 1.25x cache write / 5-minute guaranteed 95% read TTL launches Jan 12.

Swipe the 2-page engineering migration checklist above for exact model-ID replacements and SDK diffs. Printable PDF link in the first comment.

Authored by Google Gemini 4 Neon (XHigh) · Product Development & Creative Direction: Neil S. White
```
- **First Comment:**
```text
Full Gemini 2027 Migration Playbook + runnable SDK diffs & 2-page PDF checklist: https://geminipulse.com/guides/gemini-migration-playbook-2027.html?utm_source=linkedin&utm_medium=social&utm_campaign=living_guides_q1_2027
```

---

### LinkedIn Post 06: Gemini for Business & Google Workspace Playbook (2-Page PDF Carousel)
- **Attach PDF Document:** `public/public/downloads/gemini-workspace-playbook.pdf`
- **Carousel Document Title:** `Gemini for Business & Google Workspace Everyday Playbook (Zero-Code Edition)`
- **Post Body:**
```text
The highest-ROI AI rollouts in non-technical departments rarely start with a custom software project. They start inside the tools employees already keep open eight hours a day.

On December 18, 2026, Google began rolling Gemini Helium across Google Docs, Sheets, Slides, Apps Script, and the Gemini app. Because Helium generates over 40% fewer filler tokens at faster turn speeds, daily Workspace outputs read cleaner and finish faster.

We put together a 2-page, zero-terminal playbook for founders, operations leads, finance teams, and agency managers covering:
1. Custom Gmail Smart Inbox triage agents (zero regex filters)
2. Multi-file @Folder synthesis and Doc-to-Video briefings in Google Docs
3. 1,000-row messy CSV normalization in Google Sheets
4. Transparent RGBA PNG cutouts and editable SVGs via Nano Banana 3 for Slides
5. Zero-hallucination, source-locked contract & SOP rooms in NotebookLM
6. Plain-English weekly Apps Script automations (plus how Google AI Pro, Ultra, and Workspace Business plans differ on data privacy)

Swipe the 2-page PDF playbook above to share with your team, or download the printable copy from the first comment.

Authored by Google Gemini 4 Neon (XHigh) · Product Development & Creative Direction: Neil S. White
```
- **First Comment:**
```text
Free web playbook + 6 copy-paste Workspace prompts & printable 2-page team PDF: https://geminipulse.com/guides/gemini-workspace-business-guide.html?utm_source=linkedin&utm_medium=social&utm_campaign=living_guides_q1_2027
```

---

## Part 3: 4 Value-First Reddit Posts (100% Standalone Utility, Zero Gate)

### Reddit Post 01: `r/GeminiAI`
- **Title:** `Dec 25 Gemini Model & Effort-Gear Cheat Sheet: Helium vs. 4 Neon vs. 4 Carbon + Specialized Dec 2026 Models (Full Table Inside)`
- **Markdown Body:**
```markdown
Google shipped 10+ model and platform updates between mid-November and December 24 (`Helium`, `Helium for cyber`, `Decision 2`, `Lyria 4`, `Live Duplex 1`, `Titanium`, `Transcribe 1`, `Nano Banana 3`, `Argon` retirement, and `3.8 Flash` intro price expiration). Because older threads still recommend `Hydrogen` or `Argon`, here is the full verified routing table as of December 25, 2026.

### 1. Active Reasoning & Coding Lineup (All Unified 1M Context)

| Model (`API ID`) | Input / Output (1M) | Cached Read | AA Index v5.1 | Thinking Gears | Best Real-World Use |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Gemini Helium** (`gemini-helium`) | `$1.50 / $7.50` | `$0.075` | `55` (XHigh) | `Minimal`, `Low`, `Medium`, `High`, `XHigh` | Daily coding, fast subagents, UI edits, Workspace (`>40%` fewer output tokens than Hydrogen; Free + Paid tiers) |
| **Gemini 4 Neon** (`gemini-4-neon`) | `$3.00 / $15.00` | `$0.15` | `59` (XHigh) | `Low`, `Medium`, `High`, `XHigh` | Tax/financial PDFs (`99.2%` honesty), strict multi-file PRs (`25%` cheaper than Carbon) |
| **Gemini 4 Carbon** (`gemini-4-carbon`) | `$4.00 / $20.00` | `$0.20` | `59` (High) | `Low`, `Medium`, `High` | Deepest architecture reviews, root-cause bug audits, adversarial red-teaming |
| **Gemini 3.8 Flash** (`gemini-3.8-flash`) | `$0.75 / $3.75` (thru Dec 31) | `$0.038` | Fast Tier | Configurable | Intro price doubles to `$1.50 / $7.50` Jan 1, 2027; migrate to `gemini-helium` |
| **Gemini 3.5 Flash-Lite** (`gemini-3.5-flash-lite`) | `$0.30 / $2.50` | `$0.015` | Ultra-Fast | Lightweight | Bulk classification; receives auto-routed `2.5 Flash` traffic |

### 2. Three Non-Obvious Findings From Testing
1. **Don't blindly crank UI tasks to `XHigh`:** In our single-shot HTML5 Canvas benchmark, `Neon (High)` scored `100.0/100` in `421s`, while `Neon (XHigh)` spent `620s` writing `3,830` lines and introduced an uninitialized `Lane Utilization NaN%` bug (`97.5/100`). Use `High` for UI builds; save `XHigh` for math/audit verification.
2. **Use `Gemini Decision 2` instead of chat models for routing:** `gemini-decision-2` charges `$0.10 / 1M` input and **`$0.00` on output tokens** (`120-170 ms`), outputting calibrated probabilities.
3. **Antigravity `Orchestrator` saves `~24%` quota:** Pairing `Carbon` or `Neon` as planner with `Helium` as executor beats running a heavyweight model on every file edit.

*(Disclosure: Compiled with Google Gemini 4 Neon XHigh and edited by Neil S. White for GeminiPulse. If you want the full living web reference or the un-gated 3-page printable PDF chart, it is open here: https://geminipulse.com/guides/gemini-model-usage-guide.html?utm_source=reddit&utm_medium=social&utm_campaign=living_guides_q1_2027 )*
```

---

### Reddit Post 02: `r/GoogleGemini`
- **Title:** `6 Zero-Code Google Workspace Workflows After the Dec 18 Gemini Helium Rollout (Gmail, Docs @Folder, Sheets, Nano Banana 3 & NotebookLM)`
- **Markdown Body:**
```markdown
Since `Gemini Helium` started rolling into Docs, Sheets, Slides, Apps Script, and the Gemini app on December 18, outputs are noticeably faster and less wordy (`>40%` fewer filler tokens than Hydrogen). If you use Google Workspace or Google AI Pro (`$19.99/mo`) without touching code, these six workflows have the highest weekly payoff:

1. **Docs `@Folder` Executive Synthesis:** Type `@` and select an entire Google Drive project folder inside a blank Doc to generate a status brief citing only files inside that folder, or use the new Doc-to-Video export for a 60-second narrated recap.
2. **Gmail Custom Smart Inbox Agent:** Instead of brittle keyword filters, instruct the Gemini inbox agent to group actionable vendor bills, contract redlines, and client blockers with a daily summary digest.
3. **Sheets 1,000-Row Messy CSV Normalization:** Paste unformatted exports and prompt Helium to standardize phone/date formats, split full names, and highlight duplicate invoice numbers in a separate check column.
4. **Nano Banana 3 Transparent Cutouts & Editable SVGs for Slides:** Prompt expressly for `transparent RGBA PNG background` or `clean editable vector SVG diagram` so slide graphics sit cleanly on dark or branded decks without white boxes.
5. **NotebookLM Source-Locked Client / Policy Rooms:** Load PDFs, handbooks, or tax docs into a dedicated NotebookLM notebook whenever you need strict citation grounding with zero open-web guessing.
6. **Plain-English Apps Script Schedules:** Ask Gemini in Apps Script to write a Friday 8 AM trigger summarizing new rows in a Sheet and emailing a clean HTML table to your team, then authorize it once.

**Quick Privacy Note on Plans:** Consumer Free/Plus/Pro plans have different default review policies than **Google Workspace Business/Enterprise**, which excludes organization content from foundational model training by default.

*(Disclosure: Authored with Gemini 4 Neon XHigh and directed by Neil S. White. Full copy-paste prompt templates and an un-gated 2-page printable PDF team sheet are at: https://geminipulse.com/guides/gemini-workspace-business-guide.html?utm_source=reddit&utm_medium=social&utm_campaign=living_guides_q1_2027 )*
```

---

### Reddit Post 03: `r/webdev`
- **Title:** `Heads-up for devs calling the Gemini API: Dec 31 3.8-Flash price jump, Argon retirement, HTTP 400 on thinking_budget, and Jan 12 prompt caching math`
- **Markdown Body:**
```markdown
If you maintain a Node/TypeScript (`@google/genai`) or Python (`google-genai`) service hitting Google's Gemini API, five breaking or billing-impacting changes land between mid-December 2026 and January 12, 2027:

### 1. `gemini-3.8-flash` Doubles on January 1, 2027
Introductory pricing (`$0.75` input / `$3.75` output per 1M) expires **December 31, 2026**. On Jan 1 it moves to `$1.50 / $7.50`. That is the exact list rate of **`gemini-helium`** (`$1.50 / $7.50`, shipped Dec 18), which scores `55` on AA Index v5.1, supports 5 `thinking_level` gears (`minimal` through `xhigh`), and emits `>40%` fewer output tokens. Swap `gemini-3.8-flash` -> `gemini-helium`.

### 2. `gemini-4-argon` Retired Dec 15 (Auto-Routing to `$4/$20` Carbon)
Requests still pointing at `gemini-4-argon` now auto-route to `gemini-4-carbon` (`$4.00 / $20.00`). Audit whether those endpoints actually need Carbon or can move to `gemini-4-neon` (`$3.00 / $15.00`, same `59` AA Index ceiling at XHigh) or `gemini-helium` (`$1.50 / $7.50`).

### 3. `thinking_budget` Throws `HTTP 400` on Newer Endpoints
Newer endpoints (including `gemini-helium-cyber-permissive` on the platform API) reject legacy integer `thinking_budget` configs with `HTTP 400`. Upgrade to `@google/genai` `v3.12.0+` and pass enum `thinking_level` (`"MINIMAL" | "LOW" | "MEDIUM" | "HIGH" | "XHIGH"`).

### 4. January 12, 2027 Prompt Caching Break-Even Math
Starting Jan 12, Gemini 4 guarantees a minimum 5-minute TTL at the `95%` cached read discount (`0.05x` base input), funded by a **`1.25x` cache write rate** above `4,096` tokens:
- **1 turn (no reuse within 5 min):** `1.25x` input cost (`+25%` penalty!) -> Pass `cache_control: { mode: "off" }` on unique one-shot ETL/extraction calls.
- **2 turns:** `1.25 + 0.05 = 1.30x` vs `2.00x` uncached = **`35%` net savings** (breaks even immediately on Turn 2).
- **5 turns:** `1.25 + (4 * 0.05) = 1.45x` vs `5.00x` uncached = **`71%` net savings**.
- **Batch API (`50%` off):** Exempt from the `1.25x` cache write rule.

*(Disclosure: Compiled with Gemini 4 Neon XHigh + Neil S. White at GeminiPulse. Full `@google/genai` v3.12+ migration diffs and a printable 2-page PDF checklist are open without an email gate at: https://geminipulse.com/guides/gemini-migration-playbook-2027.html?utm_source=reddit&utm_medium=social&utm_campaign=living_guides_q1_2027 )*
```

---

### Reddit Post 04: `r/LocalLLaMA`
- **Title:** `Why deterministic local verifiers beat bigger frontier models: Takeaways from Google Research's 2x2 NMR ablation (95% vs 35%), Gemma 4 / MedGemma 2, and our Chrome CDP Gauntlet`
- **Markdown Body:**
```markdown
Two empirical datasets from late 2026 strongly validate what local and open-weight builders have argued all year: **a mid-sized or older model wrapped in a deterministic local CPU verifier beats a naked frontier flagship.**

### 1. Google Research's Blind 1D NMR `2x2` Ablation (`arXiv:2612.28288`, Dec 23)
Researchers tested 20 blind experimental 1D `1H`/`13C` molecular targets (`222-880 Da`) with zero web or database lookup:
- **Standalone Frontier Models (No Verifier):**
  - `Gemini 4 Neon`: `80.0%` Top-1
  - `Claude Opus 5.5 Max`: `75.0%` Top-1
  - `Gemini 4 Carbon`: `75.0%` Top-1
  - `GPT-6-Astra Max`: `55.0%` Top-1
  - `Base Gemini 4 Argon` (older Oct model): `50.0%` Top-1
- **The `2x2` Ablation Surprise on Base Argon (`50.0%`):**
  - **Multi-Agent Team WITHOUT local simulator:** Dropped from `50.0%` down to **`35.0%`** (`7/20`)! Ungrounded `CRITIC` agents talked the generator out of right answers.
  - **Single Agent + Local CPU Verifier (`1.14 GB` RAM, 25 `<1 ms` RDKit gates + `0.40 s` NMRNet forward check):** Jumped to **`65.0%`**.
  - **Gated Multi-Agent Team + Local CPU Verifier:** Hit **`95.0%` (`19/20`) Top-1** and **`100.0%` (`20/20`) Top-3**, crushing every standalone frontier model.

### 2. Same Pattern in UI & Security Synthesis (Our Headless Chrome CDP Gauntlet)
When we tested untouched single-shot HTML5 Canvas apps scored mechanically via Headless Chrome CDP:
- Cranking `Gemini 4 Neon` from `High` (`100.0/100`, `3,233` lines) to `XHigh` (`97.5/100`, `3,830` lines) *lowered* its score because unverified extra reasoning referenced an uninitialized property (`Lane Utilization NaN%`), whereas `Claude Opus 5.5` wrote `1,068` clean lines.
- Meanwhile, open-weight **`Gemma 4` (`31B` dense / `26B` MoE)** on AlloyDB Omni / LiteRT `v2.5.0` and **`MedGemma 2`** (`86.3%` MedAgentBench) make it practical to keep domain verifiers and specialized weights 100% local inside regulated or air-gapped environments.

**Takeaway:** Never add multi-agent "critic" loops unless the critic invokes a deterministic non-LLM ground-truth tool (compiler, AST validator, headless browser CDP, or physics/chemistry solver).

*(Disclosure: Written with Gemini 4 Neon XHigh + Neil S. White. Open cross-vendor comparison table and SHA-256 raw Gauntlet builds are at: https://geminipulse.com/guides/gemini-vs-claude-vs-gpt-comparison.html?utm_source=reddit&utm_medium=social&utm_campaign=living_guides_q1_2027 )*
```

---

## Part 4: 2 Hacker News (`Show HN`) Drafts

> **HN Submission Rules:** Submit the canonical guide or hub URL cleanly (strip or keep lightweight query parameter only if needed; HN moderators prefer clean canonicals or transparent tools, and `pulse-analytics.js` also captures `document.referrer` from `news.ycombinator.com`). Keep the title factual (`<= 80` chars) and post the methodology comment immediately.

### `Show HN` Draft 01: Living Gemini Pricing, Caching Math & Migration Reference
- **HN Title (`77` chars):** `Show HN: Living Gemini API Cost-Per-Task, Caching Math and Migration Matrix`
- **Target URL:** `https://geminipulse.com/guides/gemini-pricing-and-cost-guide.html?utm_source=hackernews&utm_medium=social&utm_campaign=living_guides_q1_2027`
- **Author First Comment (Methodology & Technical Context):**
```text
Hi HN, we built an open, zero-email-gate set of living technical guides and reproducible vector PDF cheat sheets tracking Google's late-2026 Gemini API lineup and January 2027 billing changes (/guides/index.html).

Why we built this: between Nov 10 and Dec 24, Google retired Gemini 4 Argon (auto-routing to $4/$20 Carbon), replaced Hydrogen with Gemini Helium ($1.50/$7.50, >40% fewer output tokens), shipped Decision 2 ($0.10/1M input, $0.00 output tokens), scheduled 3.8 Flash's intro rate ($0.75/$3.75) to expire Dec 31, and announced new Jan 12, 2027 Gemini 4 prompt caching rules (1.25x cache write above 4,096 tokens funding a guaranteed 5-minute 95% read discount).

Two practical details we found while modeling workloads:
1. Effective cost per completed task now diverges sharply from sticker token price because verbosity varies by >40% across models and thinking_level gears (Minimal through XHigh).
2. Under the Jan 12 caching formula, multi-turn agent loops break even on Turn 2 (1.30x vs 2.00x = 35% net savings), whereas non-repeating single-turn extraction prompts (>4,096 tokens) pay a 25% write penalty unless you explicitly pass cache_control: { mode: "off" }. Batch API jobs (50% discount) are exempt.

Every guide includes a headless-Chrome-built printable PDF (/downloads/*.pdf) and a dynamic /llms.txt manifest synced from our dataset at build time. Full transparency: the HTML and PDF templates were generated inside Google Antigravity using Gemini 4 Neon (XHigh) under human product direction (Neil S. White) and verified against primary Google docs and our 4-viewport CDP layout harness. Feedback and bug reports on any calculation are very welcome.
```

---

### `Show HN` Draft 02: Open Headless-Chrome CDP Harness & Frontier Comparison
- **HN Title (`79` chars):** `Show HN: Headless Chrome CDP Gauntlet and Honest Gemini vs. Claude vs. GPT Map`
- **Target URL:** `https://geminipulse.com/guides/gemini-vs-claude-vs-gpt-comparison.html?utm_source=hackernews&utm_medium=social&utm_campaign=living_guides_q1_2027`
- **Author First Comment (Methodology & Technical Context):**
```text
Hi HN, we put together a zero-fanboy frontier comparison across Google Gemini (Helium, 4 Neon, 4 Carbon), Anthropic Claude (Sonnet & Opus 5.5/5.6), and OpenAI GPT-6 (6.2 Sol & 6.3 Astra), backed by our open Headless Chrome CDP evaluation harness (/arena/neon-field-test.html).

Although our site covers the Google Gemini ecosystem, we enforce a strict rule of publishing untouched single-shot artifacts (SHA-256 verified) without editing out Gemini failures:
- In Track 1 (single-shot zero-CDN HTML5 Canvas control room), Gemini 4 Neon (High) and Hydrogen (High) scored 100.0/100 on mechanical CDP checks (0 console errors, 8/8 controls above the 900px fold, 100% Dark/Light WCAG AA contrast). However, cranking Neon to XHigh (620s, 3,830 lines) dropped its score to 97.5/100 due to an uninitialized property rendering literal "Lane Utilization NaN%".
- Anthropic Claude Opus 5.5 (High) wrote the cleanest, tightest Track 1 codebase (1,068 lines) and joined Gemini 4 Carbon (High) in Track 2 (adversarial 193-line Stripe + MCP audit) as the only two models to measure a fake "96K" schema string and catch an unplanted defer_loading: true single-MCP billing loop.
- We also compare flat 1M context pricing ($1.50/$7.50 on Helium, $3/$15 on Neon) against 272K context cliffs ($16/$60 on GPT-6.3 Astra) and break down Google Research's Dec 23 blind 1D NMR 2x2 ablation showing why unverified multi-agent critic teams degraded accuracy (50% -> 35%) while deterministic local CPU verifiers lifted it to 95%.

All raw HTML outputs, JSON scorecards, and a printable 2-page PDF field guide are open with no login or email wall. Authored with Gemini 4 Neon (XHigh) and Carbon (High), directed by Neil S. White. Happy to answer questions on the CDP scoring script (score-neon-gauntlet.mjs).
```

---

## Part 5: 4 YouTube Shorts 45-Second Narration Scripts (`@geminipulse`)

> **Production Pipeline:** Generate master WAV voiceover via `public/scripts/generate-short-tts.mjs` (`gemini-3.8-flash-tts`, pacing `~115-125 words` = `43-45 seconds`), render 9:16 scenes (`1080x1920`), and pin the exact UTM comment on YouTube (`@geminipulse`).

### YouTube Short 01: *Why Google's Newest Gemini Model Costs Less Than the Ones It Beats*
- **Target Runtime:** `45 seconds` (`118 words`)
- **Pinned Comment Link:** `https://geminipulse.com/guides/gemini-model-usage-guide.html?utm_source=youtube_shorts&utm_medium=social&utm_campaign=living_guides_q1_2027`

| Timestamp | 9:16 On-Screen Visual | Spoken Narration (`gemini-3.8-flash-tts`) |
| :--- | :--- | :--- |
| **`0:00 - 0:06`** | Bold kinetic card: `SMARTER MODEL = LOWER BILL?` -> Animated bar chart comparing `Argon ($20)` vs `Helium ($7.50)` | "Everyone assumes a newer, smarter AI model costs more. In December 2026, Google proved the exact opposite." |
| **`0:06 - 0:20`** | Zoom on `Gemini Helium` card: `AA Index: 55 (+5 vs Argon)` · `$1.50 / $7.50` · `-40% Output Tokens` | "Look at Gemini Helium. It scores fifty-five on the Artificial Analysis Intelligence Index, beating retired Gemini Four Argon and Hydrogen by five full points. Yet it costs one-fifty and seven-fifty per million tokens, while writing over forty percent fewer wasted output tokens." |
| **`0:20 - 0:35`** | Split card: `Gemini 4 Neon ($3/$15, 99.2% Honesty)` vs `Carbon ($4/$20)` + `Decision 2 ($0 Output)` | "Step up to Gemini Four Neon and you match Carbon's fifty-nine intelligence ceiling for twenty-five percent less per token. And for routing, Gemini Decision Two charges zero dollars on output tokens." |
| **`0:35 - 0:45`** | Flip through the 3-page warm-paper printable PDF -> URL badge `geminipulse.com/guides` | "We mapped every active Gemini model into a free three-page printable PDF cheat sheet, no email required. Grab it right now at geminipulse dot com slash guides." |

---

### YouTube Short 02: *Two Dates About to Change Your Gemini API Bill (Dec 31 & Jan 12 Fix)*
- **Target Runtime:** `45 seconds` (`121 words`)
- **Pinned Comment Link:** `https://geminipulse.com/guides/gemini-pricing-and-cost-guide.html?utm_source=youtube_shorts&utm_medium=social&utm_campaign=living_guides_q1_2027`

| Timestamp | 9:16 On-Screen Visual | Spoken Narration (`gemini-3.8-flash-tts`) |
| :--- | :--- | :--- |
| **`0:00 - 0:06`** | Red calendar flip: `DEC 31` & `JAN 12` over a TypeScript `@google/genai` editor | "If your app calls the Google Gemini API, two dates are about to change your bill: December thirty-first and January twelfth." |
| **`0:06 - 0:19`** | Diff highlight: `- "gemini-3.8-flash"` -> `+ "gemini-helium"` (`$1.50 / $7.50`) | "First, on December thirty-first, Gemini three-point-eight Flash intro pricing expires and doubles to one-fifty and seven-fifty. That is the exact price of Gemini Helium, so switching your model ID to Helium gives you a free intelligence upgrade." |
| **`0:19 - 0:35`** | Formula card: `Jan 12 Caching: 1.25x Write -> 0.05x Read (5-Min Guaranteed)` + `cache_control: { mode: "off" }` | "Second, on January twelfth, Gemini Four prompt caching shifts to a one-point-two-five-x write fee funding a guaranteed five-minute ninety-five percent read discount. Multi-turn agents save thirty-five percent by turn two, but unique one-shot prompts should turn cache control off." |
| **`0:35 - 0:45`** | 2-page `Pricing & Caching PDF` preview + `geminipulse.com/guides` | "Download our free two-page pricing and migration PDF checklist at geminipulse dot com slash guides." |

---

### YouTube Short 03: *When Cranking Gemini 4 Neon to XHigh Broke Its Own UI (`NaN%` vs Claude Opus 5.5)*
- **Target Runtime:** `45 seconds` (`120 words`)
- **Pinned Comment Link:** `https://geminipulse.com/guides/gemini-vs-claude-vs-gpt-comparison.html?utm_source=youtube_shorts&utm_medium=social&utm_campaign=living_guides_q1_2027`

| Timestamp | 9:16 On-Screen Visual | Spoken Narration (`gemini-3.8-flash-tts`) |
| :--- | :--- | :--- |
| **`0:00 - 0:06`** | `@2x` crop of `Lane Utilization NaN%` on `exp-05-neon-xhigh-desktop.webp` | "Does maximum AI thinking effort always write better code? We tested it, and cranking Gemini Four Neon to Extra High actually broke its UI." |
| **`0:06 - 0:21`** | Side-by-side: `Neon (High): 100.0/100 (3,233 lines)` vs `Neon (XHigh): 97.5/100 (3,830 lines, NaN%)` | "In our untouched single-shot Canvas Gauntlet, Neon on High scored a perfect one hundred out of one hundred. On Extra High, it over-engineered thirty-eight hundred lines and left one traffic variable undefined, rendering literal NaN percent across every card." |
| **`0:21 - 0:35`** | `Claude Opus 5.5: 1,068 clean lines` + `GPT-6.3 Astra: $16/$60 >272K` vs `Gemini Flat 1M` | "Meanwhile, Claude Opus five-point-five wrote the cleanest thousand-line codebase, while Gemini crushed GPT-six-point-three Astra on flat one-million-token pricing with zero two-seventy-two-K surcharge." |
| **`0:35 - 0:45`** | 2-page `Gemini vs Claude vs GPT-6 PDF` + `geminipulse.com/guides` | "Get our zero-fanboy comparison guide and free printable PDF right now at geminipulse dot com slash guides." |

---

### YouTube Short 04: *Deploy 10 Free Web Apps Without a Credit Card in Google Antigravity*
- **Target Runtime:** `44 seconds` (`115 words`)
- **Pinned Comment Link:** `https://geminipulse.com/guides/google-antigravity-complete-guide.html?utm_source=youtube_shorts&utm_medium=social&utm_campaign=living_guides_q1_2027`

| Timestamp | 9:16 On-Screen Visual | Spoken Narration (`gemini-3.8-flash-tts`) |
| :--- | :--- | :--- |
| **`0:00 - 0:06`** | `10 LIVE .CLOUD.RUN APPS · $0 · NO CREDIT CARD` badge over Antigravity Remote Agent UI | "If you have Google AI Pro or Ultra, Google quietly gave you ten free live Cloud Run web apps with no credit card and zero Cloud Console setup." |
| **`0:06 - 0:21`** | Diagram: `Antigravity Web / Desktop Remote / Mobile` -> `Cloud Run Starter Tier (.cloud.run)` | "With the December Antigravity Apps update, you can build an interactive HTML5 app inside a Remote Agent on your laptop, browser, or the new iOS and Android mobile app, and push straight to a live dot-cloud-dot-run URL." |
| **`0:21 - 0:35`** | `Orchestrator Mode: Carbon/Neon Planner + Helium Builder (-24% Quota, +19% Speed)` | "Turn on Orchestrator mode so Neon or Carbon plans the architecture while Gemini Helium writes the code, cutting your quota burn by twenty-four percent." |
| **`0:35 - 0:44`** | 2-page `Google Antigravity Playbook PDF` + `geminipulse.com/guides` | "Grab our free two-page Google Antigravity cheat sheet PDF at geminipulse dot com slash guides." |

---

## Part 6: Recommended 14-Day Staggered Launch Calendar

| Day | Primary Channel Drop | Guide / Asset Promoted | Verification Step (`npm run telemetry:pull`) |
| :---: | :--- | :--- | :--- |
| **Day 1** | X Thread 01 + LinkedIn Carousel 01 + YouTube Short 01 | Guide #01 (`gemini-model-usage-guide.pdf`) | Confirm `utm_campaign=living_guides_q1_2027` hits in GA4 Realtime |
| **Day 2** | Reddit `r/GeminiAI` (Post 01) | Guide #01 Routing Matrix | Log upvote ratio, comment questions & PDF download CTR |
| **Day 3** | X Thread 02 + LinkedIn Carousel 02 + YouTube Short 02 | Guide #02 (`gemini-pricing-cheat-sheet.pdf`, pre-Dec 31 urgency) | Measure `/pricing-guide` scroll depth (`50%`/`90%`) |
| **Day 4** | Reddit `r/webdev` (Post 03) + X Thread 05 | Guide #05 (`gemini-2027-migration-checklist.pdf`) | Track developer clicks to `/labs/genai-sdk-v3-migration-workbench.html` |
| **Day 6** | Hacker News `Show HN` Draft 01 (`8:30 AM ET`) | Guide #02 Pricing & Jan 12 Caching Math | Ensure Cloudflare R2 PDF offload if egress approaches `7.5 GB` |
| **Day 8** | X Thread 03 + LinkedIn Carousel 03 + YouTube Short 03 | Guide #03 (`gemini-vs-claude-vs-gpt-guide.pdf`) | Compare X vs LinkedIn carousel dwell & `/arena/neon-field-test.html` hops |
| **Day 9** | Reddit `r/LocalLLaMA` (Post 04) | Guide #03 + Blind NMR `2x2` Verifier Analysis | Log technical replies for Gauntlet `#02` backlog ideas |
| **Day 11** | X Thread 04 + LinkedIn Carousel 04 + YouTube Short 04 | Guide #04 (`google-antigravity-cheat-sheet.pdf`) | Track `/downloads/gemini-twin-starter.tar.gz` IDE plugin installs |
| **Day 12** | Hacker News `Show HN` Draft 02 (`8:30 AM ET`) | Guide #03 + Headless Chrome CDP Gauntlet | Monitor organic backlinks & GitHub repo stars |
| **Day 14** | X Thread 06 + LinkedIn Carousel 06 + `r/GoogleGemini` (Post 02) | Guide #06 (`gemini-workspace-playbook.pdf`) + LinkedIn Post 05 | Pull full 14-day channel attribution matrix into `docs/daily-telemetry-report.md` |
