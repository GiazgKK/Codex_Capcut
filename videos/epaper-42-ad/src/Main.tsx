import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import captions from './captions.json';
import confidentCaptions from './captions-confident.json';
import {AUDIO, SHOTS, TOTAL} from './timeline';

const C = {white: '#edf0f2', muted: '#a9b7c2', cyan: '#74d8f0', red: '#e95761', bg: '#070d12'};
const ease = Easing.bezier(0.2, 0.75, 0.2, 1);
const lerp = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
const TEXT = '"Segoe UI", Arial, sans-serif';
const MONO = 'Consolas, "Courier New", monospace';
type SceneProps = {duration?: number; title?: string; accent?: string};

export const Backdrop: React.FC<{frame?: number; dim?: number}> = ({frame = 0, dim = 0.48}) => <AbsoluteFill style={{background: C.bg}}>
  <Img src={staticFile('images/lab-background.png')} style={{width: '100%', height: '100%', objectFit: 'cover', opacity: dim, transform: `scale(${lerp(frame, 0, 300, 1.025, 1.055)})`}} />
  <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(4,9,14,.68), transparent 37%, rgba(4,9,14,.25) 69%, #070d12 94%)'}} />
  <div style={{position: 'absolute', left: 84, top: 115, height: 2, width: 912, background: 'linear-gradient(90deg, #74d8f080, #74d8f008)'}} />
</AbsoluteFill>;

const Section: React.FC<{number: string; kicker: string; title: string; sub?: string; frame: number}> = ({number, kicker, title, sub, frame}) => <div style={{position: 'absolute', top: 155, left: 84, width: 880, opacity: lerp(frame, 5, 27, 0, 1), transform: `translateY(${lerp(frame, 5, 30, 24, 0)}px)`}}>
  <div style={{display: 'flex', alignItems: 'center', gap: 18, fontFamily: MONO, fontSize: 25, letterSpacing: 3, color: C.cyan}}><span style={{opacity: .55}}>{number}</span><span style={{height: 1, width: 34, background: C.cyan}} />{kicker}</div>
  <div style={{fontSize: 83, fontWeight: 650, lineHeight: 1.12, letterSpacing: -3.5, marginTop: 27, whiteSpace: 'pre-line'}}>{title}</div>
  {sub && <div style={{fontSize: 29, color: C.muted, marginTop: 20, lineHeight: 1.4}}>{sub}</div>}
</div>;

/** Original photographs remain intact: CSS clips only the photographed background.
 *  No mesh warp or generated reconstruction of unseen product geometry is used. */
export const Product: React.FC<{x?: number; y?: number; width?: number; angle?: number; yaw?: number; brightness?: number; content?: 'price' | 'iot'}> = ({x = 130, y = 510, width = 820, angle = 0, yaw = 0, brightness = 1, content}) => <div style={{position: 'absolute', left: x, top: y, width, aspectRatio: '423 / 453', perspective: 1600}}>
  <div style={{width: '100%', height: '100%', transform: `rotateZ(${angle}deg) rotateY(${yaw}deg)`, transformStyle: 'preserve-3d', filter: 'drop-shadow(12px 27px 18px rgba(0,0,0,.65))'}}>
    <Img src={staticFile('images/display.png')} style={{width: '100%', height: '100%', objectFit: 'fill', filter: `brightness(${brightness})`, clipPath: 'polygon(0% 21%, 40% 21%, 40% 12%, 66% 11%, 66% 0%, 79% 0%, 80% 13%, 74% 17%, 55% 21%, 100% 21%, 100% 100%, 0% 100%)'}} />
    {content && <div style={{position: 'absolute', left: '3%', top: '31.5%', width: '93.7%', height: '65.2%', background: '#c8c9c6', color: '#191b1d', padding: '8% 6%', boxSizing: 'border-box', fontFamily: TEXT, filter: `brightness(${brightness})`, boxShadow: 'inset 0 0 18px #484c5140'}}>
      <div style={{fontSize: width * .028, color: '#9a2532', fontWeight: 750, letterSpacing: 2, borderBottom: '2px solid #9a2532', paddingBottom: width * .025}}>{content === 'price' ? 'BẢNG GIÁ ĐIỆN TỬ' : 'THÔNG TIN IoT'}</div>
      <div style={{fontSize: width * .055, fontWeight: 700, marginTop: width * .045, lineHeight: 1.35}}>{content === 'price' ? 'Thông tin sản phẩm' : 'Dữ liệu cảm biến'}</div>
      <div style={{fontSize: width * .031, marginTop: width * .04, lineHeight: 1.8}}>{content === 'price' ? <>Tên sản phẩm<br />Giá bán · Thông tin ưu đãi</> : <>Nhiệt độ · Độ ẩm<br />Trạng thái hệ thống</>}</div>
      <div style={{fontSize: width * .023, marginTop: width * .045, color: '#9a2532'}}>GIAO DIỆN MINH HỌA</div>
    </div>}
  </div>
