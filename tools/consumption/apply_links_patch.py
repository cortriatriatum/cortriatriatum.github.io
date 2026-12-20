#!/usr/bin/env python3
"""One-time patch: add links, free badges, item anchors, a Free filter, a paid-link disclosure and
schema.org ItemList markup to library/consumption-list/index.html. Safe to run twice (it checks first)."""
import re, sys, os
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
P = os.path.join(ROOT, 'library', 'consumption-list', 'index.html')
s = open(P, encoding='utf-8').read()
if 'consumption_links' in s:
    print('already patched'); sys.exit(0)

def sub_once(old, new, count=1):
    global s
    n = s.count(old)
    if n != count: sys.exit('anchor %r found %d times, expected %d' % (old[:60], n, count))
    s = s.replace(old, new)

# 1. data
sub_once('{%- assign _shelf = _all | where: "group", "shelf" %}',
         '{%- assign _shelf = _all | where: "group", "shelf" %}\n  {%- assign _links = site.data.consumption_links %}')

# 2. schema.org: the list itself, so search engines can read each piece as a Book, Movie, article...
sub_once('"numberOfItems": {{ _all | size }}}',
 '"numberOfItems": {{ _all | size }},\n   "mainEntity": {"@type": "ItemList", "itemListOrder": "https://schema.org/ItemListOrderAscending", "numberOfItems": {{ _all | size }}, "itemListElement": ['
 '{% for i in _all %}{% assign _k = i.title | append: " | " | append: i.creator %}{% assign L = _links[_k] %}'
 '{% case i.type %}{% when "Book", "Graphic novel" %}{% assign _st = "Book" %}{% when "Paper" %}{% assign _st = "ScholarlyArticle" %}'
 '{% when "Film", "Documentary" %}{% assign _st = "Movie" %}{% when "TV" %}{% assign _st = "TVSeries" %}{% when "Podcast" %}{% assign _st = "PodcastSeries" %}'
 '{% when "Game" %}{% assign _st = "VideoGame" %}{% when "Essay", "Blog post", "Story" %}{% assign _st = "Article" %}{% when "Report", "Filing", "Testimony", "Memo" %}{% assign _st = "Report" %}'
 '{% when "Video", "Clip", "Talk", "Lectures", "Lecture" %}{% assign _st = "VideoObject" %}{% else %}{% assign _st = "CreativeWork" %}{% endcase %}'
 '{"@type": "ListItem", "position": {{ forloop.index }}, "url": {{ page.url | append: "#" | append: L.id | absolute_url | jsonify }}, "item": {"@type": {{ _st | jsonify }}, "name": {{ i.title | remove: \'"\' | jsonify }}'
 '{% if i.creator != "" and i.creator %}, "creator": {{ i.creator | jsonify }}{% endif %}{% if L.canonical %}, "sameAs": {{ L.canonical | jsonify }}{% endif %}{% if L.free %}, "isAccessibleForFree": true{% endif %}}}'
 '{% unless forloop.last %},{% endunless %}{% endfor %}]}}')

# 3. CSS
sub_once('</style>', '''    .cl-it { scroll-margin-top: 84px; }
    .cl-it:target { background: color-mix(in srgb, var(--sun) 35%, var(--paper)); }
    a.cl-n { color: var(--soft); text-decoration: none; } a.cl-n:hover, a.cl-n:focus-visible { color: var(--pop); text-decoration: underline; }
    .cl-links { display: block; margin-top: 3px; font: 600 12px/1.6 var(--grot); }
    .cl-links a { color: var(--link); margin-right: 10px; white-space: nowrap; }
    .cl-links .paid { font-weight: 400; color: var(--soft); }
    .cl-free { font: 700 10px/1 var(--mono); letter-spacing: .06em; text-transform: uppercase; padding: 3px 6px; border-radius: 999px; background: color-mix(in srgb, var(--sun) 55%, var(--paper)); color: var(--ink); margin-left: 6px; vertical-align: 2px; }
    .cl-note { font: 14px/1.5 var(--body); color: var(--soft); max-width: 42rem; }
  </style>''')

# 4. each item: anchor id, free flag, links row. The key matches tools/consumption/build_links.py.
pre = ('{%- assign _k = i.title | append: " | " | append: i.creator %}{%- assign L = _links[_k] %}\n    ')
n = s.count('<li class="cl-it" data-type="{{ i.type }}"')
if n != 3: sys.exit('expected 3 item templates, found %d' % n)
s = s.replace('<li class="cl-it" data-type="{{ i.type }}"', pre + '<li class="cl-it" id="{{ L.id }}" data-free="{% if L.free %}1{% endif %}" data-type="{{ i.type }}"')
sub_once('<span class="cl-n">{{ i.n }}</span>', '<a class="cl-n" href="#{{ L.id }}" title="Link to this piece">{{ i.n }}</a>')
s = s.replace('<span class="cl-n"></span>', '<a class="cl-n" href="#{{ L.id }}" title="Link to this piece">#</a>')
links = ('{% if L.free %}<span class="cl-free">Free</span>{% endif %}{% if L.links %}<span class="cl-links">{% for l in L.links %}'
         '<a href="{{ l.url }}" target="_blank" rel="{% if l.rel == "paid" %}sponsored {% endif %}noopener">{{ l.label }}</a>'
         '{% if l.rel == "paid" %}<span class="paid">(paid link)</span> {% endif %}{% endfor %}</span>{% endif %}</span>')
n = s.count('<span class="cl-by">{{ i.creator }}</span></span>')
if n != 3: sys.exit('expected 3 creator spans, found %d' % n)
s = s.replace('<span class="cl-by">{{ i.creator }}</span></span>', '<span class="cl-by">{{ i.creator }}</span>' + links)

# 5. a note on the links, with the paid-link disclosure whenever any Bookshop.org link is on the page (FTC 16 CFR 255).
note = ('\n        <p class="cl-note">Each piece links to a free, legal copy where one exists (marked <span class="cl-free">Free</span>), '
        'otherwise to a library catalogue, PubMed, IMDb or where to stream it.{% if _links["_meta"].paid > 0 %} '
        '<b>Some book links are paid links:</b> if you buy through Bookshop.org, I earn a small commission at no cost to you, '
        'and part of every Bookshop.org sale goes to independent bookstores.{% endif %}</p>')
sub_once('so inspired.</p>', 'so inspired.</p>' + note)

# 6. Free filter
sub_once("var state = { type: '', size: '', q: '' };", "var state = { type: '', size: '', q: '', free: false };")
sub_once("(!state.q || li.dataset.text.indexOf(state.q) >= 0)", "(!state.q || li.dataset.text.indexOf(state.q) >= 0) && (!state.free || li.dataset.free === '1')")
sub_once("  q.addEventListener('input',", """  var nFree = items.filter(function (li) { return li.dataset.free === '1'; }).length;
  if (nFree) { var fb = document.createElement('button'); fb.type = 'button'; fb.className = 'cl-chip'; fb.textContent = 'Free ' + nFree; fb.setAttribute('aria-pressed', 'false');
    fb.addEventListener('click', function () { state.free = !state.free; fb.setAttribute('aria-pressed', String(state.free)); apply(); });
    count.parentNode.insertBefore(fb, count); }
  q.addEventListener('input',""")

open(P, 'w', encoding='utf-8').write(s)
print('patched', P)
