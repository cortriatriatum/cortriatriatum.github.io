#!/usr/bin/env python3
"""Build anki-addons/index.html: one self-contained static page, numbers baked in.

The page has no front matter, no Jekyll includes and no JavaScript beyond the
theme switch, so Jekyll copies it through untouched and it renders with no
network call.

Refreshing it, roughly once a year:

  1. Open https://ankiweb.net/shared/addons, select the whole table, copy it.
  2. Save as tools/anki-addons/snapshots/ankiweb-YYYY-MM-DD.txt
  3. python3 tools/anki_addons.py          (reads the newest snapshot)
  4. Check the diff, commit.

There is no automatic fetch, and there cannot be a simple one: that page is a
SvelteKit app that renders its table in the browser, so a plain HTTP GET returns
a 1.4 KB shell containing "JavaScript is required." and no data. Getting it
without a browser would need either a JSON endpoint (none found as of
2026-12-29) or a headless browser, which is more machinery than an annual
count is worth.

A guard still applies: if a snapshot parses to less than GUARD_FRACTION of the
last recorded total, nothing is written, because that means a partial copy.
tools/anki-addons/history.csv keeps that running record, one row per count.

Each add-on occupies two lines of the copied text: the name, then
"<ratings>\t<last updated>\t<anki versions>".
"""

from __future__ import annotations

import argparse
import csv
import datetime as dt
import html
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
WORK = ROOT / "tools" / "anki-addons"
SNAPSHOTS = WORK / "snapshots"
HISTORY = WORK / "history.csv"
PAGE = ROOT / "anki-addons" / "index.html"
DEV = ROOT / "_includes" / "ink" / "dev.html"

GUARD_FRACTION = 0.80

ROW = re.compile(r"^ ?(\d+)\t(\d{4}-\d{2}-\d{2})\t(.*)$")


# ---------------------------------------------------------------- parsing

def parse(text: str) -> list[dict]:
    lines = text.split("\n")
    rows, i = [], 0
    while i < len(lines) - 1:
        m = ROW.match(lines[i + 1])
        if m:
            name = lines[i].rstrip("\t").strip()
            if name:
                rows.append(
                    {
                        "ratings": int(m.group(1)),
                        "updated": m.group(2),
                        "versions": m.group(3).strip(),
                    }
                )
            i += 2
        else:
            i += 1
    return rows



# ---------------------------------------------------------------- metrics

def min_version(spec: str) -> str | None:
    """Oldest Anki claimed. '26.09.4~' -> '26.09.4'. '<=26.11' is a cap, not a floor."""
    if not spec or spec.startswith("<="):
        return None
    return spec.rstrip("~").strip() or None


def era(spec: str) -> str:
    v = min_version(spec)
    if v is None:
        return "Capped / unstated"
    head = v.split(".")[0]
    if head == "2":
        return "2.1.x"
    try:
        year = int(head)
    except ValueError:
        return "Capped / unstated"
    return "23.x or older" if year <= 23 else f"{year}.x"


ERA_ORDER = ["2.1.x", "23.x or older", "24.x", "25.x", "26.x", "Capped / unstated"]

RATING_BUCKETS = [
    ("none", lambda n: n == 0),
    ("1-9", lambda n: 1 <= n <= 9),
    ("10-49", lambda n: 10 <= n <= 49),
    ("50-99", lambda n: 50 <= n <= 99),
    ("100-499", lambda n: 100 <= n <= 499),
    ("500+", lambda n: n >= 500),
]


