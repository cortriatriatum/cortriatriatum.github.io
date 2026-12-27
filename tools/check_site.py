#!/usr/bin/env python3
"""Sanity checks on a built site (the Jekyll output folder). Standard library only.

    python3 tools/check_site.py _site       # in CI, after the Pages build
    python3 tools/check_site.py _preview    # locally, after tools/preview.py

Checks every HTML page outside the me/ redirect stubs:
  - it has a <title>, and a canonical link unless it is the 404 page;
  - every JSON-LD block parses;
  - images carry alt text;
  - no link or asset points at the old /me/ address or at localhost;
  - every internal link and asset resolves to a file in the build (anchors included, for same-page links);
  - Cite and Share: the #citable registry parses, every data-cite-id / data-cite-panel / data-share on the
    page names an entry in it, and every entry has what the citation formats need.
  - Check yourself: on each essay, every prompt has a question; every prompt that is not kind: apply has an
    answer and a source, and the source appears word for word in the essay's text. Every essay has 3 to 6
    prompts, at most one of them kind: apply.
Exits 1 and lists the problems if any check fails.
"""
import html
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote

SITE_HOSTS = {"cortriatriatum.github.io"}
# Other GitHub Pages project sites served under this host from their own repositories.
OTHER_SITES = ()  # /lifeinweeks/ moved into this repo in Dec 2026, so its links are checked like any page
# Anchors that a page's script handles instead of an element id: index.html opens the Subscribe and Contact dialogs
# and moves to a stop on its loop;
# essay pages open their Markup, Edits, and Provenance tabs.
SCRIPT_ANCHORS = {"tramup", "subway", "subscribe", "trade", "markup", "edits", "original",
                  # stops on the home page's loop (assets/world.js) and the contact dialog
                  "contact", "room", "tram", "street", "subway", "notes", "research", "platform", "train", "hill", "lab"}


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.title = None
        self.canonical = None
        self.ids = set()
        self.links = []           # (tag, url)
        self.ld = []
        self.citable = None
        self.cite_refs = []      # ids named by data-cite-id, data-cite-panel, data-share
        self.no_alt = 0
        self._in = None
        self._buf = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"):
            self.ids.add(a["id"])
        if tag == "a" and a.get("name"):
            self.ids.add(a["name"])
        if tag == "title" or (tag == "script" and a.get("type") == "application/ld+json"):
            self._in, self._buf = tag, []
        if tag == "script" and a.get("id") == "citable":
            self._in, self._buf = "citable", []
        for attr in ("data-cite-id", "data-cite-panel", "data-share"):
            if a.get(attr):
                self.cite_refs.append(a[attr])
        if tag == "link" and a.get("rel") == "canonical":
            self.canonical = a.get("href")
        if tag == "img" and a.get("alt") is None:
            self.no_alt += 1
        for attr in ("href", "src"):
            if a.get(attr) and not (tag == "link" and a.get("rel") in ("preconnect", "dns-prefetch")):
                self.links.append((tag, a[attr]))

    def handle_data(self, data):
        if self._in:
            self._buf.append(data)

    def handle_endtag(self, tag):
        if self._in == tag or (self._in == "citable" and tag == "script"):
            text = "".join(self._buf).strip()
            if tag == "title":
                self.title = text
            elif self._in == "citable":
                self.citable = text
            else:
                self.ld.append(text)
            self._in = None


def target(root, page_path, url):
    """Map an internal URL to (file, fragment), or None for external, mailto, data, etc."""
    parts = urlsplit(url)
    if parts.scheme in ("mailto", "tel", "data", "javascript"):
        return None
    if parts.scheme in ("http", "https"):
        if parts.netloc not in SITE_HOSTS:
            return None
        path = parts.path
    elif parts.scheme:
        return None
    else:
        path = parts.path
    if path.startswith(OTHER_SITES):
        return None
    if not path:  # same-page anchor
        return page_path, parts.fragment
    base = root if path.startswith("/") else page_path.parent
    f = (base / unquote(path.lstrip("/"))).resolve()
    if path.endswith("/") or f.is_dir():
        f = f / "index.html"
    elif not f.suffix and (f.parent / (f.name + ".html")).exists():
        f = f.parent / (f.name + ".html")
    return f, parts.fragment


# Fields cite-share.js needs to write the citation, BibTeX, and RIS for each kind of item.
NEEDS = {
    "essay": ("title", "url", "date", "cite", "key"),
    "article": ("title", "url", "cite", "authors", "cite_title", "journal", "year"),
    "abstract": ("title", "url", "cite", "authors", "cite_title", "journal", "year"),
    "preprint": ("title", "url", "cite", "authors", "cite_title", "journal", "year"),
    "chapter": ("title", "url", "cite", "authors", "cite_title", "book", "publisher", "year"),
}


