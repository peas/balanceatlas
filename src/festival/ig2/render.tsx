import {ANYWHERE_PIECES} from './anywhere-pieces';
import {ParkPress,ParkCommunity,ParkCard} from '../analysis/ParkSeries';
import { ParkFreeze } from '../analysis/ParkFreeze';
import { DuoFreeze } from '../analysis/DuoFreeze';
import { GabrielFreezeMeasure } from '../analysis/GabrielFreezeMeasure';
import { PRODUCTION_PIECES } from './production-pieces';
import { LOUISSE_PIECES } from './louisse-pieces';
// CLI-only entry: shared compositions, local fonts and the same CSS tokens as the website.
import { Composition, continueRender, delayRender, registerRoot, staticFile, cancelRender } from 'remotion';
import { PIECES, VenueCover } from './pieces';
import { GABRIEL_PIECES } from './gabriel-pieces';
import { NATURE_PIECES } from './natureza-pieces';
import { EDITORIAL_PIECES } from './editorial-pieces';
import { OPENING_PIECES } from './opening-pieces';
import { AGUSTIN_PIECES } from './agustin-pieces';
import { GABRIEL_TRAINING_PIECES } from './gabriel-training-pieces';
import { EXERCISE_PREVIEW_PIECES } from './exercise-preview-pieces';
import '../../../local/festival/render.css';

const fontsReady = delayRender('Load local festival fonts');
Promise.all([
  new FontFace('Archivo', `url(${staticFile('fonts/archivo.ttf')})`, { weight: '100 900', stretch: '62% 125%' }),
  new FontFace('Space Mono', `url(${staticFile('fonts/space-mono-bold.ttf')})`, { weight: '700' }),
].map(async font => { document.fonts.add(await font.load()); }))
  .then(() => continueRender(fontsReady)).catch(cancelRender);

function RenderRoot() {
  return <><Composition id="parque-press" component={ParkPress} durationInFrames={480} fps={30} width={1080} height={1920}/><Composition id="parque-comunidade" component={ParkCommunity} durationInFrames={210} fps={30} width={1080} height={1920}/>{[0,1,2,3,4].map(index=><Composition key={index} id={`parque-figuras-${index+1}`} component={ParkCard} defaultProps={{index}} durationInFrames={30} fps={30} width={1080} height={1440}/>)}<Composition id="parque-pernas-congela" component={ParkFreeze} durationInFrames={600} fps={30} width={1080} height={1920}/><Composition id="dupla-congela-observa" component={DuoFreeze} durationInFrames={396} fps={30} width={1080} height={1920}/><Composition id="gabriel-congela-mede" component={GabrielFreezeMeasure} durationInFrames={420} fps={30} width={1080} height={1920}/><Composition id="lugar-capa" component={VenueCover} durationInFrames={90} fps={30} width={1080} height={1920}/>{[...ANYWHERE_PIECES, ...PRODUCTION_PIECES, ...LOUISSE_PIECES, ...PIECES, ...EDITORIAL_PIECES, ...GABRIEL_PIECES, ...NATURE_PIECES, ...OPENING_PIECES, ...AGUSTIN_PIECES, ...GABRIEL_TRAINING_PIECES, ...EXERCISE_PREVIEW_PIECES].flatMap(piece => piece.slides.map((slide, i) => ({piece,slide,i}))).map(({piece,slide,i}) => {
    return <Composition key={`${piece.id}-${i}`} id={piece.slides.length === 1 ? piece.id : `${piece.id}-${i+1}`}  component={slide.component} durationInFrames={Math.round(slide.seconds * 30)} fps={30} width={1080} height={slide.height} defaultProps={{ guides: false, treatment: 'direction' as const }} />;
  })}</>;
}
registerRoot(RenderRoot);
