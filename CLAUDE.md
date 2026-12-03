# Balance Atlas

Community-driven directory for the global handstand / hand balancing community.
**Site**: balanceatlas.com | **Repo**: github.com/balanceatlas/balanceatlas
**Language**: ALL in English — code, content, commit messages, branch names, PR descriptions, GitHub issue templates, CLAUDE.md, and memory files. No exceptions.

## Stack
- Astro 5.18 + Tailwind CSS v4 + Motion + Lenis
- Content: Markdown + YAML frontmatter (Astro Content Collections)
- Hosted on GitHub Pages
- Typography: Sora (headings) + DM Sans (body)
- Design: Photography-forward, coral/orange + navy + teal palette
- Plugin: `frontend-design@claude-code-plugins` — follow its anti-AI-slop rules

## Content Conventions
- Coaches: one `.md` per coach in `src/content/coaches/`, slug = filename
- Retreats: one `.md` per retreat in `src/content/retreats/`, filename pattern: `YYYY-location-coach.md`
- Photos: `public/images/retreats/<event-slug>/` (numbered 01.jpg, 02.jpg...)
- Videos: `public/videos/retreats/<event-slug>/` (numbered 01.mp4, 02.mp4...)
- Coach photos: `public/images/coaches/<coach-slug>.jpg`
- Venue photos: `public/images/retreats/<descriptive-name>.jpg`

## Media Hosting (Cloudflare R2)
- **Bucket**: `media-handstand` on Cloudflare R2
- **Public URL**: `https://media.balanceatlas.com` (custom domain on R2)
- **Credentials**: `.env` file (see `.env.example`), never committed
- `public/images/` and `public/videos/` are **gitignored** — media lives only on R2
- **`MEDIA_URL` pattern** (`src/config.ts`): prod builds use R2 public URL, dev uses `''` (empty, serves from local `public/`)
- Content `.md` files keep relative paths (e.g. `/images/retreats/...`) — templates add `MEDIA_URL` prefix at render time

### Scripts
- `scripts/upload_r2.py` — uploads `public/images/` + `public/videos/` to R2 (skips existing, `--force` to re-upload, `--dry-run`)
- `scripts/download_r2.py` — downloads all media from R2 to `public/` (for fresh clones, `--force` to re-download)
- `scripts/download_gphotos.py` — reusable Google Photos album downloader
- All require: `pip install boto3 python-dotenv`

### Workflow: Adding new media
1. Download locally: `python scripts/download_gphotos.py <album-url> public/images/retreats/<slug>/`
2. **Optimize before uploading** (MANDATORY):
   - Images: `cwebp -q 82 -m 6 input.jpg -o output.webp` (replace original with .webp)
   - Videos: `ffmpeg -i input.mp4 -c:v libx264 -preset slow -crf 23 -vf scale=-2:720 -c:a aac -b:a 128k -movflags +faststart output.mp4`
   - Short clips (≤30s): CRF 23. Longer videos: CRF 26.
3. Upload to R2: `python scripts/upload_r2.py`
4. Update content `.md` with relative paths — use `.webp` extension for images (no MEDIA_URL prefix in .md files)

### Media Optimization Rules — CRITICAL
- **ALWAYS optimize media before uploading to R2.** Never upload raw camera/phone files.
- Images: WebP format, quality 82, `cwebp -q 82 -m 6`
- Videos: H.264 720p, CRF 23-26, AAC 128k, `faststart` flag for streaming
- This is non-negotiable — raw video from phones can be 50 Mbps, web needs 2-4 Mbps