</div>;

export const InterfaceBoard: React.FC<{x?: number; y?: number; width?: number}> = ({x = 130, y = 735, width = 235}) => <div style={{position: 'absolute', left: x, top: y, width, filter: 'drop-shadow(8px 16px 13px #0009)'}}>
  <Img src={staticFile('images/spi-board.png')} style={{width: '100%', clipPath: 'polygon(13% 9%, 84% 13%, 83% 90%, 9% 88%)'}} />
</div>;

const Status: React.FC<{children: React.ReactNode; x?: number; y?: number; active?: boolean}> = ({children, x = 84, y = 1375, active = true}) => <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 15, color: active ? C.cyan : C.muted, fontSize: 25, fontFamily: MONO}}>
  <span style={{display: 'block', width: 8, height: 8, borderRadius: '50%', background: active ? C.cyan : '#5d6267'}} />{children}
</div>;

export const Hook: React.FC<SceneProps> = ({title = 'Sắc nét.\nTiết kiệm điện.', duration = 240}) => {
  const f = useCurrentFrame();
  const yaw = lerp(f, 0, 130, -12, 0);
  const width = lerp(f, 0, 150, 720, 790);
  return <AbsoluteFill style={{opacity: Math.min(lerp(f, 0, 7, 0, 1), lerp(f, duration - 9, duration - 1, 1, 0))}}>
    <Backdrop frame={f} dim={.58} />
    <Section number="01" kicker="E-PAPER 4.2 INCH" title={title} frame={f} />
    <Product x={(1080 - width) / 2} y={510} width={width} yaw={yaw} angle={lerp(f, 0, 130, -5, 0)} brightness={lerp(f, 0, 70, .18, 1)} />
    <div style={{position: 'absolute', left: 85, top: 1400, width: 870, display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: lerp(f, 80, 105, 0, 1)}}>
      <div style={{fontFamily: MONO, fontSize: 36, fontWeight: 700}}>400 × 300 <span style={{fontSize: 22, color: C.muted}}>PIXELS</span></div>
      <div style={{display: 'flex', gap: 11, alignItems: 'center'}}>{['#12171b', '#eeeae4', '#bd3b48'].map(color => <div key={color} style={{width: 23, height: 23, background: color, border: '1px solid #89949e', borderRadius: '50%'}} />)}<span style={{marginLeft: 6, fontSize: 23, color: C.muted}}>ĐEN · TRẮNG · ĐỎ</span></div>
    </div>
  </AbsoluteFill>;
};

