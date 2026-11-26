import sys,subprocess
pdf=sys.argv[1]; thr=int(sys.argv[2]) if len(sys.argv)>2 else 400
r=subprocess.run(['python3','/tmp/claude-0/tools/slack.py',pdf],capture_output=True,text=True).stdout.split('\n')
rows=[l.split() for l in r if l]
for i,row in enumerate(rows):
    p=int(row[0]); s=int(row[4])
    if s>thr:
        t=subprocess.run(['pdftotext','-f',str(p),'-l',str(p),pdf,'-'],capture_output=True,text=True).stdout
        lines=[l for l in t.splitlines() if l.strip()][:-1]
        prev=rows[i-1][4] if i>0 else '-'
        print(f'## p{p} slack {s} (prev slack {prev}) lines {len(lines)}: '+' / '.join(x[:40] for x in lines[:3])+' ... '+lines[-1][:40] if lines else '')
