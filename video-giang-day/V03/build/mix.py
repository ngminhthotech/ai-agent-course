import numpy as np,wave,json,subprocess,sys
SR=48000
T=json.load(open('timing.json'));INTRO=14.3;LEAD,TAIL=0.8,0.8
TOTAL=INTRO+sum(LEAD+s['dur']+TAIL for s in T)
def rd(n):
    w=wave.open(n);return np.frombuffer(w.readframes(w.getnframes()),np.int16)/32767
boom=rd('sfx_boom.wav');whoosh=rd('sfx_whoosh.wav')
rng=np.random.default_rng(3)
def env(n,a,d):t=np.arange(n)/SR;return np.minimum(1,t/a)*np.exp(-t/d)
def pluck(f):
    n=int(SR*0.6);t=np.arange(n)/SR
    x=np.sin(2*np.pi*f*t)+0.35*np.sin(2*np.pi*2*f*t)*np.exp(-t/0.08)+0.12*np.sin(2*np.pi*3*f*t)*np.exp(-t/0.04)
    return 0.45*x*env(n,0.004,0.16)
def click(f):
    n=int(SR*0.25);t=np.arange(n)/SR
    x=np.sin(2*np.pi*f*t)*env(n,0.002,0.05)+0.5*np.sin(2*np.pi*f*2*t)*env(n,0.001,0.025)
    return 0.4*(x+rng.standard_normal(n)*env(n,0.0005,0.006)*0.25)
def chime(f):
    n=int(SR*1.6);t=np.arange(n)/SR
    x=sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t/d) for a,r,d in [(1,1,0.6),(0.5,2.0,0.35),(0.25,2.76,0.25),(0.12,5.4,0.12)])
    return 0.3*x*np.minimum(1,t/0.003)
def swish():
    n=int(SR*0.45);t=np.arange(n)/SR;nz=np.convolve(rng.standard_normal(n),np.ones(12)/12,'same')
    return 0.35*nz*np.sin(np.pi*np.clip(t/0.45,0,1))**2
W={'boom':lambda f:boom,'whoosh':lambda f:whoosh,'pluck':pluck,'click':click,'chime':chime,'swish':lambda f:swish()}
tr=np.zeros(int(SR*(TOTAL+3)))
for e in json.load(open('sfx.json')):
    s=W[e['k']](e['f'])*e['v'];i=int(e['t']*SR);tr[i:i+len(s)]+=s[:len(tr)-i]
tr=np.clip(tr,-1,1);w=wave.open('/tmp/claude-0/sfx_track.wav','w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((tr*32767).astype(np.int16).tobytes());w.close()
t=0;inputs=['-i','../intro_V03.mp3'];filt=['[0:a]anull[a0]']
for i,s in enumerate(T):
    ms=int((INTRO+t+LEAD)*1000);inputs+=['-i',f"{s['id']}.mp3"];filt.append(f'[{i+1}:a]adelay={ms}|{ms}[a{i+1}]');t+=LEAD+s['dur']+TAIL
n=len(T)+1
filt.append(''.join(f'[a{j}]' for j in range(n))+f'amix=inputs={n}:normalize=0,aresample=48000,asplit=2[v1][v2]')
inputs+=['-stream_loop','-1','-i','music.mp3','-i','/tmp/claude-0/sfx_track.wav']
filt.append(f'[{n}:a]aresample=48000,atrim=0:{TOTAL},asetpts=N/SR/TB,volume=0.16,afade=t=in:st=0:d=1,afade=t=out:st={TOTAL-3}:d=3[mus]')
filt.append('[mus][v1]sidechaincompress=threshold=0.03:ratio=5:attack=20:release=500[duck]')
filt.append(f'[{n+1}:a]aresample=48000,pan=stereo|c0=c0|c1=c0,volume=0.5[fx]')
filt.append('[duck][v2][fx]amix=inputs=3:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=11[out]')
subprocess.run(['ffmpeg','-v','error','-y']+inputs+['-filter_complex',';'.join(filt),'-map','[out]','-t',str(TOTAL),'-ar','48000','-c:a','aac','-b:a','192k',sys.argv[1]],check=True)
print(TOTAL)
