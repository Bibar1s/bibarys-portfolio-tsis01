# Repository instructions

Build an original student portfolio for Zhaksylyk Bibarys using static HTML5, Tailwind CDN, local CSS and vanilla JavaScript. Deploy only dist/ to free InfinityFree hosting. Do not purchase anything.

## Map
- dist/index.html: semantic English fallback and page structure.
- dist/assets/locales.js: complete English, Kazakh and Russian text.
- dist/assets/app.js: language switching and optional local storage.
- dist/assets/motion.js: optional short reveals, pointer lighting and scroll navigation; respect reduced motion and keep content visible without scripts.
- dist/assets/styles.css: responsive layout and CDN-independent styling.
- docs/: requirements, design, review and editable PlantUML.
- tests/: reproducible checks; evidence/: observed results.

## Commands
- node scripts/serve.cjs
- node --check dist/assets/app.js
- node --check dist/assets/locales.js
- node tests/verify.cjs (requires Playwright and its Chromium; see README)

## Conventions and acceptance
Keep all documentation and code identifiers in English. Locale values must contain authentic kk/ru/en translations. Use textContent, not innerHTML. Every translation key must exist in all locales. Preserve English HTML as a no-JavaScript fallback. Keep controls keyboard usable, focused visibly, and at least 44px tall. Never invent personal claims, projects, awards, supervision, tests or launch evidence. Preserve raw AI records with dates. No student ID in page content, no private images, grades, documents, secrets, accounts, analytics or forms. No client-side authentication. Review every code change against FR/NFR/AC identifiers. Test actual changes before committing.
