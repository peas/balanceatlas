import {ANYWHERE_PIECES} from './anywhere-pieces';
import {ParkFreeze} from '../analysis/ParkFreeze';
import {ParkPress,ParkCommunity,ParkCard} from '../analysis/ParkSeries';
import { PRODUCTION_PIECES } from './production-pieces';
import { LOUISSE_PIECES } from './louisse-pieces';
import { OPENING_PIECES } from './opening-pieces';
import { GABRIEL_TRAINING_PIECES } from './gabriel-training-pieces';
import { EXERCISE_PREVIEW_PIECES } from './exercise-preview-pieces';
import { SPOTLIGHT_PIECES } from './spotlight-pieces';
import { AGUSTIN_PIECES } from './agustin-pieces';
// Every Instagram piece of the festival on one page: the first ten (ig/) and the second study (ig2/), grouped by
// named visual style so Paulo and Gabriel can compare and pick. A new piece needs one entry in STYLE_OF.
import { GABRIEL_PIECES } from './gabriel-pieces';
import { NATURE_PIECES } from './natureza-pieces';
import { EDITORIAL_PIECES } from './editorial-pieces';
import { Series } from 'remotion';
import { PIECES, type Piece, type Slide } from './pieces';
import { f, type PieceProps } from './kit';
import { PECAS, ROTULO } from '../ig/pecas';
import { REGISTRO } from '../ig/registro';
import { FPS } from '../ig/kit';

export type StyleId = 'tela-cheia' | 'janela' | 'gravura' | 'congela' | 'foto-ocre';
export const STYLES: { id: StyleId; name: string; what: string }[] = [
  { id: 'tela-cheia', name: 'Tela cheia', what: 'O vídeo ocupa o quadro inteiro. O texto vai por cima, em tarjas e com uma palavra pincelada; selo HF e ocre assinam a peça.' },
  { id: 'janela', name: 'Janela no papel', what: 'Fundo creme. O texto tem um espaço só dele, em letras grandes, e o vídeo ou a foto aparece numa janela, sem nada por cima do corpo.' },
  { id: 'gravura', name: 'Gravura e mancha', what: 'Figura desenhada em traço de gravura sobre uma mancha de pincel, no creme ou no verde. Imagem parada, para carrossel e capa.' },
  { id: 'congela', name: 'Congela e pinta', what: 'O vídeo real roda, congela num quadro, vira preto e branco e recebe a pincelada com a mensagem.' },
  { id: 'foto-ocre', name: 'Foto P&B com ocre', what: 'Foto de verdade em preto e branco, com a pincelada ocre nas bordas e no fundo, fora dos corpos.' },
];

const STYLE_OF: Record<string, StyleId> = {
  'junto':'tela-cheia', 'lugar':'tela-cheia', 'linha':'tela-cheia', 'futebol':'tela-cheia', 'encontro':'tela-cheia', 'formas':'tela-cheia', 'ritmo':'tela-cheia', 'subida':'tela-cheia', 'porta':'tela-cheia',
  'gabriel-transicoes-tela':'congela', 'gabriel-gravura-story':'gravura',
  'gabriel-transicoes':'congela', 'gabriel-praia':'congela', 'gabriel-gravura':'gravura', 'gabriel-paisagem':'janela',
  'gravuras-aprovadas': 'gravura', 'arte-gravura': 'gravura',
  'arte-freeze-ocre': 'congela', 'arte-freeze-amarelo': 'congela',
  'fotos-ocre': 'foto-ocre', 'fotos-ocre-motion': 'foto-ocre',
};

export type CatalogPiece = Piece & { style: StyleId; caption?: string; material?: string };

const first: CatalogPiece[] = PECAS.map((p) => ({
  id: p.id, title: p.titulo, format: ROTULO[p.formato], description: p.ideia, look: 'Som', movement: p.som,
  style: 'tela-cheia' as const, caption: p.legenda, material: p.material.join(' · '),
  slides: (REGISTRO[p.id] ?? []).map((s, i) => ({ name: s.nome ?? (i ? `Quadro ${i + 1}` : p.titulo), component: s.comp, seconds: s.frames / FPS, height: s.h, cover: s.capa ?? 0, cues: [] })),
})).filter((p) => p.slides.length);

