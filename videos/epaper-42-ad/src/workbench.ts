import {createElement} from 'react';
import {AbsoluteFill} from 'remotion';
import {Caption, Main, SCENES} from './Main';
import captions from './captions.json';
import {AUDIO, FPS, SHOTS, TOTAL} from './timeline';

const wrapped = SCENES.map(Scene => {
  const Wrapped = (props: Record<string, unknown>) => createElement(AbsoluteFill, {style: {color: '#edf0f2', fontFamily: '"Segoe UI", Arial, sans-serif'}}, createElement(Scene, props));
  Wrapped.displayName = Scene.name;
  return Wrapped;
});
const captionWrapped = (props: Record<string, unknown>) => createElement(AbsoluteFill, {style: {fontFamily: '"Segoe UI", Arial, sans-serif'}}, createElement(Caption, props));

export const WORKBENCH = {
  name: 'E-Paper 4.2 inch · Quảng cáo 38s',
  fps: FPS, width: 1080, height: 1920, total: TOTAL,
  background: '#070d12', revision: 'epaper42-vi-v1',
  shots: SHOTS.map((shot, index) => ({...shot, component: wrapped[index], durationProp: 'duration'})),
  captions: captions.map((caption, index) => ({id: `caption-${index}`, label: caption.text, from: caption.from, duration: caption.duration, component: captionWrapped, props: {text: caption.text}, durationProp: 'duration', cardId: 'vietnamese-caption', cardName: 'Phụ đề tiếng Việt', schema: [{type: 'textarea', key: 'text', label: 'Nội dung phụ đề', default: ''}]})),
  sfx: [AUDIO.voice, AUDIO.signals],
  bgm: [AUDIO.music],
  original: Main,
};
