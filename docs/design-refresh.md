# Bold and animated design refresh

Date: 6 December 2026. User-selected direction: "Bold and animated". This is a real user change request, not teacher checkpoint approval.

## Implemented

Charcoal surfaces, lime accents, large typography, original SVG subject pictograms and a decorative system schematic. Responsive cards, short staggered reveals, button/card hover effects, pointer-follow card light, a reading-progress line and current-section navigation add interaction without new runtime packages. The header sticks on desktop and stays static on smaller screens. The original kk/ru/en text and contact destinations are unchanged.

## Design and accessibility decisions

FR-06/07/10 and NFR-01/02/03/06/07/08 remain relevant. Motion is progressive enhancement: no content starts CSS-hidden; scripting/observer failure leaves text readable. Reveals finish in under a second, do not loop, and honor prefers-reduced-motion. Changing that preference cancels running animations. Pointer lighting is limited to precise pointers and does not replace the native cursor. Native page scrolling and keyboard controls are retained. No animation framework, custom cursor, preloader, private photo or new personal claim was added.

## Actual defect and correction

The first refresh run passed the original 20 tests and TC-26/28 but failed TC-27: at document end, the short Contact section could not reach the active-section threshold, so Direction remained highlighted. The failed run is preserved in evidence/design-refresh-initial-failure.json. The controller now chooses the final section at page end. The rerun covers this fix in installed Edge and Chrome. Human accessibility/translation review and hosted verification remain pending.

## Evidence

See evidence/test-results-msedge.json, evidence/test-results-chrome.json, quality-results.json and the refreshed desktop/mobile screenshots. Previous source and screenshots remain available in Git history. The initial committed baseline archive is unchanged. The source and upload ZIPs are refreshed after committing this change; no public deployment is claimed.

A separate Chrome run exposed a test timing assumption: media-query change events arrive asynchronously. TC-26 now waits up to one second for cancellation after the preference change. The original run is retained in evidence/design-refresh-chrome-motion-timing.json. The application event handler did not require a change.