// Schematic protocol illustration, not an electrical pinout or measured timing.
// Each transaction: CS setup -> 8 clock cycles -> CS hold -> release.
// MOSI changes before the illustrated sample edges; DC only changes between transfers.
const windows = [[.09, .40], [.48, .79]];
export const signalValue = (signal: string, t: number) => {
  const transaction = windows.findIndex(([a, b]) => t >= a && t <= b);
  if (signal === 'CS') return transaction < 0 ? 1 : 0;
  if (signal === 'DC') return t < .45 ? 0 : 1;
  if (signal === 'BUSY') return t >= .84 && t <= .96 ? 1 : 0;
  if (transaction < 0) return 0;
  const [a] = windows[transaction];
  const clockStart = a + .026;
  const clockEnd = a + .282;
  if (t < clockStart || t >= clockEnd) return 0;
  const phase = (t - clockStart) / .032;
  if (signal === 'SCK') return phase % 1 >= .25 && phase % 1 < .75 ? 1 : 0;
  return (transaction === 0 ? [1, 0, 1, 0, 0, 1, 0, 1] : [0, 1, 1, 0, 1, 0, 0, 1])[Math.min(7, Math.floor(phase))];
};

export const LogicAnalyzer: React.FC<{frame: number}> = ({frame}) => {
  const reveal = lerp(frame, 35, 210, 0, 1);
  const channels = ['CS', 'SCK', 'MOSI', 'DC', 'BUSY'];
  return <div style={{position: 'absolute', left: 84, top: 1050, width: 912, height: 385, background: '#07121ce8', border: '1px solid #6397b24a', borderRadius: 15, padding: 25, boxSizing: 'border-box'}}>
    <div style={{fontFamily: MONO, fontSize: 21, letterSpacing: 1.5, color: C.muted, marginBottom: 15}}>SPI / DẠNG SÓNG MINH HỌA</div>
    <svg viewBox="0 0 860 255" width="860" height="255">
      {[0, .25, .5, .75, 1].map(t => <line key={t} x1={94 + 735 * t} x2={94 + 735 * t} y1={0} y2={255} stroke="#86adc518" />)}
      <rect x={94 + 735 * .09} y={0} width={735 * .31} height={250} fill="#74d8f009" />
      <rect x={94 + 735 * .48} y={0} width={735 * .31} height={250} fill="#e9576108" />
      {channels.map((channel, row) => {
        const y = 15 + row * 47;
        if (channel === 'BUSY') return <g key={channel}><text x={0} y={y + 20} fill={C.red} fontFamily={MONO} fontSize={25}>BUSY</text><line x1={94} x2={94 + 735 * reveal} y1={y + 11} y2={y + 11} stroke="#e9576145" strokeWidth={2} />{reveal > .84 && <rect x={94 + 735 * .84} y={y - 2} width={735 * Math.max(0, Math.min(reveal, .96) - .84)} height={27} rx={4} fill="#e9576170" />}</g>;
        const points: string[] = [];
        let previous = signalValue(channel, 0);
        points.push(`94,${y + (1 - previous) * 21}`);
        const end = Math.round(1200 * reveal);
        for (let k = 1; k <= end; k++) {
          const t = k / 1200;
          const value = signalValue(channel, t);
          if (value !== previous) {
            points.push(`${94 + 735 * t},${y + (1 - previous) * 21}`);
            points.push(`${94 + 735 * t},${y + (1 - value) * 21}`);
            previous = value;
          }
        }
        points.push(`${94 + 735 * reveal},${y + (1 - previous) * 21}`);
        return <g key={channel}><text x={0} y={y + 20} fill={channel === 'BUSY' ? C.red : C.cyan} fontFamily={MONO} fontSize={25}>{channel}</text><polyline points={points.join(' ')} fill="none" stroke={channel === 'BUSY' ? C.red : C.cyan} strokeWidth={2.5} /></g>;
      })}
      <line x1={94 + 735 * reveal} x2={94 + 735 * reveal} y1={0} y2={250} stroke="#ffffff65" strokeWidth={1} />
    </svg>
    <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 20, fontFamily: MONO, color: C.muted, marginTop: 9}}><span>LỆNH · DC = 0</span><span>DỮ LIỆU · DC = 1</span><span>CHỜ CẬP NHẬT</span></div>
  </div>;
};

