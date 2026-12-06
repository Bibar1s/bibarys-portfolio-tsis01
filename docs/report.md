# Software Engineering TSIS #01

Zhaksylyk Bibarys | KBTU | Information Systems | Prepared 6 December 2026

Status: portfolio published on InfinityFree with recorded hosted browser and performance checks; assessment evidence is still incomplete. The public source repository is available at https://github.com/Bibar1s/bibarys-portfolio-tsis01. Live HTTPS website: https://24b031770.freedev.app/. Supervision, another-person testing, student evaluation of the preserved AI exchanges and the student-reviewed reflection remain to be completed. All personal claims are based on information supplied by the student. Review all translations personally before publishing. The website contains Kazakh, Russian and English; report prose and code identifiers are English.

## T1. Requirements baseline and Agile plan

### 1.1 Audience, goals and scope

Primary audience: the supervising teacher assessing traceable engineering work. Secondary audiences: classmates and prospective collaborators who want to understand the student's education, learning and career direction. Visitor goals: identify the author, read truthful learning evidence, choose a language, navigate on a phone, and find professional contact links. Owner goals: publish an original portfolio, learn to inspect AI-generated code, demonstrate accessible multilingual design, and explain trade-offs.

In scope: one public static page with introduction, education, previous school, six completed subjects, interests, broadly stated olympiad achievements, the portfolio as an inspectable software artifact, future plans, public professional links and privacy information. Three complete locales share stable section anchors. The technology list describes preferences, not verified mastery.

Constraints: HTML5, Tailwind CDN, local CSS and vanilla JavaScript; free InfinityFree hosting and a free subdomain; no purchases; no invented claims; no private identifiers, address, phone, grades, documents or private photos in public assets. Source and evidence stay outside htdocs. Deadline printed in the supplied assignment: 6 December 2026 at 23:59:59; confirm the teacher's intended deadline timezone. User timezone for this work is Asia/Qyzylorda.

Exclusions: authentication, private media, uploads, database, Java server deployment, contact form, tracking, commerce, claimed professional projects and extra languages. Spring technologies are a learning direction rather than this site's runtime stack. Specific olympiad names/results and formal extracurricular participation are unconfirmed; do not invent them. Study year and precise school name/location remain unconfirmed and are not published. User identifies programming level as intermediate to advanced; no public rating is asserted.

### 1.2 Functional requirements

| ID | Requirement | Priority | Acceptance |
| --- | --- | --- | --- |
| FR-01 | Present the supplied name and a short truthful introduction. | Must | AC-01 |
| FR-02 | Show KBTU, Information Systems and the supplied previous school name. | Must | AC-02 |
| FR-03 | List Web Programming, ADS, PP1, PP2, Web Dev and Databases; include the website itself as learning evidence without invented projects. | Must | AC-03 |
| FR-04 | Present interests and general olympiad achievements; describe outside-course interests without claiming unconfirmed club membership. | Must | AC-04 |
| FR-05 | Present the Java Backend Developer goal and preferred stack, clearly distinguished from professional experience. | Must | AC-05 |
| FR-06 | Switch all essential content, accessible labels, title and description among kk/ru/en; preserve section context and remember a supported selection where storage is available. | Must | AC-06, AC-07 |
| FR-07 | Provide working section navigation, skip link and back-to-top navigation. | Must | AC-08 |
| FR-08 | Provide the supplied GitHub and LinkedIn professional links without tracking query parameters. | Must | AC-09 |
| FR-09 | Explain browser language storage, hosting/CDN requests and external profile privacy. | Must | AC-10 |
| FR-10 | Keep English content available without JavaScript, and keep layout/navigation usable when the CDN or localStorage fails. | Should | AC-11 |

### 1.3 Non-functional requirements

| ID | Quality attribute and measurable target | Acceptance |
| --- | --- | --- |
| NFR-01 | Responsiveness: no horizontal document overflow at 320, 375, 768 and 1440 CSS pixels in all three languages; verify portrait and landscape manually. | AC-12 |
| NFR-02 | Usability: consistent navigation and page structure, visible current language, at least 44px-high primary controls; another person locates education, changes language and opens contact without assistance. | AC-13 |
| NFR-03 | Accessibility: target WCAG 2.1 AA; keyboard operation, visible focus, skip link, landmarks, correct lang, 4.5:1 ordinary-text contrast, 3:1 large-text/UI contrast, 200% resize, 320px reflow and text spacing. Conformance requires manual review, not just automated passes. | AC-14 |
| NFR-04 | Privacy: no prohibited personal details, private media, analytics, account data or submission documents in public files; the portfolio code stores only locale preference; the provider browser-check cookie is disclosed separately. | AC-10 |
| NFR-05 | Security: serve the release over valid HTTPS without mixed content; no secrets, untrusted HTML insertion, cosmetic login or unvalidated input paths. | AC-15 |
| NFR-06 | Performance: local public source/assets total below 100KB; hosted mobile Lighthouse performance at least 90 as an engineering target, measured with recorded conditions. Browser CDN overhead is measured separately and may require replacing CDN with generated CSS after teacher approval. | AC-16 |
| NFR-07 | Maintainability: separate text, styling and behavior, identical locale keys, clear README/AGENTS instructions, editable UML and meaningful Git history; no required build step for hosting. | AC-17 |
| NFR-08 | Dependability: tolerate storage/CDN failure and preserve a Git backup and release archive; final hosted tests must verify resource paths and provider behavior. | AC-11, AC-18 |

### 1.4 User stories, acceptance criteria and ID table

