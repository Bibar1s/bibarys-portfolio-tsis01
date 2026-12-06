# Personal reflection scaffold

 (write 400-600 words yourself)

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


