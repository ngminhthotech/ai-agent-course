import sys,os,importlib.util
V=sys.argv[1]
src=open('/tmp/claude-0/tools/tune.py').read().split('allres={}')[0]
src=src.replace("V=sys.argv[1]; os.chdir(V)","os.chdir(%r)"%V).replace("cands=[int(x) for x in sys.argv[2].split(',')]","")
exec(src)
r,n=analyze()
import json
keys=json.load(open('out/blocks.json'))
for k,x in zip(keys,r): 
    flag='' if (x['npages']>1 and 400<=x['tail']<=740) or (x['npages']==1 and x['tail']<=740) else '  <<'
    print(x['start'],x['npages'],x['tail'],k[:45],flag)
