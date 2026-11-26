#!/usr/bin/env python3
"""Texte visible d'une page de dist/, dans l'ordre du HTML (lecture naïve). Usage : lire.py dist/en/index.html"""
import sys, re, html
s = open(sys.argv[1], errors='replace').read()
s = s[s.find('<body'):]
s = re.sub(r'(?is)<(script|style|noscript|svg|template)[^>]*>.*?</\1>', '', s)
s = re.sub(r'(?i)<(h[1-6])[^>]*>', lambda m: '\n## ' + m.group(1).upper() + ' ', s)
s = re.sub(r'(?i)<(label|summary|button|option|th|td|li|a)\b[^>]*>', lambda m: ' [' + m.group(1)[0:3] + '] ', s)
s = re.sub(r'(?i)<(br|/p|/div|/li|/tr|/h\d|/section|/details|/summary|/label|/table)[^>]*>', '\n', s)
s = html.unescape(re.sub(r'<[^>]+>', ' ', s))
print(re.sub(r'\n\s*\n+', '\n', re.sub(r'[ \t\xa0]+', ' ', s)))
