# Portfolio Command Center

Last verified: 2026-12-31 (Guatemala time)

## Authority

- Repository: [Eandab0t/portfolio](https://github.com/Eandab0t/portfolio)
- Production: `main` at `393b2ce4cb79a9a32090750c03f6c62517d16837`; GitHub Pages is live.
- Candidate: draft PR [#1](https://github.com/Eandab0t/portfolio/pull/1), branch `feat/portfolio-server-layout`, head `65e1d93c13c7b3e63062652bcfa52fc872a6e1a5`.
- Do not merge or deploy the candidate until release gates are met and Eandab0t approves.
- ChatGPT Project history could not be inspected because the cloud browser was signed out. No portfolio-specific agent assignment was verified. DeepSeek access was not found among available integrations or browser tabs.

## Task register

| ID | Priority | Owner / branch | Status | Evidence / acceptance |
|---|---|---|---|---|
| PC-01 | P0 | Command center | Partial | Repo and PR identified. Project history remains inaccessible; no other chat's status is inferred. |
| PC-02 | P0 | Candidate branch | Complete | Fixed same-server route refresh bug in `assets/js/app-ui.js`; local routing test and JS syntax checks pass. GitHub Actions run #4 passed on the fix commit. |
| PC-03 | P0 | PR #1 | Partial | Browser checks cover welcome, EanXP, Blockyard, voice, and project routes at desktop, mobile, and landscape sizes. Screenshots reviewed for desktop/mobile welcome; broader visual review remains. |
| PC-04 | P1 | Candidate review | Partial | Blurry's Java PvP ownership is corrected. Verify remaining project claims, links and statuses against project evidence. |
| PC-05 | P1 | Candidate review | Not started | Measure loading and Core Web Vitals; report measured values separately from targets. |
| PC-06 | P1 | Candidate review | Partial | Browser suite checks page errors and keyboard Escape/Tab on the voice dialog. Broader accessibility, security, dependency and asset-license review remains; font provenance needs verification. |
| PC-07 | P0 | Eandab0t approval | Blocked | Prepare final release and rollback steps after remaining checks. Production merge/deploy requires explicit approval. |

## Current evidence

- PR #1 is open and draft, based on `main`; it changes 14 files.
- Three earlier browser workflow runs failed on same-server route navigation. The cause was `renderAll()` calling `.forEach()` on the single-element `$` query helper.
- Fix commit `cca6b2dba0dbb87ff62bc0f3472e48703bfb6abe` uses the collection helper. Local `node tests/portfolio-routing.test.js` and syntax checks for all `assets/js/*.js` passed.
- GitHub Actions browser workflow #4 passed on the fix commit, at desktop 1440×900, mobile 390×844, and landscape 932×430. It exercised welcome, EanXP, Blockyard, voice, and project routes, including bot-command isolation, demo interactions, modal keyboard behavior, layout bounds and page-error checks.
- Reviewed desktop and mobile welcome screenshots from the workflow artifact. Both show the intended chat interface; the mobile view keeps the message composer visible and wraps the intro/actions within the viewport.
- The workflow verifies interaction and layout behavior; it does not provide LCP, INP, CLS, frame-rate or memory measurements.
- Production remains the existing `main` experience. No merge or production deployment was made.
- Release readiness: 2 of 7 gates cleared (candidate CI and tested route/interaction behavior). This is a gate count, not a claim that the portfolio is 29% complete.

## Gates before release

1. Candidate CI passes, including all viewport cases. **Cleared.**
2. Dedicated server navigation and command isolation work in the rendered candidate. **Cleared by browser checks.**
3. Complete manual mobile/touch and keyboard accessibility review.
4. Verify project ownership, contribution wording, links, status and supporting evidence.
5. Record measured performance and console/network findings.
6. Finish security, dependency and asset-license review.
7. Prepare rollback instructions and obtain Eandab0t's explicit merge/deploy approval.

## Next action

Continue review of candidate screenshots and project claims, then close the remaining release gates. Keep the production site unchanged until explicit approval.
