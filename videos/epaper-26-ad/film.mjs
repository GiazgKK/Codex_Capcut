import {bundle} from '@remotion/bundler'
import {renderMedia,renderStill,selectComposition,openBrowser} from '@remotion/renderer'
import path from 'node:path'
import {mkdirSync} from 'node:fs'
mkdirSync('out',{recursive:true})
const serveUrl=await bundle({entryPoint:path.resolve('src/index.tsx'),outDir:path.resolve('build')})
const browserExecutable='C:/Program Files/Google/Chrome/Application/chrome.exe'
const puppeteerInstance=await openBrowser('chrome',{browserExecutable})
try{
const cfg={serveUrl,browserExecutable,puppeteerInstance}
const composition=await selectComposition({...cfg,id:'Paper26'})
let last=-1
await renderMedia({...cfg,composition,codec:'h264',crf:16,concurrency:3,audioBitrate:'192k',outputLocation:'out/Epaper26.mp4',onProgress:({progress})=>{let p=Math.floor(progress*10);if(p!==last)console.log(last=p)}})
}finally{await puppeteerInstance.close({silent:true})}
