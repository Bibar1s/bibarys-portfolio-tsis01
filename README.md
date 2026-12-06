# Zhaksylyk Bibarys - personal portfolio

Original static TSIS #01 portfolio for an Information Systems student at KBTU. Public content includes supplied education, interests, general olympiad achievements, six completed subjects and a Java backend career goal. No private photos, accounts, forms, analytics or backend are included.

## Run locally

Requirements: Node.js 18+ for the optional preview/test tooling. Hosting requires no Node.js.

```sh
node scripts/serve.cjs
# Open http://127.0.0.1:4173
```

You can also open dist/index.html directly. English fallback works without JavaScript; switching kk/ru/en requires JavaScript. Local CSS preserves all essential layout if Tailwind CDN is unavailable.

## Test

```sh
node --check dist/assets/app.js
node --check dist/assets/locales.js
# Install QA dependencies only on your workstation, not on InfinityFree:
npm install --no-save playwright
# Uses installed Microsoft Edge by default; for Chrome set BROWSER_CHANNEL=chrome.
node tests/verify.cjs
```

Start the preview server in another terminal first. If Edge is not installed, install/use an appropriate Playwright browser and adapt the launch option. Do not upload node_modules. Tests write browser-versioned results and two screenshots under evidence/. Existing JSON records document 23 local passes in each of Edge and Chrome. These are Chromium-family browsers; this is not Firefox/Safari, physical-device, human or hosted-site evidence.

## Repository map and implementation

dist/index.html supplies semantic full English fallback. assets/locales.js contains all kk/ru/en text. assets/app.js changes textContent, accessible labels, document language, title and description; it allowlists saved values and catches storage failures. assets/motion.js supplies optional short reveals, active navigation, reading progress and pointer lighting, with reduced-motion support and visible content when it fails. assets/styles.css provides the original charcoal/lime responsive styling. docs/uml contains editable PlantUML. scripts/serve.cjs is a local preview server, not a production backend. tests/verify.cjs is the QA runner. AGENTS.md provides contributor instructions.

## AI workflow and ownership

Built with Codex assistance on 6 December 2026. Product model version was not reliably visible and is not guessed. Requirements, facts, privacy boundaries and the file map were supplied as context. Generated content and code were inspected, tested in installed Edge/Chrome and revised for graceful failure, privacy and maintainability. AI assistance is disclosed; the student must understand every submitted line and personally verify facts, translations and important review findings. See docs/ai-workflow.md and docs/review.md. Suggested prompts do not count as completed exchanges; the six-exchange requirement remains open until raw records are preserved.

## Deploy

Create free InfinityFree hosting and an available free subdomain. Upload only the CONTENTS of dist/ into the selected domain's htdocs. Do not upload docs, tests, evidence, .git or account details. Use HTTPS and repeat all release checks on the public URL. Free subdomains currently use provider-wide certificates; see official documentation. Full steps and limitations are in docs/report.md T8.

## Evidence and current limitations

InfinityFree hosting and website deployment remain pending. This public repository publishes the source and draft engineering artifacts; see PUBLICATION.md for evidence and privacy boundaries. Contact links use the supplied GitHub/LinkedIn profiles; manual destination review is still needed. Specific olympiad results, formal extracurricular participation, study year and the official school name remain unconfirmed. The portfolio lists outside-course interests and makes no club-membership claim. All translations need fluent human review. WCAG 2.1 AA is a target, not certified conformance. Human testing, supervision checkpoints, hosted HTTPS/performance checks and a final 400-600 word personal reflection remain pending.

Tailwind browser CDN 4.1.18 is the requested classroom stack. Tailwind documents this runtime CDN as development-only; it adds third-party JavaScript and compilation overhead. Local CSS is the robust fallback. Consider compiled local Tailwind CSS for a later production release after agreeing the stack change.

## Git and release

Privacy-filtered publication checkout prepared for https://github.com/Bibar1s/bibarys-portfolio-tsis01. Original local history is retained privately; see PUBLICATION.md. Create an empty GitHub repository after privacy review, then run:

```sh
git remote add origin https://github.com/Bibar1s/YOUR-REPOSITORY.git
git push -u origin main
# Only after final hosted validation and evidence:
git tag -a v1.0.0 -m "Validated portfolio release"
git push origin main --tags
git rev-parse HEAD
```

Replace YOUR-REPOSITORY with the real repository name. Configure your own GitHub no-reply email for future commits. Existing generated commits use an explicitly non-deliverable example.invalid email to avoid inventing private account details. No personal credentials belong in commit messages, URLs, source, transcripts or screenshots.

## Licenses

No third-party site template is used. The SVG mark and local styles are original AI-assisted project assets. No photographs, certificates, institutional logos or icon packs are distributed. Tailwind dependency license is MIT; see THIRD_PARTY_NOTICES.md. No open-source license is assigned to the student's personal content or original project code without their choice. Public visibility does not itself grant unrestricted reuse.

## Ready diagrams and reports

See docs/diagrams/UML-Diagrams.pdf for all three rendered diagrams, and docs/diagrams/ for PNG/SVG/PlantUML files. reports/ contains the privacy-filtered report and AI-evidence drafts. dist/ is the only hosting upload directory.
