#!/usr/bin/env python3
"""Remplacements exacts, vérifiés : rep.py fichier  (paires lues sur stdin, séparées par des lignes '=====' et '-----')."""
import sys
f = sys.argv[1]; s = open(f).read(); n = 0
for bloc in sys.stdin.read().split('\n=====\n'):
    if not bloc.strip(): continue
    a, b = bloc.split('\n-----\n'); a = a.strip('\n'); b = b.strip('\n')
    assert s.count(a) == 1, f'{f}: {s.count(a)} occurrence(s) de: {a[:90]!r}'
    s = s.replace(a, b); n += 1
open(f, 'w').write(s); print(f, n, 'remplacements')
