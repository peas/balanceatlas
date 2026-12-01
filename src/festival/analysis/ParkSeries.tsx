import React from 'react';
import {Img,OffthreadVideo,staticFile,useCurrentFrame,Freeze} from 'remotion';
import {Canvas,BrandSeal,CHALK} from '../ig2/kit';
import {BrushStroke} from '../Brush';
const font='Space Mono';
function Title({children}:React.PropsWithChildren){return <div style={{position:'absolute',top:70,left:55,right:55,color:CHALK,fontFamily:font,fontSize:47,fontWeight:700,lineHeight:1.2}}>{children}</div>}
function Foot({children}:React.PropsWithChildren){return <div style={{position:'absolute',left:55,top:1645,width:755,color:CHALK,fontFamily:font,fontWeight:700,fontSize:36,lineHeight:1.3}}>{children}</div>}
export function ParkPress(){const f=useCurrentFrame();return <Canvas palette="ocre" dark signature={false}>
<div style={{position:'absolute',top:220,width:1080,height:1380,overflow:'hidden'}}><Freeze frame={Math.min(f,385)}><OffthreadVideo src={staticFile('festival/ig/ig2-press-parque.mp4')} muted style={{width:1080,height:1440,marginTop:-30}}/></Freeze></div>
<Title>PRESS: A SUBIDA<br/>NA FORÇA</Title><Foot>{f<150?<>Sem salto: força, mobilidade<br/>e coordenação se encontram.</>:<>No HandstandFest, educativos<br/>e treinos para construir<br/>a tão sonhada subida.</>}</Foot><BrandSeal x={855} y={1660} size={175}/><BrushStroke color="#cb8b34" style={{position:'absolute',left:55,top:192,width:350,height:12}}/>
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
