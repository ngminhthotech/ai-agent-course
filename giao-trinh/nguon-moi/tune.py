import sys,json,subprocess,re,unicodedata,os
V=sys.argv[1]; os.chdir(V)
SOFF='/root/.claude/skills/synced/e1769532-40aa-4ad7-90df-e50ece120ae7_f5fd2d13-0666-4070-a61e-61b1f274ce65/docx/scripts/office/soffice.py'
cands=[int(x) for x in sys.argv[2].split(',')]
def norm(s):
    s=unicodedata.normalize('NFC',s); s=re.sub(r'[^\w]+',' ',s); return ' '.join(s.split()).upper()
def render(line,tune=None):
    if os.path.exists('out/tune.json'): os.remove('out/tune.json')
    if tune: json.dump(tune,open('out/tune.json','w'))
    env=dict(os.environ); env['LINE']=str(line)
    subprocess.run(['node','build.js'],env=env,capture_output=True,check=True)
    subprocess.run("cd out && zip -d GiaoTrinh_AIAgent.docx '*/' >/dev/null 2>&1; python3 %s --headless --convert-to pdf GiaoTrinh_AIAgent.docx >/dev/null 2>&1"%SOFF,shell=True)
    return analyze()
def analyze():
    pdf='out/GiaoTrinh_AIAgent.pdf'
    x=subprocess.run(['pdftotext','-bbox',pdf,'-'],capture_output=True,text=True).stdout
    pages=x.split('<page ')[1:]
    bots=[];texts=[]
    for pg in pages:
        ws=re.findall(r'yMin="([\d.]+)" xMax="[\d.]+" yMax="([\d.]+)">([^<]*)<',pg)
        body=[(float(b),w) for a,b,w in ws if float(b)<790]
        bots.append(max((b for b,w in body),default=0)); texts.append(norm(' '.join(w for b,w in body)))
    keys=json.load(open('out/blocks.json'))
    starts=[];last=0
    for k in keys:
        kk=norm(k)[:30]; f=None
        for i in range(last,len(pages)):
            if texts[i].count('MỤC LỤC')==0 and 0<=texts[i].find(kk)<15: f=i;break
        if f is None: f=last
        starts.append(f); last=f+1
    res=[]
    for bi,s in enumerate(starts):
        e=(starts[bi+1]-1) if bi+1<len(starts) else len(pages)-1
        res.append(dict(npages=e-s+1,tail=round(bots[e]),start=s+1))
    return res,len(pages)
allres={}
for c in cands:
    r,n=render(c); allres[c]=r; print(c,n,[ (x['npages'],x['tail']) for x in r],flush=True)
nb=len(allres[cands[0]])
tune={}
for b in range(nb):
    best=None
    for c in sorted(cands,key=lambda c:(abs(c-340),-c)):
        t=allres[c][b]['tail']; ok = t>=400 and t<=740
        if allres[c][b]['npages']==1 and t<=740: ok=True
        if ok: best=c;break
    if best is None:
        best=max(cands,key=lambda c: min(allres[c][b]['tail']-57, 785-allres[c][b]['tail']))
        print('NO GOOD block',b,[(c,allres[c][b]['tail']) for c in cands])
    tune[b]=best
print('tune',tune)
json.dump(tune,open('out/tune.final.json','w'))