| Story | User story | Criterion and Given / When / Then | Requirement |
| --- | --- | --- | --- |
| US-01 | As a visitor, I want to identify the author and education quickly. | AC-01: Given the home page, when it opens, then the supplied name and truthful introduction are visible. AC-02: Given the education section, when I navigate there, then KBTU, Information Systems and Secondary School Lyceum are present. | FR-01, FR-02 |
| US-02 | As a teacher, I want concrete, accurately labelled learning evidence. | AC-03: Given Learning, when I read it, then all six supplied subjects and this implemented portfolio appear without grades or invented project claims. | FR-03 |
| US-03 | As a visitor, I want to understand interests and future direction. | AC-04: Given About, when I read it, then interests and only general olympiad information appear. AC-05: Given Direction, when I read it, then the Java goal and preferred technologies are labelled as a direction rather than professional experience. | FR-04, FR-05 |
| US-04 | As a kk/ru/en reader, I want to change language without losing my place. | AC-06: Given any section, when I activate each language, then essential text, labels, metadata and html.lang change and the same section hash remains. AC-07: Given a supported stored locale, when I reload, then it is restored; an unsupported value defaults to English. | FR-06 |
| US-05 | As a keyboard visitor, I want predictable navigation. | AC-08: Given the top of the page, when I use Tab and Enter, then I can skip to main, follow every section link and return to top with visible focus and no trap. | FR-07 |
| US-06 | As a collaborator, I want a privacy-conscious way to contact the author. | AC-09: Given Contact, when I select a profile link, then the intended HTTPS GitHub or LinkedIn profile opens. AC-10: Given the privacy note and public files, when I inspect them, then storage and third-party requests are disclosed and prohibited details are absent. | FR-08, FR-09, NFR-04 |
| US-07 | As a visitor on a restricted device, I want graceful failure. | AC-11: Given blocked storage or CDN, when the page loads and I switch language, then essential layout and content work; with JavaScript disabled, English content and navigation work. | FR-10, NFR-08 |
| US-08 | As a mobile or assistive-technology user, I want usable content. | AC-12: Given the four target widths and every locale, when the page renders, then the document does not overflow horizontally. AC-13: Given normal and mobile navigation, when another person attempts three tasks, then they complete them without assistance. AC-14: Given keyboard, screen reader, zoom and spacing checks, when tested, then applicable WCAG 2.1 AA criteria pass with recorded evidence. | NFR-01, NFR-02, NFR-03 |
| US-09 | As the owner, I want a safe, verifiable release. | AC-15: Given the hosted HTTPS URL and source, when inspected, then TLS is valid, mixed content and exposed secrets are absent. AC-16: Given the release and a hosted mobile performance run, when measured, then local assets meet the size budget and performance results meet the target or a defect is recorded. AC-17: Given the repository, when another developer reads it and runs checks, then structure, locale parity and reproducible commands are available. AC-18: Given a deployed release, when tested and archived, then every locale/navigation/asset/contact path works and the URL, commit, screenshots and backup are recorded. | NFR-05 to NFR-08 |

ID convention: FR identifies behavior; NFR identifies quality; US identifies a user goal; AC is a stable acceptance criterion; BL is a backlog item; TC is a test; CP is a supervision checkpoint; DEC is a design decision; RV is a review item. Never renumber old IDs to conceal a requirement change.

### 1.5 Prioritized backlog and two iterations

| Backlog | Priority | Deliverable | Iteration | Depends on | Estimate |
| --- | --- | --- | --- | --- | --- |
| BL-01 | Must | Baseline, stories, risk register and content decisions (T1/T2). | 1 | Student facts | 2 points |
| BL-02 | Must | Sitemap, two wireframes, architecture and editable UML (T3). | 1 | BL-01 | 2 points |
| BL-03 | Must | Semantic English prototype, original visual design, education/learning/direction. | 1 | BL-02 | 3 points |
| BL-04 | Must | Real professional links, privacy note, truthful content review. | 1 | BL-01 | 1 point |
| BL-05 | Must | Complete kk/ru/en dictionaries, metadata and switcher (T5). | 2 | BL-03 | 3 points |
| BL-06 | Must | Responsive, accessibility and graceful-failure improvements. | 2 | BL-05 | 3 points |
| BL-07 | Must | At least 12 executed tests, traceability, human testing and review (T6/T7). | 2 | BL-06 | 3 points |
| BL-08 | Must | InfinityFree free subdomain, HTTPS launch tests, tag and evidence (T8). | 2 | BL-07 | 2 points |
| BL-09 | Must | Six real AI exchanges and student-reviewed 400-600 word personal reflection. | Both | Preserved raw outputs | 2 points |
| BL-10 | Could | A verified future backend project with a safe public repository link. | Future | Real completed work | Unestimated |

Iteration 1 goal: make facts, scope, design and a readable English baseline reviewable. Exit: CP-01 requirements and CP-02 design reviewed; CP-03 local prototype ready. Iteration 2 goal: complete locales, verify quality, review and launch. Exit: CP-04 quality evidence and CP-05 hosted demonstration. Points are planning estimates, not completed work hours. The generated baseline already integrates the three languages; Git history must not be presented as proof that two teacher-supervised iterations occurred. Execute the remaining review cycle as a real iteration and record changes.

Definition of ready: facts/source and acceptance criterion known; dependencies resolved; privacy classification assigned. Definition of done: acceptance tests pass, human review recorded, translations checked, security/accessibility issues resolved or honestly documented, source committed, hosted release tested and evidence archived. The site is launched and source artifacts are archived, but the assignment definition of done remains open because human/supervision evidence, student evaluation of preserved AI exchanges and the student-reviewed reflection are pending.

### 1.6 Risks and supervision change log

| Risk | Impact | Mitigation / owner |
| --- | --- | --- |
| Unverified claims or overly similar AI designs | Academic failure | Student checks all text, understands code, makes original choices and keeps exact AI evidence. |
| Public personal data or third-party photo exposure | Privacy harm | No photos/documents/private data; student audits all public assets and profile contents. |
| CDN outage, browser compiler overhead or dependency compromise | Availability, performance, security | Pin version, keep complete local CSS, record CDN limitation; consider generated CSS later. |
| Incorrect Kazakh/Russian terminology | Incomplete requirement | Student and a fluent reviewer proofread every locale, including metadata. |
| Free subdomain unavailable or DNS/provider delay | Missed launch | Create free hosting early; choose another available free extension; no purchase. |
| Account compromise | Unauthorized edits | Unique password and provider-supported MFA; never put credentials in repo/evidence. |

| Checkpoint | Required discussion | Date / teacher feedback / change / affected IDs / approval |
| --- | --- | --- |
| CP-01 | Scope, facts, public/private content, stories, backlog | PENDING - enter actual feedback and changes. |
| CP-02 | Sitemap, desktop/mobile wireframes, UML, i18n | PENDING - enter actual feedback and changes. |
| CP-03 | Local/deployed prototype, repository, risks | PENDING - local prototype exists; no teacher review claimed. |
| CP-04 | Executed tests, defects, accessibility and AI review | PENDING - local automated results exist; human/supervision review absent. |
| CP-05 | HTTPS URL, final commit, evidence and demonstration | PENDING - no hosting account or public URL yet. |

Actual clarification log, 6 December 2026: student initially confirmed no existing InfinityFree account or public repository; selected GitHub/LinkedIn as contact; supplied both URLs. Later the student selected the bold animated design and authorized GitHub publication. A public source repository was created and populated on 6 December 2026; the site was later published at https://24b031770.freedev.app/ and verified over HTTPS. Tracking parameters were removed from LinkedIn. This is user clarification, not teacher approval. No checkpoint approval has been fabricated.

## T2. Content, privacy and ethics

### 2.1 Content inventory

