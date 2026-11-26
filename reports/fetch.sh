#!/bin/bash
# usage: fetch.sh name url  -> name.html + name.txt (texte brut, lu mot pour mot)
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15"
code=$(curl -sL --max-time 40 -A "$UA" -H "Accept: text/html,application/xhtml+xml" -H "Accept-Language: en-AU,en;q=0.9" -o "$1.html" -w "%{http_code}" "$2")
python3 -I - "$1.html" > "$1.txt" <<'PY'
import sys,re,html
s=open(sys.argv[1],errors='replace').read()
s=re.sub(r'(?is)<(script|style|noscript|svg)[^>]*>.*?</\1>','',s)
s=re.sub(r'(?i)<(br|/p|/div|/li|/tr|/h\d|/td|/th)[^>]*>','\n',s)
s=html.unescape(re.sub(r'<[^>]+>',' ',s))
print(re.sub(r'\n\s*\n+','\n',re.sub(r'[ \t]+',' ',s)))
PY
echo "$code $(wc -c < "$1.txt") $1 $2"
