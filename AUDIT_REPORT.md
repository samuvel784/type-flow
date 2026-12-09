# Audit report

Date: 30 November 2026
Scope: the TypeFlow Next.js application in this repository, including content, typing engine, progress storage, UI, and configuration.

## Method

1. Read every route, component, library, and data file in `src/`, plus `package.json`, `next.config.ts`, `tsconfig.json`, and the previous static export data.
2. Ran the previous content set through duplicate and sentence-level analysis.
3. Traced each advertised feature and number to an implementation before keeping it.
4. Rebuilt the typing engine, content system, progress layer, and pages. Re-ran type checking, linting, unit/integration tests, end-to-end tests, content validation, and a production build.

## Findings and resolutions

### Critical

| # | Finding | Resolution |
| --- | --- | --- |
| C1 | The previous challenge set contained 1,000 records but only 999 unique texts, a duplicated record (#61 / #111), and only 50 unique sentences across the whole set. Long entries reached 5,906 characters and several were repeated paragraphs rather than curriculum exercises. | Replaced the set with 240 hand-authored exercises (15 stages × 16). Validation now checks normalized full text, sentence reuse, title/slug/id collisions, and near-duplicate word sets. |
| C2 | Advertised features (certificates, rankings, testimonials, achievements, large claims) were not implemented, and some figures were presented as if real. | Removed every unimplemented claim and all sample statistics. Empty states state that no data exists. The curriculum size shown on the home page is computed from the catalog. |
| C3 | Third-party scripts included AdSense and a development overlay, and the contact/donate pages used `window.parent.postMessage(..., "*")`. | Removed both scripts, the overlay, the extra directory, and all wildcard `postMessage` usage. The contact page links to a portfolio and an email address; the app itself still sends nothing, and no payment flow exists. |
| C4 | `next.config` allowed wildcard remote image hosts and suppressed build errors. | Removed remote image patterns and error suppression. Only same-origin assets are used. Added a same-origin CSP, `nosniff`, `X-Frame-Options: DENY`, a referrer policy, and a permissions policy. |
| C5 | Metric calculation was not a single shared system, and duration could be derived from wall-clock callbacks. | Added `src/lib/typing/metrics.ts` and `session.ts` as the only calculation path. Added a monotonic `performance.now()` timer, an exactly-once completion guard, explicit `completed` / `time_expired` statuses, and a duration cap at the countdown limit. |

### High

| # | Finding | Resolution |
| --- | --- | --- |
| H1 | Uniqueness and drill intent were not validated, and metadata was hard-coded or implied. | Challenges declare a title, objective, skill tags, and content type. IDs, slugs, counts, difficulty, and estimated duration are derived from the text and stage. A validator fails on duplicates, bad formatting, and schema errors. |
| H2 | Stage unlocking was not tied to genuine completed work. | Unlocking uses only `curriculum` sessions with status `completed` that meet published final-text and keystroke accuracy thresholds, on 5 distinct exercises per stage. Free and custom sessions never unlock stages. Timed-out sessions are stored but do not unlock. |
| H3 | No privacy-respecting data controls existed. | Progress is versioned and Zod-validated in `localStorage`. The dashboard can export, import, reset the journey, reset preferences, and delete all local data. |
| H4 | Backspace/strict mode and punctuation/case handling were inconsistent. | Backspace works by default; strict mode blocks Backspace and Delete at the input level. Keystroke accuracy still counts corrected mistakes. Case sensitivity is configurable and stored with each result. |
| H5 | Clipboard and IME behaviour could corrupt a session. | Paste, cut, and drop are blocked. Composition events are handled with a draft value so IME text is not counted mid-composition. |
| H6 | Over 80 unused dependencies, dead components, a Python generator, a second lockfile, and generated data shipped with the app. | Removed unused packages, dead components, `public/data`, `generate_challenges.py`, `bun.lock`, and generated data. Kept only the UI primitives that are used. |

### Medium

| # | Finding | Resolution |
| --- | --- | --- |
| M1 | Theme handling could flash or disagree with the stored choice. | Added an inline pre-hydration theme script and a provider that reads/writes `typeflow.theme.v1`. Verified persistence in an end-to-end test. |
| M2 | Empty states and figures could imply history that did not exist. | Dashboard statistics, streaks, activity, and recent sessions are derived only from stored sessions. Zero-state copy is shown before the first session. |
| M3 | Several pages used dead imports and old marketing layout. | Rewrote all routes: home, learn, challenges, practice, per-exercise pages, custom, help, about, instructions, privacy, cookies, terms, contact, donate, 404, and error boundaries. |
| M4 | Test and quality tooling was absent. | Added Vitest (47 tests across 6 files), Playwright (10 Chromium tests), ESLint flat config, and a content validation CLI and report generator. |
| M5 | A silent storage rejection could follow an extreme result (for example, an automated instant fill producing an implausibly high WPM). | Removed the arbitrary 10,000 WPM schema ceiling so computed results are not discarded. The UI still reports raw arithmetic, and end-to-end tests type with realistic delays. |

## Verification evidence

| Check | Result |
| --- | --- |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed with 0 errors and 0 warnings |
| `npm test` | 6 files, 47 tests passed |
| `npm run test:e2e` | 10 tests passed in Chromium |
| `npm run build` | Passed; 257 static/SSG pages generated |
| `npm run validate:content` | 240 challenges, 348/348 unique sentences, 0 near-duplicate pairs, 0 issues |
| `npm audit` | Passed; 0 known vulnerabilities |
| `npm ci --dry-run` | Passed; lockfile and `package.json` are in sync |

## Residual risks and honest limits

- Progress is per-browser. Clearing site data, using another browser, or losing the device loses history unless it was exported.
- The schema is versioned, but there is no migration from a hypothetical future version; an unrecognised schema resets to empty rather than migrating. This is deliberate for now but should be revisited before the format changes.
- The validator catches duplicated and heavily overlapping text, not paraphrased plagiarism against external sources.
- Automated accessibility checks, manual screen-reader testing, and real IME hardware testing were not part of this audit. The UI targets WCAG 2.2 AA patterns, but no formal conformance claim is made.
- End-to-end coverage is Chromium-only.
- The session state model defines an `abandoned` status, but abandonment is not persisted. Only completed and timed-out attempts are written to storage; restarting an attempt discards it. This avoids recording half-finished sessions as practice history, but it does mean abandonment is not available in the export.
- There is no backend, so there is no server-side rate limiting, account recovery, or multi-device sync. That is a scope decision, not a hidden feature.
