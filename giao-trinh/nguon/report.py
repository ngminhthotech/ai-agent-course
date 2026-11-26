import sys,json,os,subprocess
sys.argv=[sys.argv[0],sys.argv[1],'340']
V=sys.argv[1]
exec(open('/tmp/claude-0/tools/tune.py').read().split('allres={}')[0])
tune=json.load(open('out/tune.final.json'))
r,n=render(340,tune)
keys=json.load(open('out/blocks.json'))
print('pages',n)
for i,(k,x) in enumerate(zip(keys,r)):
    flag='' if (x['tail']>=400 or x['npages']==1) and x['tail']<=740 else '  <<<'
    print(i,tune.get(str(i)),k[:40],x,flag)
