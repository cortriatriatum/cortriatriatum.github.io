# Publishing an essay

Each essay has a web page at `/essays/<name>/` and a PDF. Both come from one Markdown file in `_essays/`.

1. Copy `_essays/_template.md` to `_essays/<name>.md`. Fill in `title`, `date`, `description`, `keywords`
   and `pdf: /docs/essays/<file>.pdf`, and write the essay below the second `---`.
   For the essays map (`/essays/`), give it a subway route: `route` (one letter), `route_color` and
   `route_text` (hex colors for the bullet and its letter), and `transfers` (names of related essays, e.g.
   `[atomic-unit-single-experiment]`; list it on both essays so the transfer shows at each stop).
2. Citations (optional). List sources under `references:` in the front matter (`id`, `cite`, `url`, and a
   `quote` copied word for word from the source, with `where` it came from). In the text, wrap the claim and
   add its number:
   `<span class="claim" data-ref="smith2020">the claim</span><sup class="ref"><a href="#ref-smith2020">1</a></sup>`
   Readers hover (or tap) the claim or the number to see the source and the quote. Number references in
   order of first use. Paragraphs with citations must be written as `<p>…</p>`.
3. Revisions. When you change a published essay, set `updated: <date>` in the front matter and add a row to
   `edits:`. Add `key: true` to a row that changes the argument or corrects an error: the Edits tab lists those first and folds
   the full log under them. The page then shows "Revised <date> · see every edit" under the title, and search engines and
   feed readers see the new date. Cite and Share (on the essay page, the essays map, and the home Notes
   card) and the transfer links are automatic. The citation is NLM / Vancouver style, written once in
   `_includes/essay-citation.txt`; Cite also offers BibTeX and an RIS file for reference managers.
4. Provenance (optional). Put the unedited first draft in `original:` (plus `original_title`, `original_date`)
   and say who changed what in `editing:`. The page gets Essay / Markup / Provenance tabs: Markup is a
   redline of the original against the current text, computed in the browser, so there is nothing to mark
   by hand. The PDF gets a last page with the note and the original.
5. Build the PDF: `python3 tools/essay-pdf/build_pdf.py _essays/<name>.md` (needs `pip install pymupdf pyyaml`;
   no LaTeX). It writes `docs/essays/<pdf name>.pdf` in the LaTeX layout of the original PDFs, with the
   references and provenance page. To compile with real LaTeX instead, `tools/essay-pdf/md2tex.py` writes
   the same essay as a .tex file for `latexmk -xelatex`.
6. Share card: set `image: /img/og/<name>.png` in the front matter and run `python3 tools/og_cards.py`
   (rerun it if the title changes). It draws the 1200 x 630 picture that link previews show.
7. Delete the `published: false` line when it is ready. The home page's Notes section (the N line; every essay, newest first, also behind the notebook in `/room/`), the essays
   map, the RSS feed, the sitemap, and llms.txt all update on their own. Commit and push; GitHub Pages
   rebuilds in about a minute, and the "Check site" action (`.github/workflows/check.yml`) builds it again
   and flags broken internal links, missing titles, bad structured data, or images without alt text.
   To run the same check locally: `python3 tools/check_site.py _preview` after a preview build.

8. After the push deploys, tell search engines: `python3 tools/indexnow.py`. Google reads the sitemap
   (`/sitemap.xml`) through Search Console on its own schedule.

## Check yourself (review prompts under an essay)

Every essay has these; the site check fails without them. Under `prompts:` in the front matter, list 3 to 6 questions about its central ideas, not its
trivia. Each has an `id`, a `q`, an answer `a`, and a `source`: words copied exactly from the essay that the
answer rests on. The site check fails if the essay stops containing a source, so a revision cannot leave a
prompt teaching something the essay no longer says. Add at most one `kind: apply` prompt (a question about the
reader's own work, with no answer). Readers answer before they reveal, mark "I had it" or "Not yet", and the
page brings each prompt back after 1, 3, 7, 16, 35 and 90 days (back to tomorrow after a miss), shown as "Due
for review" on any essay. They can also download a calendar reminder, take the prompts to Anki, or copy a
prompt that sets the essay against their own field for their own AI. Everything stays in the reader's browser.

## Publications

The Research section on the home page (and the microscope in `/room/`) lists `_data/publications.yml`, newest first
within each `kind`, with topic buttons and counts added by `assets/site.js`. To add a paper, add an entry in its place (newest first within its
kind). `title`, `url`, `venue` are what the page shows; `cite` is the citation exactly as readers copy it;
`authors`, `cite_title`, `journal` (or `book` and `publisher`), `volume`, `issue`, `pages`, `doi` and `pmid`
are the same facts as fields, from which BibTeX and RIS are generated. Every row gets Cite and Share; Share
links to the DOI when there is one. The site check flags an entry that is missing a field.

Work in progress: every essay is labeled "Work in progress" on its page, on the essays map, on the home
Notes card, in its PDF, and in its structured data (`creativeWorkStatus`). The default is set once in
`_config.yml`; give an essay its own `status:` to change the wording, or `status: ""` to drop the label.

Feed: `/essays/feed.xml`.

Preview without Ruby: `pip install "python-liquid>=3" markdown pyyaml`, then
`python3 tools/preview.py --drafts` and `python3 -m http.server -d _preview 8000` → http://localhost:8000/

## The consumption list

The list lives in the library at `/library/consumption-list/`. It looks forward only: what I mean to read, watch and
hear next. One data file feeds it:

- `_data/consumption.yml`: every piece, in order, with its field. This file is the list; edit it by hand.
  Only the number, format, size, title, creator and field go in; private notes stay out of this repository.
  (It began as an import from a private text list. Do not re-run `import.py`: it would drop everything added since.)

To take a piece off once it is done, delete its line. To add one, copy a line and change it; `added:` is the date it
joined. Then run `python3 tools/consumption/update.py`, which renumbers the queue and rebuilds each piece's links, Free
flag and anchor (see `tools/consumption/LINKS.md`) and the star map.

The star map at `/library/consumption-list/map/` is a standalone page (no layout) that reads `data.json` and `sky.json`
beside it. `update.py` writes `data.json` from the list plus `tools/consumption/map.json`, which holds the field names,
the keystones and the links between works. A new field also needs a place in the head: add it to `GEO` in the map page.

## Seasons and holidays

`assets/season.js` themes the site by date: a faint seasonal page tint (light theme only) and a touch on the
figure's beanie in every drawing (snow in winter, a leaf in autumn, pi on Pi Day, 42 on Towel Day). Religious
holidays are left out on purpose. Lunar New Year and Mid-Autumn come from tables that end in 2030;
`tools/check_site.py` warns a year before.
