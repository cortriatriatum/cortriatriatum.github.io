#!/usr/bin/env python3
"""Build library/consumption-list/map/data.json from the list itself.

    python3 tools/consumption/build_map.py

Reads _data/consumption.yml (pieces and their field), _data/consumption_links.yml (links, Free flag, ids)
and map.json beside this script (field names, keystones, links between works). Finished pieces drop out on
their own, with their links; the script prints what it dropped so map.json can be tidied.
"""
import json, os, sys
import yaml
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
rd = lambda *p: open(os.path.join(ROOT, *p), encoding='utf-8')
items = yaml.safe_load(rd('_data', 'consumption.yml')); L = yaml.safe_load(rd('_data', 'consumption_links.yml'))
M = json.load(open(os.path.join(HERE, 'map.json'), encoding='utf-8'))
def bare(t): return t[1:-1] if t.startswith('"') and t.endswith('"') else t.strip('"')
fields = {f['id'] for f in M['fields']}
nodes, by = [], {}
for f in M['fields']:
    nodes.append({'id': 'field-' + f['id'], 't': f['name'], 'f': f['id'], 'r': 'hub', 'why': f['why']})
for i in items:
    c = i.get('creator') or ''; li = L[i['title'] + ' | ' + c]; k = bare(i['title']) + ' | ' + c
    if i.get('field') not in fields: sys.exit('no such field: %r on %s' % (i.get('field'), k))
    n = {'id': li['id'], 't': bare(i['title']), 'c': c, 'ty': i['type'], 'f': i['field'], 'r': 'support',
         'l': [[x['label'], x['url']] + (['paid'] if x.get('rel') == 'paid' else []) for x in li['links']], 'sz': i['size'], 'g': i['group'], 'md': i.get('mode')}
    if i.get('n'): n['n'] = i['n']
    if li.get('free'): n['free'] = 1
    if i.get('added'): n['ad'] = i['added']
    if li.get('original'): n['o'] = [[o['text'], o['url']] for o in li['original']]
    if k in M['keystones']: n['r'] = 'keystone'; n['why'] = M['keystones'][k]
    nodes.append(n); by[k] = n
edges, gone, home = [], [k for k in M['keystones'] if k not in by], set()
for a, b, rel, *why in M['links']:
    if a not in by or b not in by: gone.append(a + '  ->  ' + b); continue
    A, B = by[a], by[b]; edges.append([A['id'], B['id'], rel] + why)
    if A['f'] == B['f'] and 'keystone' in (A['r'], B['r']):
        for n in (A, B):
            if n['r'] != 'keystone': n['r'] = 'chain'; home.add(n['id'])
for n in nodes:
    if n['r'] != 'hub' and n['id'] not in home: edges.append(['field-' + n['f'], n['id'], 'member'])
out = {'questions': M['questions'], 'fields': M['fields'], 'nodes': nodes, 'edges': edges}
json.dump(out, open(os.path.join(ROOT, 'library', 'consumption-list', 'map', 'data.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('map:', len(by), 'pieces,', len(M['fields']), 'fields,', sum(n['r'] == 'keystone' for n in nodes), 'keystones,', sum(e[2] != 'member' for e in edges), 'links between works')
if gone: print('no longer on the list, so skipped (tidy map.json when convenient):\n  ' + '\n  '.join(gone))
