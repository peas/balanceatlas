# Archived festival setup notes

Superseded historical snapshot, preserved on 14 November 2026. Do not use these prices, domains, palette choices or publication states as current instructions. Read `src/festival/CURRENT.md` and the active source files.

## Hidden pages (Oct 2026)
- `/` is a "coming soon" landing; the full site lives at `/principal` (nav points there, all pages `noindex`).
- `/festival` — **1º HandstandFest** (São Paulo, Fri–Sun 16–18 Apr 2027; decided 05/11/2026, the dates live only in `FEST` in
  `src/festival/data.ts`), standalone page in **pt-BR** with its own identity
  (Archivo 125% wide + Space Mono, hard geometry: bars and blocks; six palettes A (original orange) / B / C / D / E / F as CSS tokens,
  `?paleta=` + a floating switcher while the identity is open; Gabriel liked C (deep green + pink), Paulo found it serious,
  so E and F (04/11/2026) keep the green with sun yellow / coral). Exception to the English-only rule for page copy.
  Its media is committed in `public/festival/` because this machine has no R2 token for `media-handstand`;
  move it to R2 once `.env` exists. Research: Drive `pesquisas/festival-handstand-sp-2027.md`.
  **Design direction Paulo likes (29/10/2026): social-media cues** — story progress bars, ▶ video badges,
  story-format teacher posters, mini Instagram stories, "agora" live dot on the open ticket batch, "Sobre o evento"
  tabs drawn as Instagram profile highlights (04/11/2026). Keep exploring this language (reels/stories/play
  affordances) in new sections. Any `[data-tabs]` scope with `[role=tab][data-tab]` + `[data-panel]` works as tabs.
  Venue: Trapézio Voador (R. Alvarenga 150, metrô Butantã; confirmed 04/11/2026; Google Maps embed + the venue's
  own place link). Tickets: 60 spots, 1º lote R$490 (first 10), 2º R$590 (next 35), 3º R$690 (last 15), sold on
  Sympla (Paulo creates the event; see Drive `pesquisas/ingressos-pessoa-fisica-plataformas.md`);
  `TICKETS` in festival.astro is a placeholder (example.com) until the Sympla link exists. It feeds the top nav
  "Garanta sua vaga" and both CTAs. Levels: básico, intermediário, avançado (the organizers' brief of 04/11/2026
  covers all levels; rule on the site: básico = trains on the wall, no freestanding yet; inter/avançado = 10 s
  freestanding consistently, 30 s ideal; one shared track). Schedule (04/11/2026, provisional, shaped after the
  Drive research `pesquisas/festival-handstand-grade-diaria.md`): 9h yoga together (light), 10h wrist/shoulder
  warm-up per level, 10h30 handstand per level, lunch, 14h theme class (acroyoga / acro handstand / handstand on
  objects for básico, flexibility + press strength for inter/avançado), then Fri 16h handstand + roda de abertura,
  Sat 16h jam, Sun jam de encerramento 15h45–17h. Day threads: Sex Base, Sáb Construção, Dom Integração.
  FAQ `#perguntas` holds decided facts plus two handstand answers Paulo asked for (como começar; "vou sair fazendo
  parada de mão?" = no, tools + direction + wall/assisted gains); his longer FAQ text is still to come.
  **Overlay rule (updated by Paulo, 12/11/2026):** no decorative bars, Ts or blocks over site photos/videos; no paint behind teacher/lineup cards. Keep meaningful text highlights and approved engraved-person/paint layers (IMAGERY.md). Shared site players were cleaned. Purchase CTAs are rectangular with 10px corners and 3px outlines across subpages (Gabriel review, 13/11/2026); hero lot information is plain text, not a competing button. Hero has no vertical line and “1º” sits above HAND, aligned left (13/11/2026). See MARCA.md for the decision.
  Palette research (04/11/2026, Drive `pesquisas/paleta-festival-esporte.md`): B ranked first (energy, contrast,
  distance from Rosario), then D and C; A and F fail accent-on-stage contrast. Lime never sits on paper.
  **Brand (Paulo, 10/11/2026): one brand only, HandstandFest.** No parent brand ("Handstand Lab" and "Casa do
  Handstand" were studied and dropped, Drive `pesquisas/handstand-lab-nomes.md`); the same site and Instagram carry
  articles, news and meetups between editions. Green/yellow and the brush-circle HF are now in use: `src/festival/MARCA.md` (pt-BR) is
  the brand brief with every decision, the open questions and the prompt Paulo takes to other design tools (Astra).
  Update it on every brand decision.
  **Sympla (10/11/2026):** event https://www.sympla.com.br/evento/handstand-fest/3650651, edited that day to match
  the site (name "1º HandstandFest · festival de parada de mão", Sunday ends 17h, description built from the site
  copy, ticket renamed "1º lote", 10 units, R$490 + R$49 fee, sales 18/11/2026 14:21 to 17/03/2027). Saving it
  without the payout registration (CPF/CNPJ, Gabriel's job) sent the event back to DRAFT, so the public URL is 404
  and lots 2 and 3 cannot be created yet (Sympla opens the payout form instead of the ticket form). Until it is
  published again `SYMPLA_NO_AR` in `data.ts` is false and every ticket button scrolls to `#ingressos`; flip it to
  true afterwards. Then create "2º lote" (35, R$590) and "3º lote" (15, R$690) with "Por lote" (starts when the
  previous one sells out). The site shows "abre 18/11" until `VENDA.abre` and switches to "aberto" in the browser.
  **Brush identity v07 (10/11/2026):** master traced from Paulo's supplied reference in
  `design/handstandfest-selo-07/hf-brush.svg`. `scripts/festival_brand_assets.py` generates `src/festival/pincel.ts`
  and versioned `public/festival/brand/` assets: green/yellow seal SVGs, transparent PNG + lossless WebP at
  96/192/384/768 px, and a horizontal stroke derived from the same circle's dry-brush edges.
  `HFSelo.astro` serves responsive pictures (menu, sticky bar, footer, hero); `simples` means small delivery,
  not a different shape. Shared `Brush.tsx` serves Instagram hooks and the site's video stamps/teacher posters;
  CSS headings use the same stroke as a mask. Animated `Selo` keeps brush and HF independent with real transparent
  gaps. One brush accent per heading; buttons, schedule and utility chips keep hard geometry. Obsolete version 06 files were removed from the current tree. Recipe and validation in the v07 README; direction in MARCA.md.
  **Current palette (Paulo, 11/11/2026): ochre + cream + deep green** (replaces the former E green/yellow choice), tokens on `:root` in `festival.css`; the
  switcher and `?paleta=` are gone, so everything below about E/C or seven palettes is history. **Photo treatment
  applied by CSS** (no recuts): softened natural colour by default (`--foto-cor`), moderate black and white
  (`--foto-pb`) on about a third (`pb: true` on a bento item, class `pb` on a figure, `look="pb"` on `Clip`/`Foto`
  in the Instagram kit, used for backdrops behind text). Clips were recut the same day: HLG to SDR is now
  `npl=100` + `tonemap=hable` (sky and glass walls keep detail), and the hero/teacher clips lost the old baked grade
  (`scripts/festival_clips.sh`; sources in `~/paulo.com.br-render/local/treinos/2026-10-11-gabriel/girados-hd/` and
  `~/Downloads`). The MediaPipe venv moved to `~/ciencia/tamanhodouniverso/.venv-rosto`.
  **Legacy cleanup (Paulo, 10/11/2026):** removed obsolete logo kits 05/06, HFMark, the procedural generator,
  old favicon and old stroke from the current tree. Prior tracked versions remain recoverable in Git history;
  untracked rounds 01–04 were moved outside the repository. Version 07 is the only active logo master.
  **Shirts:** `/festival/camisetas/` lists five timeless front/back proposals. New 04/05 lead with three front-view figures (straight/straddle/one-arm) and lowercase handstandfest.com.br; 01–03 below use the HF, stacked name and
  an original side-profile handstand silhouette. Illustrated crewneck mockups reference Insider Nori Green;
  exact fabric color/printing require a physical sample. No dates, years or city on the prints.
  `scripts/festival_shirts.py` regenerates outlined SVG print artwork and WebP mockups with fonttools + librsvg;
  the licensed Archivo source is in `design/fonts/`. Assets: `public/festival/camisetas/`.
  **Brush timing:** text must appear with or before its highlight. Instagram 2 holds the text from frame 0 and
  starts brushing at frame 5; the original kit shares the text/brush transform. Poster names finish entering
  before their brush; text changes color only where the brush has reached to preserve contrast.
  **Domain (11/11/2026):** handstandfest.com.br was registered by Paulo at Registro.br that day. Cloudflare zone
  created in his account (Free plan): proxied A records for the apex and `www` (192.0.2.1, placeholder) and one
  Redirect Rule, all requests → `https://balanceatlas.com/festival/` (302, temporary until the site moves to the
  domain). The zone was assigned `dolly.ns.cloudflare.com` + `matt.ns.cloudflare.com`; Registro.br had been set
  to `byron` + `kim` (the pair of paulo.com.br); Paulo changed it the same day and the domain went live: apex and
  `www`, http and https, all answer 302 to the festival (checked 11/11/2026).
  **Served on the domain (11/11/2026, later the same day):** the Redirect Rule is disabled (kept, not deleted) and
  the Worker `handstandfest-site` (`worker-handstandfest/`, routes on apex and `www`, `npx wrangler deploy` there)
  proxies `handstandfest.com.br/<page>` to `balanceatlas.com/festival/<page>` and strips `/festival/` from page
  links in the HTML; assets keep `/festival/...` and `/_astro/...`; old `/festival/<page>` URLs, `www` and http
  301 to the clean URL. The site is still built once, for balanceatlas.com, so keep links root-relative under
  `/festival/`; both addresses work. Pages are still `noindex`.
  The dashboard's API refuses writes from page scripts (403) and the local wrangler token only reads zones: DNS
  changes go through the dashboard UI. Older notes saying the domain is not bought are superseded.
  Instagram: @handstandfest (profile not taken as of 04/11/2026; Paulo creates it). Domain: handstandfest.com.br
  (free on 04/11/2026, only via Registro.br; Cloudflare Registrar has no .br), .com/.org/.net also free.
  **Structure (04/11/2026):** four pages under `src/pages/festival/` sharing `src/layouts/FestLayout.astro`
  (head, palette switcher kept in sessionStorage, footer, tabs/reveal/bento scripts), `src/festival/festival.css`
  (all styles), `src/festival/data.ts` (TICKETS, bento photos, FAQs, sobre texts) and `src/components/fest/`
  (FestNav, SobreTabs, Bento): `/festival/` home; `/festival/sobre/` = "Sobre o evento" (highlights tabs, "Quem faz"
  in Paulo's own words, festival FAQ); `/festival/handstand/` = "Sobre handstand" (running text is PAULO'S OWN,
  dictated 04/11/2026 and edited only with the voz-paulo rules: never paraphrase or add claims; photos float so the
  text snakes around them (`.snake`), two bento strips, a five-step summary mapped to the two classes, handstand
  FAQ, band to the world list); `/festival/mundo/` =
  handstand workshops/retreats worldwide from `src/festival/eventos.ts` (facts only; refresh from the Drive file
  `pesquisas/handstand-workshops-retreats.md` and bump `LEVANTAMENTO`). Menu: Sobre o evento · Sobre handstand ·
  Garanta sua vaga. The festival is meant to move to its own domain (handstandfest.com.br, not bought yet); links
  are root-relative under `/festival/`, so a move needs a base-path pass.
  Each class has a teacher plus assistant teachers (Paulo, 04/11/2026). Layout rules (04/11/2026): content width
  `--max: 1120px`, fluid side margin `--gutter: clamp(20px, 5vw, 72px)` (never hard-code 16px/1200px), bento capped
  at 1360px, hero height capped at 880px, a slim sticky bar (logo + links + CTA) slides in after the page header,
  `[id]` has scroll-margin for it. Domain confirmed: handstandfest.com.br (not bought yet).
  Hero and teacher cards are Remotion compositions (`src/festival/`, `@remotion/player` via `@astrojs/react`,
  `client:only`); clips are cut and graded by `scripts/festival_clips.sh`. Remotion packages pinned to one version.

# Moved from CLAUDE.md on 3 December 2026

Dated sections that lived in the always-loaded `CLAUDE.md`, moved here verbatim (nothing reworded). Live rules stay in
`CLAUDE.md` and `src/festival/CURRENT.md`; read a section here when a task touches that decision's history.

## Festival refinement — 10 November 2026

Paulo approved a small hierarchy/decoration pass alongside the Instagram proposal: mobile hero now places date/city above the video; desktop hierarchy is retained. Removed the external bar behind the hero video, seal drop shadow, animated hero grain and noise texture in green fields. Keep the seal, one brush highlight and real photography as the identity. Remaining ideas (not implemented): explicit pause/offscreen handling for other video surfaces, editorial links, branded social preview image. Ticket destination now comes from SYMPLA in data.ts; verify external sales state before promotion.

## Artistic festival studies — 10 November 2026

**Reusable photo-to-engraving kit (11 November 2026):** `design/handstandfest-arte/2026-11-11-prompts/README.md` holds two reusable prompts (anatomical contour hatching + transparent extraction; separate brush composition), exact tested prompts, two approved photo-derived PNGs, source hashes and a native SVG compositor with oval/sweep/open-arc variants. Decoration may vary within the v07 bristle language; the HF seal itself stays fixed. Generative illustration is not the deterministic JS/FFmpeg filter and is not anatomy-exact; inspect fingers, proportions, alpha and residual coloured edges. Prefer selected stills or an exact freeze frame, not per-frame generation. Paulo will merge official home/home2 with another agent: the home merge remains separate. Approved applications now appear in handstand/about pages and the Instagram2 `gravuras-aprovadas` carousel via `EngravingArtwork.tsx` (optional independent paint). A single low-clutter bento photo gets an additional generated engraving; group photos remain photographic. Selective colour-scene + engraved-person and adjustable intermediate ochre paint studies are documented in the kit; they are not plain grayscale filters. Shared guidance is in the Instagram and Remotion playbooks.

Shirt proposals 06–08 and three static art cards + two freeze/paint Reels now explore the engraving references supplied by Paulo (himself and Gabriel). Sources, exact built-in ImageGen prompts and regeneration: `design/handstandfest-arte/README.md`. Shared `ig2/art-pieces.tsx` keeps figure, v07 brush, orbit and text separate. Ochre is experimental; keep global green/yellow. Gallery now has 14 pieces / 27 previews. Print SVGs for these shirts contain raster engravings: do not call them entirely vector or press-ready. Render script supports `--still --frame` and uses explicit `bundle --out-dir`.

## Alternative festival homepage — 10 November 2026

`/festival/home2/` is the mixed art study, with `/ocre/`, `/amarelo/` and `/verde/` variants. `ArtHome.astro` shares event facts via `home-content.ts` with the original home; `ArtGesture.astro` reuses the engraved figures and v07 brush. Paulo liked the direction and requested recognizable bristles around invited teachers: textured underlays outside photos and short name highlights, with bodies unobscured. Keep utilities clean. The original home stays the default. Ochre is now approved: cream/ochre and deep-green/light-ochre are the two directions. `ArtStories.tsx` + `ArtStoryPlayer.tsx` restore silent autoplay sequences in the hero and teachers section, with progress, manual navigation/pause, viewport suspension and reduced-motion support. Selected clips freeze at 4 seconds, desaturate and receive the v07 brush/seal. Recipe in `design/handstandfest-arte/README.md`.

**Ochre hero restoration (11 November 2026):** Paulo requested the original static engraved figures with anatomy-following hatching again. Only `/festival/home2/ocre/` restores the `ArtGesture` stag hero; the straddle illustration below and teacher stories remain. Do not replace these authored illustrations with the procedural engraving-filter experiment.

## Instagram ochre experiment — 10 November 2026

`/festival/instagram2/` defaults to the approved ochre/paper/green direction (`?paleta=original` compares the old yellow) to the live compositions, via a reversible toolbar selector and exportable `PieceProps.palette`. New `ochre-photos.tsx`: three P&B/ochre photo cards from existing img-2381 stills plus a separate animated-photo Reel. Current gallery: 17 pieces / 34 previews. CLI `--palette ocre` also colors closing seals; photo and freeze/paint MP4s are exported outside Git. Approved palette with larger previews and increased secondary typography; card 3 supplies the green contrast. Six pieces have Brazilian music suggestions and optional official YouTube listening embeds, separate from the silent compositions. Final music selection happens in Instagram; no recording or synchronization is bundled. See ig2/README.md and ig2/MUSICA.md.

## Official home takes the home2/ocre art language — 11 November 2026

Paulo and Gabriel chose the home2/ocre look for the official home and subpages, keeping the official copy and
structure (hero title with the brushed HAND, ticker, teacher section unchanged). Added in `festival.css` (last
block): `.moldura` = one v07 brush stroke behind a photo/video, outside the media so it never covers a body (hero
video, teacher poster, lineup stories, "Quem faz" photo); `ArtGesture` straddle left of "Três dias treinando"
(`.about` is now a two-column grid) and stag on the green tickets section (`.signup-art`, hidden under 900 px).
Instagram pages already followed the ochre tokens. home2 stays online as a study. "handstandlife" (hashtag,
maybe a domain instead of the dropped Handstand Lab) is an idea only; note in MARCA.md.

## Continuous engraving / prospective Handstand Life — 11 November 2026

`/festival/gravura-lab/` is Paulo's adjustable two-video study (noindex, not in navigation). Canonical implementation/recipe: `src/festival/engraving/README.md`; portable CPU RGBA engine, faster WebGL preview, CPU worker fallback, bounded local JSON presets, and tested Remotion `OffthreadVideo.onVideoFrame` adapter. Reuses `mural-reta`, `p-desce`, optional `j-press`; no raw footage added. Presets are drafts for Paulo to choose, not new brand defaults. Whole-video procedural hatching is an additional option for future narrated exercise demonstrations (“Handstand Life”, provisional name); keep voiceover/captions separate. It is not generated anatomical art or foreground segmentation. Shared visual guidance is in IMAGERY.md and the complementary global Instagram/Remotion playbooks.

## Instagram editorial calendar — 12 November 2026

`/festival/instagram/` now leads with a proposed 21-day community sequence (one feed post + supporting story),
not the style comparison gallery. Canonical plan: `src/festival/ig2/editorial.ts`; rationale, sources, capture
priorities and measurement: `ig2/ESTRATEGIA.md`. `EditorialCalendar.tsx` lists previews and honest production
slots; start date is editable/local-only. `editorial-pieces.tsx` adds four ochre/engraving static pieces.
Carousel slides are static and individually visible. Old Studio remains a secondary collapsed library.
Paulo explicitly prioritizes niche community over virality. No automatic Instagram publishing; technical
exercise copy/capture and professional portraits stay pending review. References are not festival guests.

**Editorial image variety (12 November 2026):** Paulo found the fixed engraved straddle overused.
`ig2/editorial-images.ts` now curates ten existing catalogue photos and maps candidates to calendar days.
New static pieces/stories mix real group/class photos and varied single-person poses; the original engraving
is a selective illustration, not a default story stamp. Pending exercise slots show contextual references
and outstanding capture needs, never substitute a different movement as the demonstration. Future engraving
candidates and exact catalogue IDs are recorded in `ig2/ESTRATEGIA.md`; no new AI engraving was generated
in this pass. Preserve hands/feet and identify retreat imagery as archive, not future festival coverage.

**Selected editorial engravings (12 November 2026, follow-up):** Paulo requested the saved hatching/extraction
prompts on selected new photos. Two new ImageGen cutouts (Greece profile 11, Thailand diagonal 18) and the
existing overhead straddle now illustrate calendar day 3; days 2/16 stories use diagonal/profile selectively.
Separate optional v07 paint uses arc/oval/sweep and ochre/light-ochre tones; community photos stay natural.
Exact prompts, source hashes, PNG masters and regeneration: `design/handstandfest-arte/2026-11-12-editorial/`.
This supersedes the previous no-new-engraving status. Not a procedural video filter or anatomy measurement.

**Gabriel batch (12 November 2026):** Nine supplied MOVs + eleven photos now share `acervo/catalogo.yaml`
(IDs `gabriel-img-*`; 201 image records total). Raw copies/proxies/contact sheets stay under
`local/festival/gabriel-2026-11-12/`. Import/export scripts: `festival_gabriel.py`, `festival_gabriel_publish.py`.
Four selected sources power `ig2/gabriel-pieces.tsx`: two exact-frame freeze/P&B/ochre Reels (IMG_3372 at
6 s and IMG_3377 at 10 s), natural IMG_7876 and a new transparent engraving from IMG_8751. Calendar days
2/7/17/21; stories reuse native posts rather than unrelated art. Prompts, hashes, render recipes and limits:
`design/handstandfest-arte/2026-11-12-gabriel/README.md`. Video brush masks retain the scene, not segmentation
or generated anatomical hatching. No source audio in exports, no automated Instagram posting.

## Instagram post-export refinement — 12 November 2026

Paulo requested larger bodies/media and mostly question-led openings. Day 2 now tests
`gabriel-transicoes-tela` (almost full frame, readable overlay, exact freeze without shrinking the video),
with the previous layout visible alongside it. `gabriel-gravura-story` is a dedicated larger 9:16 static.
Do not assume approval of all-full-screen layouts. Day 16 is the five-static-slide `ed-consistencia` carousel.
`production-plan.ts` powers the page's filming checklist and future topics; `PESQUISA-CAPTACAO.md` contains
Gabriel's filming brief and primary-source/Chrome research with dated, non-comparable HSF view counts.
Use #handstandlife for practice/community and #handstandfest for the event; community copy invites people
to help create/map training meetups and places, not a claim that a complete map exists. Story reposts are
selective and contextual; the 2–3-day follow-up is an editorial test, not a Meta rule (ESTRATEGIA.md).
`acervo/gravuras.json` is the separate reusable derived-art index (eight figures, two composites); raw
sources remain in catalogo.yaml. Reuse independent figures/paint and retain honest review/provenance states.

## Nature/pool media curation — 12 November 2026

Reviewed the two new Downloads folders and standalone pool video (24 files, 23 unique sources). `acervo/catalogo.yaml` adds eight videos and four images; a fifth photo is the higher-resolution original of existing `photo-thailand-2026-56`. `acervo/lotes/natureza-2026-11-12.md` records the shortlist, omissions and nine original-timeline cuts; its JSON is the ingestion/deduplication manifest. `scripts/festival_curated_media.py` preserves accepted originals and makes local SDR cuts, photo derivatives and a gallery. Prefer the two water presses, waterfall pike and eleven-person pool photo for future Instagram variety. These are prepared source assets, not newly published posts; audio remains unreviewed. Full sources/cuts stay out of Git, public-web derivatives require normal optimization.

## Nature/water Instagram pieces — 13 November 2026

The 12 November curation has now become nine actual Reels plus three photo Stories, visible at the top of
`/instagram/#natureza` (local route `/festival/instagram/`). Registry/copy/source timing: `ig2/natureza.json`;
shared preview/export components: `natureza-pieces.tsx`; workflow: `ig2/NATUREZA.md`. Near-full footage, exact
freeze, photographic P&B, ochre text highlight and large painted HF seal. Solo water press has lower text
to leave feet visible; indoor pike photo has the seal on the right. Selected pool/deck cuts and Gabriel transitions now use registered anatomical engraving over the intact colour still, with independent v07 ochre at 65%; see `design/handstandfest-arte/2026-11-13-freezes/README.md`. No music.
Web derivatives live in `public/festival/ig/natureza-v1/`; the initial export batch was stopped at Paulo’s request; review is page-only, and partial local exports predate engraving. Catalogue backlinks record actual composition use.

## Festival navigation and footer — 13 November 2026

The detailed three-day schedule now lives on `/festival/sobre/#grade`, after the event introduction tabs.
The home keeps `#grade` as a short link to that section, preserving existing anchors; level cards stay on the home.
Schedule data remains in `src/festival/home-content.ts`; the existing scoped tab handler serves both sets of tabs
on Sobre independently. Paulo removed the “um projeto Balance Atlas” footer link across festival pages.

## Persistent festival menu — 13 November 2026

Public pages share one fixed FestNav rendered by FestLayout: Início / O evento / Handstand, active page underlined.
Desktop also shows HF and the ticket CTA; mobile keeps only the three visible links, no hamburger.
The old header menu and scroll-triggered duplicate were removed; body padding and anchor offsets reserve space.
Study/editorial pages retain their existing stickyNav=false opt-out. The ticket footnote now links to Sobre
with Paulo's shorter copy, without repeating the batch progression.

## Instagram publication QA — 14 November 2026
Separate full-resolution covers now accompany all 63 active catalogue pieces (`public/festival/ig/covers-v1/manifest.json`;
PNG masters local). Calendar previews have approximate UI guides; exports keep them disabled. Fourteen exercise
previews have safer text/seal placement and no internal production note burned into the artwork; their page
still identifies Paulo's provisional demonstration. Editorial/biography support text is larger. Compare the
same nine posts before/after at `/instagram/#antes-depois`; recipe `scripts/festival_grid_comparison.mjs`.
This updates preview compositions and publishing assets, not actual Instagram posts or all previous MP4 exports.

## Review and pinned opening — 17 November 2026
`/instagram/recebidos/` now separates branded Remotion previews from source curation: three large frames, reversible crop simulation, explicit use/keep recommendations and exported local comments/zoom choices. Source masters stay untouched. `training-art-direction.ts` controls fixed per-cut framing and varied ochre/P&B/natural holds; chair exit has no added freeze. Calendar now starts with three proposed pinned briefs (18–20 November), then the interleaved agenda. See `docs/instagram/2026-11-17-pinned-opening.md`; briefs are pending production, not published or finished assets.