def check_citable(rel, pg):
    if not pg.cite_refs and pg.citable is None:
        return []
    if pg.citable is None:
        return [f"{rel}: has Cite/Share hooks but no #citable registry"]
    try:
        db = json.loads(pg.citable)
    except ValueError as e:
        return [f"{rel}: #citable registry does not parse ({e})"]
    out = []
    for group, entries in db.items():
        for key, r in entries.items():
            kind = r.get("type") or r.get("kind")
            missing = [f for f in NEEDS.get(kind, ("title", "url", "cite")) if not r.get(f)]
            if kind not in NEEDS:
                out.append(f"{rel}: citable {group}:{key} has unknown kind {kind!r}")
            if missing:
                out.append(f"{rel}: citable {group}:{key} is missing {', '.join(missing)}")
    for ref in sorted(set(pg.cite_refs)):
        group, _, key = ref.partition(":")
        if key not in db.get(group, {}):
            out.append(f"{rel}: Cite/Share names {ref}, which is not in the registry")
    return out


def _norm(s):
    s = html.unescape(s).replace("\u2019", "'").replace("\u2018", "'").replace("\u201c", '"').replace("\u201d", '"')
    return re.sub(r"\s+", " ", s).strip().lower()


def check_prompts(rel, raw):
    """Check yourself (_includes/recall.html): every answer is tied to words the essay actually contains."""
    m = re.search(r'<script type="application/json" id="recallData">(.*?)</script>', raw, re.S)
    if not m:
        return []
    try:
        data = json.loads(m.group(1))
    except ValueError as e:
        return [f"{rel}: #recallData does not parse ({e})"]
    url = "/" + rel[: -len("index.html")] if rel.endswith("index.html") else "/" + rel
    body = re.search(r'id="view-revised"[^>]*>(.*?)(?:<section class="recall"|<section class="refs")', raw, re.S)
    text = _norm(re.sub(r"<[^>]+>", " ", body.group(1))) if body else ""
    out, seen = [], set()
    here = [p for p in data if p.get("url") == url]
    if not 3 <= len(here) <= 6:
        out.append(f"{rel}: has {len(here)} Check yourself prompts; every essay needs 3 to 6 (see WRITING.md)")
    if sum(p.get("kind") == "apply" for p in here) > 1:
        out.append(f"{rel}: more than one kind: apply prompt")
    for p in data:
        if p.get("url") != url:
            continue
        pid = p.get("id", "?")
        if pid in seen:
            out.append(f"{rel}: prompt id {pid} is used twice")
        seen.add(pid)
        if not p.get("q"):
            out.append(f"{rel}: prompt {pid} has no question")
        if p.get("kind") == "apply":
            continue
        if not p.get("a") or not p.get("source"):
            out.append(f"{rel}: prompt {pid} needs an answer and a source (or kind: apply)")
        elif _norm(p["source"]) not in text:
            out.append(f"{rel}: prompt {pid}: source not found word for word in the essay: {p['source'][:60]}")
    return out


def check_season_tables(repo):
    """assets/season.js takes some holiday dates from hand-checked tables. Warn a year before they run out."""
    import datetime
    js = repo / "assets" / "season.js"
    if not js.exists():
        return []
    m = re.search(r"var TABLE_END = (\d{4});", js.read_text(encoding="utf-8"))
    if m and int(m.group(1)) - datetime.date.today().year < 1:
        return [f"assets/season.js: holiday tables end in {m.group(1)}; add the next years' dates (Lunar New Year, Mid-Autumn)"]
    return []


def main(root):
    root = Path(root).resolve()
    problems = check_season_tables(Path(__file__).resolve().parent.parent)
    pages = {}
    for p in sorted(root.rglob("*.html")):
        rel = p.relative_to(root).as_posix()
        if rel.startswith("me/") or rel.startswith("google"):
            continue
        pg = Page()
        raw = p.read_text(encoding="utf-8", errors="replace")
        pg.feed(raw)
        pages[p] = pg
        problems += check_prompts(rel, raw)
    for p, pg in pages.items():
        rel = p.relative_to(root).as_posix()
        if not pg.title:
            problems.append(f"{rel}: no <title>")
        if not pg.canonical and rel != "404.html":
            problems.append(f"{rel}: no canonical link")
        for i, block in enumerate(pg.ld):
            try:
                json.loads(block)
            except ValueError as e:
                problems.append(f"{rel}: JSON-LD block {i + 1} does not parse ({e})")
        problems += check_citable(rel, pg)
        if pg.no_alt:
            problems.append(f"{rel}: {pg.no_alt} image(s) without alt text")
        for tag, url in pg.links:
            low = url.lower()
            if "localhost" in low or "127.0.0.1" in low:
                problems.append(f"{rel}: link to a local address: {url}")
                continue
            parts = urlsplit(url)
            if parts.path.startswith("/me/") and (not parts.netloc or parts.netloc in SITE_HOSTS):
                problems.append(f"{rel}: link to the old /me/ address: {url}")
                continue
            t = target(root, p, url)
            if t is None:
                continue
            f, frag = t
            if not f.exists():
                problems.append(f"{rel}: broken {tag} -> {url}")
            elif frag and f == p and frag not in pg.ids and frag not in SCRIPT_ANCHORS:
                problems.append(f"{rel}: missing anchor #{frag}")
    print(f"checked {len(pages)} pages")
    for line in problems:
        print("  " + line)
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else "_site"))