const second: CatalogPiece[] = [...PRODUCTION_PIECES, ...LOUISSE_PIECES, ...OPENING_PIECES, ...GABRIEL_TRAINING_PIECES, ...EXERCISE_PREVIEW_PIECES, ...SPOTLIGHT_PIECES, ...AGUSTIN_PIECES, ...PIECES, ...EDITORIAL_PIECES, ...GABRIEL_PIECES.filter(p=>p.id!=='gabriel-transicoes')].map((p) => ({ ...p, style: p.id.startsWith('gabriel-drill-') ? 'congela' : p.id.startsWith('ed-') ? 'gravura' : STYLE_OF[p.id] ?? 'janela' }));

const nature:CatalogPiece[]=NATURE_PIECES.map(p=>({...p,style:p.format==='Reel'?'congela':'tela-cheia'}));
// Superseded visual experiments stay in source/history, not in the active publishing queue.
export const RETIRED_PIECES = new Set(['linha','arte-freeze-amarelo','fotos-ocre','fotos-ocre-motion','olhar', ...SPOTLIGHT_PIECES.map(p => p.id)]);
const park:CatalogPiece[]=[
{id:'parque-pernas-congela',title:'Handstand e os movimentos das pernas',format:'Reel',description:'Paulo e Gabriel alternam as pernas no parque; pausa com traçado ilustrativo, hachura e ocre.',movement:'20 segundos. Um congelamento, sem medir ângulos; fecho pergunta qual shape a pessoa treina.',style:'congela',slides:[{name:'Pernas e shapes',component:ParkFreeze,seconds:20,height:1920,cover:270,cues:[]}]},
{id:'parque-press',title:'Pike press: a subida na força',format:'Reel',description:'Paulo e Gabriel sobem em pike press no parque, com a entrada inteira em tempo real.',movement:'16 segundos; fecho sobre educativos e treinos no festival.',style:'tela-cheia',slides:[{name:'Press',component:ParkPress,seconds:16,height:1920,cover:120,cues:[]}]},
{id:'parque-figuras',title:'O que muda no Handstand em diferentes figuras?',format:'Carrossel',description:'Distribuição do peso, ombros e transições em cinco imagens do parque.',movement:'Cinco slides; convite para compartilhar no último.',style:'tela-cheia',slides:[0,1,2,3,4].map(index=>({name:`Figura ${index+1}`,component:()=> <ParkCard index={index}/>,seconds:5,height:1440,cover:24,cues:[]}))},
{id:'parque-comunidade',title:'O treino também é encontro',format:'Stories',description:'O abraço e a conversa de Paulo e Gabriel depois do treino.',movement:'7 segundos; convite para indicar cidade e lugar de treino.',style:'tela-cheia',slides:[{name:'Encontro',component:ParkCommunity,seconds:7,height:1920,cover:60,cues:[]}]}
];
export const CATALOG: CatalogPiece[] = [...ANYWHERE_PIECES.map(p=>({...p,style:'tela-cheia' as const})),...park,...STYLES.flatMap((s) => [...first, ...second, ...nature].filter((p) => p.style === s.id && !RETIRED_PIECES.has(p.id)))];

// One player per piece: a carousel or a story sequence plays as one composition, slide after slide, and the
// slide names become jump buttons. Built once per piece (a new component on each render would restart the Player).
const STILL_SECONDS = 3.5;
function joinSlides(piece: CatalogPiece): Slide {
  if (piece.slides.length === 1) return piece.slides[0];
  const still = piece.format === 'Carrossel';
  const parts = piece.slides.map((s) => ({ ...s, frames: f(still ? Math.max(s.seconds, STILL_SECONDS) : s.seconds) }));
  let at = 0;
  const cues = parts.map((s) => { const cue = { label: s.name, frame: at + Math.min(s.cover, s.frames - 1) }; at += s.frames; return cue; });
  const Joined = (props: PieceProps) => <Series>{parts.map((s) => <Series.Sequence key={s.name} durationInFrames={s.frames}><s.component {...props} /></Series.Sequence>)}</Series>;
  return { name: piece.title, component: Joined, seconds: at / FPS, height: Math.max(...parts.map((s) => s.height)), cover: cues[0].frame, cues };
}
export const UNIT: Record<string, Slide> = Object.fromEntries(CATALOG.map((p) => [p.id, joinSlides(p)]));
