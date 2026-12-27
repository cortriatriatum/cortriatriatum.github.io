#!/usr/bin/env python3
"""After editing _data/consumption.yml: renumber the queue, then rebuild the links and the star map.

    python3 tools/consumption/update.py
"""
import os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); P = os.path.join(HERE, '..', '..', '_data', 'consumption.yml')
n, out = 0, []
for line in open(P, encoding='utf-8'):
    if line.startswith('- { group: queue'):
        n += 1; line = re.sub(r'group: queue, (?:n: \d+, )?', 'group: queue, n: %d, ' % n, line, count=1)
    out.append(line)
open(P, 'w', encoding='utf-8').write(''.join(out)); print('queue:', n)
for s in ('build_links.py', 'build_map.py'): subprocess.run([sys.executable, os.path.join(HERE, s)], check=True)
