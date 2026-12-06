# Agentic review example

Review target: local static portfolio, 6 December 2026. Reviewer: Codex self-review, no independent agent claimed.

Review prompt to execute and preserve: "Review dist/ against FR-01 to FR-10 and NFR-01 to NFR-08, privacy, security, accessibility and maintainability. Give evidence and reproducible checks. Separate confirmed issues from optional ideas. Do not invent test results."



This is an AI self-review example with locally verified outcomes, not an independently spawned agent audit. The review prompt and disposition ledger are in docs/review.md. To satisfy the teacher's exact evidence requirement, run a separate review exchange, save its complete response, and personally verify every important finding. The records below show the required categories without inventing a separate reviewer conversation.

| Review item | Suggestion | Disposition and reasoning | Evidence |
| --- | --- | --- | --- |
| RV-01 | Preserve essential layout when the Tailwind CDN is unavailable. | Accepted: authored local CSS covers all critical layout; remote utilities are optional. | TC-15 passes in Edge/Chrome. |
| RV-02 | Avoid visible language controls that cannot work without JS/dictionaries. | Accepted: hidden fieldset is revealed only after dictionaries load. | TC-16 confirms no inert switcher in fallback. |
| RV-03 | Prevent storage restrictions from crashing initialization. | Accepted: wrap storage reads/writes, allowlist locale values and default to en. | TC-12/13/14 pass. |
| RV-04 | Remove all localStorage because any preference violates privacy. | Corrected: one non-sensitive locale value is disclosed; optional storage failure is tolerated. No claim of jurisdiction-specific legal compliance is made. | app.js writes only portfolio-language; privacy note explains it. |
| RV-05 | Add a client-side login to protect private photos. | Rejected: a static password screen cannot enforce access control; private photos/auth are excluded. | No private media or login exists; scope/threat model document exclusion. |

Review checklist: verify all FR/NFR/AC coverage; inspect every public factual statement; check complete and consistent kk/ru/en keys; inspect accessible names, contrast, keyboard and zoom; search source/history for secrets; inspect dependency URLs/license/version; verify textContent and allowlists; reproduce failure handling; check upload boundary; record real tests/defects; preserve prompts and complete responses; confirm release hash and evidence match the hosted files.

