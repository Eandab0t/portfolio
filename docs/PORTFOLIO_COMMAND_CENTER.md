# Portfolio Command Center

Last verified: 2026-12-31 (Guatemala time)

## Authority

- Repository: [Eandab0t/portfolio](https://github.com/Eandab0t/portfolio)
- Production branch: `main` at `393b2ce4cb79a9a32090750c03f6c62517d16837`; GitHub Pages is live.
- Active candidate: draft PR [#1](https://github.com/Eandab0t/portfolio/pull/1), `feat/portfolio-server-layout`.
- Do not merge or deploy the candidate until the release gates below are met and Eandab0t approves.
- ChatGPT Project conversation history could not be inspected in the cloud browser because ChatGPT was signed out. No portfolio-specific agent assignment was verified. DeepSeek access was not found among available integrations or browser tabs.

## Task register

| ID | Priority | Owner / branch | Status | Evidence / acceptance |
|---|---|---|---|---|
| PC-01 | P0 | Command center | Partial | Repo and PR identified. ChatGPT Project history remains inaccessible; do not infer other chats' status. |
| PC-02 | P0 | Codex review / `feat/portfolio-server-layout` | In progress | Fixed same-server navigation collection bug in `assets/js/app-ui.js`; commit `cca6b2d`. Routing unit test and JS syntax checks pass locally. Await GitHub browser workflow #4. |
| PC-03 | P0 | PR #1 | In progress | Dedicated EanXP, Blurry Verify Bot, and ProxiChat server layouts and scoped commands exist. Full browser/mobile evidence is required before merge. |
| PC-04 | P1 | Codex review | Partial | Blurry's Java PvP ownership is corrected in the candidate. Remaining project claims and links need repository evidence. |
| PC-05 | P1 | Codex review | Not started | Measure desktop/mobile loading and Core Web Vitals; report measured values separately from targets. |
| PC-06 | P1 | Codex review | Not started | Review keyboard/touch/accessibility, security, dependency and licensing claims. Font source/provenance still needs verification. |
| PC-07 | P0 | Eandab0t approval | Blocked | Prepare release candidate and rollback steps after checks pass. Production merge/deploy needs explicit approval. |

## Current evidence

- PR #1 is draft/open, base `main`, head `feat/portfolio-server-layout`, 13 files changed.
- Three earlier `Portfolio browser checks` runs failed at same-server navigation; logs show timeout in the route assertion.
- Root cause found: `renderAll()` used single-element `$` instead of collection `$$` before `.forEach()`.
- Fix commit: `cca6b2dba0dbb87ff62bc0f3472e48703bfb6abe`.
- Local checks on the candidate snapshot: `node tests/portfolio-routing.test.js` passed; `node --check` passed for every `assets/js/*.js` file.
- GitHub Actions run #4 was in progress when recorded. Its result is the next required checkpoint.
- Production site was observed on the existing `main` experience; no candidate deployment was made.
- Release readiness: 0 of 7 release gates cleared. A gate counts only after reproducible evidence passes.

## Gates before release

1. CI passes on the candidate, including all three viewport cases.
2. Verify dedicated server navigation and command isolation in the rendered candidate.
3. Complete mobile/touch and keyboard accessibility review.
4. Check project ownership, contribution wording, links, status and evidence.
5. Record measured performance and console/network errors.
6. Finish security, dependency and asset-license review.
7. Prepare rollback instructions; obtain Eandab0t's explicit merge/deploy approval.

## Next action

Read workflow run #4. If it passes, inspect the run's uploaded screenshots and continue candidate visual/accessibility review. If it fails, use the exact failing step and logs to make the smallest candidate-branch fix.