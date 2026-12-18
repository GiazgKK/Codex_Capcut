import React from 'react'
import {arr,box,dot,t,path,title,tag,ink,panel,white,grey,line,teal,green,amber,yellow,ramp,ease} from './Visual'
export const trace=(v:number,ack:number,n=9)=>{
  const bits=(v.toString(2).padStart(8,'0')+ack).slice(0,n)
  const width=739/n
  return [...bits].map((b,i)=>{
    const x=177+i*width
    const high=x+.22*width,low=x+.76*width
    const y=b==='1'?878:1006
    const old=i&&bits[i-1]!==b?1884-y:y
    return {b,i,x,high,low,y,old,width}
  })
}
export function wave(v:number,pos:number,ack=0,rx=false,n=9,reveal=9,show=true,f=35){
  const data=trace(v,ack,n)
  const small=n===3
  return <>
    {box(55,559,889,543,'#0a1824',29,line)}
    {box(58,562,883,537,'url(#grid)',27)}
    {data.map(({x,high,low,i})=><g key={i} opacity={i===pos?.21:small?.095:.032}>{box(high,630,low-high,413,green,2)}</g>)}
    {t(119,745,'SCL',42,white,true)}{t(119,960,'SDA',42,teal,true)}
    {data.map(({b,i,x,high,low,y,old,width})=>{
      const c=rx!==(i===8)?amber:teal,selected=i===pos
      return <g key={i}>
        {t((high+low)/2,616,small?'XUNG '+(i+1):i+1,small?43:42,selected?yellow:grey,true)}
        {path(`M${x} 783H${high}V655H${low}V783H${x+width}`,white,small?9:7)}
        {path(`M${x} ${old}V${y}H${x+width}`,c,small?9:7)}
        {i<reveal&&show&&t((high+low)/2,1072,i===8?(ack?'N':'A'):b,small?63:51,c,true)}
        {selected&&<g>
          {path(`M${high} 641V${655+(y-655)*ease(f,0,12)}`,yellow,5)}
          {dot(high,655,10,yellow)}
          {f>=11&&<>{dot(high,y,15,yellow)}{dot(high,y,6,ink)}</>}
        </g>}
      </g>
    })}
  </>
}
export function boundary(kind:string,p:number){
  const stop=kind==='STOP',sr=kind==='Sr'
  const x=546,y=stop?1010:875,Y=1885-y
  return <>{title(sr?'Repeated START':stop?'STOP   /   Kết thúc':'START   /   Bắt đầu')}
    {t(500,477,sr?'Giữ bus để đổi chiều':'SCL vẫn ở mức cao',52,green)}
    {box(55,566,889,541,panel,27,line)}{box(353,608,400,448,'#1b4948',9)}
    {t(128,744,'SCL',44,white,true)}{t(128,957,'SDA',44,teal,true)}
    {path(`M202 ${stop||sr?788:659}H353V659H753V${stop?659:788}H903`,white,9)}
    {path((sr?'M202 1010H289V875':'M202 '+y)+'H546V'+Y+'H903',teal,9)}
    {path('M546 620V1048',yellow,4)}
    {dot(x,y+(Y-y)*ease(p,.12,.6),15,yellow)}
    {t(501,1221,stop?'SDA    0 → 1':'SDA    1 → 0',77,yellow,true)}
  </>
}
export function lesson(j:number,p:number,f:number){
  if(j<11)return boundary('START',j===9?0:p)
  if(j>22)return boundary('STOP',j===24?1:p)
  if(j<=16){
    const i=j>=15?1:Math.max(0,j-12)
    return <>{title(j<15?'Đọc từng cạnh lên':'Cạnh và khoảng cao')}
      {t(500,475,j===16?'Vùng xanh  •  SDA ổn định':j===15?'Vạch vàng  •  Cạnh lên':'SCL ↑     →     đọc SDA',54,j===16?green:yellow)}
      {wave(160,i,0,false,3,j===11?0:j-11,true,j===11?0:j>14?20:f)}
      {t(500,1224,j===11?'Cạnh lên đầu tiên':j===12?'1':j===13?'1   0':j===16?'NXP UM10204  ·  §3.1.3':'1   0   1',j===16?48:67,white,j!==16)}
    </>
  }
  const active=j===17?3+Math.min(4,Math.floor(p*5)):j===18?7:j===19?(p<.44?-1:7):8
  return <>{title(j<=18?'Ghép đủ tám bit':j===19?'7 bit địa chỉ + 1 bit':'Xung thứ chín')}
    {t(500,470,['Thêm năm bit 0','1010 0000  =  0xA0','1010000    +    0','Bên gửi nhả SDA','ACK   /   SDA thấp','NACK   /   SDA cao'][j-17],57,j===22?amber:teal)}
    {wave(160,active,Number(j===22),false,9,j===17?active+1:j<=20?8:9)}
    {t(500,1215,['1 0 1 0 0 0 0 0','8 bit = 1 byte','0 = Ghi     1 = Đọc','Bên nhận phản hồi','Đã nhận byte','Không xác nhận'][j-17],58,white)}
  </>
}
export function rail(read:boolean,selected:number){
  const list=read?['S','A0','12','34','Sr','A1','AB','P']:['S','A0','12','34','AB','P']
  const d=879/list.length
  return list.map((s,k)=><g key={k}>{box(61+k*d,402,d-9,86,k===selected?yellow:panel,15,k===selected?yellow:line)}
    {t(56+d*(k+.5),461,s,49,k===selected?ink:grey,true)}</g>)
}
export function transaction(j:number,f:number,p:number){
  if(j===42)return boundary('Sr',p)
  const read=j>=39
  const idx=[1,1,-1,2,3,4,4,5,1,2,3,4,5,6,6,6,7][j-31]
  const titles=['Chọn chip 0x50','Byte ghi 0xA0','Địa chỉ ô nhớ','Gửi byte cao','Gửi byte thấp','Ghi giá trị 0xAB','FRAM xác nhận','Đã ghi xong','Đọc mà phải ghi?','Đặt con trỏ','Giữ nguyên dữ liệu','Bắt đầu lại','Đổi bit cuối','FRAM trả dữ liệu','So với lúc ghi','MCU gửi NACK','Kết thúc đọc']
  const top=<>{title(titles[j-31])}{rail(read,j===37&&p>.62?5:j===40&&p>.52?3:idx)}</>
  if(j>=33&&j<=35){
    return <>{top}{t(500,678,'0x1234',112,white,true)}
      {[0,1].map(a=>{
        const c=j===33?teal:j===34+a?yellow:grey
        const x=280+a*440
        return <g key={a}>
          {path(`M${423+155*a} 728V761L${x} 845m-14 -33l14 33 31 -12`,c,6)}
          {box(x-194,884,388,206,panel,25,c,4)}
          {t(x,971,a?'0x34':'0x12',77,c,true)}
          {t(x,1052,a?'00110100':'00010010',49,white,true)}
          {t(x,1186,a?'Byte thấp':'Byte cao',51,c)}
        </g>
      })}{t(500,1275,j===33?'16 bit = 2 byte':j===34?'0x12  →  ACK':'0x34  →  ACK',45,green,true)}
    </>
  }
  if(j===38||j===40||j===41){
    const prog=j===38?ease(f,0,33):1
    return <>{top}{t(500,615,'FRAM    /    FM24V05',48,amber,true)}
      {arr(3).map(k=><g key={k}>
        {box(107,674+158*k,784,138,k===1?'#163b39':panel,16,k===1?green:line)}
        {t(317,762+k*158,'0x123'+(k+3),61,k===1?green:grey,true)}
        {k!==1?t(705,762+k*158,'··',62,grey,true):<g opacity={prog}>{t(705,920,'0xAB',73,amber,true)}</g>}
      </g>)}
      {path('M448 900H570l-23 -19m23 19l-23 19',green,7)}
      {t(499,1233,j===38?'0x1234 chứa 0xAB':'Con trỏ  →  0x1234',57,white)}
    </>
  }
  const rx=j>=44
  const v=rx||j===36||j===37?171:j===43?161:160
  const selected=j===31?6:[32,39,43].includes(j)?7:[37,46,47].includes(j)?8:j===45?-1:Math.min(7,Math.floor(p*8))
  const notes:Record<number,string>={31:'0x50 << 1  =  0xA0',32:'1010 0000    /    GHI',36:'MCU  →  FRAM     0xAB',37:'ACK = 0    →    STOP',39:'0xA0    /    GHI',43:'1010 0001    /    ĐỌC',44:'FRAM  →  MCU     0xAB',45:'Ghi AB  =  Đọc AB',46:'SDA = 1    /    NACK',47:'NACK    →    STOP'}
  return <>{top}{wave(v,selected,Number(rx),rx)}
    {t(500,1190,notes[j],54,white,true)}
    {t(280,1278,'MCU',43,teal,true)}{t(712,1278,'FRAM',43,amber,true)}
  </>
}
