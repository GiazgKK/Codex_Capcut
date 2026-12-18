import React from 'react'
import {Composition, registerRoot} from 'remotion'
import {Main,total} from './Film'
registerRoot(()=>React.createElement(Composition,{id:'I2C',component:Main,width:1080,height:1920,fps:30,durationInFrames:total,defaultProps:{bgm:true}}))
