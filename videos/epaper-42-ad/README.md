# E-Paper 4.2 inch — Vietnamese product ad

Vertical 1080×1920, 30 fps, 38 seconds. The four scenes follow the supplied product brief: introduction, SPI, image retention, applications and contact.

## Deliverables

- `out/epaper-42-vi-1080x1920.mp4`: Vietnamese male narration, synchronized captions, original ambient music and signal sounds.
- `out/epaper-42-vi-no-bgm.mp4`: same video and narration, without background music.
- `out/captions-vi.srt`: speech-timed Vietnamese subtitles.
- `src/workbench.ts`: editable scenes, caption clips and audio tracks.

## Source and fidelity

`public/images/display.png` and `spi-board.png` are the user's exact references. The parent folder's unrelated 2.6-inch product is excluded. Product movement uses modest 2.5D perspective without fabricating unseen surfaces. The low-resolution references limit actual product detail despite a 1080p output canvas.

The laboratory backdrop was generated with the built-in imagegen tool. Its prompt requested a photorealistic black electronics bench with an empty center, peripheral PCBs, a defocused oscilloscope, restrained blue/red lighting, and no product, text or logo. It is composited behind the original product photograph.

Application screens are static illustrative black/white/red layouts, not measured sensor data or demonstrations of instant refresh. The power indicator and SPI traces are schematic overlays. BUSY's state band intentionally avoids asserting unverified electrical polarity or timing. No board LED is invented.

Narration uses CapCut's Vietnamese male **Anh Dũng** voice (`BV560_streaming`), locally retimed with preserved pitch. `voice-phrases.json` separates spoken phonetics from correctly spelled captions. `narration.json` records actual durations and word alignment. No claim of human-recorded narration is made.

## Local commands

From this directory, after `npm.cmd install`:

```powershell
npm.cmd run bundle
node scripts/render.mjs stills
node scripts/render.mjs render
node scripts/render.mjs confident
node scripts/render.mjs clean
```

The renderer uses the installed Chrome at `C:/Program Files/Google/Chrome/Application/chrome.exe`; override it with `REMOTION_BROWSER_EXECUTABLE` in `render.mjs`.

From the repository root:

```powershell
node workbench/scripts/open.mjs videos/epaper-42-ad
```

Workbench opens at `http://localhost:5198/?import=project`. Visual parity can be checked with `node scripts/parity.mjs` from this project. Generated builds, virtual environments, and exports are ignored by Git.
