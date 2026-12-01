import React from 'react';
import {Freeze,Img,OffthreadVideo,staticFile,useCurrentFrame,interpolate} from 'remotion';
import {Canvas,BrandSeal,CHALK} from '../ig2/kit';
import {BrushStroke} from '../Brush';
const ramp=(f:number,a:number,b:number)=>interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
// Visible-side illustrative traces, manually checked on source at 6s. Hidden joints omitted.
const traces=[[[347,552],[344,624],[337,693]],[[347,552],[351,435],[346,290],[324,196]],[[351,435],[280,389],[220,368]],[[524,586],[506,662],[512,736]],[[524,586],[536,443],[532,305],[530,173]],[[536,443],[456,369],[391,329]]];
export function ParkFreeze(){
 const f=useCurrentFrame(),hold=f>=180&&f<330,t=f-180;
 const source=f<180?f:hold?180:f-150;
 const art=hold?ramp(t,32,48)*(1-ramp(t,130,149)):0;
 const bones=hold?ramp(t,3,17)*(1-ramp(t,30,45)):0;
 const s=1.5;
 return <Canvas palette="ocre" dark signature={false}>
 <div style={{position:'absolute',left:0,top:220,width:1080,height:1440,overflow:'hidden'}}>
 <Freeze frame={source}><OffthreadVideo src={staticFile('festival/ig/ig2-pernas-l.mp4')} muted style={{width:1080,height:1440}}/></Freeze>
 <div style={{position:'absolute',inset:0,opacity:art}}>
 <Img src={staticFile('festival/ig/congela-mede/parque-background.webp')} style={{position:'absolute',inset:0,width:'100%',height:'100%'}}/>
 <BrushStroke color="#cb8b34" style={{position:'absolute',left:195,top:470,width:735,height:570,opacity:.65,transform:'rotate(-8deg)'}}/>
 <Img src={staticFile('festival/ig/congela-mede/parque-dupla.webp')} style={{position:'absolute',inset:0,width:'100%',height:'100%'}}/>
 </div>
 <svg width={1080} height={1440} style={{position:'absolute',inset:0,opacity:bones}}>{traces.map((pts,i)=><g key={i}><polyline points={pts.map(([x,y])=>`${x*s},${y*s}`).join(' ')} fill="none" stroke="#123d33" strokeWidth={11}/><polyline points={pts.map(([x,y])=>`${x*s},${y*s}`).join(' ')} fill="none" stroke={i<3?CHALK:'#dfab5b'} strokeWidth={5}/>{pts.map(([x,y],j)=><circle key={j} cx={x*s} cy={y*s} r={7} fill={i<3?CHALK:'#dfab5b'} stroke="#123d33" strokeWidth={2}/>)}</g>)}</svg>
 </div>
 <div style={{position:'absolute',left:55,top:65,color:CHALK,fontFamily:'Space Mono',fontSize:45,fontWeight:700,lineHeight:1.2}}>CONSEGUE TROCAR AS PERNAS<br/>SEM PERDER O RITMO?</div>
 <div style={{position:'absolute',left:55,top:1680,width:750,color:CHALK,fontFamily:'Space Mono',fontWeight:700,fontSize:38,lineHeight:1.3}}>{hold?<>Cada corpo tem seu jeito.<br/>Ângulos variam, não são regras.</>:f>=330?<>Duas pessoas,<br/>um jogo de equilíbrio.</>:<>Paulo + Gabriel Agustin<br/>Parada de mãos no parque.</>}</div>
 {hold&&art<.1&&<div style={{position:'absolute',left:55,top:1810,color:'#dfab5b',fontFamily:'Space Mono',fontSize:24}}>Traçado ilustrativo, sem medir ângulos.</div>}
 <BrandSeal x={855} y={1680} size={175}/>
 </Canvas>;
}
