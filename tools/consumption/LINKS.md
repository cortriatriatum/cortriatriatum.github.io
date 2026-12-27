# Links on the consumption list

`_data/consumption_links.yml` gives every piece an anchor id (`/library/consumption-list/#dune-messiah-frank-herbert`),
a Free flag and its links. Re-make it after every edit to the list:

    python3 tools/consumption/update.py

- `verified_links.json`: direct links, each checked by fetching the page (title matched) on 2026-12-19 or 2026-12-27, with a free flag.
- `paper_links.json`: DOI / PubMed / PubMed Central ids, matched in Crossref and PubMed and checked by hand.
- `isbns.json` (optional, `{"Title as on the list": "978…"}`): adds a Bookshop.org paid link (affiliate 133723).
  The page then shows "(paid link)" beside it, marks it rel="sponsored", and adds the disclosure line under the intro.
- `originals.json` (`{"Title, Creator": url}`): where to find each original work. An entry is the version to read, watch or hear;
  when that is someone else's explanation, `original: ["Title, Creator"]` in the list credits the source under it.
- Everything else gets a search link built from its title (Open Library, IMDb, JustWatch, YouTube, Steam, DuckDuckGo).
