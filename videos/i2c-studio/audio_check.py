"""Compare each encoded mix against the voice/FX/music stems at 12 kHz."""
from pathlib import Path
import subprocess as sp
import numpy as np
import json

def decode(path):
    return np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',str(path),'-vn','-ar','12000','-ac','1','-f','f32le','-']),'<f4').astype('d')

def rms(x):
    return np.sqrt(np.mean(x*x))

def db(x):
    return round(20*np.log10(max(x,1e-10)),2)

def lag(a,b):
    # Cross-correlate four seconds around each cut, well inside both tracks.
    u=np.fft.rfft(a,131072)
    v=np.fft.rfft(b,131072)
    c=np.fft.irfft(u*np.conj(v))
    return int(np.argmax(np.r_[c[-4800:],c[:4801]])-4800)

speech,fx,bed=[decode(Path('public/sound')/(s+'.wav')) for s in ['voice','fx','bed']]
data=json.loads(Path('src/timing.json').read_text(encoding='utf8'))
assert len(speech)==len(fx)==len(bed)==data['total']*400
assert all(rms(speech[q['fromFrame']*400:(q['fromFrame']+q['duration'])*400])>.008 for q in data['cues'])
effects=[32]+[data['cues'][k]['fromFrame']+12 for k in (12,13,14,34,35,38,45)]
print('Peak level of voice, FX and bed (dBFS)',[db(max(abs(a))) for a in [speech,fx,bed]])
print('Cue timing check',[(f,db(rms(fx[f*400:f*400+2400]))) for f in effects])
for name,use_bed in [('I2C',True),('I2C-no-music',False)]:
    file=Path('out')/(name+'.mp4')
    if not file.exists():continue
    a=decode(file)
    assert abs(len(a)-len(speech))<800
    anchor=[400*i for i in (8,970,2200,3480,4300)]
    shifts=[lag(a[i:i+48000],speech[i:i+48000]) for i in anchor]
    n=min(len(a),len(speech))
    basis=np.column_stack([s[:n:4] for s in (speech,fx,bed)])
    gains=np.linalg.lstsq(basis,a[:n:4],rcond=None)[0]
    print(name,'max peak dBFS',db(max(abs(a))),'offset ms',[round(t/12,1) for t in shifts], 'stem gains',np.round(gains,3))
    assert max(map(abs,shifts))<400
    assert gains[0]>.6 and gains[1]>.4
    assert (gains[2]>.5 if use_bed else abs(gains[2])<.04)