The authoritative implementation inventory is docs/content-inventory.csv, containing every locale key and all three actual translations. The table below classifies the content and external items. Proper names, course titles and technology names retain their supplied spelling across languages and use lang=en where appropriate. No source photograph, external icon pack, institutional logo, certificate or third-party project template is used. The refreshed design uses original decorative inline SVG icons and a system schematic, not a third-party icon library.

| Element | Language(s) | Source | Owner | Classification |
| --- | --- | --- | --- | --- |
| Name and introduction | kk, ru, en | Student-provided facts; AI-assisted phrasing | Student controls personal text | public |
| KBTU and Information Systems | kk, ru, en | Student statement; no institutional endorsement claimed | Institution name refers to KBTU; authored text controlled by student | public |
| Previous school: Secondary School Lyceum | kk, ru, en context; supplied proper name retained | Student statement; precise official title unconfirmed | Student controls descriptive text | public |
| Six course names and brief subject-area descriptions | kk, ru, en | Student-supplied names; conservative AI-assisted glosses, not syllabus citations | Student controls wording; generic course names | public |
| Programming, video games and sports interests | kk, ru, en | Student statement | Student | public |
| General olympiad achievements | kk, ru, en | Student statement; no result/medal/year invented | Student | public |
| Specific olympiad details | None | Not supplied | Student | omitted |
| Formal extracurricular membership / roles | None | Not supplied; interests are not evidence of membership | Student / relevant organizations if later supplied | omitted |
| Java career goal and preferred stack | kk, ru, en; technology proper names retained | Student statement | Student controls text; product names belong to their respective owners | public |
| This portfolio as a software artifact | kk, ru, en | Current original implementation | Student project, AI assistance disclosed | public |
| GitHub and LinkedIn profile links | kk, ru, en labels | URLs supplied by student; tracking removed | Student profiles; platforms own service/branding | public |
| Privacy note, navigation, status and metadata | kk, ru, en | Original AI-assisted project wording | Student controls accepted text | public |
| Favicon: assets/mark.svg | Language-neutral | Original generated geometric Z mark; not an external logo | Student project, AI assistance disclosed | public |
| CSS wordmark / page decoration | Language-neutral | Original HTML/CSS, no external image | Student project, AI assistance disclosed | public |
| Subject pictograms and system schematic | Language-neutral decorative SVG | Original inline SVG authored for the bold design refresh; aria-hidden | Student project, AI assistance disclosed | public |
| Tailwind browser CDN 4.1.18 | Language-neutral code dependency | jsDelivr mirror of @tailwindcss/browser | Tailwind Labs / contributors; MIT | public |
| System fonts | All languages | Visitor operating system | Respective font licensors; no fonts redistributed | public |
| Photographs, certificates and scans | None | No files supplied or used | Not applicable; permission required if later added | omitted |
| Third-party people, photos and biographies | None | Not used; no permission assumed | Relevant person / creator if later added | omitted |
| Phone, address, grades and personal documents | None | Excluded by scope | Student | omitted |
| Hosting passwords, email, keys and account identifiers | None | Private provider account | Student / provider | private - never in repository or htdocs |
| Student ID | Not in website content; only optional host label | Student supplied it for the assignment subdomain example | Student | omitted from content; subdomain choice requires explicit privacy decision |

Public subdomains are public identifiers. The student selected the assignment-style public subdomain https://24b031770.freedev.app/. This deliberately exposes the provided identifier in the domain label, while the website body and raw-prompt publication exclusions remain unchanged. No private material is uploaded even under obscure filenames. A hidden link, JavaScript password or robots.txt is not access control.

### 2.2 Privacy and ethical assessment

Oversharing: publish the minimum supplied education and learning facts. Public GitHub/LinkedIn profiles may disclose additional information; the student should review those profiles before launch. No private photos or certificates are used. A future third-party photograph requires the creator's permission/license and permission from identifiable people; record purpose, allowed uses and consent privately before publishing.

Copyright: use original code/mark/text; disclose AI assistance. Tailwind is reused under MIT and is loaded remotely, not copied into the repository. Keep a dependency register and the exact upstream license reference. Generic proper names are not claims of ownership or endorsement. Do not copy exemplar personal sites. AI use does not remove responsibility for originality.

False claims and bias: retain self-reported statements at their supplied level of specificity. Do not turn interests into experience, preferred technology into mastery, or olympiad achievements into named prizes. Course descriptions are brief subject-area glosses, not verified official syllabi. A fluent student/reviewer must check that translations preserve meaning and do not add status or achievements.

Account security: use unique hosting and repository passwords, MFA if supported, logout on shared machines and avoid publishing control-panel screenshots with identifiers or secrets. There are no visitor accounts and no application database. The provider/CDN can receive IP address and request metadata; the site does not claim to prevent infrastructure logs. Contact uses professional profiles rather than a phone or private mailbox. No form collects visitor data. The observed InfinityFree first-visit check writes a __test cookie and requires JavaScript; its cookie value is not collected in project evidence.

## T3. Software design and UML

### 3.1 Sitemap and wireframes

```text
Home / index.html (#top)
  #about      Education, interests, general achievements
  #learning   Six subjects and this portfolio artifact
  #direction  Java goal and preferred technology direction
  #contact    GitHub, LinkedIn and privacy note
Every section shares the header language selector and stable anchors.
```

```text
Desktop wireframe
+-----------------------------------------------------------+
| ZB.       About Learning Direction Contact     kk ru en     |
+------------------------------+----------------------------+
| Name / introduction          | Learning-to-backend path    |
| Explore learning / Connect   | Foundations / focus / goal  |
+------------------------------+----------------------------+
| About: education             | Interests / achievements    |
+-----------------------------------------------------------+
| Learning: six subject cards in three columns               |
| This portfolio: inspectable implementation artifact        |
+-----------------------------------------------------------+
| Future goal + preferred technologies                      |
+------------------------------+----------------------------+
| Contact links                | Privacy note                |
+-----------------------------------------------------------+
| Footer / Back to top                                      |
+-----------------------------------------------------------+

Mobile wireframe
+-----------------------------+
| ZB. / kk ru en              |
| Wrapping section navigation |
+-----------------------------+
| Name and introduction       |
| Learning / Contact links    |
| Backend direction panel     |
| Education                   |
| Interests / achievements    |
| Six subject cards, stacked  |
| Portfolio artifact          |
| Future goal / stack wraps   |
| Contact                     |
| Privacy / footer            |
+-----------------------------+
```

### 3.2 Architecture and decisions

