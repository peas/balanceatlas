import React from 'react';
import {Img,OffthreadVideo,staticFile,useCurrentFrame,Freeze,Sequence} from 'remotion';
import {Canvas,BrandSeal,CHALK,Headline,Label} from '../ig2/kit';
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
export function ParkCommunity(){return <Canvas palette="ocre" dark signature={false}><div style={{position:'absolute',top:240,width:1080,height:1360,overflow:'hidden'}}><OffthreadVideo src={staticFile('festival/ig/parque-comunidade.mp4')} muted style={{width:1080,height:1440}}/></div><Title>O TREINO TAMBÉM<br/>É ENCONTRO.</Title><Foot>Onde você pratica?<br/>Conta a cidade e o lugar.<br/>Vamos mapear esses encontros.</Foot><BrandSeal x={855} y={1660} size={175}/><BrushStroke color="#cb8b34" style={{position:'absolute',left:55,top:201,width:530,height:13}}/></Canvas>}
const cards=[
 ['O QUE MUDA NO HANDSTAND','EM DIFERENTES FIGURAS?','Pernas juntas, abertas ou em transição: o equilíbrio acompanha cada mudança.','ig2-estrela-aberta.webp'],
 ['MUDA A DISTRIBUIÇÃO','DO PESO.','Mover as pernas desloca o centro de gravidade. O corpo se ajusta para manter o equilíbrio sobre as mãos.','ig2-estrela-transicao.webp'],
 ['E OS OMBROS','ACOMPANHAM?','Ao mudar a figura, observe se os ombros fecham sem você perceber. Continue empurrando o chão durante a transição.','ig2-estrela-reta.webp'],
 ['A TRANSIÇÃO TAMBÉM','FAZ PARTE DO TREINO.','Experimente observar o caminho, não só a pose final. Cada corpo encontra ajustes diferentes: não existe um único ângulo para todos.','ig2-estrela-transicao.webp'],
 ['COM QUEM VOCÊ','QUER PRATICAR?','Envie para quem vai explorar essas formas com você. HandstandFest: festival de parada de mãos · 16–18 abr 2027 · São Paulo.','ig2-estrela-aberta.webp'],
];
export function ParkCard({index=0}:{index?:number}){const c=cards[index];return <Canvas palette="ocre" format="card" dark signature={false}>
<Img src={staticFile('festival/ig/'+c[3])} style={{position:'absolute',left:0,top:0,width:1080,height:1000,objectFit:'cover'}}/>
<div style={{position:'absolute',inset:0,background:'linear-gradient(#123d33dd 0%,transparent 32%,transparent 58%,#123d33 72%)'}}/>
<div style={{position:'absolute',top:55,left:50,right:50,fontFamily:font,fontWeight:700,color:CHALK,fontSize:43,lineHeight:1.3}}>{c[0]}<br/><span style={{background:'#cb8b34',color:'#123d33',padding:'0 7px'}}>{c[1]}</span></div>
<div style={{position:'absolute',top:1040,left:55,width:index===4?750:960,fontFamily:font,color:CHALK,fontSize:36,lineHeight:1.35}}>{c[2]}</div>
<div style={{position:'absolute',left:55,bottom:40,color:'#dfab5b',fontFamily:font,fontSize:25}}>{index+1} / 5 · {index===4?'COMPARTILHE O TREINO':'ARRASTE →'}</div>
{index===4&&<><BrandSeal x={855} y={1190} size={175}/><svg width="70" height="70" style={{position:'absolute',left:895,top:1090}} viewBox="0 0 32 32"><path d="M3 13L29 3 20 29 14 19 3 13ZM14 19L29 3" fill="none" stroke="#dfab5b" strokeWidth="2"/></svg></>}
</Canvas>}