def measure(rows: list[dict], taken: dt.date) -> dict:
    total = len(rows)
    ratings = sorted(r["ratings"] for r in rows)
    dates = [dt.date.fromisoformat(r["updated"]) for r in rows]

    def since(days: int) -> int:
        return sum(1 for d in dates if d >= taken - dt.timedelta(days=days))

    years: dict[int, int] = {}
    for d in dates:
        years[d.year] = years.get(d.year, 0) + 1

    eras: dict[str, int] = {}
    for r in rows:
        k = era(r["versions"])
        eras[k] = eras.get(k, 0) + 1

    mid = total // 2
    return {
        "date": taken,
        "total": total,
        "total_ratings": sum(ratings),
        "median": ratings[mid] if total % 2 else (ratings[mid - 1] + ratings[mid]) / 2,
        "mean": sum(ratings) / total,
        "unrated": sum(1 for n in ratings if n == 0),
        "share_le2": sum(1 for n in ratings if n <= 2),
        "updated_7d": since(7),
        "updated_30d": since(30),
        "updated_365d": since(365),
        "stale_2y": sum(1 for d in dates if (taken - d).days > 730),
        "oldest": min(dates),
        "by_year": [(y, years[y]) for y in sorted(years, reverse=True)],
        "by_era": [(k, eras[k]) for k in ERA_ORDER if k in eras]
        + [(k, v) for k, v in sorted(eras.items()) if k not in ERA_ORDER],
        "ratings_hist": [(lab, sum(1 for n in ratings if t(n))) for lab, t in RATING_BUCKETS],
    }


# ---------------------------------------------------------------- history
# Kept because the publish guard compares against the last recorded total.

def read_history() -> list[dict]:
    if not HISTORY.exists():
        return []
    with HISTORY.open(encoding="utf-8") as fh:
        return list(csv.DictReader(fh))


def write_history(hist: list[dict], m: dict) -> list[dict]:
    cols = ["date", "total", "updated_30d", "unrated", "stale_2y"]
    row = {k: str(m[k]) for k in cols[1:]}
    row["date"] = m["date"].isoformat()
    hist = [h for h in hist if h["date"] != row["date"]] + [{k: row[k] for k in cols}]
    hist.sort(key=lambda h: h["date"])
    HISTORY.parent.mkdir(parents=True, exist_ok=True)
    with HISTORY.open("w", encoding="utf-8", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=cols)
        w.writeheader()
        w.writerows(hist)
    return hist


# ---------------------------------------------------------------- rendering

def e(s) -> str:
    return html.escape(str(s), quote=True)


def num(n) -> str:
    return f"{int(n):,}"


def chart(items: list[tuple], total: int, *, accent: str = "", note: str = "") -> str:
    """One chart idiom, used for every distribution. items: (label, count) in order."""
    top = max((c for _, c in items), default=1) or 1
    out = ['<div class="chart">']
    for label, count in items:
        hot = " hot" if accent and str(label) in accent.split("|") else ""
        out.append(
            f'<div class="r{hot}">'
            f'<span class="lab">{e(label)}</span>'
            f'<span class="track"><span class="fill" style="width:{count / top * 100:.2f}%"></span></span>'
            f'<span class="val">{num(count)}<i>{count / total * 100:.1f}%</i></span>'
            f"</div>"
        )
    out.append("</div>")
    if note:
        out.append(f'<p class="note">{note}</p>')
    return "\n".join(out)