InfinityFree serves static index.html and assets over HTTPS. Semantic HTML includes the entire English fallback. Local CSS supplies all critical visual styles; Tailwind CDN utility classes are enhancements consistent with the requested stack. locales.js holds complete dictionaries; app.js updates textContent, accessible labels, title, meta description and the document language. motion.js adds short Web Animations API reveals, pointer-follow card lighting, reading progress and active navigation as progressive enhancement. Content stays visible without it; reduced motion disables reveals and transitions and cancels active animations. No API or server-side runtime exists. The portfolio localStorage stores only portfolio-language; denied storage is caught. InfinityFree separately sets a browser-verification cookie on first visits. IDs and hash are not replaced, so switching preserves section context and focus. Professional links leave the website in the same tab. No forms imply no validation messages are needed; if a form is later added, it needs translated labels, error states and real server validation.

| Decision | Choice and reason | Trade-off |
| --- | --- | --- |
| DEC-01 | Buildless single static page fits free hosting and keeps the learning story coherent. | No server-rendered locale URLs or backend; search engines initially receive English. |
| DEC-02 | Keep complete English HTML and separate locale dictionaries. | English appears in HTML and dictionary; parity testing reduces drift. |
| DEC-03 | Use requested Tailwind browser CDN plus full local CSS. | Runtime dependency and overhead remain; CDN is documented by Tailwind as development-only. A compiled local stylesheet is the recommended future production change. |
| DEC-04 | No authentication and no private content. | Cannot publish a restricted gallery; future private content requires server-side access control and a new threat model. |
| DEC-05 | Retain Latin-script supplied name and supplied course/school names. | Avoids unconfirmed official translations; student should confirm preferred spelling. |

Editable models: docs/uml/use-case.puml, components.puml and language-sequence.puml. The use-case model covers visitor goals; component model covers browser/host/CDN/storage boundaries; sequence model covers initialization, switching and failure recovery. The complete PlantUML sources are included below.

### 3.3 Use-case diagram source

```plantuml
@startuml
left to right direction
actor Visitor
actor "Portfolio owner" as Owner
rectangle "Public static portfolio" {
  usecase "Read profile and education\nFR-01, FR-02" as Read
  usecase "Read learning and direction\nFR-03, FR-04, FR-05" as Learn
  usecase "Choose kk / ru / en\nFR-06" as Language
  usecase "Navigate page sections\nFR-07" as Navigate
  usecase "Open professional profiles\nFR-08" as Contact
  usecase "Read privacy statement\nFR-09" as Privacy
}
Visitor --> Read
Visitor --> Learn
Visitor --> Language
Visitor --> Navigate
Visitor --> Contact
Visitor --> Privacy
Owner --> Read : verifies truthfulness
note right of Owner
  Owner updates local source and deploys files.
  No public admin or login interface.
end note
@enduml
```

### 3.4 Component diagram source

```plantuml
@startuml
skinparam componentStyle rectangle
node "Visitor browser" {
  component "index.html\nsemantic English fallback" as HTML
  component "styles.css\nresponsive local layout" as CSS
  component "app.js\nlanguage controller" as JS
  component "motion.js\noptional reveals and navigation feedback" as Motion
  component "locales.js\nkk / ru / en dictionaries" as Locales
  database "localStorage\nportfolio-language only" as Storage
}
node "InfinityFree free hosting" {
  artifact "htdocs/index.html + assets/" as Files
}
cloud "jsDelivr\nTailwind browser CDN" as CDN
cloud "GitHub / LinkedIn\nexternal profiles" as Profiles
HTML --> CSS
JS --> HTML : textContent / metadata / lang
JS --> Locales : reads copy
Motion --> HTML : progressive visual enhancement
JS --> Storage : optional preference
Files --> HTML : HTTPS static resources
CDN --> HTML : optional enhancement
HTML --> Profiles : visitor follows links
note bottom of Files
  No backend, database, private uploads,
  session, authentication or API keys.
end note
@enduml
```

### 3.5 Sequence diagram source

```plantuml
@startuml
actor Visitor
participant "Browser / HTML" as Browser
participant "app.js" as App
participant "locales.js" as Locales
database "localStorage" as Storage
Browser -> App : deferred scripts loaded
App -> Storage : getItem(portfolio-language)
alt missing, unsupported or unavailable storage
  App -> App : choose en
else supported preference
  App -> App : choose saved kk / ru / en
end
Visitor -> Browser : activate language button
Browser -> App : click(language)
App -> App : validate allowlist
App -> Locales : read dictionary
Locales --> App : translated strings
App -> Browser : update textContent, title, description,
App -> Browser : html.lang, labels, aria-pressed
App -> Storage : try setItem(language)
alt storage denied or full
  Storage --> App : exception
  App -> App : retain in-memory selection
end
App -> Browser : announce translated status
note over Browser
  Same DOM, hash and section IDs;
  focus stays on the chosen button.
end note
@enduml
```

## T4. Vibe-coded implementation

### 4.1 Project structure

```text
02_Source/
  .git/                     local Git repository, not uploaded
  .gitignore
  AGENTS.md                 scope, commands and conventions
  README.md
  THIRD_PARTY_NOTICES.md
  dist/                     ONLY this directory's contents go to htdocs
    index.html              semantic full English fallback
    assets/
      app.js                language controller
      motion.js             optional motion and navigation feedback
      locales.js            full kk/ru/en content
      styles.css            critical local responsive CSS
      mark.svg              original favicon
  docs/
    report.md
    content-inventory.csv
    ai-workflow.md
    review.md
    reflection-template.md
    uml/*.puml
  scripts/serve.cjs
  tests/verify.cjs
  evidence/
    initial-prompt.txt
    first-usable-output.zip
    test-results-msedge.json
    test-results-chrome.json
    desktop-en.png
    mobile-kk.png
```

The ready-to-copy code is supplied in the files above, rather than a partial pseudocode listing. Open dist/index.html for a local file preview or run node scripts/serve.cjs and visit http://127.0.0.1:4173. Upload the contents of dist, not the whole repository. No Node, Maven, Docker, Spring or database process runs at InfinityFree.

### 4.2 Workflow and first version

Planning preceded implementation: supplied facts, scope/exclusions, privacy constraints, page sections and language behavior informed the first generated site. The first committed usable site is preserved in evidence/first-usable-output.zip and the first Git commit. A readable transcription of the initial user prompt is retained in evidence/initial-prompt.txt; the original chat preserves exact formatting and must be exported for final AI evidence. This session used Codex; no specific model version is asserted because it was not reliably visible as a product model label. The student remains responsible for checking code and claims.

Inspect generated code before accepting it: compare every public statement to supplied facts; check no private data enters dist; inspect script URLs; check all translation keys; read the storage exception paths; verify anchors; test no-JavaScript and blocked-CDN behavior. Meaningful follow-up commits should correspond to actual corrections rather than fabricated intermediate history.

## T5. Multilingual and accessible experience

### 5.1 Language switcher implementation

