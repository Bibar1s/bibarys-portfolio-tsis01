# InfinityFree browser-verification limitation

Observed on the actual free host on 6 December 2026: a first plain request receives an 848-byte provider browser-check document, references /aes.js, writes a __test cookie and has a noscript notice saying JavaScript is required. This check belongs to the hosting platform, not the portfolio code. No cookie value or account credential is recorded here.

The public privacy text now distinguishes the portfolio's locale storage from the provider's browser-verification cookie. English, Kazakh and Russian copies were updated together.

Local English fallback works without JavaScript, as TC-16 records. A first hosted visit without JavaScript can be blocked by the provider before the static portfolio is delivered. Do not present the local fallback test as proof of no-JavaScript support on InfinityFree.

Lighthouse followed the provider's ?i=1 first-visit redirect and measured the real portfolio, as its final screenshot confirms. The redirect warning is retained in the report. No attempt was made to disable or bypass provider protection.
