#!/usr/bin/env python3
"""Build _data/consumption_links.yml: links, a free flag and an anchor id for every piece on the list.

    python3 tools/consumption/build_links.py

Run by update.py after any edit to the list. It reads _data/consumption.yml and the hand-checked files beside this script:
  verified_links.json  direct links checked by fetching each page (title matched), with a free flag
  originals.json       where to find each original work credited on the list ("original" in consumption.yml)
  paper_links.json     DOI / PMID / PMCID for each paper, matched in Crossref and PubMed and checked by hand
Everything else gets a search link built from the title (Open Library, IMDb, JustWatch, YouTube, Steam),
which can't point at the wrong page. Public-domain books also get a Project Gutenberg search.
Bookshop.org paid links appear only for books with an ISBN in isbns.json (affiliate 133723).
"""
import json, os, re, sys, unicodedata, urllib.parse as up
import yaml

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
AFFILIATE = '133723'

def load(name, default):
    p = os.path.join(HERE, name)
    return json.load(open(p, encoding='utf-8')) if os.path.exists(p) else default

items = yaml.safe_load(open(os.path.join(ROOT, '_data', 'consumption.yml'), encoding='utf-8'))
verified = {k: v for k, v in load('verified_links.json', {}).items() if not k.startswith('_')}
papers = load('paper_links.json', {})
originals = load('originals.json', {})  # {"Title, Creator": url}: the source work credited under an entry that explains it better
isbns = load('isbns.json', {})

# Books whose text is public domain in the US and which Project Gutenberg carries (title as on the list).
PUBLIC_DOMAIN = {
    "Unto This Last", "An Essay on the Principle of Population", "The Metamorphosis", "The Kingdom of God Is Within You",
    "Adventures of Huckleberry Finn", "The World Set Free", "The War of the Worlds",
    "Essays", "Parallel Lives", "Science and Hypothesis",
    "The Strange Case of Dr. Jekyll and Mr. Hyde", "The Death of Ivan Ilyich", "Meditations", "Hamlet", "Middlemarch",
    "Meditations on First Philosophy", "An Enquiry Concerning Human Understanding", "Groundwork of the Metaphysics of Morals",
    "The Hound of the Baskervilles", "The Count of Monte Cristo", "Flatland", "Relativity: The Special and the General Theory",
    "The Federalist Papers", "The Prince", "War and Peace", "Macbeth", "The Problems of Philosophy", "On the Origin of Species",
    "Democracy in America", "Notes from Underground", "Lombard Street", "A Journal of the Plague Year", "The Wealth of Nations (abridged)",
    "The Theory of Moral Sentiments", "Frankenstein", "Crime and Punishment", "The Brothers Karamazov", "The Divine Comedy",
    "The Republic", "On Liberty", "Moby-Dick", "Anna Karenina", "Don Quixote", "Madame Bovary", "Heart of Darkness",
    "The Histories", "History of the Peloponnesian War", "The Gallic War", "The Autobiography of Benjamin Franklin",
    "Personal Memoirs of U.S. Grant", "King Lear", "Letters from a Stoic", "Nicomachean Ethics", "On the Genealogy of Morals",
    "Ward No. 6 and Other Stories", "On War (abridged)", "The Murder of Roger Ackroyd", "We", "The Analects",
    "The Varieties of Religious Experience", "Confessions", "The Worst Journey in the World", "Three Men in a Boat", "Right Ho, Jeeves",
    "Pride and Prejudice", "Mrs Dalloway", "Siddhartha", "Leaves of Grass", "The Enchiridion",
}
# Poems old enough to be free to read anywhere.
OLD_POEMS = ['Ozymandias', 'The Road Not Taken', 'Dulce et Decorum Est', 'Sonnet 73', 'To Autumn', 'After great pain', 'The Love Song', 'The Second Coming']
BOOKISH = {'Book', 'Graphic novel'}
# Copyrighted stories and essays that live in books: point to the book, not to unlicensed copies.
IN_BOOKS = {'"The Hedgehog and the Fox"', '"The Last Question"', '"Harrison Bergeron"', '"The Ones Who Walk Away from Omelas"', '"The Two Cultures"'}
SCREEN = {'Film', 'Documentary', 'TV'}
WATCH = {'Video', 'Clip', 'Talk'}

def q(s): return up.quote_plus(s)
def clean_title(t): return re.sub(r'\s+', ' ', t.replace('"', '').replace('\u2026', '')).strip()
def clean_creator(c):
    c = re.sub(r'\(.*?\)', '', c or '')
    c = re.sub(r',?\s*(trans\.|eds?\.|ed\.)', '', c)
    return c.strip(' ,')
def year_of(t):
    m = re.search(r'\((\d{4})', t); return m.group(1) if m else ''
def bare(t): return re.sub(r'\s*\(\d{4}[^)]*\)\s*$', '', t).strip()