export const Spi: React.FC<SceneProps> = ({title = 'Kết nối SPI.\nTích hợp linh hoạt.', duration = 300}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{opacity: Math.min(lerp(f, 0, 7, 0, 1), lerp(f, duration - 9, duration - 1, 1, 0))}}>
    <Backdrop frame={f} dim={.42} />
    <Section number="02" kicker="TECHNICAL SHOWCASE" title={title} sub="Qua mạch điều khiển tương thích" frame={f} />
    <Product x={422} y={440} width={560} yaw={lerp(f, 0, 180, -7, 0)} />
    <InterfaceBoard />
    <div style={{position: 'absolute', left: 112, top: 595, width: 235, padding: '20px 0', textAlign: 'center', border: '1px solid #74d8f04d', color: C.cyan, fontFamily: MONO, fontSize: 27}}>VI ĐIỀU KHIỂN</div>
    <svg style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920}} viewBox="0 0 1080 1920">
      <path d="M230 672 V730 M350 790 H393 V532 H750" fill="none" stroke={C.cyan} strokeWidth={2} strokeDasharray="7 6" opacity={lerp(f, 12, 45, 0, .8)} />
      <circle cx={750} cy={532} r={5} fill={C.cyan} />
    </svg>
    <div style={{position: 'absolute', top: 965, left: 107, fontSize: 22, color: C.muted}}>MẠCH SPI</div>
    <LogicAnalyzer frame={f} />
    <div style={{position: 'absolute', left: 84, top: 1455, fontSize: 21, color: C.muted}}>CS active-low · BUSY: trạng thái cập nhật*</div>
    <div style={{position: 'absolute', left: 84, top: 1715, fontSize: 19, color: '#91a3b2'}}>*Minh họa nguyên lý; không biểu diễn chân nối, thời gian hay cực tính BUSY.</div>
  </AbsoluteFill>;
};