PAGE_TEMPLATE = """<!DOCTYPE html>
<!-- Generated by tools/anki_addons.py on {built}. Do not edit by hand; it is
     overwritten on each count. Change the generator instead. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>State of Anki add-ons</title>
<meta name="description" content="Every add-on listed on AnkiWeb, counted at the end of 2026: how many there are, how many are still maintained, which versions of Anki they target and how ratings are spread.">
<link rel="canonical" href="https://cortriatriatum.github.io/anki-addons/">
<meta property="og:type" content="website">
<meta property="og:title" content="State of Anki add-ons">
<meta property="og:description" content="{total} add-ons listed on AnkiWeb, counted. How many are still maintained, which Anki they target, and how ratings are spread.">
<meta property="og:url" content="https://cortriatriatum.github.io/anki-addons/">
<meta property="og:image" content="https://cortriatriatum.github.io/img/share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700;12..96,800&family=Literata:opsz,wght@7..72,400;7..72,600&family=JetBrains+Mono:wght@400;500&display=swap">
<script>
  /* Same origin as the rest of the site, so a saved Dark/Light choice carries over. */
  try {{ var t = localStorage.getItem('theme'); if (t === 'dark' || t === 'light') document.documentElement.setAttribute('data-theme', t); }} catch (e) {{}}
</script>
<style>
:root{{
  --paper:#FFFFFF; --ink:#121212; --soft:#66665F; --rule:#E6E6E0; --tint:#F4F4EF;
  --pop:#E2552E; --night:#2E4A6B; --link:#1F4E8C;
  --grot:"Bricolage Grotesque",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;
  --body:"Literata",Georgia,"Times New Roman",serif;
  --mono:"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,monospace;
  color-scheme:light;
}}
@media (prefers-color-scheme:dark){{:root:not([data-theme="light"]){{
  --paper:#141413; --ink:#F0EFE9; --soft:#A3A39C; --rule:#2B2B28; --tint:#1C1C1A;
  --pop:#F07A55; --night:#9DB8D6; --link:#9CC0F0; color-scheme:dark}}}}
:root[data-theme="dark"]{{
  --paper:#141413; --ink:#F0EFE9; --soft:#A3A39C; --rule:#2B2B28; --tint:#1C1C1A;
  --pop:#F07A55; --night:#9DB8D6; --link:#9CC0F0; color-scheme:dark}}

*{{box-sizing:border-box}}
html{{-webkit-text-size-adjust:100%}}
body{{margin:0;background:var(--paper);color:var(--ink);font:400 17px/1.6 var(--body);
  padding:0 max(20px,env(safe-area-inset-left,0px))}}
a{{color:inherit;text-underline-offset:3px;text-decoration-thickness:1px}}
a:hover{{color:var(--link)}}
:focus-visible{{outline:2px solid var(--pop);outline-offset:3px}}
.skip{{position:absolute;left:-9999px;top:8px;background:var(--ink);color:var(--paper);padding:8px 12px;z-index:9}}
.skip:focus{{left:12px}}

.wrap{{max-width:880px;margin:0 auto;padding-block:26px 70px}}
.top{{font:600 14px/1 var(--grot);padding-bottom:30px}}
.top a{{text-decoration:none;color:var(--soft)}}
.top a:hover{{color:var(--ink)}}

.kick{{font:500 11px/1 var(--mono);letter-spacing:.09em;text-transform:uppercase;color:var(--soft);margin:0 0 14px}}
h1{{font-family:var(--grot);font-weight:800;font-size:clamp(34px,5.4vw,58px);line-height:1;
  letter-spacing:-.035em;margin:0 0 16px;text-wrap:balance}}
.lede{{font-size:19px;color:var(--soft);max-width:60ch;margin:0 0 10px}}
.stamp{{font:500 12px/1.6 var(--mono);color:var(--soft);margin:0 0 40px}}
.stamp b{{color:var(--ink)}}

/* the headline numbers: identical cards */
.big{{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin:0 0 10px}}
.big div{{border:2px solid var(--ink);border-radius:10px;padding:13px 15px 15px}}
.big b{{display:block;font:800 clamp(28px,4vw,42px)/1 var(--grot);letter-spacing:-.03em;font-variant-numeric:tabular-nums}}
.big span{{display:block;font-size:14.5px;color:var(--soft);margin-top:5px;line-height:1.35}}

section{{border-top:1.5px solid var(--ink);margin-top:48px;padding-top:30px}}
h2{{font-family:var(--grot);font-weight:800;font-size:clamp(21px,2.5vw,28px);line-height:1.12;
  letter-spacing:-.02em;margin:0 0 6px;text-wrap:balance}}
section > p.intro{{color:var(--soft);max-width:58ch;margin:0 0 24px}}
p.note{{font-size:15px;line-height:1.55;color:var(--soft);max-width:62ch;margin:18px 0 0}}
p.note b{{color:var(--ink);font-variant-numeric:tabular-nums}}

/* ONE chart idiom, shared by every distribution on the page */
.chart{{display:grid;gap:7px}}
.chart .r{{display:grid;grid-template-columns:minmax(74px,124px) minmax(0,1fr) minmax(86px,96px);
  gap:12px;align-items:center}}
.chart .lab{{font:500 12.5px/1.3 var(--mono);color:var(--soft);text-align:right;
  overflow:hidden;text-overflow:ellipsis;white-space:nowrap}}
.chart .track{{position:relative;height:24px;background:var(--tint);border-radius:3px;
  background-image:repeating-linear-gradient(to right,var(--rule) 0 1px,transparent 1px 25%);
  background-size:100% 100%}}
.chart .fill{{position:absolute;inset:0 auto 0 0;background:var(--night);border-radius:3px;min-width:3px}}
.chart .r.hot .fill{{background:var(--pop)}}
.chart .r.hot .lab{{color:var(--ink)}}
.chart .val{{font:500 12.5px/1.3 var(--mono);white-space:nowrap;font-variant-numeric:tabular-nums}}
.chart .val i{{font-style:normal;color:var(--soft);display:inline-block;min-width:44px;text-align:right}}
@media (max-width:600px){{
  .chart .r{{grid-template-columns:minmax(58px,80px) minmax(0,1fr) 74px;gap:8px}}
  .chart .lab,.chart .val{{font-size:11px}}
  .chart .val i{{min-width:34px}}
}}

code{{font:500 13px/1 var(--mono);background:var(--tint);padding:2px 5px;border-radius:4px}}
.foot{{border-top:1.5px solid var(--ink);margin-top:48px;padding-top:22px;
  font:500 12.5px/1.7 var(--mono);color:var(--soft)}}
</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>

<div class="wrap">
<nav class="top" aria-label="Site"><a href="/">&larr; Back</a></nav>

<main id="main">

<p class="kick">Dev &middot; instrumentation</p>
<h1>State of Anki add-ons</h1>
<p class="lede">Every add-on listed publicly on AnkiWeb, counted at the end of 2026: how large
the catalogue is, how much of it is still being maintained, which versions of Anki it targets,
and how thinly attention is spread across it. Counted by hand, so it stands until the next
count rather than tracking the index live.</p>
<p class="stamp">Counted <b>{date}</b> &middot; <b>{total}</b> listings &middot; oldest still-listed
entry last touched {oldest}</p>

<div class="big">
  <div><b>{total}</b><span>add-ons listed</span></div>
  <div><b>{updated_30d}</b><span>updated in the last 30 days</span></div>
  <div><b>{unrated_pct}%</b><span>never rated by anyone</span></div>
  <div><b>{stale_pct}%</b><span>untouched for over two years</span></div>
</div>
<p class="note">These are counts of <em>listings</em>, not of working add-ons. The index holds test
uploads, placeholders, abandoned forks and a few entries whose own titles say they are broken.
Nothing is filtered out: any rule for what counts as a real add-on would be a judgment call, and
leaving the figure unfiltered keeps it checkable against the index itself.</p>

<section>
<h2>When each was last updated</h2>
<p class="intro">Every add-on counted once, in the year of its most recent update. This is a
picture of what is still being maintained, not of when things were first written.</p>
{chart_years}
</section>

<section>
<h2>Which Anki they target</h2>
<p class="intro">The oldest Anki version each add-on claims. On AnkiWeb a <code>~</code> means
that version and newer; a <code>&lt;=</code> means the add-on is capped and stops there.</p>
{chart_eras}
</section>

<section>
<h2>How ratings are spread</h2>
<p class="intro">The number AnkiWeb prints beside each add-on. Almost the whole catalogue sits
near zero.</p>
{chart_ratings}
</section>

</main>

<p class="foot"><a href="/">&larr; Back</a> &middot; counted {date} &middot; generated {built}</p>
</div>
</body>
</html>
"""


