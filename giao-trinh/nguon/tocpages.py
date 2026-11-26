import json, re, subprocess, sys, unicodedata

pdf = 'out/GiaoTrinh_AIAgent.pdf'
entries = json.load(open('out/toc-entries.json'))
n = int(re.search(r'Pages:\s+(\d+)', subprocess.run(['pdfinfo', pdf], capture_output=True, text=True).stdout).group(1))

def norm(s):
    s = unicodedata.normalize('NFC', s)
    s = re.sub(r'[^\w]+', ' ', s, flags=re.U)
    return ' '.join(s.split()).upper()

pages, toc_pages = [], set()
for p in range(1, n + 1):
    t = subprocess.run(['pdftotext', '-f', str(p), '-l', str(p), '-layout', pdf, '-'], capture_output=True, text=True).stdout
    if t.count('.....') >= 5:
        toc_pages.add(p - 1)
    pages.append(norm(t))

result, last = {}, 0
for e, k in entries:
    key = norm(k)[:28]
    found = None
    for i in range(last, n):
        if i in toc_pages:
            continue
        if key in pages[i]:
            found = i; break
    if found is None:
        print('NOT FOUND', e); continue
    result[e] = found + 1
    last = found

if '--check' in sys.argv:
    old = json.load(open('out/toc-pages.json'))
    diff = {k: (old.get(k), v) for k, v in result.items() if old.get(k) != v}
    print('toc diffs:', diff if diff else 'none')
else:
    json.dump(result, open('out/toc-pages.json', 'w'), ensure_ascii=False, indent=1)
    print('toc pages:', len(result), 'of', len(entries))