app.js allowlists locale keys, restores only a supported preference, changes html.lang, translates every data-i18n element and data-i18n-aria label, updates title/description, sets aria-pressed on the active button and announces a short translated status. It uses textContent to avoid interpreting strings as HTML. The native buttons work with keyboard and touch; their language names have their own lang attributes. The fieldset is hidden until JavaScript and dictionaries load, preventing inert controls in the English-only no-script fallback. The switcher remains available in the shared header; this is a one-page website, so there are no separate pages with missing controls.

Storage and CDN failures are tested. With JavaScript disabled, the local static document falls back to English; three-language interaction requires JavaScript. InfinityFree can block a first no-JavaScript visit with its provider browser check before the portfolio is delivered, so the local fallback result is not claimed as hosted no-JavaScript support. This limitation is disclosed rather than presented as full multilingual support without scripting. No private material is protected by JavaScript. See docs/hosting-limitations.md for the provider browser check and local-versus-hosted no-JavaScript distinction.

### 5.2 WCAG 2.1 AA checklist

| Check / criterion | Implementation | Verification status |
| --- | --- | --- |
| 1.1.1 text alternatives | No informative raster images; wordmark has a name; purely decorative mark/code text is hidden appropriately. | Inspect if images are added. |
| 1.3.1 and 1.3.2 structure | Header/nav/main/section/footer, one h1, ordered headings, real lists and fieldset/legend. | Local structure inspected; screen-reader pass pending. |
| 1.4.1 use of color | Current language has border, weight and aria-pressed, not color alone. | Local automated state check passes. |
| 1.4.3 text contrast | Light ink and muted text on charcoal surfaces; dark text on the lime direction section and buttons. | Palette ratio calculation recorded; inspect all interactive states manually. |
| 1.4.4 resize / 1.4.10 reflow | rem text, wrapping grids, 320px layouts without horizontal overflow. | Four widths pass locally; true browser 200%/400% zoom and landscape checks pending. |
| 1.4.11 non-text contrast | Dark selected-button border and visible focus outline. | Focus observed locally; full manual UI contrast check pending. |
| 1.4.12 text spacing | Flexible cards and no fixed content heights. | Kazakh mobile spacing override passes locally. |
| 2.1.1 / 2.1.2 keyboard | Native anchors/buttons, no custom keyboard traps. | Skip link and language activation pass locally; full manual tab tour pending. |
| 2.4.1 bypass blocks | Skip link focuses main. | Local automation passes. |
| 2.4.2 / 2.4.4 / 2.4.6 | Translated document title, descriptive links and headings. | Locale/anchor checks pass locally. |
| 2.4.3 / 2.4.7 focus | DOM reading order, lime focus outline, desktop sticky-header scroll padding and static mobile header. | Local focus checks pass; manual full tour pending. |
| 3.1.1 / 3.1.2 language | html.lang updates, proper names/technical course names retain en, switcher names carry native lang. | Automated attribute checks pass; fluent review pending. |
| 3.2.1 / 3.2.2 predictability | Language changes only on activation; no surprise new windows. | Code review and switching checks pass. |
| 3.3 input assistance | No forms or validation flows. | Not applicable to current scope. |
| 4.1.2 / 4.1.3 role/state | Native controls, aria-pressed and polite status region. | States tested; screen-reader announcement verification pending. |

Use the W3C WCAG 2.1 quick reference as the complete acceptance reference, not this abbreviated checklist alone. Automated checks and palette calculations cannot certify WCAG AA. Have a real person test with keyboard and a screen reader and record defects. No audio/video, timed interactions, flashing content or authentication flows exist.

## T6. Testing, security and quality improvement

### 6.1 Test approach and traceability

Scope: requirements-to-test traceability, semantic content, every locale, navigation, contact URL integrity, responsive widths, keyboard behavior, error recovery and release readiness. Environment: Windows, installed Microsoft Edge and Chrome via Playwright, local server at 127.0.0.1:4173. Each browser ran the same 23 automated cases after the bold design refresh. The machine-readable evidence records exact browser versions and UTC timestamps; these are not hosted-site or human test results. Both browsers use Chromium; Firefox/Safari and physical mobile testing remain pending.

| Test | Acceptance coverage | Procedure / expected result | Observed local result |
| --- | --- | --- | --- |
| TC-01 | AC-01 | Load root, HTTP 200, one h1 and supplied name. | PASS Edge + Chrome |
| TC-02 | AC-02 | Find KBTU, major and previous school. | PASS Edge + Chrome |
| TC-03 | AC-03 | Six subjects and actual portfolio artifact. | PASS Edge + Chrome |
| TC-04 | AC-04, AC-05 | Interests, Java goal and eight preferred technologies. | PASS Edge + Chrome |
| TC-05 | AC-06 | Switch kk; compare every translated node and metadata to dictionary. | PASS Edge + Chrome |
| TC-06 | AC-06 | Repeat for ru. | PASS Edge + Chrome |
| TC-07 | AC-06 | Repeat for en and one pressed button. | PASS Edge + Chrome |
| TC-08 | AC-08 | Resolve every local hash and activate Learning navigation. | PASS Edge + Chrome |
| TC-09 | AC-09 | Check profile targets are supplied HTTPS URLs without tracking. | PASS locally; external profile reachability/manual use pending |
| TC-10 | AC-08, AC-14 | Tab to skip link, Enter to main, keyboard language activation and visible outline. | PASS partial accessibility coverage |
| TC-11 | AC-12 | Test 320/375/768/1440 pixels in kk/ru/en, no document overflow. | PASS Edge + Chrome |
| TC-12 | AC-07 | Select ru and reload, preference restored. | PASS Edge + Chrome |
| TC-13 | AC-07 | Store unsupported value, reload to safe English default. | PASS Edge + Chrome |
| TC-14 | AC-11 | Throw from localStorage; switching still works. | PASS Edge + Chrome |
| TC-15 | AC-11 | Abort CDN request; local layout and switching still work. | PASS Edge + Chrome |
| TC-16 | AC-11 | Disable JavaScript; English, six subjects and no inert switcher. | PASS Edge + Chrome |
| TC-17 | AC-10, AC-15 | Local assets respond; no forms/password inputs/iframes/student ID. | PASS partial security coverage |
| TC-18 | AC-17 | Identical locale key sets and no innerHTML insertion in controller. | PASS Edge + Chrome |
| TC-19 | AC-13, AC-14 | Reduced-motion preference, 44px button heights. | PASS partial usability/accessibility coverage |
| TC-20 | AC-12, AC-14 | Apply WCAG text-spacing values on Kazakh mobile layout. | PASS Edge + Chrome |
| TC-21 | AC-13, AC-14 | Another person completes education/language/contact tasks; screen-reader, zoom, full keyboard and translation review. | NOT RUN - human session required |
| TC-22 | AC-15, AC-18 | Check hosted HTTPS page, locales, metadata, anchors, assets, keyboard and responsive layout. | PASS scoped hosted browser checks: 12 locale/width combinations, four navigation links, language persistence, skip link and no mixed-content attributes; external profile reachability and detailed TLS/header review remain limited |
| TC-23 | AC-16 | Sum local public file bytes, run hosted mobile Lighthouse with environment recorded. | PASS local size budget; exact staged Git assets total 43,923 bytes. Initial hosted mobile Lighthouse performance 97/100 before the final privacy-copy/version correction; see evidence/hosted/performance-summary.json. |
| TC-24 | AC-17, AC-18 | Verify repo instructions, archive, final commit and hosted release match. | PASS source commit, staged manifest, public URL and screenshots recorded. All six initial asset response lengths/statuses matched in Lighthouse; the final text/version update was checked through the hosted browser. Server-side cryptographic byte comparison was not performed. |
| TC-25 | AC-06 | Switch language while at #learning and confirm same hash, scroll context and button focus. | PASS local Edge hash/focus check in quality-results.json; manual scroll perception review pending |
| TC-26 | AC-14 | Reduced motion disables reveals and cancels motion after preference changes. | PASS Edge + Chrome |
| TC-27 | AC-08, AC-14 | Scroll to page end; progress fills and Contact is the only current nav item. | PASS after bottom-of-page correction; initial failure preserved |
| TC-28 | AC-11 | Block motion.js; text remains visible and language switching still works. | PASS Edge + Chrome |
| TC-29 | AC-14 | Run axe-core WCAG 2.1 A/AA automated rules in all three locales at 375px and 1440px. | Six local scans: zero reported violations after correcting the wordmark accessible name; contrast/manual review remains incomplete |

