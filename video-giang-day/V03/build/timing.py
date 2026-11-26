import json,re,subprocess
S=json.load(open('scenes.json'))
out=[]
for s in S:
    sents=[x.strip() for x in re.split(r'(?<=[.?!])\s+',s['text']) if x.strip()]
    dur=float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f"{s['id']}.mp3"],capture_output=True,text=True).stdout)
    log=subprocess.run(["ffmpeg","-i",f"{s['id']}.mp3","-af","silencedetect=noise=-35dB:d=0.45","-f","null","-"],capture_output=True,text=True).stderr
    sil=[(float(a),float(b)) for a,b in re.findall(r'silence_end: ([\d.]+) \| silence_duration: ([\d.]+)',log)]
    mids=[e-d/2 for e,d in sil if e<dur-0.1 and e-d>0.1]
    if len(mids)==len(sents)-1: b=[0]+mids+[dur]; mode='sil'
    else:
        L=[len(x) for x in sents]; tot=sum(L); acc=0; b=[0]
        for l in L: acc+=l; b.append(dur*acc/tot)
        used=set()
        for i in range(1,len(b)-1):
            c=[m for m in mids if m not in used]
            if c:
                m=min(c,key=lambda z:abs(z-b[i]))
                if abs(m-b[i])<1.5: b[i]=m; used.add(m)
        mode='prop'
    out.append({"id":s['id'],"title":s['title'],"dur":dur,"mode":mode,"sents":[{"t":sents[i],"a":round(b[i],2),"b":round(b[i+1],2)} for i in range(len(sents))]})
json.dump(out,open('timing.json','w'),ensure_ascii=False,indent=1)
for o in out: print(o['id'],o['mode'],[(x['a'],x['t'][:22]) for x in o['sents']])
