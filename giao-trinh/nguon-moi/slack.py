import sys,re,subprocess
pdf=sys.argv[1]
x=subprocess.run(['pdftotext','-bbox',pdf,'-'],capture_output=True,text=True).stdout
pages=x.split('<page ')[1:]
res=[]
for i,pg in enumerate(pages,1):
    ws=re.findall(r'yMin="([\d.]+)" xMax="[\d.]+" yMax="([\d.]+)">([^<]*)<',pg)
    body=[(float(a),float(b),w) for a,b,w in ws if float(b)<790]
    top=min((a for a,b,w in body),default=999); bot=max((b for a,b,w in body),default=0)
    res.append((i,top,bot))
# first-text word per page for break detection
for i,top,bot in res:
    print(i, round(top), round(bot), 'slack', round(785-bot))
