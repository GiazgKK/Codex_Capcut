import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {execFileSync} from 'node:child_process'
const require=createRequire(import.meta.url)
const ts=require('typescript')
for(const ext of ['.tsx','.ts']) require.extensions[ext]=(mod,file)=>{
  const {outputText}=ts.transpileModule(fs.readFileSync(file,'utf8'),{fileName:file,compilerOptions:{
    module:ts.ModuleKind.CommonJS, jsx:ts.JsxEmit.ReactJSX, target:ts.ScriptTarget.ES2022, esModuleInterop:true
  }})
  mod._compile(outputText,file)
}
const {trace}=require('./src/Scope.tsx')
const {shots,cues,total}=require('./src/Film.tsx')
for(const [name,bytes] of [['write',[160,18,52,171]],['read',[160,18,52,161,171]]]){
  for(const [i,b] of bytes.entries()){
    const nack=Number(name==='read'&&i===4)
    const data=trace(b,nack)
    assert.equal(data.length,9)
    assert.equal(data.map(d=>d.b).join(''),b.toString(2).padStart(8,'0')+nack)
    for(const [j,d] of data.entries()){
      assert(d.x<d.high&&d.high<d.low&&d.low<d.x+d.width)
      assert.equal(d.old,j?data[j-1].y:d.y)
      assert.equal(d.y,d.b==='1'?878:1006)
    }
  }
}
assert.equal(cues.length,55)
assert.equal(shots.length,20)
for (const [i,c] of cues.entries()) {
  assert.equal(c.fromFrame+c.duration,cues[i+1]?.fromFrame??total)
  assert(!/FPGA/.test(c.text))
  if(i<25) assert(!/FRAM/.test(c.text))
}
const points=shots.map(s=>[s.label,s.from,s.duration,...[.14,.52,.89].map(p=>s.from+Math.floor(s.duration*p))])
fs.writeFileSync('out/qa/frames.json',JSON.stringify(points,null,2))
fs.writeFileSync('storyboard.md',['# Kịch bản theo khung hình','',
  '| Cảnh | Bắt đầu | Số khung | Vào | Giữa | Cuối |','|---|---|---|---|---|---|',
  ...points.map(p=>'| '+p.join(' | ')+' |')].join('\n'))
console.log('Passed digital timing and timeline tests, '+total+' frames')
if(process.argv.includes('--video')) {
  for(const name of ['I2C','I2C-no-music']){
    const file='out/'+name+'.mp4'
    const [v,a]=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-of','json',file])).streams
    assert.deepEqual([v.codec_name,v.width,v.height,v.avg_frame_rate,+v.nb_frames,a.codec_name],['h264',1080,1920,'30/1',total,'aac'])
    assert(Math.abs(+v.duration-Number(a.duration))<.055)
    execFileSync('ffmpeg',['-v','error','-xerror','-i',file,'-f','null','-'])
    console.log(name,v.duration,a.duration)
  }
  const indices=points.flatMap(row=>row.slice(3))
  const filter="select='"+indices.map(f=>'eq(n,'+f+')').join('+')+"',scale=480:-2,tile=3x4"
  execFileSync('ffmpeg',['-v','error','-y','-i','out/I2C.mp4','-vf',filter,'-fps_mode','passthrough','-q:v','2','out/qa/final-%02d.jpg'])
}
