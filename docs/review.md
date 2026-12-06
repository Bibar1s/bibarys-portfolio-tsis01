# In-process AI code review

Review target: local static portfolio, 6 December 2026. Reviewer: Codex self-review, no independent agent claimed.

Review brief derived from T7 (not counted as a separate exchange): "Review dist/ against FR-01 to FR-10 and NFR-01 to NFR-08, privacy, security, accessibility and maintainability. Give evidence and reproducible checks. Separate confirmed issues from optional ideas. Do not invent test results."



This is an in-process AI self-review with verified code/test evidence, not an independently spawned reviewer conversation. The review brief is derived from the user's T7 request. The disposition ledger records retained safeguards, an actual corrected AI-generated test assumption and a rejected animation option. Six visible exchanges are preserved separately. The student must personally verify important findings.

| Review item | Suggestion | Disposition and reasoning | Evidence |
| --- | --- | --- | --- |
| RV-01 | Preserve essential layout when the Tailwind CDN is unavailable. | Accepted: authored local CSS covers all critical layout; remote utilities are optional. | TC-15 passes in Edge/Chrome. |
| RV-02 | Avoid visible language controls that cannot work without JS/dictionaries. | Accepted: hidden fieldset is revealed only after dictionaries load. | TC-16 confirms no inert switcher in fallback. |
| RV-03 | Prevent storage restrictions from crashing initialization. | Accepted: wrap storage reads/writes, allowlist locale values and default to en. | TC-12/13/14 pass. |
| RV-04 | Expect all running animations to stop immediately when a test changes the reduced-motion preference. | Corrected: media-query change events are asynchronous; the test now waits up to one second for cancellation before asserting. | TC-26 and design-refresh-chrome-motion-timing.json preserve failure and correction. |
| RV-05 | Add a custom cursor and inertial scrolling as optional animation enhancements. | Rejected during the in-process review: retain native cursor/scrolling for predictable keyboard and touch behavior; optional card lighting supplies feedback. This is a reviewed design alternative, not a quoted external reviewer finding. | E-02 design brief, motion.js and TC-10/19. |
| RV-06 | Include the visible ZB. wordmark text in its accessible name. | Accepted and fixed after axe-core found label-content-name-mismatch. | accessibility-initial-failure.json and six corrected scans in accessibility-results.json. |

Review checklist: verify all FR/NFR/AC coverage; inspect every public factual statement; check complete and consistent kk/ru/en keys; inspect accessible names, contrast, keyboard and zoom; search source/history for secrets; inspect dependency URLs/license/version; verify textContent and allowlists; reproduce failure handling; check upload boundary; record real tests/defects; preserve prompts and complete responses; confirm release hash and evidence match the hosted files.