Every AC-01 through AC-18 has a test mapping above. A partial pass does not make the whole criterion pass: AC-09 awaits external-link verification; AC-13/14 await human accessibility/usability work; AC-15 has scoped hosted HTTPS evidence; AC-16 meets the recorded budget and single-run performance target; AC-18 has launch evidence but final submission/human review remains open. Preserve failed runs and corrective commits rather than overwriting their history.

No application forms exist: form-validation tests are not applicable. No visitor authentication exists: login/access-control tests are not applicable. If either feature is added, update scope, threat model, translations and tests before launch.

### 6.2 Human test record template

Participant pseudonym: [fill]. Date/device/browser/assistive technology: [fill]. Consent to record notes, without personal identifiers: [fill]. Tasks: locate the previous school; switch English to Kazakh and find completed subjects; open the intended professional contact profile. Record completion time, success, confusion, exact defect, affected AC and evidence filename. Ask what was unclear. Record translation corrections separately. Do not call this test executed until another person actually participates.

### 6.3 Static-site threat model and security checklist

Assets: public-content integrity, author reputation, repository/hosting accounts, visitor browsing preference and availability. Actors: normal visitor, malicious visitor, compromised third-party script/provider, attacker targeting hosting credentials. Trust boundaries: browser to InfinityFree; browser to CDN; browser to external professional sites; owner workstation/repository to hosting control panel. No visitor session or private-data boundary exists in the application.

| Threat / control | Current treatment | Remaining verification |
| --- | --- | --- |
| XSS through translated text or stored locale | Fixed dictionary allowlist and textContent; unsupported preference defaults to English. | Review any future dynamic input; test payload values. |
| CDN supply-chain execution | Pinned package URL and local fallback; disclose third-party script execution risk. | Verify upstream artifact and CDN version; compiled local CSS removes this script dependency later. |
| Account takeover / accidental secret leak | No credentials or environment files in public assets; use unique passwords/MFA if provider supports it. | Owner must configure account controls and review final public history. |
| Private files exposed by upload | Deploy only dist contents; no auth/private files used. | Inspect actual htdocs and public paths after upload. |
| Network interception / mixed content | All authored external URLs use HTTPS. | Verify deployed certificate and browser Network/Security panels. |
| Unsafe form inputs | No forms, server endpoints or database. | Reassess if scope changes. |
| Storage denial / CDN outage | Storage exceptions caught; complete local CSS and English HTML fallback. | Local tests pass; repeat on hosted site. |
| External profile privacy | Minimal professional links; no tracking query parameters or unnecessary new windows. | Student reviews their public profiles and manually opens links. |
| Security headers / CSP | No strict CSP deployed because runtime Tailwind injects styles and may need relaxed policies; headers vary by host. | Inspect host headers. Do not claim strict CSP/SRI or HSTS without testing. |
| Backup / dependability | Local Git, first-version archive and release ZIP. | Push to chosen public repository after privacy audit; retain a private backup. |

Security outcome: scoped controls are implemented; the hosted HTTPS page and authored resource references were verified; a full manual security review is not claimed. Never add a JavaScript-only password screen and call it authentication. Future private content requires a real server-enforced authorization boundary, password hashing, secure session management, CSRF controls and a separate threat model; it is outside this static release.

### 6.4 Quality improvements observed in this workflow

Accepted review improvements: preserve critical layout locally for CDN failure (TC-15), hide unavailable language controls when scripts fail (TC-16), catch denied/unsupported browser storage (TC-13/14), and remove LinkedIn tracking parameters (TC-09). Evidence shows local behavior, not teacher acceptance. The bold design refresh exposed a real active-navigation defect: a short final Contact section could not reach the sticky-header threshold, leaving Direction highlighted at the bottom. The controller now selects the final section when the document end is reached. TC-27 verifies the correction and evidence/design-refresh-initial-failure.json preserves the failed run. Screen-reader, human translation review, hosted performance and public security checks remain open defects/gates rather than invented passes.

Additional automated accessibility review used axe-core across all locales and desktop/mobile sizes. It found a label-content-name-mismatch in the ZB wordmark. The accessible label now includes the visible text (ZB.) and the full supplied name. The initial failure and corrected six-scan results are preserved in evidence/accessibility-initial-failure.json and accessibility-results.json. Axe leaves color-contrast review incomplete because of decorative pseudo-elements; measured palette ratios and human review are still needed. Zero automated violations is not a WCAG conformance claim.

## T7. Repository, AI workflow and agentic code review

### 7.1 Repository and README

02_Source is the original local Git repository with meaningful implementation/evidence commits. A privacy-filtered public publication checkout is available at https://github.com/Bibar1s/bibarys-portfolio-tsis01, with source, draft reports, rendered diagrams and safe test evidence. The original raw prompt and identifier-bearing local history remain private; see GitHub-Public/PUBLICATION.md. The local author email uses a non-deliverable example.invalid placeholder to avoid guessing a private email; replace it with your GitHub-provided no-reply email for future commits. README.md supplies purpose, stack, local run/test commands, deployment boundary, content source/limitations and an AI-workflow description. AGENTS.md supplies scope, file map, commands, privacy constraints and acceptance conventions. THIRD_PARTY_NOTICES.md records Tailwind reuse and license references. Do not publish personal account credentials or hidden workspace material.

