import {bundle} from '@remotion/bundler'
import {openBrowser,selectComposition,renderMedia} from '@remotion/renderer'
import {existsSync,mkdirSync} from 'node:fs'
import {resolve} from 'node:path'
import {execFileSync} from 'node:child_process'
mkdirSync('out/qa',{recursive:true})
const browserExecutable=process.env.REMOTION_BROWSER_EXECUTABLE||'C:/Program Files/Google/Chrome/Application/chrome.exe'
const serveUrl=process.argv.includes('--reuse')?resolve('build'):await bundle({entryPoint:resolve('src/index.ts'),outDir:resolve('build')})
const browser=await openBrowser('chrome',{browserExecutable})
const base={serveUrl,browserExecutable,puppeteerInstance:browser}
const video='out/qa/visual.mp4'
try{
  const composition=await selectComposition({...base,id:'I2C'})
  const opts={...base,composition,concurrency:5,timeoutInMilliseconds:90000}
  // Both editions have identical pixels. Encode them once, render the two
  // soundtracks from independent Remotion input props, and mux without re-encoding.
  if(!process.argv.includes('--audio')||!existsSync(video)){
    let last=-1
    await renderMedia({...opts,codec:'h264',crf:16,jpegQuality:96,x264Preset:'veryfast',muted:true,outputLocation:video,
      onProgress:({renderedFrames})=>{if(Math.floor(renderedFrames/200)!==last){
        last=Math.floor(renderedFrames/200)
        console.log('Frames',renderedFrames,composition.durationInFrames)
      }}})
  }
  for(const bgm of [true,false]){
    const inputProps={bgm}
    const name=bgm?'I2C':'I2C-no-music'
    const audio='out/qa/'+name+'.wav'
    const comp=await selectComposition({...base,id:'I2C',inputProps})
    await renderMedia({...opts,composition:comp,inputProps,codec:'wav',outputLocation:audio})
    execFileSync('ffmpeg',['-v','error','-y','-i',video,'-i',audio,'-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','out/'+name+'.mp4'])
    console.log(name,'done')
  }
}finally{await browser.close({silent:true})}
