import subprocess as sp,wave,math,random,array
from pathlib import Path
Path('public/sound26').mkdir(exist_ok=True)
sr=24000
def ff(*a):sp.run(['ffmpeg','-loglevel','error','-y',*a],check=True)
args=[]
for i in range(5):args+=['-i',f'.cache/{i}.mp3']
filters=[f'[{i}]highpass=f=75,equalizer=f=2800:t=q:w=1:g=1.5,loudnorm=I=-16:TP=-2:LRA=6,aresample=48000,adelay={ms}:all=1[a{i}]' for i,ms in enumerate([160,3140,7370,11220,15660])]
voice=bytearray(48000*20*2)
for i,ms in enumerate([160,3140,7370,11220,15660]):
 pcm=sp.check_output(['ffmpeg','-v','error','-i',f'.cache/{i}.mp3','-af','highpass=f=75,equalizer=f=2800:t=q:w=1:g=1.5,loudnorm=I=-16:TP=-2:LRA=6','-ac','1','-ar','48000','-t','4.2','-f','s16le','pipe:1'])
 assert 180000<len(pcm)<404000
 voice[ms*96:ms*96+len(pcm)]=pcm
with wave.open('public/sound26/voice.wav','wb') as f:
 f.setparams((1,2,48000,0,'NONE',''));f.writeframes(voice)
random.seed(26)
sin=math.sin
tau=math.tau
bed=array.array('h')
for n in range(sr*20):
 t=n/sr
 b=t%.5
 bar=int(t//2)
 root=[55,55,43.6535,49,55,65.406,49,49,55,55][bar]
 bass=sin(tau*root*t)*.087*(1-math.exp(-b*30))*math.exp(-b*3.6)
 kick=.16*sin(tau*(48*b+2.8*(1-math.exp(-33*b))))*math.exp(-b*15)
 h=t%.25
 noise=random.uniform(-1,1)
 pluck=.038*sin(tau*root*[4,6,8,12,6,8,9,6][int(t*4)%8]*h)*math.exp(-h*16)*min(1,h*450)
 v=bass+kick+pluck+.023*noise*math.exp(-h*95)
 for cue in [3,7.25,11,15.5,17.75]:
  u=t-cue
  if abs(u)<.32:v+=.041*noise*math.exp(-abs(u)*14)+.056*sin(tau*(120*u+94*u*u))*math.exp(-abs(u)*12)
 for cue in [.82,5.45,5.79,6.16,11.7,11.86,12.02,17.85,18.03]:
  u=t-cue
  if 0<u<.24:v+=.07*sin(tau*(660 if cue<12 else 880)*u)*math.exp(-u*23)
 bed.append(round(v*32767*min(1,t*10,(20-t)*1.6)))
with wave.open('public/sound26/score.wav','wb') as f:
 f.setparams((1,2,sr,0,'NONE',''));f.writeframes(bed.tobytes())