### Image Handling
- **Format**: WebP (.webp) — all images converted from JPEG/PNG
- **Manifests**: each event photo dir has a `manifest.json` with filenames, dimensions, sizes, and content hashes (md5) for dedup
- **Max items per event**: ~100 photos + videos combined (Paulo's preference)
- **Cache-Control**: `public, max-age=31536000, immutable` set on all R2 objects (upload script applies automatically)
- **TODO**: implement dedup check using manifest hashes when adding photos from new albums

## Sourcing Images for Retreats/Coaches
When a retreat or coach doesn't have photos, search in this order:
1. **Event registration page** — look for og:image meta tag or hero images
2. **Venue website** — look for location/facility photos
3. **Coach's personal website** — about page or portfolio
4. **Coach's Instagram** — profile picture (use WebFetch on instagram.com/username)
5. **YouTube thumbnails** — for video-based sources, use `https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg`
Always verify downloaded images are real (>5KB, not HTML redirects).

## Photo Selection Guidelines
- **Hero images**: prefer ACTION shots (handstands, movement, training) over scenery-only. Scenery is OK as fallback, but people doing handstands is always better.
- **Gallery balance**: mix action shots (handstands, training), social moments (group photos, meals), stretching/warmups, and scenery. Don't front-load stretching-only photos — lead with handstands.
- **Ordering**: when selecting gallery photos from a large album, don't just pick the first N photos sequentially. Scan the full album and curate a balanced mix.

## Design Reference
- Alun.com.br v2 home page patterns: ScrollReveal, full-bleed photos, dramatic typography, staggered reveals
- Details in `memory/alun-v2-design.md`

## Key Patterns
- Retreat detail pages: **showcase** layout (past + gallery) vs **simple** layout (upcoming)
- Bento grid for photo galleries
- Horizontal carousel with snap scrolling
- Scroll-triggered animations via Intersection Observer (`data-animate`)
- Video autoplay: `autoplay muted loop playsinline` for short clips (≤20s)

## Tone
- Community-driven, NOT salesy
- We're documenting and sharing, not pushing or selling
- Warm, inclusive language — "hand balancers" not "students/clients"

## Content Writing Rules — CRITICAL
- **NEVER write descriptions using LLM-generated text.** All descriptions of retreats, coaches, venues, etc. must be quotes or excerpts from real sources (official websites, event pages, social media bios).
- Always include a visible source link (small, in a corner or footer of the section) so the reader knows where the text came from.
- If no source text is available for a coach/retreat, leave the description empty or use a minimal factual stub (name, location, dates) — do NOT invent prose.

## Link Quality Rules — CRITICAL
- **ALWAYS verify links exist before using them.** Do not guess Instagram handles or URLs — verify with a real fetch/search.
- **Retreats**: the Source link should point to the MOST SPECIFIC page possible — the retreat/event page itself, not just the coach's Instagram. Priority: event registration page > event info page > venue event listing > coach website events page > coach Instagram. Only use Instagram as last resort.
- **Coaches**: the Source link should point to their official about/bio page when available, not a generic homepage.
- **Instagram handles**: verify the handle is correct (not a 404). When unsure, search for the person and confirm the exact handle.
- **Never assume** a handle follows a pattern (e.g., `firstname.lastname.topic`). Always verify.

## HandstandFest — current direction (14 November 2026)

Read [src/festival/CURRENT.md](src/festival/CURRENT.md) first for the current visual/editorial direction,
source-of-truth map and launch checklist. It supersedes older dated exploration notes below.
Festival visitor copy is pt-BR; code and agent documentation remain English. Balance Atlas keeps its own identity.
Official festival domain: https://handstandfest.com.br. Source routes/asset paths retain `/festival/`;
built HTML moves to `/hf/` for the Worker. Do not re-enable public festival HTML on balanceatlas.com.
The approved direction is ochre/cream/deep green, image-led layouts, connected HF and selective anatomical
engraving with independent paint. Home2 and old window/palette studies are history, not alternate defaults.
Canonical event/ticket facts: `src/festival/data.ts` (`FEST`, `VENDA`, `LOTES`, `SYMPLA`).
Three full passes: 450 + 45 / 550 + 55 / 650 + 65 BRL; quantities 10 / 35 / 15.
This records approved site pricing, not proof that Sympla's external lots are configured.
Famous-balancer “Em foco” posts are paused; research and observations: `docs/instagram/2026-11-14-handstand-references.md` (raw sample beside it). Use references for original lessons, not third-party media reuse.
Paulo and Gabriel both film the exercise briefs (comparable + complementary angles); `/instagram/gabriel/` keeps its URL and now tracks each person separately. Explicit 35-day order in `ig2/editorial.ts` leads with accessible supports and interleaves practice, people and event.
Older initial setup notes were moved to `docs/festival-direction-history.md` rather than deleted.

Dated history of how the festival pages and the Instagram plan got here (studies, alternative home, ochre experiment,
editorial calendar of 12 November, post-export refinements, nature pieces, navigation, publication QA) moved to
`docs/festival-direction-history.md` on 3 December 2026. Read it only when a task touches one of those decisions.

## Festival footage archive and Instagram (Nov 2026)
- **Raw footage never enters git.** It lives in `local/festival/` (gitignored): originals from the shared Drive folder
  "Videos" (52 clips, 4 GB, 05/11/2026), the 7 venue photos, proxies, contact sheets, pose, transcripts,
  `manifest.json` (fingerprints). Catalogue and contract, in pt-BR (same exception as the festival copy):
  `acervo/catalogo.yaml` + `acervo/README.md` (schema, `posicao` vocabulary, flow for new uploads).
- Flow for a new Drive upload: `scripts/festival_acervo.py sync` (read-only on Drive, skips by md5 or
  name + size + duration) → `scripts/festival_derivados.py` (540x960 SDR proxies, wavs, contact sheets) →
  `scripts/festival_analise.py tudo` (pose via `~/paulo.com.br-render/scripts/pose.py`, upside-down intervals,
  two-phone sync by audio, Whisper) → catalogue the new ids. All have `--help`.
- **Who is who** (inferred from speech and context, Paulo to confirm): Paulo = beard and glasses, black shorts, owns
  the Pixel (`pxl-*`); Gabriel = the iPhone (`img-31xx`), beige shorts, hair tied. A child appears in `img-3177`:
  always crop them out. The 18/10 clips show a group of other people: do not publish without asking.
- **Two cameras**: 7 real pairs on 04/11/2026 (`par:` in the catalogue). An iPhone clip trimmed in Photos keeps the
  creation date of the original recording, so wall-clock guesses were up to 70 s off: search wide (default 240 s),
  trust score ≥ 25, and check on frames. Paulo (05/11): on the long palm-tree take use only short cuts of figures
  already up, never the entries.
- `/festival/instagram2` (10/11/2026): alternative proposal in `src/festival/ig2/`, alias `/instagram2/`.
  Eleven pieces using the current green/yellow brush-circle identity: 7 reels, two static 5-slide carousels and two story sequences (3 + 2 frames).
  Continuous gallery requested by Paulo: all 11 pieces and 22 previews are listed, including every carousel/story frame.
  Players mount automatically near the viewport and pause offscreen; shared photo-look override and safe-zone guides. Existing instagram unchanged.
  Paulo found the first typography too small: main info now 40–48 px, headlines mostly 80–125 px at 1080; review at
  phone width. No added grain/music, text kept off bodies, dates from QUANDO. Details and checks in ig2/README.md.
  New cuts/stills from five additional catalogue sources in `ig/midia.json`; carousels are images/text only, frozen with no video controls.
  Publication authorized 10/11/2026 via GitHub Pages. MP4 export: `python scripts/festival_render.py futebol formas` (CLI pinned 4.0.534, shared compositions, local fonts and site tokens, files in gitignored local/festival/renders). First two exports sent to Paulo via Faisca on explicit request. Editorial research: KB `handstand-instagram-editorial-alem-evento.md` (24 ideas). Editable shot planning in `src/festival/ig2/PAUTAS.md` (archive candidates, new photos/videos, file/timecode fields). Football variant `futebol` reuses the reviewed mural crop; no new source.
  Global complementary playbooks: `~/.claude/skills/instagram-creation/SKILL.md` and `~/.claude/skills/videos-remotion/SKILL.md`.
- `/festival/instagram` (working page, not in the menu, noindex): ten pieces as live Remotion compositions, not
  rendered (palette still open, so they follow the palette switcher). Contract and specs: `src/festival/ig/PECAS.md`;
  kit `kit.tsx` (safe zones with a toggle, `Gancho`, `Legenda`, `Esqueleto`, `DuasCameras`, `Fecho`...), one file per
  piece `pNN-*.tsx`, titles and draft captions in `pecas.ts`, glue in `registro.ts`. Web media is cut by
  `scripts/festival_ig_midia.py` from `src/festival/ig/midia.json` into `public/festival/ig/` (committed, ~25 MB at
  crf 30: keep it lean, recuts bloat the history; move to R2 with the rest). `?montar=1` mounts every player.
  Format rules come from the Drive research `pesquisas/instagram-evento-formatos-playbook.md` (hook on frame 0,
  what/when/where before 8 s, nothing fixed for the whole video, no music in the render, 2nd carousel slide as a
  second cover). The venue section of the home plays piece 03 without its closing card.
- Paulo's review (05/11): pieces approved as a direction; open notes in `PECAS.md` ("Notes for the next pass"):
  some clips look blown out after the HDR tone-map, and some pieces should get a black-and-white or sepia look.
  He tried the vocabulary page and found the automatic `posicao` labels good enough: no need to push him to fill it.
- Footage caveat: on 04/11 the bodies are small in frame (8–35% of the height); crops beyond 2x are soft at 1080p.
  Next shoot: closer, phone at hip height, one take per figure.
- **Vocabulary page** (local only): `scripts/festival_vocabulario.py` serves `acervo/vocabulario.html` on
  http://localhost:4331, one card per catalogued scene with a position, looping and zoomed on the body. Paulo marks
  instants and names what he sees; it autosaves to `acervo/vocabulario.yaml` (`termos`, `marcacoes`). YAML is read
  and written through the system ruby (no PyYAML here). Once he has filled it in, replace the provisional `posicao`
  names in the catalogue with his terms.
- **Photo index (12/11/2026)**: `acervo/catalogo.yaml` now includes 190 image records (189 visually reviewed, one missing URL), with approximate `handstand`, person counts, shapes, full-body status and suggested uses. Consult `acervo/README.md` and `scripts/festival_image_index.py --help` before selecting exercise/Instagram images. Keep annotations in this existing YAML; no batch pose detection needed. Retreat videos and image cards on the vocabulary page remain to do.

## FAQ Page
- The site has a `/faq` page explaining the community, how to contribute, etc.
- Must include a question: "I'd like to remove a photo or my retreat/intensive, how do I do that?" → Answer: "Just send an email to paulo.silveira@gmail.com"
- Contact email for removals: paulo.silveira@gmail.com

## Approved image/video language and home handoff — 11 November 2026

Read `src/festival/IMAGERY.md`: Paulo approved BOTH the selective engraving over photographic scenery with intermediate ochre paint, and the engraved figure with a brush on deep green. This is a shared language for the official site, Instagram and selected video freezes that deliver a message. It complements existing photographic/community material and cream/ochre compositions. The scenery variant now uses **65% paint opacity**; that does not change every brush/logo opacity.

The earlier notes-only/no-regeneration request was superseded by explicit approval to put both applications on official pages. Published: scenery variant on `/festival/handstand/#pratica-em-qualquer-lugar`, green variant retained on `/festival/sobre/#practice-title`. `compose-hybrid.mjs 0.65 --publish` regenerates the scene's layered SVG/PNG master and public WebP. The current generative hybrid is not a pixel-identical original background; preserve original pixels plus a registered foreground when exactness is required. See the imagery guide for layers, asset paths, source limitations, editorial selection and freeze timing.

Paulo is merging the official homepage with his preferred parts of `/festival/home2/ocre/` in another agent. This round only integrates the already-approved art in existing official subpages and records the shared language; it does not perform that home merge. Retain optional independent paint, anatomical hatching rather than plain grayscale, low-clutter single-person imagery, authentic group photographs, fixed HF master and the existing autoplay/pause/reduced-motion behavior. New exact-frame engraving transitions remain to be validated.

## One Instagram page, named styles — 11 November 2026

One player per piece (`UNIT` in `catalog.tsx` joins the slides of a carousel or story sequence with `<Series>`; slide names are jump buttons) — Paulo found separate per-slide players hard to follow.
`/festival/instagram/` now lists every piece (the ten of `ig/` and the seventeen of `ig2/`) in one Studio gallery,
grouped by named style with filter chips (`#<style-id>` in the URL). `/festival/instagram2/` and `/instagram2/`
redirect there. Styles and the piece → style map live in `src/festival/ig2/catalog.tsx`: **Tela cheia** (`ig/`
p01–p10, full-bleed video with text strips), **Janela no papel** (ig2 default: cream canvas, text in its own
space, media in a window), **Gravura e mancha**, **Congela e pinta**, **Foto P&B com ocre**. The legacy style-map fallback is "Janela no papel"; new work must explicitly follow the approved full/near-full-frame direction instead. The treatment selector only affects ig2 pieces; `IgCard`
and the `.ig-*` CSS are unused but kept. Use these style names when talking to Paulo and Gabriel.
"handstandlife": ideas for use (community hashtag vs. event hashtag, section name for between-editions content)
were discussed on 11/11/2026; superseded by the approved #handstandlife practice/community use and future educational archive.

**Handstand analyzer: its home is `~/handstand`** (private repo `peas/handstand`, since 1 December 2026; before that it was part of `~/paulo.com.br-render`). That repo is Paulo's personal handstand lab: pose extraction (MediaPipe heavy + RTMW), one-arm metrics, the 3D rotation chain, measured teaching figures (`scripts/onearm/figura.py` + JSON recipes), the "congela e mede" reel and the pages at lab.paulo.com.br/handstand/. When the festival needs an analysis feature or technique, look there first: playbook `~/handstand/docs/ANALISADOR.md`, session log `docs/ANALISADOR-DIARIO.md`, map in its `CLAUDE.md`. What lives here (`scripts/handstand/`, `docs/handstand-life/ANALISADOR.md`) is a port made on 25 November 2026; port more by copying and adapting, do not import across repos. That repo is in Portuguese and holds Paulo's own training data and third-party reference figures for personal use: none of that is festival material, and nothing from it is published under the HandstandFest brand without Paulo's OK.

**Congela e mede** (30 November 2026): a variant built in `~/handstand` (see above), not here: the frozen frame becomes a figure and the measured angle is drawn over it. Paulo wants it available as an occasional way to vary the current pattern. What it is and what a port takes: `docs/instagram/2026-11-30-congela-e-mede.md`.


## Festival hidden on balanceatlas.com — 12 November 2026

Paulo asked for `balanceatlas.com/festival/` to be a 404: the festival answers only on handstandfest.com.br.
`npm run build` = `astro build && node scripts/festival_hide.mjs`, which moves every built festival HTML page from
`dist/festival/` to `dist/hf/` (assets stay in `dist/festival/`). The Worker reads pages from `/hf/` (falls back to
`/festival/` on 404). Source, links and `astro dev` still use `/festival/`; do not link to balanceatlas.com/festival
anywhere. The repo is public, so `/hf/` is unlisted, not secret. `/instagram2` on Balance Atlas redirects to the
festival domain. Home copy changed the same day (Gabriel's notes): intro heading and paragraph rewritten, the
"Quatro blocos por dia" paragraph and "Perto do metrô" removed. `FestPlayer` now plays only while on screen
(six players at once made old computers flicker). Friday's "Roda de abertura" (17h30–18h30) was removed from the schedule on Paulo's call (12/11/2026); Friday ends at 17h30. The adjustable engraving video filter lives at
`/festival/gravura-lab/` (another agent, commit 18cf134).

## Mobile media fallback — 12 November 2026

Paulo reported Agustin showing only ochre and lineup cards only green on Chrome/Pixel 10, while desktop worked.
These match the compositions' hidden entrance frame: `FestPlayer` skipped playback for reduced motion but still
rendered frame zero over the HTML image. Reduced motion now renders the real static photo; other players start
at visible frame 60 and have image posters for unplayed/buffering/error states. Media islands have real boxes,
and the observed player wrapper uses absolute inset rather than percentage height through display:contents.
Keep offscreen pause. Do not require autoplay for essential photographs to appear. Build and reduced-motion
render checks passed; confirmation on Paulo's physical Pixel remains pending.

## Instagram framing/signature approved — 12 November 2026

The full-video comparison is now approved for all existing/future Instagram footage. Use full or near-full framing without cropping bodies; keep geometry through freezes. HF seals are larger (220–230 px baseline); static Stories and standalone images get the seal too. Carousel interiors have **no logo**: only the informative final slide carries the larger signature. Ochre brush/highlight is the recurring cue unless the engraved figure's ochre disc already provides it. Internal archive/Balance Atlas labels stay out of exported artwork, but provenance/required credits remain in catalogues and captions. Canonical rules and limits: `src/festival/ig2/README.md`, `IMAGERY.md`, `MARCA.md`. This supersedes the test-only/full-frame-not-yet-approved note above. Site teacher decoration restrictions remain unchanged.

## Festival search indexing and sharing — 13 November 2026

Paulo explicitly enabled search indexing: the official home, Sobre, Handstand and Mundo are now index/follow.
This supersedes earlier “festival pages are noindex” instructions; the Balance Atlas site remains unchanged.
`FestMeta.astro` owns description, canonical, Open Graph, Twitter large cards and JSON-LD (WebSite/WebPage;
Event on the home with dates from FEST and confirmed venue; no ticket offers while Sympla is unpublished).
`FestLayout` supplies it automatically: public pages default to indexable; stickyNav=false study/editorial
pages default to noindex. Use explicit indexable when navigation and indexing differ. The standalone engraving
lab also uses FestMeta with noindex. Never strip noindex from experiments just to grow the sitemap.

Every future festival page must use FestLayout or FestMeta. Default social image is the approved straddle
engraving on cream/ochre, a versioned 1200x630 JPEG under public/festival/social/. Per-page ogImage/ogImageAlt
can override with another reviewed local 1200x630 JPEG. Page titles/descriptions remain specific. Regeneration:
`node scripts/festival_social_image.mjs` (bundled fonts, original engraving, v07 stroke/seal; no regenerated art).

After festival_hide, `scripts/festival_metadata.mjs` validates ALL non-redirect HTML (metadata, JSON-LD,
canonical, local image existence/dimensions/size). Build fails if a future page bypasses the contract.
It generates dist/festival/sitemap.xml from indexable pages only, plus robots.txt allowing crawling so
crawlers can read noindex on studies. Worker routes root /robots.txt and /sitemap.xml to those festival
assets, not the Balance Atlas root. Do not use blanket Disallow, which blocks social previews/noindex discovery.
Canonical and OG URLs always use handstandfest.com.br without /festival or /hf; assets retain /festival.
No invented lastmod, reviews, ratings, live ticket availability or organizer business identity.
References: https://ogp.me/ and Google Search Central indexing/Event structured-data documentation.


## Sympla live, sales scheduled — 13 November 2026

Public canonical event URL verified in the browser: https://www.sympla.com.br/evento/1-handstandfest-festival-de-parada-de-mao/3650651.
SYMPLA_NO_AR is now true, superseding draft/404 notes. The ticket widget still says “Não iniciado” and purchase
is disabled; keep the scheduled 18 November opening, do not label tickets as already on sale. Paulo confirmed
R$450 + R$45 fee for lot 1 after the live widget disagreed with the old R$490 copy. VENDA.preco/taxa are now
shared by home, ticker, FAQ, studies and Instagram closing/lot templates. JSON-LD has no active offer yet.
Sympla's event description itself still says R$490 and links the old balanceatlas.com/festival URL; that external
copy needs an organizer edit (not modified by this site deployment).

## Instagram editorial revision — 13 November 2026

Use `src/festival/ig2/EDITORIAL-REVISION-2026-11-13.md` and the source feedback
`docs/instagram/2026-11-13-user-review.md` for this revision. Concrete observations and named
skills beat generic questions; do not force every headline into question form. Interleave practice,
exercises, community and event posts. The weekly calendar is a proposal, not an automatic queue.
Public teacher name: Gabriel Agustin. The festival idea came from him after an Argentina experience;
shared biography lives in `home-content.ts`. All confirmed teachers use the same grid, no guest tier.
The camera-facing scorpion engraving is rejected for reuse. Prefer the straight-profile derivative
registered in `acervo/gravuras.json`; preserve the registered freeze canvas and independent paint layer.
English movement terms may receive a restrained ochre highlight, not mandatory italics. Famous-balancer
spotlights are independent references, without HF endorsement/guest implications or imported unapproved footage.
`/instagram/gabriel/` is the filming brief: silent demonstrations, voiceover later; reference samples retain
Paulo's original audio and have editorial labels, not claimed literal subtitles. The future educational archive
is “Handstand Life: Guia de Sobrevivência”. Keep pending lessons visibly pending until filmed and reviewed.

## Image-led covers and provisional exercises — 14 November 2026

Start the proposed Instagram cycle on Wednesday 18 November 2026 (new date preference storage key;
old browser defaults must not silently retain 13 November). Images of actual handstand/exercise dominate
covers; tiny photos beneath large text and text-only athlete covers are rejected. Scale or replace the photo,
preserve relevant hands/feet, and put readable copy over a restrained gradient. Text-only closing slides remain valid.
Avatar option 02 is preferred, but MUST use the original connected HF path, never separate reconstructed letters.
Paulo's 14 exercise samples now have explicitly provisional Remotion previews: complete sample, mild tonal
correction, ochre titles, then exact-frame freeze. They are not Gabriel footage or final validated lessons.
See `exercise-preview-pieces.tsx`; filming briefs remain outstanding until Gabriel refilms/reviews them.

## Divulgação kit — 14 November 2026
`/divulgacao/` is the compact, shareable single-page brand kit (not in the public nav, noindex):
chosen avatar, official SVG/PNG logos, sample applications, typography/colors, canonical engraving
and layered-paint prompts, and copyable event invitations. Paulo confirmed avatar option 02 with
Gabriel and the connected HF on ONE shared ochre brush; outside-brush option 05 is only an unselected study.
Public downloads live in `public/festival/divulgacao/`; master study remains in `design/instagram-profile-2026-11-14/`.

## YouTube channel — 14 November 2026
Paulo asked for the channel: **Handstand Fest**, https://www.youtube.com/@handstandfest (channel id `UC6wCJz01qLvkyFsWfsMEbvA`),
a Brand Account managed by Paulo's Google account. Picture = `public/festival/divulgacao/avatar-hf.png`; banner source and
render recipe in `design/youtube-channel-2026-11-14/` (`node shot.mjs`, 2560x1440, text inside the 1546x423 safe area).
Description from the site copy, one link (handstandfest.com.br). No videos yet. Plan (Drive `pesquisas/handstandfest-youtube-shorts.md`):
only the exercise series goes to Shorts, same Remotion MP4, search-style titles. Gabriel is not a manager yet (needs his Google email).

Publication comparison (14 November 2026): `docs/instagram/2026-11-14-nordestenerd-publication-lessons.md`
records NN's real crop/cover incidents and adaptations for HF. Use separate action-led covers and verify
portrait crops in the actual uploader. Don't inherit NN duration/reach/loudness claims as platform rules.

## WhatsApp channel — 14 November 2026
Paulo asked for the announcements channel: **HandstandFest**, public WhatsApp Channel created from his own WhatsApp,
https://whatsapp.com/channel/0029Vb9UELMI1rcb0UX16B3N (same avatar; description: event, community and "Handstand Life:
Guia de Sobrevivência"). Not linked on the site or anywhere yet; Gabriel is not an admin yet. The buyers-only Community
recommended in Drive `pesquisas/handstandfest-whatsapp-comunidade.md` is not created.

## Handstand Life training library (16 November 2026)

While producing drills, retain clean full demonstrations and separate narration/graphics for a future training app. Stable exercise IDs link to the media catalogue; record variation, person, angle, source timing and Gabriel review. See `docs/handstand-life/TRAINING-APP.md` for the reuse map and proposed record contract. HF already invokes paulo.com.br-render pose extraction; its angle/skeleton overlays and specialized alignment analysis remain in the source project, not yet integrated into HF. No batch analysis or app launch implied.

## Assisted Instagram posting — 18 November 2026
`social/post.mjs` (adapted from `~/nordestenerd/social/postar.mjs`) publishes the due entry of `social/queue.yaml` on
@handstandfest through a separate Playwright Chromium whose logged-in profile lives in `social/.ig-profile/` (gitignored;
the repo is public, never commit it). Paulo logs in himself (`node post.mjs --login`); `--whoami` checks the session,
`--test-only` goes through upload/crop/cover/caption and stops before Share. One post per run, feed and Reels only;
Stories go from the phone or Meta Business Suite. The queue starts empty: add an entry only when its files are exported
and Paulo approved that specific post; publishing always needs his go-ahead. `npm install` inside `social/`.

## Voice pass, review of the first 15 and narration queue — 18 November 2026
Read `src/festival/VOZ.md` (pt-BR) before writing any festival copy: tone from Paulo's draft post, writing rules (full
sentences with a verb, no dashes) and Gabriel's vocabulary. Final hooks and captions of the 37 planned posts live in
`src/festival/ig2/voice-copy.json`, keyed by post title and merged in `editorial.ts`; exercise captions carry simple
technical statements still pending Gabriel's review. Paulo reviews the first 15 himself:
`docs/instagram/2026-11-18-primeiros-15-posts-textos.md` (generated from the code; after his edits the code is the source
again) and `/instagram/inicio/` shows those 15 with covers and captions. Post 4 is "Entrada na parede para o handstand":
art "A ENTRADA NA PAREDE!", freeze note and caption use Paulo's cue about hips over shoulders and hands.
Paulo will narrate the exercise Reels: queue, his script for post 4 and recording convention in
`docs/instagram/2026-11-18-narracao.md` (audio in `local/festival/narracao/<piece>.m4a`, never in git). The compositions
do not play narration yet. Dany García is no longer a teacher; lineup is Gabriel Agustin and Louisse Aldrigues.

## Community profiles and paradistas — 19 November 2026

`docs/instagram/2026-11-19-comunidade-divulgacao.md` records 30 Brazilian/community profiles followed by @handstandfest at Paulo's request, and his future idea of about seven personalized outreach messages per day. No DMs sent or scheduled; future sending remains a separate task. Keep contact history and do not imply partnerships.

`/paradistas/` (local `/festival/paradistas/`) is an editorial directory of 12 handstand artists/teachers and complementary references, split Brazil/world. Paulo requested it unlisted: no inbound navigation or editorial link, noindex and excluded from sitemap. Profile portraits requested by Paulo are stored in `public/festival/paradistas/`, with source links in `sources.json`; do not repurpose them for promotional pieces or endorsements. Data: `src/festival/paradistas.ts`; profile bios/handles verified in logged-in Instagram 19 November. No ranking or festival guest claim. This authorizes this linked directory, not the previously deferred Instagram spotlight series or reuse of their footage/portraits. Yuri's correct Instagram handle is `yuri_marmerstein`, corrected in the coach catalogue too.

## Louisse Aldrigues material — 20 November 2026
Gabriel forwarded her biography, four studio photos and four training videos (WhatsApp copies). Batch note:
`acervo/lotes/louisse-2026-11-20.md`; originals in `local/festival/louisse-2026-11-20/` (never in git), records
`louisse-20261120-*` in `acervo/catalogo.yaml`. The home card now uses her ochre studio photo, her biography edited for
length (`LOUISSE_BIO`, full text in `LOUISSE_BIO_FULL` in `home-content.ts`) and a three-photo strip
(`public/festival/professores/`). Before any Reel about her: ask for original video files (the copies are 478x850) and
the photographer's credit. No Instagram piece about her exists yet.

## Ready-to-post Instagram files — 20 November 2026
`/instagram/prontos/` lists the next calendar posts as final files for the Instagram app: 1080x1440 JPEG per carousel
slide, 1080x1920 silent H.264 MP4 per Reel plus a separate cover JPEG, each with its caption (copy button), Story idea
and pending checks. Batch definition: `src/festival/ig2/ready-posts.json`; export: `python scripts/festival_ready_posts.py`
(`--only N`, `--list`; output in `local/festival/prontos/<batch>/`). The files are hosted as assets of the GitHub release
`instagram-prontos-2026-11-20` (not in git history; `gh release upload <tag> <files> --clobber` to replace), and small
WebP thumbnails are committed in `public/festival/ig/prontos/<batch>/`. Rendered files are snapshots: after a text or art
change, re-export and re-upload that post. Post 10 has no footage, so the batch holds posts 1–9 and 11. Source clips are
720p or 540p upscaled to 1080; sapinho is Paulo's provisional recording. Nothing is published to Instagram by this.

## Standalone Instagram context and sharing close — 24 November 2026
Read the new section in `src/festival/VOZ.md`: write each post for first-time viewers, lead with concrete
practice before event confirmation when useful, explain what HandstandFest is. New carousels end with a
topic-specific sharing invitation, paper-plane illustration and HF signature (`ig2/kit.tsx: ShareClose`).
Louisse revision 2 uses six slides; see `docs/instagram/2026-11-25-louisse-confirmada.md`. This is editorial
direction, not an algorithm guarantee. Preparing renders does not authorize publishing to Instagram.

### Instagram future agenda (25 November 2026)
See `docs/instagram/2026-11-25-standalone-posts.md` for the applied newcomer-first copy review and Story receipt. `/instagram/` is the future-only working agenda; six verified publications are in its separate history. Update composition text, captions and generated review/cover thumbnails together. Rendered previews are not technical/publication approval.

Instagram agenda correction (25 November): `ig2/publication-history.ts` separates verified publications and reuse holds. Audit source-media IDs across compositions and carousel interiors, not just piece IDs. Avoid near-term repetition of the Thailand group photo used on 24/11. Reuse of photos/videos is approved after about one month, particularly inside carousels with a different cover; this is spacing guidance, not permanent retirement or automatic reposting. Upcoming blocks are not the original launch week; show publication history clearly. See the correction in `docs/instagram/2026-11-25-standalone-posts.md`.

### Handstand analyzer port (25 November 2026)
Reusable MediaPipe extractor and Remotion skeleton/angle layer now live in HF: `scripts/handstand/`, `src/festival/analysis/`. Read `docs/handstand-life/ANALISADOR.md` for provenance, commands, geometry, confidence and limitations. First study/catalogue ID: `paulo-20261125-parada-um-minuto` (59.6 s, side view, straight/palito with variations; user also labels pike). Original, SDR proxy, raw landmarks and render remain in `local/festival/analysis/paulo-20261125/`. Future editorial theme: small adjustments during a hold, without equating detector noise or every deviation with an error. No automatic correctness score or Instagram publication.

### Next seven Instagram slots (26 November 2026)
Six compositions exported and linked from `/instagram/` and `/instagram/prontos/`; slot 4, two wall distances, explicitly remains pending filming by Paulo's choice. See `docs/instagram/2026-11-26-production.md`. Current batch: `ig2/production-2026-11-26.json`; exporter supports `--manifest`. `capture-needs.json` separates new capture from complementary footage, editing and copy dependencies; dates derive from the calendar start. Exercises retain Gabriel technical review and silent exports. New `ed-tentativas` uses actual IMG_3483 frames, no fabricated progression. Nothing posted to Instagram by this production task.

### Gabriel introduction published (27 November 2026)
Paulo authorized the next post. Published the four-image `agustin-apresentacao` carousel, original portrait crop, no music: https://www.instagram.com/p/DgP6taYJbhN/. Receipt in `social/queue.yaml`; publication history excludes it from future slots. Next proposed day is 28 November; wall-distance comparison remains pending filming.

### Isolated Instagram session — 2 December 2026
Always publish through the dedicated browser profile `social/.ig-profile/`, never Paulo's everyday Chrome session. Paulo explicitly requested the separate browser with its saved login. Verify the active account is @handstandfest before upload and again before Share; a stale composer label is insufficient. A 2 December attempt displayed handstandfest but posted to peas_progressions after the shared session changed; Paulo deleted that accidental post. Record success only after confirming the live post belongs to handstandfest.
