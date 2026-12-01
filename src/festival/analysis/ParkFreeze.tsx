import React from 'react';
import {Freeze,Img,OffthreadVideo,staticFile,useCurrentFrame,interpolate} from 'remotion';
import {Canvas,BrandSeal,CHALK} from '../ig2/kit';
import {ParkStage,ParkScene} from './ParkSeries';
import {ShapesAsk} from './ShapesAsk';
import {Sequence} from 'remotion';
import {BrushStroke} from '../Brush';
const ramp=(f:number,a:number,b:number)=>interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
// Visible-side illustrative traces, manually checked on source at 6s. Hidden joints omitted.
const traces=[[[347,552],[344,624],[337,693]],[[347,552],[351,435],[346,290],[324,196]],[[351,435],[280,389],[220,368]],[[524,586],[506,662],[512,736]],[[524,586],[536,443],[532,305],[530,173]],[[536,443],[456,369],[391,329]]];
export function ParkFreeze(){
 const f=useCurrentFrame(),hold=f>=180&&f<330,t=f-180;
 const source=f<180?f:hold?180:Math.min(f-150,389);
 const art=hold?ramp(t,32,48)*(1-ramp(t,130,149)):0;
 const bones=hold?ramp(t,3,17)*(1-ramp(t,30,45)):0;
 const s=1.5;
 return <Canvas palette="ocre" dark signature={false}>
 <ParkStage>
 <Freeze frame={source}><OffthreadVideo src={staticFile('festival/ig/ig2-pernas-l.mp4')} muted style={{width:1080,height:1440}}/></Freeze>
 <div style={{position:'absolute',inset:0,opacity:art}}>
 <Img src={staticFile('festival/ig/congela-mede/parque-background.webp')} style={{position:'absolute',inset:0,width:'100%',height:'100%'}}/>
 <BrushStroke color="#cb8b34" style={{position:'absolute',left:195,top:470,width:735,height:570,opacity:.65,transform:'rotate(-8deg)'}}/>
 <Img src={staticFile('festival/ig/congela-mede/parque-dupla.webp')} style={{position:'absolute',inset:0,width:'100%',height:'100%'}}/>
 </div>
 <svg width={1080} height={1440} style={{position:'absolute',inset:0,opacity:bones}}>{traces.map((pts,i)=><g key={i}><polyline points={pts.map(([x,y])=>`${x*s},${y*s}`).join(' ')} fill="none" stroke="#123d33" strokeWidth={11}/><polyline points={pts.map(([x,y])=>`${x*s},${y*s}`).join(' ')} fill="none" stroke={i<3?CHALK:'#dfab5b'} strokeWidth={5}/>{pts.map(([x,y],j)=><circle key={j} cx={x*s} cy={y*s} r={7} fill={i<3?CHALK:'#dfab5b'} stroke="#123d33" strokeWidth={2}/>)}</g>)}</svg>
 </ParkStage>
 <ParkScene from={0} frames={180} lines={['PERNAS','QUE TROCAM','DE FORMA.']} body="Na parada de mão, mudar de forma também é treino."/>
 <ParkScene from={180} frames={150} lines={['CADA CORPO','TEM O','SEU JEITO.']} body="Os ângulos variam entre pessoas e tentativas. Não são regras. O traçado é ilustrativo."/>
 <ParkScene from={330} frames={120} lines={['ESSAS FORMAS','TÊM NOME:','SHAPES.']} body="HandstandFest é o festival de parada de mão: 16 a 18 de abril de 2027, em São Paulo."/>
 <BrandSeal x={805} y={205} size={220}/>
 <Sequence from={450} durationInFrames={150} layout="none"><ShapesAsk/></Sequence>
 </Canvas>;
}
