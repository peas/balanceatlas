# Park series — four review exports

Rendered batch: `local/festival/prontos/2026-12-01-parque/`, manifest `src/festival/ig2/parque-2026-12-01.json`. No Instagram publication. Silent videos for music chosen later; carousel exports 1080×1440 JPEG, Reels and Story 1080×1920 H.264 MP4, separate covers.

1. **Handstand e os movimentos das pernas** — 18s, IMG_2387 source 23–36s, single five-second freeze including illustrative trace and engraving. Closing: “Shapes: formas que ensinam e criam movimento.” The pause says angles vary and are not rules. Art/background reconstruction provenance in `design/handstandfest-arte/2026-12-01-parque-freeze/README.md`.
2. **Press: a subida na força** — 16s, existing IMG_2390 proxy (21–34s). Whole entry at actual speed, final three seconds held for reading. Explains strength, mobility and coordination, then festival educational invitation. No claim of guaranteed press mastery.
3. **O que muda no Handstand em diferentes figuras?** — five-image carousel: question, distribution of weight/centre of gravity, observing shoulders, transition and individual adjustments, sharing/event close. Technical copy remains a proposal for Gabriel's review. No numeric ideal or ranking. Original park stills from IMG_2381. Logo only on last slide.
4. **O treino também é encontro** — seven-second Story, IMG_2387 proxy 51–58s, cropped for the actual hug and conversation. “Onde você pratica? Conta a cidade e o lugar. Vamos mapear esses encontros.” No claim that a finished public directory exists.

Space these across other teachers/drills; do not publish all park assets back-to-back. Related Story can accompany first Reel. Prepared content, not a publication receipt or a change to calendar dates.

## Agenda update
Suggested week: Dec 1 legs/shapes + community Story; Dec 2 lateral exit; Dec 3 different ground; Dec 4 park press; Dec 5 scapula drill; Dec 6 attempts carousel. Wall-distance comparison remains pending filming after this block. Corrected publication history to include venue Reel posted Nov 30 (receipt already in social/queue.yaml). New date-preference storage key prevents old Nov 28 browser dates from silently shifting this plan. No posts scheduled or published by this update.

## Revision the same day (Paulo's review)
Paulo found the two park Reels hard to read and off the agreed pattern: the clip sat in a window between two green bands,
with the title and copy in small Space Mono and the same title fixed for the whole video. Both were rebuilt and re-exported:
the clip fills the width and blends into the canvas (`ParkStage`, scale 1.06; the bodies span 60% of the clip height, so a
larger scale would push feet under the headline or hands under the copy), a large Archivo headline with one ochre brush
changes by scene, body copy is 44 px over the ground, the 220 px seal sits top right, and the closing scene says what
HandstandFest is. The press is now called **pike press** in the art, title and caption. Shared helpers `ParkStage` and
`ParkScene` live in `src/festival/analysis/ParkSeries.tsx`. The carousel and the Story were rebuilt the same way right after (Paulo's go-ahead): the Story uses `ParkStage` and `ParkScene`; the carousel has a full-width photo, a 64 to 72 px Archivo headline with one brush, 44 px body copy, no logo on interior slides and the shared `ShareClose` as slide 5. Its copy lost the dash in the date and the mono-only titles.

## Shape question closing (same day)
Paulo asked for the legs Reel to end with a question instead of the usual sharing invitation: "Qual shape você está
treinando?", with one engraved figure per shape (straddle/afastado, tuck/grupado, estrela, diamante) and "Conte nos
comentários!". The Reel is now 20 s: the HandstandFest line holds for 4 s, then the question card for 5 s. Figures and
provenance: `design/handstandfest-arte/2026-12-01-shapes/README.md`; component `analysis/ShapesAsk.tsx`.
Paulo also said shapes and forms will be a frequent subject because people like them, next to the exercise series, of
which he still has several to record. Recorded in `src/festival/CURRENT.md`.

## Published (1 December)
Paulo asked to show only straddle and tuck in the closing card and to name estrela and diamante in the text; their
engravings stay in `public/festival/ig/arte/shapes-v1/` for later. He then authorized publishing. Live Reel:
https://www.instagram.com/handstandfest/reel/DgaUeM3qWvU/ (20 s, Coffee or Tea embedded, separate cover, original crop).
Receipt in `social/queue.yaml`; `publication-history.ts` updated. The community Story was not posted by this task.
