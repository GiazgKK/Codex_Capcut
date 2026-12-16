import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(import.meta.dirname, '..');
const required = ['images/display.png', 'images/spi-board.png', 'images/lab-background.png', 'audio/voice.wav', 'audio/music.wav', 'audio/signals.wav'];
let missing = 0;
for (const file of required) {
  const present = fs.existsSync(path.join(root, 'public', file));
  console.log(`${present ? 'OK' : 'MISSING'} ${file}`);
  if (!present) missing++;
}
if (missing) process.exitCode = 1;
