import React from 'react';
import {AbsoluteFill,Freeze,Img,OffthreadVideo,staticFile,useCurrentFrame,interpolate} from 'remotion';
import {BrushStroke} from '../Brush';
import {Canvas,Headline,Label,BrandSeal,CHALK,ACCENT} from '../ig2/kit';
import DATA from './gabriel-freeze-data.json';

// Preview only. Source-pixel landmarks are reviewed on photographs, never inferred from generated art.
// Fixed source crop, fixed scale and no camera pan. Pauses are inserted without speeding the action.
export function GabrielFreezeMeasure(){
 const f=useCurrentFrame();
 // Complete first transition, then second transition with two explanatory holds.
 const hold=f>=114&&f<219?0:f>=282&&f<387?1:-1;
 const sourceFrame=f<114?f:f<219?114:f<282?f-105:f<387?177:Math.min(182,f-210);
 const h=hold<0?null:DATA.holds[hold];
 const local=f-(hold===0?114:282);
 const paint=h?interpolate(local,[0,18,87,104],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}):0;
 const draw=h?interpolate(local,[15,35],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}):0;
 const box={x:180,y:300,w:720,h:1350},scale=1.5;
 const pts=h?.points.map(([x,y])=>[box.x+x*scale,box.y+y*scale]);
 const rounded=h?Math.round(h.angle/5)*5:0;
 let arc='';
 if(pts){const [a,b,c]=pts;const aa=Math.atan2(a[1]-b[1],a[0]-b[0]),cc=Math.atan2(c[1]-b[1],c[0]-b[0]);let diff=cc-aa;while(diff>Math.PI)diff-=2*Math.PI;while(diff< -Math.PI)diff+=2*Math.PI;arc=Array.from({length:33},(_,i)=>{let t=aa+diff*i/32;return `${i?'L':'M'} ${b[0]+76*Math.cos(t)} ${b[1]+76*Math.sin(t)}`;}).join(' ');}
 return <Canvas palette="ocre" dark signature={false}>
 <div style={{position:'absolute',...{left:box.x,top:box.y,width:box.w,height:box.h},overflow:'hidden',borderRadius:28}}>
 <Freeze frame={sourceFrame}><OffthreadVideo src={staticFile('festival/ig/gabriel/img-3372.mp4')} muted style={{position:'absolute',left:-120*scale,top:-220*scale,width:720*scale,height:1280*scale}}/></Freeze>
 {h&&<AbsoluteFill style={{background:'#123d33',clipPath:`inset(0 ${(1-paint)*100}% 0 0)`}}>
 <BrushStroke color="#cb8b34" style={{position:'absolute',left:70,top:460,width:640,height:530,opacity:.65,transform:'rotate(-12deg)'}}/>
 <Img src={staticFile(`festival/ig/congela-mede/${h.image}.webp`)} style={{position:'absolute',inset:0,width:'100%',height:'100%'}}/>
 </AbsoluteFill>}
 </div>
 <Headline lines={h?['TUCK → RETA',h.name==='TUCK'?'QUADRIL FECHADO.':'QUADRIL ESTENDIDO.']:['O QUE MUDA','DO TUCK À RETA?']} y={150} size={65} dark accentLine={-1}/>
 {pts&&<svg width={1080} height={1920} style={{position:'absolute',inset:0,opacity:draw*paint}}>
 <polyline points={pts.map(p=>p.join(',')).join(' ')} fill="none" stroke="#123d33" strokeWidth={14}/>
 <polyline points={pts.map(p=>p.join(',')).join(' ')} fill="none" stroke="#f3eddf" strokeWidth={7}/>
 <path d={arc} fill="none" stroke="#dfab5b" strokeWidth={9} pathLength={1} strokeDasharray={1} strokeDashoffset={1-draw}/>
 {pts.map(([x,y],i)=><circle key={i} cx={x} cy={y} r={10} fill="#dfab5b" stroke="#123d33" strokeWidth={4}/>)}
 </svg>}
 {h&&<div style={{position:'absolute',left:635,top:950,opacity:draw*paint,background:'#123d33ed',borderRadius:22,padding:'20px 22px',color:CHALK,fontFamily:'Space Mono',fontWeight:700}}><div style={{fontSize:27,color:ACCENT}}>QUADRIL</div><div style={{fontSize:76}}>≈{rounded}°</div></div>}
 <div style={{position:'absolute',left:60,top:1640,background:'#123d33',padding:'12px 18px',borderRadius:16}}><Label x={0} y={0} size={35} color={CHALK} style={{position:'relative'}}>Ombro · quadril · joelho</Label><div style={{fontFamily:'Space Mono',fontSize:28,color:'#dfab5b',marginTop:10}}>Ângulo estimado na imagem · prévia</div></div>
 <BrandSeal x={820} y={1640} size={185}/>
 </Canvas>;
}