export const Retention: React.FC<SceneProps> = ({title = 'Ngắt nguồn.\nVẫn giữ ảnh.', duration = 300}) => {
  const f = useCurrentFrame();
  const off = f >= 155;
  const yaw = lerp(f, 0, 240, -6, 7);
  return <AbsoluteFill style={{opacity: Math.min(lerp(f, 0, 7, 0, 1), lerp(f, duration - 9, duration - 1, 1, 0))}}>
    <Backdrop frame={f} dim={.57} />
    <Section number="03" kicker="BISTABLE DISPLAY" title={title} frame={f} />
    <Product x={165} y={465} width={750} yaw={yaw} brightness={lerp(f, 20, 100, .90, 1)} />
    <div style={{position: 'absolute', left: 98, top: 1302, width: 882, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #ffffff24', borderBottom: '1px solid #ffffff24', padding: '25px 0', fontSize: 27}}>
      <span style={{display: 'flex', alignItems: 'center', gap: 15, color: off ? C.muted : C.cyan}}><span style={{width: 12, height: 12, borderRadius: '50%', background: off ? '#55616a' : C.cyan}} />{off ? 'NGUỒN ĐÃ NGẮT' : 'CẬP NHẬT HOÀN TẤT'}</span>
      <span style={{color: C.white, fontFamily: MONO}}>HÌNH ẢNH GIỮ NGUYÊN</span>
    </div>
    <Status y={1425} active={!off}>NO BACKLIGHT · KHÔNG CẦN ĐÈN NỀN</Status>
    <div style={{position: 'absolute', left: 84, top: 1700, fontSize: 22, color: C.muted}}>Tiết kiệm năng lượng khi nội dung ít thay đổi.</div>
  </AbsoluteFill>;
};

const AppContext: React.FC<{index: number; frame: number}> = ({index, frame}) => {
  return <>
    {index === 0 && <div style={{position: 'absolute', top: 1215, left: 15, width: 1050, height: 95, transform: 'skewY(-2deg)', background: 'linear-gradient(#4b5258, #151b20 18%, #05090c 90%)', boxShadow: '0 30px 35px #0009'}} />}
    <Product x={160} y={450} width={760} angle={lerp(frame, 0, 55, -3, 0)} yaw={-3} content={index === 0 ? 'price' : index === 1 ? 'iot' : undefined} />
  </>;
};

export const Applications: React.FC<SceneProps> = ({title = 'Một màn hình.\nNhiều ứng dụng.'}) => {
  const f = useCurrentFrame();
  const app = f < 60 ? 0 : f < 120 ? 1 : f < 180 ? 2 : 3;
  const names = ['BẢNG GIÁ ĐIỆN TỬ', 'THÔNG TIN IoT', 'THIẾT BỊ NHÚNG'];
  return <AbsoluteFill style={{opacity: lerp(f, 0, 7, 0, 1)}}>
    <Backdrop frame={f} dim={.6} />
    <Section number="04" kicker={app === 3 ? 'E-PAPER 4.2 INCH' : 'IoT & EMBEDDED'} title={app === 3 ? 'Liên hệ\ntư vấn ngay!' : title} frame={f} />
    {app < 3 ? <AppContext key={app} index={app} frame={f % 60} /> : <Product x={150} y={475} width={780 + lerp(f, 180, 260, 0, 15)} angle={-2} yaw={-4} />}
    {app < 3 && <div style={{position: 'absolute', top: 1360, left: 84, display: 'flex', gap: 15}}>{names.map((name, i) => <div key={name} style={{fontSize: 19, padding: '15px 17px', border: `1px solid ${app === i ? '#74d8f080' : '#ffffff20'}`, color: app === i ? C.cyan : C.muted, background: app === i ? '#102b38' : '#080f15', borderRadius: 5}}>{name}</div>)}</div>}
    {app === 3 && <div style={{position: 'absolute', top: 1390, left: 84, width: 900, fontFamily: MONO, fontSize: 28, color: C.muted}}>4.2 INCH <span style={{color: C.cyan, padding: '0 12px'}}> / </span> 400 × 300 <span style={{color: C.cyan, padding: '0 12px'}}> / </span> ĐEN · TRẮNG · ĐỎ</div>}
    <div style={{position: 'absolute', top: 1690, left: 84, color: C.cyan, fontSize: 23, letterSpacing: 1}}>LOW POWER DISPLAY · GIẢI PHÁP CHO IoT & EMBEDDED</div>
  </AbsoluteFill>;
};

export const Caption: React.FC<{text?: string; duration?: number}> = ({text = '', duration = 60}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{pointerEvents: 'none'}}><div style={{position: 'absolute', left: 94, right: 126, top: 1530, padding: '20px 25px', minHeight: 65, background: '#050b10e8', borderLeft: '3px solid #74d8f0', color: C.white, fontSize: 36, lineHeight: 1.4, fontWeight: 550, textAlign: 'center', opacity: Math.min(lerp(f, 0, 2, 0, 1), lerp(f, duration - 2, duration, 1, 0))}}>{text}</div></AbsoluteFill>;
};

export const SCENES = [Hook, Spi, Retention, Applications];
export const Main: React.FC<{bgm?: boolean; confident?: boolean}> = ({bgm = true, confident = false}) => <AbsoluteFill style={{background: C.bg, color: C.white, fontFamily: TEXT}}>
  {SHOTS.map((shot, i) => {const Component = SCENES[i]; return <Sequence key={shot.id} from={shot.from} durationInFrames={shot.duration}><Component duration={shot.duration} /></Sequence>;})}
  {(confident ? confidentCaptions : captions).map((caption, i) => <Sequence key={i} from={caption.from} durationInFrames={caption.duration}><Caption {...caption} /></Sequence>)}
  <Audio src={staticFile(confident ? 'voices/confident.wav' : AUDIO.voice.src)} volume={AUDIO.voice.volume} />
  <Audio src={staticFile(AUDIO.signals.src)} volume={AUDIO.signals.volume} />
  {bgm && <Audio src={staticFile(AUDIO.music.src)} volume={AUDIO.music.volume} />}
</AbsoluteFill>;
export {TOTAL};
