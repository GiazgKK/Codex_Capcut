import React from 'react'
import {AbsoluteFill, Audio, Sequence,staticFile,useCurrentFrame} from 'remotion'
import {arr,box,dot,t,path,title,tag,ink,panel,white,grey,line,teal,green,amber,yellow,ramp,ease,defs,opening,hardware,documentView,chip} from './Visual'
import {lesson,transaction,wave} from './Scope'
import data from './timing.json'
export const {total,cues}=data
export const sections=[0,3,9,11,17,20,23,25,27,31,33,36,39,42,43,44,48,50,53,54]
const labels=['Câu hỏi','Hai dây I²C','START','Đọc từng bit','Byte địa chỉ','ACK và NACK','STOP','FRAM','Datasheet','Chọn chip','Hai byte địa chỉ','Ghi dữ liệu','Đặt con trỏ','Repeated START','Chọn đọc','Nhận dữ liệu','Hai hàm HAL','Ngắt và callback','Đáp án','Kỹ Sư Lỏ']
export const shots=sections.map((id,k)=>({id:'lab'+id,label:labels[k],from:cues[id].fromFrame,duration:(cues[sections[k+1]]?.fromFrame??total)-cues[id].fromFrame,props:{id}}))
const chapters=[0,9,25,39,48]
function hal(j:number,p:number,f:number){
  if(j===48||j===49||j===52){
    const cb=j===52
    const rows=cb?['void HAL_I2C_MemRxCpltCallback(','  I2C_HandleTypeDef *h) {','  if (h == &hi2c1)','    ready = 1;','}']:['HAL_I2C_Mem_Write_IT(','  &hi2c1, 0x50 << 1, 0x1234,','  I2C_MEMADD_SIZE_16BIT,','  &tx, 1);','HAL_I2C_Mem_Read_IT(','  &hi2c1, 0x50 << 1, 0x1234,','  I2C_MEMADD_SIZE_16BIT,','  &rx, 1);']
    return <>{title(cb?'Đã đọc xong':'STM32F4  /  HAL')}
      {box(57,424,893,cb?525:706,panel,26,line)}
      {rows.map((s,i)=><g key={i}>{t(85,498+(cb?96:74)*i+(!cb&&i>=4?74:0),s,cb?44:48,cb?i===3?green:white:i%4===1?yellow:i%4===0?teal:white,true,'start')}</g>)}
      {!cb&&t(85,795,'// Chờ ghi xong rồi mới đọc',44,green,true,'start')}
      {cb?<>{t(500,1084,p>.5?'rx  =  0xAB':'rx  =  ?',85,green,true)}{t(500,1210,'Giữ buffer đến khi xong',51,white)}</>:t(500,1245,j===48?'tx = 0xAB    •    rx = ?':'HAL_OK  ≠  Đã đọc xong',53,j===49?yellow:green)}
    </>
  }
  return <>{title('CPU và ngoại vi')}
    {[['CPU','Chạy tác vụ','Vào ISR'],['I2C1','Truyền bit','Báo ngắt']].map(([a,b,c],i)=>{
      const x=278+437*i,col=i?amber:teal
      return <g key={a}>{t(x,504,a,64,col,true)}{path('M'+x+' 563V1093',line,7)}
        {box(x-195,631,390,120,panel,18,col)}{t(x,708,b,50,col)}
        {box(x-195,923,390,120,panel,18,j===51?col:line)}{t(x,1000,c,51,j===51?col:grey)}
        {j===50&&dot(x,765+144*p,13,col)}</g>
    })}
    {j===51&&path('M510 863H328l24 -20m-24 20l24 20',yellow,7)}
    {t(500,1201,j===50?'Việc khác vẫn chạy':'ISR  →  HAL  →  callback',55,white)}
  </>
}
export function Scene({id=0,brand='KỸ SƯ LỎ'}:{id?:number,brand?:string}){
  const f=useCurrentFrame(),frame=cues[id].fromFrame+f
  let j=id
  while(j+1<cues.length&&frame>=cues[j+1].fromFrame)j++
  const local=frame-cues[j].fromFrame,p=local/cues[j].duration
  const n=chapters.filter(v=>v<=j).length-1
  const part=['I²C cơ bản','Đọc sóng','Ghi FRAM','Đọc FRAM','STM32 HAL'][n]
  return <AbsoluteFill style={{background:ink}}>
    <svg width="1080" height="1920" viewBox="0 0 1080 1920">
      {defs}{box(0,0,1080,1920,'url(#haze)',0)}{box(0,0,1080,1920,'url(#dots)',0)}
      {arr(6).map(k=><g key={k}>{path(`M${1080-31*k} 0v${320+24*k}l-68 68v344M${k*39} 1920v-166l127 -127`,'#152f3b',3)}</g>)}
      {chapters.map((v,k)=><g key={k}>{box(71+k*175,128,158,8,line,4)}{box(71+k*175,128,158*ramp(frame,cues[v].fromFrame,cues[chapters[k+1]]?.fromFrame??total),8,teal,4)}</g>)}
      {t(73,212,brand,43,teal,false,'start')}{t(933,212,'0'+(n+1)+'   /   '+part,43,grey,false,'end')}
      {j<3?opening(f):j<=8?hardware(j,local,p):j<25?lesson(j,p,local):j<=30?documentView(j,f,p):j<=47?transaction(j,local,p):j<53?hal(j,p,local):j===53?<>{title('Đáp án A  •  Cạnh lên')}{t(501,486,'FM24V05 nhận dữ liệu',51,yellow)}{wave(160,1,0,false,3)}{t(501,1210,'SDA ổn định khi SCL cao',51,green)}</>:<>
        <g transform={'translate(500 632) scale('+(.85+.15*ease(f,0,22))+')'}>{chip(0,0,1.32,'I²C','LAB',teal)}</g>
        {t(500,1048,'Kỹ Sư Lỏ',137,white)}{tag(500,1190,508,'THEO DÕI   +',green,57)}
      </>}
    </svg>
  </AbsoluteFill>
}
export function Caption({text='',size=63,color=yellow}:{text?:string,size?:number,color?:string}){
  const parts=text.split(/(cạnh lên|Cạnh lên|Kỹ Sư Lỏ|I²C|dữ liệu|mức cao|ổn định|thứ chín|xác nhận|hai byte|0x12|0x34|con trỏ|địa chỉ|ngắt|hoàn tất|FRAM|kéo xuống|nhả dây|tám bit|tín hiệu dừng|bắt đầu|một|không)/g)
  return <div style={{position:'absolute',left:57,top:1321,width:888,height:295,display:'flex',alignItems:'center',justifyContent:'center',background:'#081420eb',borderRadius:34,border:'2px solid #233c49'}}>
    <div style={{width:850,color:white,fontFamily:'Segoe UI, Arial',fontSize:text.length>61?size-6:size,fontWeight:700,textAlign:'center',lineHeight:1.22,textWrap:'balance'} as React.CSSProperties}>{parts.map((v,i)=><span key={i} style={{color:i%2?color:white}}>{v}</span>)}</div>
  </div>
}
export const tracks=['voice','fx','bed'].map((name,i)=>({from:0,duration:total,src:'sound/'+name+'.wav',volume:[1,.87,.92][i]}))
export function Main({bgm=true}:{bgm?:boolean}){
  return <AbsoluteFill style={{background:ink}}>
    {shots.map(s=><Sequence key={s.id} name={s.label} from={s.from} durationInFrames={s.duration}><Scene {...s.props}/></Sequence>)}
    {cues.map((c,i)=><Sequence key={i} name={c.text} from={c.fromFrame} durationInFrames={c.duration}><Caption text={c.text}/></Sequence>)}
    {tracks.slice(0,bgm?3:2).map(a=><Audio key={a.src} src={staticFile(a.src)} volume={a.volume}/>)}
  </AbsoluteFill>
}
