import React from 'react';
import {Freeze,Img,OffthreadVideo,staticFile,useCurrentFrame,interpolate} from 'remotion';
import {Canvas,Headline,BrandSeal,CHALK} from '../ig2/kit';
import {BrushStroke} from '../Brush';

// Manually traced approximate landmarks on the original 4s photograph, not inferred from AI artwork.
// Order: shoulders, elbows, wrists, hips, knees, ankles (left/right in the image).
const bodies=[[[84,430],[126,429],[82,472],[130,473],[79,510],[131,515],[94,325],[122,326],[96,247],[116,246],[102,174],[115,175]],[[244,442],[294,443],[232,497],[308,502],[225,553],[317,561],[245,337],[283,337],[253,244],[277,246],[262,158],[283,156]]];
const edges=[[0,1],[0,2],[2,4],[1,3],[3,5],[0,6],[1,7],[6,7],[6,8],[8,10],[7,9],[9,11]];
const ramp=(f:number,a:number,b:number)=>interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
export function DuoFreeze(){
 const frame=useCurrentFrame(),pause=frame>=120&&frame<285,local=frame-120;
 const source=frame<120?frame:pause?120:Math.min(230,frame-165);
 const paint=pause?ramp(local,35,57)*(1-ramp(local,141,164)):0;
 const bones=pause?ramp(local,4,24)*(1-ramp(local,139,159)):0;
 const box={x:60,y:350,w:960,h:1230},s=2;
 return <Canvas palette="ocre" dark signature={false}>
 <div style={{position:'absolute',left:box.x,top:box.y,width:box.w,height:box.h,overflow:'hidden',borderRadius:28}}>
 <Freeze frame={source}><OffthreadVideo src={staticFile('festival/ig/dupla-reta.mp4')} muted style={{position:'absolute',left:-30*s,top:-135*s,width:540*s,height:960*s}}/></Freeze>
 {pause&&<div style={{position:'absolute',inset:0,background:'#123d33',clipPath:`polygon(0 0, ${paint*108}% 0, ${paint*108-8}% 100%, 0 100%)`}}>
 <BrushStroke color="#cb8b34" style={{position:'absolute',left:45,top:450,width:840,height:400,transform:'rotate(-9deg)',opacity:.65}}/>
 <Img src={staticFile('festival/ig/congela-mede/dupla.webp')} style={{position:'absolute',inset:0,width:'100%',height:'100%'}}/>
 </div>}
 </div>
 <Headline lines={pause?['O MOVIMENTO','DE CADA UM.']:frame<120?['COM QUEM','VOCÊ TREINA?']:['TREINAR JUNTO','É TAMBÉM OBSERVAR.']} y={155} size={64} dark accentLine={-1}/>
 {pause&&<svg width={1080} height={1920} style={{position:'absolute',inset:0,opacity:bones*(1-paint)}}>{bodies.map((pts,b)=>{const X=(i:number)=>box.x+pts[i][0]*s,Y=(i:number)=>box.y+pts[i][1]*s;return <g key={b}>{edges.map(([a,c],i)=><g key={i}><line x1={X(a)} y1={Y(a)} x2={X(c)} y2={Y(c)} stroke="#123d33" strokeWidth={9}/><line x1={X(a)} y1={Y(a)} x2={X(c)} y2={Y(c)} stroke={b?'#dfab5b':CHALK} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1-ramp(local,4,28)}/></g>)}{pts.map((_,i)=><circle key={i} cx={X(i)} cy={Y(i)} r={6} fill={b?'#dfab5b':CHALK} stroke="#123d33" strokeWidth={2}/>)}</g>;})}</svg>}
 <div style={{position:'absolute',left:65,top:1625,width:720,color:CHALK,fontFamily:'Space Mono',fontWeight:700,fontSize:40,lineHeight:1.35}}>Cada corpo tem seu jeito.<br/>Não é uma comparação<br/>de certo e errado.</div>
 {pause&&paint<.1&&<div style={{position:'absolute',left:65,top:1815,color:'#dfab5b',fontFamily:'Space Mono',fontSize:25}}>Traçado ilustrativo sobre o quadro original</div>}
 <BrandSeal x={820} y={1640} size={185}/>
 </Canvas>;
}
