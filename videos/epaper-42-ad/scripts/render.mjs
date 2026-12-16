import fs from 'node:fs';
import path from 'node:path';
import {openBrowser, selectComposition, renderStill, renderMedia} from '@remotion/renderer';

const root = path.resolve(import.meta.dirname, '..');
process.chdir(root);
fs.mkdirSync('out/qa', {recursive: true});
const mode = process.argv[2] ?? 'stills';
const confident = mode === 'confident';
const browserExecutable = process.env.REMOTION_BROWSER_EXECUTABLE ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const browser = await openBrowser('chrome', {browserExecutable, chromiumOptions: {gl: 'angle'}});
try {
  const serveUrl = path.join(root, 'build');
  const composition = await selectComposition({serveUrl, id: 'Epaper42', puppeteerInstance: browser, browserExecutable});
  if (mode === 'stills') {
    for (const frame of [100, 200, 360, 500, 650, 760, 880, 940, 1000, 1100]) {
      await renderStill({composition, serveUrl, output: path.join(root, 'out', 'qa', `frame-${frame}.png`), frame, puppeteerInstance: browser, browserExecutable, chromiumOptions: {gl: 'angle'}});
      console.log(`Still ${frame}`);
    }
  } else {
    let lastProgress = -1;
    const noBgm = mode === 'clean';
    if (confident) {
      await renderMedia({composition, serveUrl, outputLocation: path.join(root, 'out', 'epaper-42-confident.mp4'), codec: 'h264', crf: 17, concurrency: 2, inputProps: {confident: true}, puppeteerInstance: browser, browserExecutable});
    } else {
    await renderMedia({composition, serveUrl, outputLocation: path.join(root, 'out', noBgm ? 'epaper-42-vi-no-bgm.mp4' : 'epaper-42-vi-1080x1920.mp4'), codec: 'h264', crf: 17, pixelFormat: 'yuv420p', audioCodec: 'aac', audioBitrate: '192k', concurrency: 2, inputProps: {bgm: !noBgm}, puppeteerInstance: browser, browserExecutable, chromiumOptions: {gl: 'angle'}, onProgress: ({progress}) => {const p = Math.floor(progress * 20) * 5; if (p !== lastProgress) {console.log(`Render ${p}%`); lastProgress = p;}}});
    }
  }
} finally {
  await browser.close({silent: true});
}