### 7.2 AI workflow and six-exchange evidence

Tool: Codex desktop, 6 December 2026. Configured model at visible-history export: gpt-6.1-sol. Per-turn historical model versions are not supplied and are not guessed. Context provided: assignment facts, requirements/constraints, local source structure, supplied contact links, generated locale files, browser test failures/results and review goals. Workflow: analyze -> design -> generate -> inspect -> test -> correct -> review -> package. Tests are evidence about behavior, not proof that every generated claim is true.

Six completed project exchanges have now been exported from the actual visible chat history, including user requests, clarifications, complete final answers and visible progress messages. E-01 covers planning/implementation/baseline tests; E-02 covers refactoring/debugging/testing; E-03 covers report traceability; E-04 covers design; E-05 covers accessibility/privacy review and publication; E-06 covers deployment debugging. 03_AI_Evidence.pdf contains the preserved messages and AI-assisted evaluations. Original-language quotations are retained; public redactions are explicit. No synthetic exchanges, hidden reasoning or full tool transcript are claimed. The student must verify the evaluations personally.

For each real exchange retain: timestamp, tool/model if visible, exact prompt, complete unedited response or attached code, accepted/rejected changes, your own evaluation, affected FR/NFR/AC IDs, test evidence and commit. Preserve raw transcript privately if it contains account data; submit a redacted copy with an explicit redaction note and no credentials. The report must not claim independent student or teacher verification until it occurs.

### 7.3 Agentic review example and review checklist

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

## T8. Deployment, launch evidence and reflection

### 8.1 InfinityFree deployment: File Manager -> htdocs

