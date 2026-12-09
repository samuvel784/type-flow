# TypeFlow

TypeFlow is a local-first typing trainer built with Next.js, React, TypeScript, and Tailwind CSS. It has a fixed 15-stage curriculum of 240 original exercises, a shared metrics engine, and progress stored only in the browser.

There are no accounts, no analytics, no advertising scripts, no leaderboards, and no remote progress API in this build.

## Requirements

- Node.js 22.12 or newer (developed with Node 26.13.1)
- npm 11 or newer

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

```bash
npm run build       # production build
npm run start       # serve the production build
npm run lint        # ESLint
npm run typecheck   # tsc --noEmit
npm test            # Vitest unit and integration tests
npm run test:e2e    # Playwright end-to-end tests (Chromium)
npm run validate:content    # duplicate / formatting / schema checks
npm run report:content      # regenerates CHALLENGE_VALIDATION_REPORT.md
```

`npm run test:e2e` starts a development server on port 3100. Install the browser once with `npx playwright install chromium`.

## What is in the curriculum

| Item | Value |
| --- | --- |
| Stages | 15 |
| Exercises per stage | 16 |
| Total exercises | 240 |
| Total words | 3,382 |
| Total characters | 18,764 |
| Unique normalized sentences | 348 / 348 |

The stages progress from home-row anchors through the full alphabet, common phrases, capitalisation, punctuation, numbers, symbols, sentences, paragraphs, practical text, advanced mixed formats, and longer passages.

Each exercise declares:

- a title and a stated practice objective
- the text to type, with counts derived from that text
- skill tags, a content type, and a difficulty derived from the stage
- a review date and `Proprietary` licence metadata
- an estimated duration that assumes 30 WPM and is labelled as a planning hint

Content is validated for unique IDs, slugs, titles, normalized text, and sentences, plus near-duplicate word sets (Jaccard ≥ 0.90). The validator is a deterministic authoring check, not a plagiarism scan.

## How progress works

Progress is stored in `localStorage` under the versioned key `typeflow.progress.v1` and validated with Zod when read. At most 500 session records are kept.

- A stage passes when at least 5 **distinct** exercises are completed with ≥ 95% final-text accuracy and ≥ 90% keystroke accuracy.
- Mastery is shown at 10 distinct exercises with ≥ 98% / ≥ 95%.
- Only `curriculum` sessions with the status `completed` can unlock stages.
- Free practice and custom-text sessions are saved and included in overall activity statistics, but they never unlock a stage.
- Timed-out sessions are saved for history but do not unlock a stage.

The dashboard can export progress as JSON, import a previous export, reset the journey while keeping preferences, and delete all local data.

## Measurement definitions

All metrics come from `src/lib/typing/metrics.ts` and are used by the live display, the result dialog, and stored records.

- **Entry event**: a grapheme inserted into the input and compared with the target. Backspace and Delete are not entry events.
- **Gross WPM**: `(entry events / 5) / elapsed minutes`.
- **Net WPM**: `(correct entry events / 5) / elapsed minutes`.
- **Keystroke accuracy**: `correct entry events / all entry events`, as a percentage. Correcting a character does not erase the original mistake.
- **Final-text accuracy**: correct positions in the final input / target length. Unfinished text counts against this figure.
- **Corrected mistakes**: wrong entry events at positions that are correct in the final text.
- **Uncorrected mistakes**: wrong entry events at positions that are still wrong in the final text.

The timer uses `performance.now()` and starts on the first inserted character. A countdown session finishes once with `time_expired`; completing the target finishes once with `completed`. Elapsed time is capped at the countdown limit so late callbacks cannot inflate measured duration.

Text is segmented into Unicode grapheme clusters. IME composition is handled with composition events, paste, cut, and drop are blocked, and strict mode blocks Backspace and Delete.

## Privacy and storage

This build stores two keys in browser `localStorage`:

- `typeflow.progress.v1` — session results and typing preferences
- `typeflow.theme.v1` — `light`, `dark`, or `system`

It sets no HTTP cookies and loads no third-party scripts, fonts, images, analytics, or advertising frames. See `/privacy` and `/cookies` in the app for the complete description.

`next.config.ts` adds a Content Security Policy that permits only same-origin code (with the inline allowances Next.js requires), plus `nosniff`, `X-Frame-Options: DENY`, a referrer policy, and a restrictive permissions policy. There is no build-error suppression.

## Project structure

```
src/
  app/                  routes (home, learn, practice, custom, library, info pages)
  components/           typing engine, dashboard, library, practice wrappers, UI primitives
  content/
    stages/             hand-authored exercises, one file per stage
    curriculum.ts       stage definitions and thresholds
    catalog.ts          built catalog, totals, lookup helpers
    validate.ts         schema, duplicate, and near-duplicate checks
  lib/
    typing/             segmentation, metrics, session state, timer, audio
    progress/           Zod schema, storage, statistics, React hook
e2e/                    Playwright tests
scripts/                content validation and report generation
```

## Honest limitations

- The metrics are practice measurements. They are not certifications, professional assessments, or guarantees of employment.
- Stage labels ("Passed", "Mastery") describe this app's own thresholds only.
- Sentence uniqueness checks cannot detect paraphrases that use different words.
- The end-to-end suite runs in Chromium only. Firefox and WebKit are not exercised in this repository.
- Abandoned attempts are not stored; only completed and timed-out sessions create records.
- Manual screen-reader testing, real IME hardware testing, and formal WCAG audits were not performed; the UI was built to WCAG 2.2 AA expectations with keyboard focus, labels, contrast tokens, reduced-motion handling, and no colour-only status cues, but that is not the same as an audit.
- The visualisations on the dashboard use only stored session data. Empty states are shown until real sessions exist.

See `AUDIT_REPORT.md`, `CHALLENGE_VALIDATION_REPORT.md`, and `TEST_REPORT.md` for the audit findings, content checks, and test evidence.
