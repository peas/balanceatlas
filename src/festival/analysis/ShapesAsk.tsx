import React from 'react';
import {Img,staticFile} from 'remotion';
import {Canvas,BrandSeal,CHALK,Headline,Label} from '../ig2/kit';
import {BrushStroke} from '../Brush';

// Closing that asks which shape the viewer is training (Paulo, 1/12/2026), instead of the usual "send this post".
// Each figure is an engraving derived from a real photograph or video frame; sources in acervo/gravuras.json.
// Names follow src/festival/VOZ.md; "estrela" and "diamante" are Paulo's words and await Gabriel's review.
export const SHAPES=[
 {name:'STRADDLE',pt:'afastado',src:'festival/ig/arte/engraving-v1/straddle-montanha.webp'},
 {name:'TUCK',pt:'grupado',src:'festival/ig/congela-mede/tuck.webp'},
 {name:'ESTRELA',pt:'',src:'festival/ig/arte/shapes-v1/estrela.webp'},
 {name:'DIAMANTE',pt:'',src:'festival/ig/arte/shapes-v1/diamante.webp'},
];
export function ShapesAsk(){
 const cell={w:455,h:440},left=65,top=545,gap=20;
 return <Canvas palette="ocre" dark signature={false}>
 <Headline lines={['QUAL SHAPE','VOCÊ ESTÁ','TREINANDO?']} y={228} size={70} width={720} dark/>
 <BrandSeal x={805} y={205} size={220}/>
 {SHAPES.map((shape,i)=>{const x=left+(i%2)*(cell.w+gap),y=top+Math.floor(i/2)*(cell.h+gap);return <div key={shape.name} style={{position:'absolute',left:x,top:y,width:cell.w,height:cell.h}}>
  <BrushStroke color="#cb8b34" style={{position:'absolute',left:20,top:70,width:415,height:260,opacity:.65,transform:`rotate(${i%2?7:-8}deg)`}}/>
  <Img src={staticFile(shape.src)} style={{position:'absolute',left:0,top:0,width:cell.w,height:372,objectFit:'contain'}}/>
  <div style={{position:'absolute',left:0,right:0,top:382,textAlign:'center',color:CHALK,fontFamily:'Space Mono',fontWeight:700,fontSize:38,lineHeight:1.1}}>{shape.name}{shape.pt&&<span style={{color:'#dfab5b',fontSize:30}}> ({shape.pt})</span>}</div>
 </div>;})}
 <Label y={470} size={42} color={CHALK}>Conte nos comentários!</Label>
 </Canvas>;
}
