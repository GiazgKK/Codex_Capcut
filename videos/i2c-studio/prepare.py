import json, subprocess as sp, wave, math
from pathlib import Path
import numpy as np
R=48000
root=Path('public/sound')
root.mkdir(exist_ok=True,parents=True)
Path('out/qa').mkdir(exist_ok=True,parents=True)
def write(name,x):
    with wave.open(str(root/(name+'.wav')),'wb') as a:
        a.setparams((1,2,R,len(x),'NONE','NONE'))
        a.writeframes((np.clip(x,-.94,.94)*32767).astype('<i2').tobytes())
def decode(path):
    return np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',str(path),'-ac','1','-ar',str(R),'-f','f32le','-']),'<f4')
def stamp(f):
    x=round(f*1000/30)
    return '00:%02d:%02d,%03d'%(x//60000,x//1000%60,x%1000)
groups=json.loads(Path('voice.json').read_text(encoding='utf8'))
speech=np.zeros(185*R)
starts=[]
offset=0
for i,group in enumerate(groups):
    x=decode('voice/%d.mp3'%i)
    for j,(ms,line,sub) in enumerate(group):
        if (i,j) in [(4,2),(4,3),(12,2),(13,1),(16,1)]:
            gap=round(.68*R)
            p=round(ms*R/1000)
            # Pick the quietest 10 ms interval near the sentence break.
            b=min(range(p-6000,p+480,120),key=lambda n:sum(x[n:n+480]**2))
            x=np.concatenate([x[:b+240],np.zeros(gap),x[b+240:]])
            for row in group[j:]:row[0]+=680
        starts.append([round((offset/R+group[j][0]/1000)*30),sub])
    speech[offset:offset+len(x)]=x*min(.77/max(abs(x)),.152/np.sqrt(np.mean(x*x)))
    offset+=len(x)+int(R*(.59 if i in (0,2,3,4,6,8,10,11,12,13,15,16) else .21))
total=round(offset/R*30)+20
starts[0][0]=0
speech=speech[:total*1600]
write('voice',speech)
bed=np.zeros_like(speech)
fx=np.zeros_like(bed)
def note(track,t,f,amp,d,decay,sweep=0):
    b=max(0,round(t*R))
    a=np.arange(len(track[b:b+round(R*d)]))/R
    track[b:b+len(a)]+=amp*np.sin(2*np.pi*(a*f+sweep*a*a))*np.exp(-a*decay)*np.minimum(1,a*150)*np.minimum(1,(d-a)*22)
for j,t in enumerate(np.arange(0,total/30,.375)):
    f=[110,130.813,98,82.407][j//16%4]
    if j%4==0:note(bed,t,f,.026,1.5,2.5)
    if j%8 in (0,3,6):note(bed,t,f*[4,6,8,9][j//3%4],.012,.8,4)
    if j%8==0:note(bed,t,84,.032,.21,15,-86)
bed[-2*R:]*=np.linspace(1,0,2*R)
write('bed',bed)
for i in (12,13,14,34,35,38,45):
    note(fx,(starts[i][0]+12)/30,560 if i in (13,35) else 840,.044,.21,15)
for i in (3,9,25,39,48,54):
    note(fx,starts[i][0]/30,240,.028,.38,6,670)
marker=Path('public/audio/sfx/fs-321137.mp3')
if marker.exists():
    x=decode(marker)
    n=min(len(x),int(.34*R))
    p=np.argmax(abs(x))
    b=max(0,min(len(x)-n,p-n//3))
    fx[32*1600:32*1600+n]+=x[b:b+n]*np.hanning(n)*.12/max(abs(x))
write('fx',fx)
cues=[]
srt=[]
for j,(b,s) in enumerate(starts):
    e=starts[j+1][0] if j+1<len(starts) else total
    cues.append(dict(fromFrame=b,duration=e-b,text=s))
    if len(s)>36:
        k=min([k for k,c in enumerate(s) if c==' '],key=lambda k:abs(k-len(s)/2))
        s=s[:k]+'\n'+s[k+1:]
    srt.append(f'{j+1}\n{stamp(b)} --> {stamp(e)}\n{s}\n\n')
Path('out/I2C.srt').write_text(''.join(srt),encoding='utf8')
Path('src/timing.json').write_text(json.dumps(dict(total=total,cues=cues),ensure_ascii=False,indent=2),encoding='utf8')
print(total,total/30)
print([(i,c['fromFrame'],c['duration']) for i,c in enumerate(cues)])
