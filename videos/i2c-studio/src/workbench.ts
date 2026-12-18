import {Caption,Scene,Main,shots,cues,tracks,total} from './Film'
export const WORKBENCH={
  name:'Kỹ Sư Lỏ • I²C / FM24V05',fps:30,width:1080,height:1920,total,background:'#071019',
  shots:shots.map(s=>({...s,component:Scene,props:{...s.props,brand:'KỸ SƯ LỎ'},schema:[{type:'text',key:'brand',label:'Kênh',default:'KỸ SƯ LỎ'}]})),
  captions:cues.map(({fromFrame:from,text,duration},i)=>({id:'sub'+i,label:text,from,duration,component:Caption,props:{text,size:63,color:'#ffda55'},schema:[
    {type:'textarea',key:'text',label:'Phụ đề',default:''},
    {type:'number',key:'size',label:'Cỡ chữ',min:30,max:76,step:1,default:63},
    {type:'color',key:'color',label:'Từ khóa',default:'#ffda55'}]})),
  sfx:tracks.slice(0,2),bgm:tracks.slice(2),original:Main
}
