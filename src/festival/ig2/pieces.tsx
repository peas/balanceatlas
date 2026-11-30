import { OCHRE_PHOTOS } from './ochre-photos';
import { APPROVED_ENGRAVINGS } from './engraving-pieces';
// Copy and footage from ig/PECAS.md and the existing festival pages. No new event claims.
import type { ComponentType } from 'react';
import { Freeze, Sequence, useCurrentFrame, Html5Video, OffthreadVideo, Img, staticFile, getRemotionEnvironment, interpolate } from 'remotion';
import { BrushStroke } from '../Brush';
import { ART_PIECES } from './art-pieces';
import { MORE_PIECES } from './more-pieces';
import { Canvas, ShareClose, BrandSeal, VideoScene, EndCard, Facts, Headline, Label, Media, ACCENT, CHALK, STAGE, f, type PieceProps } from './kit';
import { QUANDO } from '../data';

export type Slide = { media?: 'image' | 'video'; name: string; component: ComponentType<PieceProps>; seconds: number; height: number; cover: number; cues: { label: string; frame: number }[] };
export type Piece = { id: string; title: string; format: string; description: string; look: string; movement: string; slides: Slide[] };

function Together(p:PieceProps) {
 return <>
  <Sequence durationInFrames={f(5)}><VideoScene {...p} src="dupla-reta" from={.4} lines={['COM QUEM','VOCÊ TREINA?']} note={QUANDO.toUpperCase()+' · SÃO PAULO'}/></Sequence>
  <Sequence from={f(5)} durationInFrames={f(4.5)}><VideoScene {...p} src="dupla-a" from={2} look="pb" lines={['TREINAR','JUNTO.']}/></Sequence>
  <Sequence from={f(9.5)} durationInFrames={f(4.5)}><VideoScene {...p} src="dupla-b" from={15} lines={['VEM JUNTO.']}/></Sequence>
  <Sequence from={f(14)} durationInFrames={f(3.5)}><EndCard {...p}/></Sequence>
 </>;
}
// Venue revision: longer room views, real practice, one exact-frame hold.
const venueScenes=[
 {src:'dupla-reta',title:['ONDE SERÁ O','HANDSTAND FEST?'],subtitle:'Festival de parada de mãos',location:'Butantã · São Paulo',start:0,duration:5,rate:1},
 {src:'tour-fachada',title:['NO TRAPÉZIO','VOADOR.'],subtitle:'São Paulo · 16 a 18 de abril de 2027',start:5,duration:5.8,rate:.70},
 {src:'tour-vidro',title:['SALA DE VIDRO'],subtitle:'Luz natural e espaço para praticar.',start:10.8,duration:5.6,rate:.70},
 {src:'tour-palco',title:['PALCO'],subtitle:'Mais um espaço para o nosso encontro.',start:16.4,duration:5.6,rate:.70},
 {src:'venue-mural-dupla',title:['E DO LADO','DE FORA…'],subtitle:'A prática também ocupa o pátio.',start:22,duration:5,rate:1,square:true},
] as const;
function VenueScene({scene,...p}:PieceProps & {scene:(typeof venueScenes)[number]}) {
 const Video=getRemotionEnvironment().isPlayer?Html5Video:OffthreadVideo;
 const path=`/festival/ig/${scene.src}.mp4`;
 const square='square' in scene;
 return <Canvas {...p} dark signature={false}>
 <div style={{position:'absolute',inset:24,overflow:'hidden',borderRadius:28}}>
 <Video src={getRemotionEnvironment().isPlayer?path:staticFile(path)} playbackRate={scene.rate} muted style={{width:'100%',height:square?1100:'100%',top:square?490:0,position:'absolute',objectFit:square?'contain':'cover'}}/>
 {!square&&<div style={{position:'absolute',inset:0,background:'linear-gradient(#08251ee8,transparent 47%,transparent 80%,#08251ea0)'}}/>}
 </div>
 <Headline lines={[...scene.title]} y={230} size={78} dark accentLine={-1}/>
 <Label y={250+scene.title.length*88} size={40} color={CHALK} style={{width:885}}>{scene.subtitle}</Label>
 {'location' in scene && <Label y={495} size={48} color={CHALK}>{scene.location}</Label>}
 <BrandSeal x={65} y={1510} size={220}/>
 </Canvas>;
}
function VenueFreeze(p:PieceProps) {
 const frame=useCurrentFrame(), reveal=interpolate(frame,[0,22],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const path='/festival/ig/venue-mural-freeze.jpg';
 return <Canvas {...p} dark signature={false}>
 <Img src={getRemotionEnvironment().isPlayer?path:staticFile(path)} style={{position:'absolute',left:24,top:510,width:1032,height:1100,objectFit:'contain',filter:`grayscale(${reveal}) contrast(${1+reveal*.15})`}}/>
 <Headline lines={['VEM FICAR','DE PONTA-CABEÇA.']} y={230} size={72} dark accentLine={-1}/>
 <Label y={430} size={38} color={CHALK}>Festival de parada de mãos</Label>
 <BrushStroke color={ACCENT} style={{position:'absolute',left:55,top:1440,width:900,height:140,clipPath:`inset(0 ${(1-reveal)*100}% 0 0)`}}/>
 <Label y={1470} size={40}>{QUANDO.toUpperCase()} · SÃO PAULO</Label>
 <Label y={1640} size={36} color={CHALK}>Trapézio Voador · link na bio</Label>
 <BrandSeal x={770} y={1720} size={180}/>
 </Canvas>;
}
function Venue(p:PieceProps){return <>{venueScenes.map(scene=><Sequence key={scene.src} from={f(scene.start)} durationInFrames={f(scene.duration)}><VenueScene {...p} scene={scene}/></Sequence>)}<Sequence from={f(27)} durationInFrames={f(5)}><VenueFreeze {...p}/></Sequence></>;}
function Line(p:PieceProps){const frame=useCurrentFrame();return <><Sequence durationInFrames={f(11)}><VideoScene {...p} src="mural-reta" side look="pb" lines={frame<f(5)?['PARECE','DIFÍCIL?']:['É MUITO MAIS','DO QUE','PARECE.']}/></Sequence><Sequence from={f(11)} durationInFrames={f(3.5)}><EndCard {...p} cta="Básico · intermediário · avançado"/></Sequence></>;}
function Football(p:PieceProps){const frame=useCurrentFrame();return <><Sequence durationInFrames={f(10)}><VideoScene {...p} src="mural-reta" from={3.4} side lines={frame<f(5.5)?['GOSTA DE','FUTEBOL?']:['AQUI A MÃO','NÃO É FALTA.']}/></Sequence><Sequence from={f(10)} durationInFrames={f(3.5)}><EndCard {...p} cta="Vem fazer handstand!"/></Sequence></>;}
function ClassCover(p: PieceProps) {
  return <Canvas {...p} format="card"><Headline lines={['HANDSTAND:', 'AINDA NA', 'PAREDE?']} y={95} size={70} accentLine={1} />
    <Label y={340} size={40}>{QUANDO.toUpperCase()} · SÃO PAULO</Label>
    <Media src="still-dupla.webp" photo x={60} y={430} w={960} h={870} {...p} />
    <Label x={60} y={1330} size={36}>01 / 05 <span style={{ marginLeft: 560 }}>ARRASTA →</span></Label>
  </Canvas>;
}
function ClassQuestion(p: PieceProps) {
  return <Canvas {...p} format="card" dark>
    <Label x={60} y={80} size={36} color={CHALK}>HANDSTANDFEST · {QUANDO.toUpperCase()}</Label>
    <Headline lines={['Você segura', '10 segundos', 'longe da', 'parede?']} x={60} y={305} size={93} dark />
    <Label x={60} y={1010} size={48} color={ACCENT}>TEM TURMA PARA VOCÊ.</Label>
    <Label x={60} y={1330} size={36} color={CHALK}>02 / 05</Label>
  </Canvas>;
}
function Basic(p: PieceProps) {
  return <Canvas {...p} format="card">
    <Label x={60} y={75} size={40}>AINDA NÃO</Label>
    <Headline lines={['Básico']} x={60} y={170} size={125} accentLine={0} />
    <Label x={60} y={380} size={48} style={{ width: 925 }}>Tem turma para quem treina na parede e ainda não sustenta o livre.</Label>
    <Media photo src="tv-sala-vidro.webp" x={60} y={595} w={960} h={520} {...p} />
    <Label x={60} y={1160} size={48} style={{ width: 930 }}>Linha, chute, saída segura e equilíbrio sem a parede.</Label>
    <Label x={60} y={1330} size={36}>03 / 05</Label>
  </Canvas>;
}
function Advanced(p: PieceProps) {
  return <Canvas {...p} format="card">
    <Label x={60} y={75} size={40}>SIM, COM CONSISTÊNCIA</Label>
    <Headline lines={['Intermediário', 'e avançado']} x={60} y={165} size={80} />
    <Label x={60} y={380} size={48} style={{ width: 925 }}>Você segura uns 10 segundos no livre, de forma consistente (30 é o ideal).</Label>
    <Media photo src="tv-palco-luzes.webp" x={60} y={595} w={960} h={520} look="pb" {...p} />
    <Label x={60} y={1160} size={48} style={{ width: 930 }}>Equilíbrio, formas, entradas, press e one arm.</Label>
    <Label x={60} y={1330} size={36}>04 / 05</Label>
  </Canvas>;
}
const ClassEnd = (p: PieceProps) => <ShareClose {...p} body="Envie para quem quer praticar parada de mão e tem dúvidas sobre as turmas!" context="HandstandFest: festival de parada de mão, 16–18 abr 2027, São Paulo. Critérios e inscrições em handstandfest.com.br." />;
function StoryDate(p:PieceProps) {
 return <Freeze frame={90}><Canvas {...p} format="story" dark signature={false}>
  <Media photo src="still-dupla.webp" x={24} y={24} w={1032} h={1872} contain {...p}/>
  <div style={{position:'absolute',inset:24,background:'linear-gradient(180deg,rgba(8,29,24,.94),rgba(8,29,24,.8) 23%,transparent 43%,transparent 80%,rgba(8,29,24,.8))'}}/>
  <Headline lines={['3 DIAS DE','PARADA DE MÃO.']} y={300} size={78} dark/>
  <Label y={220} size={34} color={CHALK}>{QUANDO.toUpperCase()} · SÃO PAULO</Label>
  <BrandSeal x={65} y={1410} size={230} still/>
 </Canvas></Freeze>;
}
function StoryPlace(p:PieceProps){return <VideoScene {...p} src="tour-vidro" lines={['TRAPÉZIO','VOADOR']} note={QUANDO.toUpperCase()+' · SÃO PAULO'}/>;}
const StoryEnd = (p: PieceProps) => <EndCard {...p} format="story" cta="Vem junto." />;
const slide = (name: string, component: ComponentType<PieceProps>, seconds: number, height = 1920, cues = [{ label: 'Abertura', frame: 0 }, { label: 'Composição', frame: f(1) }]): Slide => {
  const Card = component;
  return { name, component: height === 1440 ? (p: PieceProps) => <Freeze frame={30}><Card {...p} /></Freeze> : component, seconds, height, cover: 24, cues: height === 1440 ? [] : cues };
};
export const PIECES: Piece[] = [
  ...APPROVED_ENGRAVINGS,
  ...OCHRE_PHOTOS,
  ...ART_PIECES,
  { id: 'junto', title: 'Gente para treinar junto', format: 'Reel', description: 'O treino ocupa a imagem. Texto sobreposto com contraste, fora dos corpos.', look: 'Cor → P&B → cor', movement: 'Uma pincelada revela a palavra. Cortes entre câmeras e selo no encerramento.', slides: [slide('Treinar junto', Together, 17.5, 1920, [{label:'Abertura',frame:0},{label:'P&B',frame:f(6)},{label:'Encontro',frame:f(11)},{label:'Selo',frame:f(15.5)}])] },
  { id: 'lugar', title: 'É aqui', format: 'Reel', description: 'Fachada, salas e prática real de Paulo e Gabriel; encerramento congelado com data.', look: 'Cor natural → congelamento P&B', movement: 'Ambientes com mais tempo de leitura, prática na sala e no mural; uma pincelada no congelamento final.', slides: [slide('O lugar', Venue, 32, 1920, [{label:'Prática e chamada',frame:24},{label:'Fachada',frame:f(7)},{label:'Vidro',frame:f(13)},{label:'Congelamento',frame:f(29)}])] },
  { id: 'linha', title: 'É muito mais do que parece', format: 'Reel', description: 'Um plano sem corte para acompanhar o equilíbrio. Corpo inteiro em vídeo amplo; título em coluna lateral.', look: 'Preto e branco', movement: 'O gesto da pessoa faz o movimento. As frases ocupam a largura de leitura, fora do corpo.', slides: [slide('A linha', Line, 14.5, 1920, [{label:'Pergunta',frame:24},{label:'Resposta',frame:f(6)},{label:'Selo',frame:f(12.5)}])] },
  { id: 'futebol', title: 'Gosta de futebol?', format: 'Reel', description: 'A bola entra no treino e vira a piada: “Aqui a mão não é falta.” Uma versão bem-humorada do vídeo do mural.', look: 'Cor natural', movement: 'O plano segue sem corte até a descida. A resposta acompanha a entrada da bola; convite no fecho.', slides: [slide('Aqui a mão não é falta', Football, 13.5, 1920, [{label:'Pergunta',frame:0},{label:'A bola',frame:f(6.3)},{label:'Convite',frame:f(11)}])] },
  { id: 'turma', title: 'Qual é a sua turma?', format: 'Carrossel', description: 'Cinco lâminas. A segunda também funciona como capa e a informação fica fora da foto.', look: 'Cor com P&B pontual', movement: 'Leitura calma, uma palavra marcada e fechamento com o círculo de pincel.', slides: [slide('Capa',ClassCover,4,1440),slide('A pergunta',ClassQuestion,4,1440),slide('Básico',Basic,5,1440),slide('Inter e avançado',Advanced,5,1440),slide('Encontro',ClassEnd,4,1440)] },
  { id: 'encontro', title: 'Três dias em São Paulo', format: 'Stories', description: 'Data, lugar e convite em três quadros. Sem barras falsas de story nem música embutida.', look: 'Cor natural suavizada', movement: 'A pintura entra uma vez. O selo resolve o último quadro.', slides: [slide('A data',StoryDate,4),slide('O lugar',StoryPlace,4),slide('O convite',StoryEnd,4)] },
  ...MORE_PIECES,
];

// Separate action-led publishing cover, using the approved retouched photograph.
export function VenueCover(p:PieceProps) {
 const path='/festival/ig/fotos/paulo-gabriel-mural-limpo.webp';
 return <Canvas {...p} dark signature={false}>
 <Headline lines={['ONDE SERÁ O','HANDSTAND FEST?']} y={245} size={76} dark accentLine={-1}/>
 <Label y={445} size={44} color={CHALK}>Festival de parada de mãos</Label>
 <Label y={520} size={52} color={ACCENT}>Butantã · São Paulo</Label>
 <Img src={getRemotionEnvironment().isPlayer?path:staticFile(path)} style={{position:'absolute',left:24,top:650,width:1032,height:970,objectFit:'contain',borderRadius:28}}/>
 <Label y={1660} size={44} color={CHALK}>Trapézio Voador</Label>
 <BrandSeal x={805} y={1640} size={190} still/>
 </Canvas>;
}