def render(m: dict) -> str:
    pct = lambda n: f"{n / m['total'] * 100:.1f}"
    years = [(str(y), c) for y, c in m["by_year"]]
    recent = "|".join(str(y) for y, _ in m["by_year"] if y >= m["date"].year - 1)

    return PAGE_TEMPLATE.format(
        built=dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%d %H:%M UTC"),
        date=m["date"].isoformat(),
        oldest=m["oldest"].isoformat(),
        total=num(m["total"]),
        updated_30d=num(m["updated_30d"]),
        unrated_pct=pct(m["unrated"]),
        stale_pct=pct(m["stale_2y"]),
        chart_years=chart(
            years, m["total"], accent=recent,
            note=f"<b>{num(m['updated_7d'])}</b> were updated in the last week and "
                 f"<b>{num(m['updated_365d'])}</b> in the last year. The rest is archive: "
                 f"<b>{num(m['stale_2y'])}</b> have not been touched in two years. That is not "
                 f"the same as broken: a small add-on that does one thing can sit untouched for "
                 f"years and still work, so the date measures attention rather than health.",
        ),
        chart_eras=chart(
            m["by_era"], m["total"], accent="2.1.x",
            note="A declared floor of 2.1.x is not a promise that the add-on still runs. Authors "
                 "set that field themselves and AnkiWeb never re-checks it, so it records what "
                 "someone once believed rather than what works today. It is also the largest "
                 "single block in the catalogue.",
        ),
        chart_ratings=chart(
            m["ratings_hist"], m["total"], accent="none",
            note=f"Median <b>{m['median']:g}</b>, mean <b>{m['mean']:.1f}</b>, "
                 f"<b>{num(m['total_ratings'])}</b> in total, and "
                 f"<b>{m['share_le2'] / m['total'] * 100:.0f}%</b> of the catalogue carries two "
                 f"ratings or fewer. This is the number AnkiWeb prints beside each name, read here "
                 f"as a count of ratings because that is how the site presents it, though it is "
                 f"not confirmed against AnkiWeb's own documentation. It counts people who chose "
                 f"to click, so it tracks reach more than quality, and download counts are not "
                 f"published at all \\u2014 nothing here shows how many people run any of these.",
        ),
    )


