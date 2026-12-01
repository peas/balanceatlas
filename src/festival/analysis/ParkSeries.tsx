import React from 'react';
import {Img,OffthreadVideo,staticFile,useCurrentFrame,Freeze,Sequence} from 'remotion';
import {Canvas,BrandSeal,CHALK,Headline,Label,ShareClose} from '../ig2/kit';
import {BrushStroke} from '../Brush';
const font='Space Mono';
function Title({children}:React.PropsWithChildren){return <div style={{position:'absolute',top:70,left:55,right:55,color:CHALK,fontFamily:font,fontSize:47,fontWeight:700,lineHeight:1.2}}>{children}</div>}
function Foot({children}:React.PropsWithChildren){return <div style={{position:'absolute',left:55,top:1645,width:755,color:CHALK,fontFamily:font,fontWeight:700,fontSize:36,lineHeight:1.3}}>{children}</div>}
// Near-full frame (Paulo, 1/12/2026): the 3:4 clip fills the width and blends into the canvas instead of sitting between bands.
// The bodies span 60% of the clip height, so this is the largest scale that keeps feet below the headline and hands above the copy.
// Big Archivo headline with one ochre brush, readable body copy over the ground, text changing by scene.
export const PARK_SCALE=1.06;
export function ParkStage({children}:React.PropsWithChildren){return <><div style={{position:'absolute',left:-32,top:200,width:1080,height:1440,transform:`scale(${PARK_SCALE})`,transformOrigin:'0 0',overflow:'hidden'}}>{children}</div>
<div style={{position:'absolute',inset:0,background:'linear-gradient(180deg,#123d33 0,#123d33 205px,rgba(18,61,51,.62) 330px,rgba(18,61,51,0) 540px,rgba(18,61,51,0) 1300px,rgba(18,61,51,.88) 1385px,#123d33 1580px)'}}/></>}
export function ParkScene({from,frames,lines,body,size=70}:{from:number;frames:number;lines:string[];body:string;size?:number}){return <Sequence from={from} durationInFrames={frames} layout="none">
<Headline lines={lines} y={228} size={size} width={720} dark/>
<Label y={1378} size={44} color={CHALK} style={{width:950,lineHeight:1.25}}>{body}</Label></Sequence>}
export function ParkPress(){const f=useCurrentFrame();return <Canvas palette="ocre" dark signature={false}>
<ParkStage><Freeze frame={Math.min(f,385)}><OffthreadVideo src={staticFile('festival/ig/ig2-press-parque.mp4')} muted style={{width:1080,height:1440}}/></Freeze></ParkStage>
<ParkScene from={0} frames={150} lines={['PIKE PRESS:','A SUBIDA','NA FORÇA.']} body="É subir para a parada de mão sem salto."/>
<ParkScene from={150} frames={235} lines={['FORÇA,','MOBILIDADE E','COORDENAÇÃO.']} body="As três se encontram nessa subida. Repare que ninguém pula."/>
<ParkScene from={385} frames={95} lines={['QUER SUBIR','ASSIM?']} body="O HandstandFest, festival de parada de mão, tem educativos para o pike press. 16 a 18 de abril de 2027."/>
<BrandSeal x={805} y={205} size={220}/>
</Canvas>}
export function ParkCommunity(){return <Canvas palette="ocre" dark signature={false}>
<ParkStage><OffthreadVideo src={staticFile('festival/ig/parque-comunidade.mp4')} muted style={{width:1080,height:1440}}/></ParkStage>
<ParkScene from={0} frames={210} lines={['O TREINO','TAMBÉM É','ENCONTRO.']} body="Onde você pratica? Conte a cidade e o lugar. A gente está mapeando esses encontros."/>
<BrandSeal x={805} y={205} size={220}/>
</Canvas>}
// Carousel in the shared pattern: full-width photo, large Archivo headline with one brush, 44 px body copy,
// no logo on interior slides and the sharing close with the HF signature at the end.
const cards:[string[],string,string][]=[
 [['O QUE MUDA','EM CADA FIGURA?'],'Na parada de mão, as pernas podem ficar juntas, abertas ou em transição. O equilíbrio acompanha cada mudança.','ig2-estrela-aberta.webp'],
 [['MUDA A','DISTRIBUIÇÃO','DO PESO.'],'Mover as pernas desloca o centro de gravidade. O corpo se ajusta para manter o equilíbrio sobre as mãos.','ig2-estrela-transicao.webp'],
 [['E OS OMBROS','ACOMPANHAM?'],'Ao mudar de figura, repare se os ombros fecham sem você perceber. Continue empurrando o chão durante a transição.','ig2-estrela-reta.webp'],
 [['A TRANSIÇÃO','TAMBÉM É TREINO.'],'Observe o caminho, e não só a pose final. Cada corpo encontra ajustes diferentes. Não existe um único ângulo para todos.','ig2-estrela-transicao.webp'],
];
export function ParkCard({index=0}:{index?:number}){
 if(index>=cards.length)return <ShareClose palette="ocre" treatment="direction" guides={false} body="Envie este post para quem vai explorar essas formas com você!" context="HandstandFest é um festival de parada de mão: 16 a 18 de abril de 2027, em São Paulo."/>;
 const [lines,body,photo]=cards[index];
 return <Canvas palette="ocre" format="card" dark signature={false}>
<Img src={staticFile('festival/ig/'+photo)} style={{position:'absolute',left:0,top:0,width:1080,height:1190,objectFit:'cover'}}/>
<div style={{position:'absolute',inset:0,background:'linear-gradient(180deg,rgba(18,61,51,.9) 0,rgba(18,61,51,.55) 230px,rgba(18,61,51,0) 430px,rgba(18,61,51,0) 930px,#123d33 1085px)'}}/>
<Headline lines={lines} y={60} size={lines.length>2?64:72} width={950} dark/>
<Label y={1085} size={44} color={CHALK} style={{width:950,lineHeight:1.25}}>{body}</Label>
<Label y={1360} size={26} color="#dfab5b">{String(index+1).padStart(2,'0')} / 05</Label>
</Canvas>}
