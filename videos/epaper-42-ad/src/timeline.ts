export const FPS = 30;
export const TOTAL = 38 * FPS;
export const SHOTS = [
  {id: 'hook', from: 0, duration: 240, label: '01 · E-Paper 4.2 inch'},
  {id: 'spi', from: 240, duration: 300, label: '02 · Giao tiếp SPI'},
  {id: 'retention', from: 540, duration: 300, label: '03 · Ngắt nguồn vẫn giữ ảnh'},
  {id: 'applications', from: 840, duration: 300, label: '04 · Ứng dụng & tư vấn'},
] as const;
export const AUDIO = {
  voice: {from: 0, duration: TOTAL, src: 'audio/voice.wav', volume: 1},
  signals: {from: 0, duration: TOTAL, src: 'audio/signals.wav', volume: 0.6},
  music: {from: 0, duration: TOTAL, src: 'audio/music.wav', volume: 0.28},
};