def patch_dev(total: int) -> bool:
    """Keep the count in the site's Dev section in step with the page."""
    if not DEV.exists():
        return False
    s = DEV.read_text(encoding="utf-8")
    new = re.sub(r"(<span data-aa-total>)[^<]*(</span>)", rf"\g<1>{num(total)}\g<2>", s)
    if new == s:
        return False
    DEV.write_text(new, encoding="utf-8")
    return True


# ---------------------------------------------------------------- main

def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--snapshot", type=pathlib.Path,
                    help="a saved copy of the index; default is the newest in "
                         "tools/anki-addons/snapshots/")
    args = ap.parse_args()

    snap = args.snapshot
    if snap is None:
        snaps = sorted(SNAPSHOTS.glob("ankiweb-*.txt"))
        if not snaps:
            print(f"No snapshot in {SNAPSHOTS}. See the docstring.", file=sys.stderr)
            return 1
        snap = snaps[-1]
    text = snap.read_text(encoding="utf-8")
    found = re.search(r"(\d{4}-\d{2}-\d{2})", snap.name)
    taken = dt.date.fromisoformat(found.group(1)) if found else dt.date.today()

    rows = parse(text)
    if not rows:
        if "JavaScript is required" in text or len(text) < 5000:
            print(
                f"Parsed 0 add-ons: {snap.name} is a {len(text)}-byte app shell, not the index. "
                f"It looks like a raw HTTP response rather than a copy of the rendered table. "
                f"Open the page in a browser, select the table, and paste that instead.",
                file=sys.stderr,
            )
        else:
            print(f"Parsed 0 add-ons from {snap.name}. Has the index layout changed?", file=sys.stderr)
        return 1

    hist = read_history()
    if hist:
        last = int(hist[-1]["total"])
        if len(rows) < last * GUARD_FRACTION:
            print(
                f"Refusing to publish: parsed {len(rows)} add-ons, but the last recorded "
                f"total was {last}. That is below {GUARD_FRACTION:.0%}, so the index was "
                f"probably truncated or paginated. Nothing written.",
                file=sys.stderr,
            )
            return 3

    m = measure(rows, taken)
    write_history(hist, m)
    PAGE.parent.mkdir(parents=True, exist_ok=True)
    PAGE.write_text(render(m), encoding="utf-8")

    print(f"{m['total']} add-ons counted for {taken} -> {PAGE.relative_to(ROOT)}")
    if patch_dev(m["total"]):
        print(f"  updated the count in {DEV.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