1. Create a free InfinityFree account at https://www.infinityfree.com/ using your own account details. Choose free hosting only; do not buy hosting, a domain or a subscription. Complete required email verification yourself. Never share account passwords in this report/chat/repository.
2. In the client area, create a free hosting account and select an available free subdomain extension from the current list. Availability changes. A name-based free label avoids publishing the student identifier. If the teacher specifically requires the ID label, decide that consciously and record the exception. The student selected 24b031770.freedev.app during account setup; it is now the actual live website address.
3. Open the hosting account's File Manager. Identify the document root for your selected domain. The first domain commonly uses /htdocs; an additional domain may have its own domain/htdocs directory. Follow the root shown in the dashboard rather than guessing. Do not upload outside the correct htdocs.
4. Back up any existing files before replacing them. In the correct htdocs, remove only the provider welcome/index file that conflicts with your own index, if present. Do not remove unrelated account/domain files.
5. Upload index.html directly into htdocs and create/upload assets/ containing app.js, motion.js, locales.js, styles.css and mark.svg. Use individual files if the file manager does not support archive extraction. Do not upload the ZIP itself as the website. Avoid htdocs/dist/index.html nesting.
6. Do not upload .git, docs, evidence, tests, AGENTS.md, report, account information or private media. The expected public tree is htdocs/index.html and htdocs/assets/* only. File names are case-sensitive on the host; preserve their exact lowercase names.
7. Open https://YOUR-ACTUAL-FREE-SUBDOMAIN/ in a regular browser. Current InfinityFree documentation says its free subdomains have system-wide SSL automatically; custom-domain certificate instructions do not apply to these free subdomains. Check the actual certificate and host behavior. Wait for activation/DNS if needed, then retest; do not bypass certificate warnings or submit an HTTP URL.
8. If HTTP is still accessible, use InfinityFree's current HTTPS-forcing instructions for your account. Apply a redirect only after HTTPS works; test it for loops. This pack does not assume untested .htaccess support or enforce HSTS. Keep all authored resource URLs HTTPS or relative.
9. Run TC-22 on the hosted URL: all locales and Cyrillic/Kazakh glyphs, title/description, every anchor, CSS/JS/favicon, professional profile destinations, 320/375px layouts, keyboard, privacy note and blocked-CDN behavior. Confirm no unexpected errors/mixed content in DevTools. Local test passes do not count as this step.
10. Capture dated desktop and mobile screenshots in every language and record URL, browser and device. Crop/redact hosting dashboard identifiers and never include passwords. Run hosted performance/accessibility checks and record actual results and limitations.
11. Create a public GitHub repository through your own account after reviewing the source/evidence for private data. Push the existing local history. Use a GitHub no-reply commit email if preferred. Put the real repository URL in README and 04_Demo.txt.
12. After hosted checks and human review pass, commit final evidence and tag v1.0.0. Record the exact final commit from git rev-parse HEAD and the launch date with timezone. Archive the release. Finish a personal 400-600 word reflection and regenerate report/evidence PDFs. A source archive records the deployed commit and its evidence. Final submission readiness still requires the uncompleted human/supervision/AI-evidence checks.

```text
Expected hosting contents:
htdocs/
  index.html
  assets/
    app.js
    motion.js
    locales.js
    styles.css
    mark.svg
```

### 8.2 Launch evidence record

| Field | Current value / required evidence |
| --- | --- |
| Hosting / subdomain | Free InfinityFree hosting active; student-selected 24b031770.freedev.app |
| Public HTTPS URL | https://24b031770.freedev.app/ - verified in a browser over HTTPS |
| Public repository URL | https://github.com/Bibar1s/bibarys-portfolio-tsis01 - source publication and InfinityFree website launch verified |
| Deployed source commit | 02da411184d69a34292a61e1985e579fabd99adb; see deployment-manifest.json for the six staged asset hashes |
| Launch verified at | 6 December 2026, 19:30:33 Asia/Qyzylorda (14:30:33 UTC); this is verification time, not a provider-server timestamp |
| Hosted all-language desktop/mobile screenshots | evidence/hosted/desktop-en.jpg, desktop-kk.jpg, desktop-ru.jpg and mobile-en.jpg, mobile-kk.jpg, mobile-ru.jpg |
| Hosted test/security/performance results | Scoped TC-22/23 evidence recorded; initial mobile Lighthouse performance 97/100, LCP 2.0s, TBT 50ms, CLS 0; the later text/version update was browser-retested, not rebenchmarked. Provider first-visit redirect to ?i=1 documented. |
| Another-person test and translation review | PENDING - run TC-21 |
| Teacher checkpoint changes | PENDING - complete CP-01 to CP-05 honestly |
| Six complete meaningful AI exchanges | Six completed project exchanges exported with full visible messages; public redactions documented. Student evaluations remain to be checked. |
| Release tag / archive | Published website/source snapshot is archived and tagged v1.0.0; human assessment evidence remains explicitly pending |
| Personal 400-600 word reflection | PENDING - template below |

### 8.3 Reflection template (write 400-600 words yourself)

Write six connected paragraphs using the prompts below. Aim for 480-540 words total. This is a scaffold, not a completed reflection; do not submit bracketed instructions as personal experience.

Paragraph 1, 70-90 words: Explain the initial goal, audience, your supplied facts and preferred stack. Describe your exact first prompt and what the first usable output actually contained. Name one expectation that changed after inspecting the first version. Explain how you made the portfolio specific to your own learning rather than an interchangeable AI design.

Paragraph 2, 70-90 words: Describe the requirements and privacy decisions you personally made. Explain why you included some information and omitted other information. Discuss the distinction between a technology preference and proven skill. Describe actual teacher feedback from a checkpoint and cite the changed FR/NFR/AC IDs. If no checkpoint happened, state that honestly and resolve it before claiming completion.

Paragraph 3, 70-90 words: Explain the architecture and language switcher in your own words. Describe how dictionaries, semantic HTML, local styles and browser storage interact. Discuss one real accessibility correction and its test evidence. Explain a trade-off, such as Tailwind CDN simplicity versus production overhead, and what you would change in a future version.

Paragraph 4, 70-90 words: Summarize what you actually tested, naming the devices/browsers and one other person's feedback. Explain a defect you reproduced, the code you changed, and the result after retesting. Distinguish automated assertions from things you checked manually. Discuss how you verified translations and why an automated pass alone does not demonstrate WCAG conformance.

Paragraph 5, 70-90 words: Describe how AI affected the process across your preserved exchanges. Identify an accepted suggestion, a suggestion you corrected and a suggestion you rejected, explaining the evidence behind each decision. Explain which code you can now describe independently, where AI output needed correction, and what responsibility remained yours.

Paragraph 6, 70-90 words: Describe the actual InfinityFree launch, HTTPS URL, final commit and hosted checks. Explain any provider or performance limitation you encountered without inventing a success. State what remains incomplete, the next improvement you would prioritize and how the project supports your Java backend goal. Finish with a concrete learning outcome based on work you personally performed.

### 8.3b Factual reflection draft (AI-assisted; student revision required)

This draft describes observed project work. It is not a claim of independently written student reflection. Review the facts, add personal evaluation and actual human/supervision evidence before final submission.

The goal of this project was to create an original personal portfolio that could be published on free InfinityFree hosting. The initial brief combined personal content with a traceable engineering process. It required Kazakh, Russian and English, responsive layouts, privacy decisions and evidence of AI assistance. The supplied facts established the content boundaries: Information Systems at KBTU, completed programming and web subjects, personal interests and a future direction in Java backend development. The portfolio itself became the implemented software artifact rather than an invented project history.

Requirements analysis helped distinguish useful public information from details that did not belong on the website. The preferred Spring-related technology stack was presented as a direction, without implying professional mastery. General olympiad achievements remained general because specific competitions and results were not supplied. No private photos, grades, telephone number or documents were added. For publication, a separate Git checkout excluded the raw initial prompt and removed student-identifier examples from the public report. The original working package stayed available locally for private evidence.

The architecture remained deliberately small: semantic HTML, local responsive CSS and vanilla JavaScript. Tailwind browser CDN matched the requested classroom stack, while local styles kept essential layout available if the CDN failed. The language controller used separate dictionaries, updated the document language and metadata, and tolerated denied browser storage. An English fallback remained readable without JavaScript. The later bold design changed the palette, typography and visual hierarchy and added short optional reveals and navigation feedback. Reduced-motion preferences and visible content during script failure constrained those effects.

Testing provided concrete reasons to revise the generated code. Twenty-three functional and interaction cases passed in installed Edge and Chrome. A new navigation test exposed a defect at the end of the document: the short Contact section could not reach the normal active-section threshold. The controller was corrected to identify the last section at page end. Another test needed to wait for asynchronous media-query events before checking animation cancellation. Both failed runs were retained, which makes the debugging record more useful than a list containing only successful results.

Additional axe-core scans covered all three languages at mobile and desktop widths. They found that the wordmark accessible name did not contain its visible ZB label. That mismatch was corrected, and the repeated scans reported no violations in the selected rule set. Color contrast still required review because decorative pseudo-elements prevented some automatic determinations. These results demonstrate why automated accessibility tools support, rather than replace, keyboard, screen-reader and human usability testing. Translation review also remains a human responsibility.

The source, diagrams, draft reports and safe test evidence were published to GitHub. The site was then uploaded through InfinityFree File Manager and opened successfully over HTTPS. Hosted checks covered three languages at four widths, navigation, stored language and keyboard access. A mobile Lighthouse run scored 97 for performance, with the provider redirect recorded as a limitation. Teacher checkpoint feedback, another-person testing and student evaluation of the six preserved AI exchanges still remain open. The final reflection needs the student’s own evaluation of these results. A compiled local stylesheet and a verified Java backend project are appropriate next improvements.

Draft word count: 519


### 8.4 Submission checklist and verified references

Required final package from the supplied assignment: 01_Report.pdf; 02_Source or a repository link; 03_AI_Evidence.pdf with at least six exact prompts and complete responses plus evaluations; 04_Demo.txt with public HTTPS URL, final commit and limitations. Current PDFs are preparation drafts until pending evidence and reflection are filled. No credentials are needed for this public site. Do not include personal hosting/email/repository passwords.

Sources checked on 6 December 2026:
- Supplied Lesson #14 Software Engineering TSIS #01 PDF: assessment tasks, checkpoint process, submission format, 12 tests, 6 AI exchanges and 400-600 word reflection.
- InfinityFree: https://www.infinityfree.com/ - free hosting/subdomains, online File Manager.
- InfinityFree document root: https://forum.infinityfree.com/t/why-do-i-see-the-default-welcome-page/49317/1 - index file belongs directly in the selected htdocs.
- InfinityFree HTTPS: https://forum.infinityfree.com/t/how-to-get-free-ssl-https-on-infinityfree/49323/ - current free-subdomain system-wide certificate note; distinguish custom-domain instructions.
- Tailwind Play CDN: https://tailwindcss.com/docs/installation/play-cdn - browser CDN is development-only, a documented production limitation of the requested stack.
- Tailwind license: https://github.com/tailwindlabs/tailwindcss/blob/main/LICENSE - MIT; verify exact package license when replacing/distributing dependency assets.
- W3C WCAG 2.1: https://www.w3.org/TR/WCAG21/ and https://www.w3.org/WAI/WCAG21/quickref/ - complete accessibility reference.
