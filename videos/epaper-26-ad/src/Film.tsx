import React from 'react'
import {AbsoluteFill,Audio,Img,staticFile,useCurrentFrame} from 'remotion'
import caps from './caps.json'
const cl=(x:number)=>Math.min(1,Math.max(0,x))
const ramp=(x:number)=>cl(x)**2*(3-2*cl(x))
const fade=(x:number)=>1-(1-cl(x))**4
const red='#ff4d4f',ice='#a6e7ff'
const pos=(left:number,top:number)=>({position:'absolute' as const,left,top})
const src=(file:string)=>staticFile('images/'+file)
const mask='polygon(20px 1012px,197px 1001px,196px 866px,211px 863px,1055px 853px,1120px 854px,1123px 859px,1121px 971px,1117px 974px,1059px 975px,1062px 1280px,208px 1303px,202px 1170px,23px 1160px)'
function Module({x,y,k,z,rx,ry,hand=0,light=0}){
 return <div style={{...pos(x-576,y-1078),width:1152,height:2048,transformOrigin:'576px 1078px',transform:'perspective(2400px) rotateZ('+z+'deg) rotateX('+rx+'deg) rotateY('+ry+'deg) scale('+k+')'}}>
 {hand>0&&<Img src={src('2.6_inch.jpg')} style={{...pos(0,0),width:1152,opacity:hand}}/>}
 <div style={{...pos(0,0),width:1152,height:2048,clipPath:mask,background:'#171d27',transform:'translateY(6px)'}}/>
 <div style={{...pos(0,0),width:1152,height:2048,clipPath:mask}}>
 <Img src={src('2.6_inch.jpg')} style={{width:1152}}/>
 <div style={{...pos(-450+light*1800,810),height:520,width:320,transform:'skewX(-25deg)',background:'linear-gradient(90deg,transparent,#d2ecff33,transparent)'}}/>
 </div></div>
}
const label=(text:string,top:number,size:number,color='white',opacity=1)=> <div style={{...pos(0,top),width:1080,textAlign:'center',fontWeight:750,fontSize:size,letterSpacing:size>65?-3:1,color,opacity,lineHeight:1.15,transform:'translateY('+(1-opacity)*27+'px)'}}>{text}</div>
export function Visual(){
const f=useCurrentFrame(),s=[0,90,218,330,465,533].filter(v=>f>=v).length-1
const t=f-[0,90,218,330,465,533][s],p=t/[90,128,112,135,68,67][s],a=fade(t/22),b=ramp(p)
let x=540,y=919,k=.83,z=0,rx=0,ry=0,hand=0
if(s===0){hand=1-ramp((t-26)/24);k=1.47-.65*ramp((t-9)/50)+.08*b;z=-8*ramp((t-28)/55);rx=14*b;ry=-12*b;y=945-75*b}
if(s===1){k=2.55-1.76*ramp((t-12)/52)+.07*b;x=1470-930*ramp((t-9)/53);z=-15+19*b;rx=19-13*b;ry=14-23*b;y=880+23*b}
if(s===2){k=1.76-.91*ramp((t-23)/58);x=132+408*ramp((t-18)/65);y=935;z=6-11*b;rx=10-12*b;ry=-12+18*b}
if(s===3){k=.78+.045*b;y=708+55*b;z=-6+8*b;rx=12-10*b;ry=8-14*b}
if(s===4){k=.87+.18*b;z=8-14*b;rx=14-12*b;ry=-9+16*b;hand=1;y=920}
if(s===5){k=.77+.08*fade(p);z=-10+7*fade(p);rx=14-9*b;ry=-12+9*b;y=846}
const wipe=Math.min(...[90,218,330,465,533].map(n=>Math.abs(f-n)))
return <AbsoluteFill style={{background:'#03080d',fontFamily:'Segoe UI, Arial',overflow:'hidden',color:'white'}}>
<Img src={src('bench26.png')} style={{width:'100%',height:'100%',objectFit:'cover',transform:'scale('+(1.1+.08*b)+') translateX('+((b-.5)*58)+'px)',opacity:.74}}/>
<div style={{...pos(50,y+85),width:980,height:270,borderRadius:'50%',background:'#000',filter:'blur(45px)',opacity:.77,transform:'rotate('+z+'deg)'}}/>
<Module {...{x,y,k,z,rx,ry,hand,light:cl((t-4)/54)}}/>
<AbsoluteFill style={{background:'linear-gradient(#03070cee 0%,#03070ca8 23%,transparent 36%,transparent 59%,#03070cd9 74%,#03070c 97%)'}}/>
{label(['MỰC ĐIỆN TỬ','MÀN HÌNH BA MÀU','ĐỘ PHÂN GIẢI','GIAO TIẾP','ỨNG DỤNG','MÀN HÌNH BA MÀU'][s],219,30,ice,a)}
{label(['Ngắt nguồn','E-Paper 2.6″','296 × 152','SPI','Gọn trong lòng bàn tay','E-Paper 2.6″'][s],278,[108,118,132,142,74,116][s],'white',a)}
{s===0&&<>{label('Vẫn giữ ảnh.',425,75,red,fade((t-24)/14))}<div style={{...pos(435,1240),opacity:fade((t-31)/12)}}><svg width="210" height="78" viewBox="0 0 210 78"><path d="M0 38H70 M140 38H210" stroke={ice} strokeWidth="3"/><path d="M105 10V37 M89 21A26 26 0 1 0 121 21" fill="none" stroke={red} strokeWidth="6" strokeLinecap="round"/></svg></div></>}
{s===1&&<div style={{...pos(0,1245),width:1080,display:'flex',justifyContent:'center',gap:55}}>{['Đen','Trắng','Đỏ'].map((v,i)=><div key={v} style={{display:'flex',gap:14,alignItems:'center',fontSize:37,fontWeight:600,opacity:fade((t-61-i*11)/10)}}><div style={{width:38,height:38,borderRadius:40,border:'2px solid #aaa',background:['#090b0f','white','#cb2738'][i]}}/>{v}</div>)}</div>}
{s===2&&<>{label('ĐIỂM ẢNH',451,32,ice,a)}<div style={{...pos(160,1260),width:760*fade((t-52)/26),height:22,borderTop:'2px solid #a6e7ff',background:'repeating-linear-gradient(90deg,#a6e7ff 0 2px,transparent 2px 38px)',opacity:fade((t-52)/20)}}/></>}
{s===3&&<><div style={{...pos(540,968),width:2,height:70*fade(t/25),background:ice}}/><Img src={src('spi-board.png')} style={{...pos(351,979),width:378,clipPath:'polygon(13% 10%,83% 14%,81% 89%,10% 87%)',transform:'translateY('+(1-a)*160+'px) rotate('+(-7+7*b)+'deg)',opacity:a}}/>{label('Mạch điều khiển tương thích',1338,38,ice,fade((t-24)/21))}</>}
{s===4&&label('Bảng giá   /   Thẻ tên điện tử',1290,47,'white',a)}
{s===5&&<>{label('296 × 152   •   ĐEN  /  TRẮNG  /  ĐỎ',1145,33,ice,a)}{label('Nhắn tin ngay',1255,83,red,fade(t/12))}</>}
{wipe<8&&<AbsoluteFill style={{background:'linear-gradient(110deg,transparent 25%,#061627 42%,#05101b 55%,#87c7db99 56%,transparent 71%)',transform:'scale(3.8) translateX('+([90,218,330,465,533].find(n=>Math.abs(f-n)<8)-f)*5+'%)'}}/>}
</AbsoluteFill>}
export function Sub({text=''}){return <div style={{...pos(80,1490),width:880,textAlign:'center',font:'600 45px/1.32 Segoe UI,Arial',color:'white',textShadow:'0 2px 10px black'}}>{text}</div>}
export function Film(){
const f=useCurrentFrame(),c=caps.find(([start,end])=>f>=start&&f<end)
return <AbsoluteFill><Visual/>{c&&<Sub text={c[2]}/>}<Audio src={staticFile('sound26/voice.wav')}/><Audio src={staticFile('sound26/score.wav')} volume={.49}/></AbsoluteFill>
}
