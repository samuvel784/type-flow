# Test report

Date: 30 November 2026
Environment: Windows, Node.js 26.13.1, npm 11.20.0, Next.js 16.4.6, React 19.3.1, TypeScript 6.0.3, Vitest 5.1.2, Playwright 1.65.1 (Chromium 159).

## Results

| Command | Result | Notes |
| --- | --- | --- |
| `npm run lint` | Pass | ESLint 9 with `eslint-config-next` flat config; 0 errors, 0 warnings. |
| `npm run typecheck` | Pass | `tsc --noEmit`, no diagnostics. |
| `npm test` | Pass | Vitest: 6 test files, 47 tests. |
| `npm run test:e2e` | Pass | Playwright: 10 tests in Chromium, 34.3s. |
| `npm run build` | Pass | Next.js production build; 257 pages generated, including 240 per-exercise SSG routes. |
| `npm run validate:content` | Pass | 240 challenges, 15 stages, 3,382 words, 18,764 characters, 348/348 unique sentences, 0 near-duplicate pairs, 0 issues. |
| `npm run report:content` | Pass | Regenerated `CHALLENGE_VALIDATION_REPORT.md` from the catalog. |
| `npm audit` | Pass | 0 known vulnerabilities. |
| `npm ci --dry-run` | Pass | `package.json` and `package-lock.json` are in sync. |

## Unit and integration tests (Vitest)

6 files, 47 tests:

- `src/lib/typing/__tests__/metrics.test.ts` — gross/net WPM, zero and empty handling, keystroke vs final-text accuracy, case sensitivity, duration-weighted averages.
- `src/lib/typing/__tests__/session.test.ts` — first-entry timer start, entry counting, corrected/uncorrected mistakes, strict-mode deletion blocking, exactly-once completion at target length, input overflow blocking, grapheme segmentation (emoji), case-insensitive comparison, result metadata and status, **all 240 challenge texts completing at 100%**, CRLF/Unicode target normalization.
- `src/lib/progress/__tests__/stats.test.ts` — distinct-exercise unlocking, duplicate-attempt handling, exclusion of free/custom/timed-out sessions, dual accuracy thresholds, mastery, duration-weighted statistics, streak boundaries, recent-session ordering, empty 14-day activity.
- `src/lib/progress/__tests__/storage.test.ts` — storage availability, validated round-trip, invalid JSON/schema fallback, duplicate-id handling, invalid-record rejection, export/import, deletion preserving theme, theme validation.
- `src/content/__tests__/content.test.ts` — 240 challenges, 15 stages, 16 per stage, schema validity, unique text/sentence/slug/id/title, derived totals, reviewed date and licence, sentence splitting, comparison normalization.
- `src/components/__tests__/TypingEngine.test.tsx` — completion result shape, backspace correction display, strict-mode key blocking, paste blocking.

## End-to-end tests (Playwright, Chromium)

10 tests in `e2e/app.spec.ts`:

1. Home page shows the real curriculum counts.
2. Learning dashboard shows honest empty states before any session.
3. Stages beyond the unlocked one show a Locked state.
4. Unknown routes render the 404 page.
5. Privacy page discloses both localStorage keys.
6. The first curriculum exercise completes and reports 100% final-text accuracy.
7. A completed exercise is stored and appears on the dashboard.
8. Strict mode blocks a real Backspace keypress.
9. Free practice renders independently of curriculum unlocking.
10. Theme choice persists across a reload via `typeflow.theme.v1`.

The Playwright config starts `next dev` on port 3100 and uses `localhost` (not `127.0.0.1`) because Next.js 16 blocks cross-origin development resources from the latter by default. Playwright runs serially (`workers: 1`) because the shared development server compiles routes on demand; concurrent compile contention caused flaky runs in practice.

### Issues found during testing and fixed

- The development server did not hydrate pages loaded via `127.0.0.1`; tests were switched to `localhost`.
- A results record produced by an instant automated fill could exceed an arbitrary 10,000 WPM schema ceiling and be silently rejected by storage. The ceiling was removed, and the storage test now types with per-key delay.

## Not run

These were not executed and are not claimed as passing:

- Firefox and WebKit Playwright projects (no browsers installed/configured).
- Automated axe or Lighthouse accessibility audits.
- Manual screen-reader testing (NVDA, JAWS, VoiceOver).
- Physical IME hardware testing; IME handling is implemented and unit-level composition logic exists, but no hardware device test was performed.
- Cross-device or cross-browser localStorage migration tests.
- Load or performance testing beyond the production build completing.
- Any CI pipeline; commands were run locally.

## How to reproduce

```bash
npm install
npm run lint
npm run typecheck
npm test
npx playwright install chromium
npm run test:e2e
npm run build
npm run validate:content
```
