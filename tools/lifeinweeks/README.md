# Life in Weeks: build and check

© 2026 Rick Mathews. All rights reserved. The page lives at `/lifeinweeks/`.

- `build_data.py` rebuilds `lifeinweeks/data/*.json` from UN WPP 2024 (`mx1dt.rda`, `UNlocations.txt` from github.com/PPgp/wpp2024). Needs `pip install pyreadr pandas`.
- `validate.js` reruns every check on the page against the published results: `node tools/lifeinweeks/validate.js`.
- `SOURCES.md` is the quote, citation and claim checklist, in the same format as the essays' source check.
- The model is `lifeinweeks/model.js`; the evidence text shown on the page is `lifeinweeks/evidence.js`. Change a number in one place and the page, the evidence cards and the validation all follow.