def slug(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')[:70].strip('-')

def search(t, c): return ['Search', 'https://duckduckgo.com/?q=' + q((clean_title(t) + ' ' + clean_creator(c)).strip()), False]

out, seen = {'_meta': {'paid': 0}}, {}
stats = {'verified': 0, 'paper': 0, 'free': 0, 'search_only': 0, 'paid': 0}
for i in items:
    t, c, ty = i['title'], i.get('creator') or '', i['type']
    key = t + ' | ' + c
    links, free = [], False
    v = verified.get(key) or verified.get(t)
    if v:
        stats['verified'] += 1
        for label, url, f in v:
            links.append([label, url, f]); free = free or f
    if ty == 'Paper' and t in papers:
        p = papers[t]; stats['paper'] += 1
        if p.get('pmcid'): links.append(['Free full text (PMC)', 'https://pmc.ncbi.nlm.nih.gov/articles/%s/' % p['pmcid'], True]); free = True
        if p.get('pmid'): links.append(['PubMed', 'https://pubmed.ncbi.nlm.nih.gov/%s/' % p['pmid'], False])
        if p.get('doi'): links.append(['DOI', 'https://doi.org/' + p['doi'], False])
    elif ty in BOOKISH or t in IN_BOOKS or (i.get('group') == 'shelf') or (ty in ('Letters', 'Lectures') and i.get('mode') in ('Audio', 'Physical')):
        if t in PUBLIC_DOMAIN:
            links.append(['Free at Gutenberg', 'https://www.gutenberg.org/ebooks/search/?query=' + q(clean_title(t) + ' ' + clean_creator(c).split('&')[0]), True]); free = True
        links.append(['Open Library', 'https://openlibrary.org/search?q=' + q(clean_title(t)) + ('&author=' + q(clean_creator(c).split('&')[0].split(',')[0]) if clean_creator(c) else ''), False])
        if t in isbns:
            links.append(['Bookshop.org', 'https://bookshop.org/a/%s/%s' % (AFFILIATE, isbns[t]), False, 'paid']); stats['paid'] += 1
    elif ty in SCREEN:
        name = bare(t)
        links.append(['IMDb', 'https://www.imdb.com/find/?s=tt&q=' + q((name + ' ' + year_of(t)).strip()), False])
        links.append(['Where to watch', 'https://www.justwatch.com/us/search?q=' + q(name), False])
        links.append(['Trailer', 'https://www.youtube.com/results?search_query=' + q((name + ' ' + year_of(t) + ' trailer').strip()), False])
    elif ty in WATCH or (ty in ('Lectures', 'Lecture') and i.get('mode') == 'Watch') or ty == 'Music' or (ty == 'Clip'):
        if not v:
            links.append(['Watch free' if ty != 'Music' else 'Listen on YouTube', 'https://www.youtube.com/results?search_query=' + q((clean_title(t) + ' ' + clean_creator(c)).strip()), True]); free = True
    elif ty == 'Poem':
        if not v:
            pd = any(clean_title(t).startswith(x) for x in OLD_POEMS)
            links.append(['Poetry Foundation', 'https://www.poetryfoundation.org/search?query=' + q(clean_title(t)), pd]); free = pd
    elif ty in ('Artwork', 'Building') and i.get('mode') == 'Watch':
        links.append(['See it', 'https://artsandculture.google.com/search?q=' + q(clean_title(t) + ' ' + (clean_creator(c) if ty == 'Artwork' else '')), True]); free = True
    elif ty in ('Comedy', 'Dance'):
        links.append(['Where to watch', 'https://www.justwatch.com/us/search?q=' + q(clean_title(t) + ' ' + clean_creator(c)), False])
    elif ty == 'Game':
        if not v: links.append(['Steam', 'https://store.steampowered.com/search/?term=' + q(t), False])
    if not links and ty not in ('Taste', 'Make', 'Building'):
        links.append(search(t, c)); stats['search_only'] += 1
    base = slug(bare(clean_title(t)) + ('-' + clean_creator(c).split('&')[0].split(',')[0] if c and ty not in SCREEN else '')) or 'item'
    s = base; n = 2
    while s in seen: s = '%s-%d' % (base, n); n += 1
    seen[s] = 1
    stats['free'] += free
    direct = [l[1] for l in links if l[0] not in ('Search', 'Open Library', 'Where to watch', 'Trailer', 'Steam') and 'search' not in l[1] and '/find/' not in l[1] and 'results?' not in l[1]]
    out[key] = {'id': s, 'free': free, 'canonical': direct[0] if direct else None, 'links': [dict(zip(['label', 'url', 'free', 'rel'], l)) for l in links]}
    if i.get('original'): out[key]['original'] = [{'text': o, 'url': originals.get(o)} for o in i['original']]

out['_meta']['paid'] = stats['paid']
with open(os.path.join(ROOT, '_data', 'consumption_links.yml'), 'w', encoding='utf-8') as f:
    f.write('# Generated by tools/consumption/build_links.py. Edit verified_links.json / paper_links.json / isbns.json and re-run.\n')
    yaml.safe_dump(out, f, allow_unicode=True, sort_keys=False, width=200)
print(len(items), 'pieces;', stats)
