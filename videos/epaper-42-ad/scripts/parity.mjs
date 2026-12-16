import path from 'node:path';
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {bundle} from '@remotion/bundler';
import {openBrowser, selectComposition, renderStill} from '@remotion/renderer';

const root = path.resolve(import.meta.dirname, '..');
const workbench = path.resolve(root, '../../workbench');
const browserExecutable = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const out = path.join(root, 'out/parity');
fs.mkdirSync(out, {recursive: true});
const serveUrl = await bundle({entryPoint: path.join(workbench, 'src/remotion/index.ts'), publicDir: path.join(root, 'public'), outDir: path.join(root, 'out/parity-bundle'), webpackOverride: config => ({...config, resolve: {...config.resolve, symlinks: false, alias: {...config.resolve?.alias, '@proj': path.join(workbench, 'proj'), '@demos': path.join(workbench, 'demosrc')}}})});
const browser = await openBrowser('chrome', {browserExecutable, chromiumOptions: {gl: 'angle'}});
const results = [];
try {
  const original = await selectComposition({serveUrl, id: 'ProjOriginal', puppeteerInstance: browser, browserExecutable});
  const imported = await selectComposition({serveUrl, id: 'ProjImported', puppeteerInstance: browser, browserExecutable});
  for (const frame of [200, 500, 760, 1100]) {
    const paths = [];
    for (const [name, composition] of [['original', original], ['imported', imported]]) {
      const output = path.join(out, `${name}-${frame}.png`);
      await renderStill({composition, serveUrl, output, frame, puppeteerInstance: browser, browserExecutable, chromiumOptions: {gl: 'angle'}});
      paths.push(output);
    }
    const diff = spawnSync('ffmpeg', ['-i', paths[0], '-i', paths[1], '-lavfi', 'psnr', '-f', 'null', '-'], {encoding: 'utf8'});
    const match = diff.stderr.match(/average:([\d.]+|inf)/);
    const psnr = match?.[1] ?? 'unavailable';
    const passed = diff.status === 0 && (psnr === 'inf' || Number(psnr) > 55);
    results.push({frame, psnr, passed});
    console.log(`Frame ${frame}: ${passed ? 'PASS' : 'FAIL'}; PSNR ${psnr}`);
  }
} finally {
  await browser.close({silent: true});
}
fs.writeFileSync(path.join(root, 'out/parity-report.json'), JSON.stringify(results, null, 2));
if (!results.every(r => r.passed)) process.exitCode = 1;
