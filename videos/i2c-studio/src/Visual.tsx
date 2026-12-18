import React from 'react'
import {interpolate,Easing,spring} from 'remotion'
import {buildStroke} from './stroke'
import {lagged} from './motion'
export const ink='#071019',panel='#102432',white='#f4f7ed',grey='#aec2ce',teal='#49e5dc',amber='#ff9664',yellow='#ffda55',green='#b5f585',line='#324758'
export const arr=(n:number)=>Array.from({length:n},(_,i)=>i)
export const ramp=(f:number,a=0,b=18)=>interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})
export const ease=(f:number,a=0,b=18)=>1-(1-ramp(f,a,b))**3
export const t=(x:number,y:number,v:React.ReactNode,size=52,c=white,mono=false,align:'start'|'middle'|'end'='middle',w=750)=><text x={x} y={y} fill={c} fontFamily={mono?'Consolas':'Segoe UI, Arial'} fontWeight={w} fontSize={size} textAnchor={align} style={{whiteSpace:'pre'}}>{v}</text>
export const box=(x:number,y:number,w:number,h:number,c=panel,r=22,edge='none',sw=3)=><rect x={x} y={y} width={w} height={h} fill={c} rx={r} stroke={edge} strokeWidth={sw}/>
export const path=(d:string,c=white,w=7)=><path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinejoin="round" strokeLinecap="round"/>
export const dot=(x:number,y:number,r:number,color:string)=><circle cx={x} cy={y} r={r} fill={color}/>
export const title=(s:string)=><>{t(69,334,s,Math.min(81,Math.floor(1530/s.length)),white,false,'start',800)}</>
export const tag=(x:number,y:number,w:number,s:string,c:string,n=46)=><>{box(x-w/2,y-47,w,94,c,18)}{t(x,y+n*.32,s,n,ink,true)}</>
export const defs=<defs>
  <linearGradient id="chip" x1="0" y1="0" x2=".6" y2="1"><stop stopColor="#354957"/><stop offset=".52" stopColor="#192933"/><stop offset="1" stopColor="#0b151f"/></linearGradient>
  <linearGradient id="pin" x2="0" y2="1"><stop stopColor="#697982"/><stop offset=".3" stopColor="#f3ece1"/><stop offset=".6" stopColor="#9facb4"/><stop offset="1" stopColor="#46596b"/></linearGradient>
  <linearGradient id="wash" x2="0" y2="1"><stop stopColor="#0d52ff" stopOpacity="0"/><stop offset="1" stopColor="#0d52ff" stopOpacity=".2"/></linearGradient>
  <pattern id="dots" width="39" height="39" patternUnits="userSpaceOnUse">{dot(3,3,1.7,'#253542')}</pattern>
  <pattern id="grid" width="46" height="46" patternUnits="userSpaceOnUse">{path('M0 46V0H46','#203847',1.7)}</pattern>
  <radialGradient id="haze" cx=".45" cy=".42" r=".58"><stop stopColor="#123142"/><stop offset="1" stopColor={ink}/></radialGradient>
</defs>
export const chip=(x:number,y:number,s:number,name:string,sub:string,c:string,soic=false)=><g transform={`translate(${x} ${y}) scale(${s})`}>
  {box(-147,-130,307,297,'#03090f',28)}
  {(soic?[0,180]:[0,90,180,270]).map(a=><g key={a} transform={'rotate('+a+')'}>{arr(soic?4:9).map(i=><g key={i}>{box(137,soic?i*65-115:i*29-125,55,soic?36:17,'url(#pin)',4)}</g>)}</g>)}
  {box(-150,-150,300,300,'url(#chip)',21,'#627987',4)}
  {box(-134,-134,268,268,'url(#chip)',17,'#0c1821')}
  {dot(-104,-100,12,ink)}{dot(-104,-102,7,c)}
  {t(0,6,name,Math.min(73,Math.floor(414/name.length)),c,true)}
  {t(0,78,sub,Math.min(49,Math.floor(398/sub.length)),grey,true)}
