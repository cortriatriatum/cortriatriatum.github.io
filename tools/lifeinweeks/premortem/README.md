# Premortem harness for /lifeinweeks/

Simulated visitors who arrive from anywhere, then a list of what failed. Run from the repo root with the page served
at http://localhost:8765 (`cd lifeinweeks && python3 -m http.server 8765`). Needs `pip install playwright` and
`playwright install chromium`; run2.py also needs node.

- `run.py`: 117 visitors: 24 locales and time zones (UTC−11 to UTC+14), 8 screen sizes from 320 px phones to
  2560 px desktops, dark mode, births from today to 118 years ago plus future, impossible and garbage dates, Google
  Fonts blocked (as in China), a country file that fails to load, the first version's links, keyboard only.
- `run2.py`: 6,130 checks: every country × sex × age through the model, 400 random answer sets, 2,000 "worse
  never helps" checks, all 10 languages at 3 sizes through every drawer card, a 6× slower phone dragging a slider,
  browsers missing ResizeObserver / dialog / Intl.DisplayNames / inert / localStorage, tampered links, JavaScript off.
- `look.py`: screenshots in Arabic, German, Hindi and Chinese for a human eye.

History: cycle 0 found 527 failures in 13 kinds; cycle 10 found 0 in both suites.
