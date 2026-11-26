import sys,subprocess,re
def heads(pdf):
    n=int(re.search(r'Pages:\s+(\d+)',subprocess.run(['pdfinfo',pdf],capture_output=True,text=True).stdout).group(1))
    out=[]
    for p in range(1,n+1):
        t=subprocess.run(['pdftotext','-f',str(p),'-l',str(p),pdf,'-'],capture_output=True,text=True).stdout
        lines=[l.strip() for l in t.splitlines() if l.strip()]
        out.append((lines[0][:30] if lines else '', len(lines)))
    return out
a=heads(sys.argv[1]); b=heads(sys.argv[2])
for i in range(max(len(a),len(b))):
    x=a[i] if i<len(a) else ('',0); y=b[i] if i<len(b) else ('',0)
    flag='' if x[0]==y[0] else ' <<'
    print(i+1, x[1], y[1], x[0],'|',y[0],flag)