</g>
export function opening(f:number){
  const anim=(n:number)=>Easing.bezier(.16,1,.3,1)(ramp(f,n,n+22))
  const a=anim(0)
  const second=lagged(frame=>Easing.bezier(.16,1,.3,1)(ramp(frame,0,22)),f,4)
  const draw=1-(1-ramp(f,32,42))**2.2
  return <g transform={`translate(498 730) scale(${1+.015*ease(f,0,74)}) translate(-498 -730)`}>
    <g opacity={a} transform={'translate(0 '+(1-a)*36+')'}>{t(500,405,'Kỹ Sư Lỏ',128,white,false,'middle',850)}</g>
    <g opacity={second} transform={'translate(0 '+(1-second)*36+')'}>
      {t(500,547,'I²C đọc bit ở đâu?',81,white)}
      <clipPath id="reveal">{box(496,551,draw*386,55,white,0)}</clipPath>
      <g clipPath="url(#reveal)"><path d={buildStroke(376,77)} transform="translate(500 558)" fill={yellow}/></g>
    </g>
    {box(68,697,864,448,panel,34,line)}{box(69,698,862,446,'url(#grid)',34)}
    {path('M125 1010H347V825H692V1010H875',teal,10)}
    {[347,519].map((x,i)=><g key={i} opacity={ease(f,30+25*i,47+25*i)}>
      {path('M'+x+' 780V1090',i?grey:yellow,4)}{dot(x,825,14,i?grey:yellow)}
      {t(x,768,i?'B':'A',56,i?grey:yellow,true)}
    </g>)}
    {t(497,1240,'A   Cạnh lên       B   Giữa xung',48,white)}
  </g>
}
export function hardware(j:number,f:number,p:number){
  if(j===6||j===7){
    const open=j===7?1:ease(p,.58,.84)
    return <>{title('Ai kéo đường dây?')}{t(498,473,'VCC',53,yellow,true)}
      {path('M500 501V543l-24 16 48 24 -48 24 48 24 -48 24 24 13V743',yellow)}
      {t(703,624,'Pull-up',48,yellow,true)}
      {path('M105 743H887',open>.5?green:teal,9)}{dot(500,743,13,white)}
      {path('M500 743V859M500 1023V1090M450 1090H550M468 1111H532M486 1131H514',grey)}
      {path('M500 1023L'+(500-open*132)+' '+(859+open*58),teal,10)}
      {dot(500,859,13,white)}{dot(500,1023,13,white)}
      {t(234,691,'SDA',52,teal,true)}{tag(501,1221,531,open>.5?'NHẢ   →   1':'KÉO   →   0',open>.5?green:teal)}
    </>
  }
  return <>{title(j===8?'Khi bus rảnh':'Hai dây tín hiệu')}
    {arr(11).map(i=><g key={i}>{path(`M0 ${461+i*44}H64l83 83h132M1080 ${492+i*47}H946l-83 83h-98`,'#254351',4)}</g>)}
    {[white,teal].map((c,i)=><g key={i}>
      {path('M302 '+(727+90*i)+'H707',c,9)}
      {j===4+i&&dot(365+278*ease(p,0,.88),727+90*i,14,yellow)}
      {t(503,660+i*244,'S'+(i?'DA':'CL'),48,c,true)}
      {j===8&&<>{box(470,695+i*90,70,64,green,12)}{t(505,742+i*90,'1',45,ink,true)}</>}
    </g>)}
    {chip(218,772,.81,'MCU','STM32',teal)}{chip(788,772,.81,'IC','TARGET',amber,true)}
    {t(501,507,'SCL   /   Nhịp đồng hồ',56,j===4?yellow:white)}
    {t(501,1066,'SDA   /   Dữ liệu',56,j===5?yellow:teal)}
    {t(501,1213,j===8?'SCL = SDA = 1':'GND chung',48,grey)}
  </>
}
export function documentView(j:number,f:number,p:number){
  if(j<27)return <>{title('Bộ nhớ FRAM')}
    <g transform={`translate(500 755) rotate(${-10*(1-ease(f,0,40))})`}>{chip(0,0,1.62,'FM24V05','64K × 8',amber,true)}</g>
    {t(500,1120,'Infineon FM24V05',65,white)}
    {t(500,1227,j===25?'512 Kbit':'Tắt nguồn vẫn nhớ',52,green)}
  </>
  const blue='#164dbb',paper='#f5f1e7'
  const scan=-20+880*ramp(f,6,80)
  const rows=[['SCL   /   Pin 6','Nhận ở cạnh lên','01   CLOCK'],['A2  A1  A0   =   0  0  0','1010 000  =  0x50','02   CHIP'],['Memory address','16 bit   /   2 byte','03   MEMORY']]
  const pos=[188,420,652]
  return <>{title('Đọc datasheet')}
    <g transform={`translate(500 813) scale(${1+.035*Easing.bezier(.4,0,.2,1)(ramp(f,0,150))}) translate(-500 -813)`}>
      {box(87,411,830,852,paper,21)}
      {t(130,493,'FM24V05',64,ink,true,'start')}{t(845,489,'Infineon',43,ink,false,'end')}
      {path('M129 525H875','#99a5ab',3)}
      {rows.map(([a,b,s],i)=>{
        const y=411+pos[i]-33, age=f-(6+(pos[i]+95+20)/880*74)
        const pad=76*(1-spring({frame:Math.max(0,age),fps:30,config:{damping:15,stiffness:210}}))
        const arm=40-14*ease(age,3,15),x=127-pad,Y=y-12-pad,W=745+2*pad,H=140+2*pad
        return <g key={a}>
          {t(160,y+39,a,43,ink,true,'start')}{t(160,y+106,b,52,j===28+i?blue:ink,false,'start')}
          {age>=0&&<g opacity={ramp(age,0,3)}>{path(`M${x} ${Y+arm}v${-arm}h${arm} M${x+W-arm} ${Y}h${arm}v${arm} M${x} ${Y+H-arm}v${arm}h${arm} M${x+W-arm} ${Y+H}h${arm}v${-arm}`,blue,5)}
          <g opacity={.075*(ease(age,3,6)*(1-ease(age,6,18))+(j===28+i?1:0))}>{box(128,y-11,742,139,blue,3)}</g>
          {age>5&&<g>{box(128,y+136,Math.min(405,38+26*((age-5)*2.2+1)),57,blue,8)}{t(144,y+178,s.slice(0,Math.floor((age-5)*2.2+1)),42,white,true,'start')}</g>}</g>}
        </g>
      })}
      {f<88&&<g opacity={ramp(f,2,7)*(1-ramp(f,80,88))}>{box(87,411+scan-140,830,140,'url(#wash)',0)}{path('M80 '+(411+scan)+'H924',blue,5)}</g>}
    </g></>
}
