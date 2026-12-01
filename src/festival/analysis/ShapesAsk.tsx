import React from 'react';
import {Img,staticFile} from 'remotion';
import {Canvas,BrandSeal,CHALK,Headline,Label} from '../ig2/kit';
import {BrushStroke} from '../Brush';

// Closing that asks which shape the viewer is training (Paulo, 1/12/2026), instead of the usual "send this post".
// Each figure is an engraving derived from a real photograph or video frame; sources in acervo/gravuras.json.
// Paulo (1/12/2026): show only straddle and tuck; estrela and diamante are named in the text, not drawn.
// Their engravings stay available in public/festival/ig/arte/shapes-v1/ for a later piece.
export const SHAPES=[
 {name:'STRADDLE',pt:'afastado',src:'festival/ig/arte/engraving-v1/straddle-montanha.webp'},
 {name:'TUCK',pt:'grupado',src:'festival/ig/congela-mede/tuck.webp'},
];
export function ShapesAsk(){
 const cell={w:455,h:640},left=65,top=560,gap=20;
 return <Canvas palette="ocre" dark signature={false}>
 <Headline lines={['QUAL SHAPE','VOCÊ ESTÁ','TREINANDO?']} y={228} size={70} width={720} dark/>
 <BrandSeal x={805} y={205} size={220}/>
 {SHAPES.map((shape,i)=>{const x=left+(i%2)*(cell.w+gap),y=top+Math.floor(i/2)*(cell.h+gap);return <div key={shape.name} style={{position:'absolute',left:x,top:y,width:cell.w,height:cell.h}}>
  <BrushStroke color="#cb8b34" style={{position:'absolute',left:15,top:120,width:425,height:340,opacity:.65,transform:`rotate(${i%2?7:-8}deg)`}}/>
  <Img src={staticFile(shape.src)} style={{position:'absolute',left:0,top:0,width:cell.w,height:540,objectFit:'contain'}}/>
  <div style={{position:'absolute',left:0,right:0,top:556,textAlign:'center',color:CHALK,fontFamily:'Space Mono',fontWeight:700,fontSize:38,lineHeight:1.1}}>{shape.name}{shape.pt&&<span style={{color:'#dfab5b',fontSize:30}}> ({shape.pt})</span>}</div>
 </div>;})}
 <Label y={1265} size={44} color={CHALK} style={{width:950,lineHeight:1.25}}>Ou estrela, diamante, outra forma? Conte nos comentários!</Label>
 </Canvas>;
}
