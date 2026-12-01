# HandstandFest: current direction and next steps

Reviewed with Paulo on 14 November 2026. This is the current decision summary; dated studies are provenance, not competing defaults.

## Identity and composition

- One brand, HandstandFest. Ochre #cb8b34, light ochre #dfab5b, cream #f3eddf, deep green #123d33. Archivo display and Space Mono support; follow existing font tokens.
- Use the original connected HF and v07 brush paths. Approved social avatar: Gabriel's straight profile beside connected HF on ONE shared ochre brush. `/divulgacao/` is the public download kit.
- Photography/action dominates. Full or near-full video, legible body, hands and feet retained. No small media window beneath oversized copy as the default. Covers show a real action/exercise, including future authorized profiles.
- Larger HF seal on Reels, static Stories and standalone images. Carousel interior slides stay unsigned; final useful/informative slide can carry the signature. Ochre gesture is recurring, not duplicated on already painted artwork.
- Site: no random decorative bars/blocks over athletes and no paint behind teacher cards. Keep meaningful highlights. Current shared frame/CTA tokens take precedence over historic shape experiments.
- Generated anatomical engraving is selective, not ordinary grayscale: preserve real pose, inspect hands, clothes and silhouette. Keep person, paint, scene, logo and text independent. Approved variants: natural scenery + 65% intermediate ochre + engraved foreground; or engraved figure + ochre on deep green/cream.
- Video can freeze for a message and paint; retain source geometry. Text appears with/before its highlight. Whole-video procedural hatching is an experimental separate treatment, not the same as generated anatomy.
- Support copy generally 48–60px on a 1080px canvas; main titles commonly 72–90px, adjusted to fit. Small labels only secondary. These are HF design choices, NOT Meta numeric requirements. Shorten copy before shrinking it; check the whole motion and actual phone uploader crop.
- Avoid repeating the same straddle. Consult catalogues. André's rejected image and camera-facing Gabriel scorpion are excluded; prefer registered approved alternatives.

## Editorial direction

Community and useful practice, not a viral-content product. Alternate concrete technique, observation, teacher/person profiles, community and practical event information. Specific prompts ("Como está sua canoinha?") beat generic questions; not every headline needs a question.

Proposed start: Wednesday 18 November 2026. Roughly one post and a supporting Story per day when useful and ready, not a rigid quota. Use native reposts with context/question/link rather than producing a duplicate every day. Review after the first week. #handstandlife for practice/community; #handstandfest for the event. Mapping places/meetups is work in progress, never claim a completed map.

`/instagram/` is the editorial calendar and production/review library. `/instagram2/` is an alias. Preview and exported assets are not proof of publication. Paulo and Gabriel both record exercises, with one comparable angle and one complementary view each. Existing Paulo demos remain labelled previews until reviewed; they are not automatically discarded when Gabriel records. Avoid right/wrong person comparisons and fake continuous multicamera edits. Future teaching archive: “Handstand Life: Guia de Sobrevivência”. Famous-balancer spotlights are PAUSED by Paulo (14 November): exclude all four from the active calendar, library and current grid. Keep historical studies only. External accounts are research references, not media to reuse. Replacement slots cover compression, wrists, real attempts and local community.

## Event facts and pricing

16–18 April 2027, Trapézio Voador, São Paulo. 60 full three-day passes. Shared `LOTES` in `data.ts` feeds home, studies, FAQ and Remotion lot composition:

| Lot | Quantity | Base BRL | Sympla fee (10%) | Total BRL |
|---|---:|---:|---:|---:|
| 1 | 10 | 450 | 45 | 495 |
| 2 | 35 | 550 | 55 | 605 |
| 3 | 15 | 650 | 65 | 715 |

Approved by Paulo; external Sympla configuration is NOT verified by this code change. Sales are scheduled for 18 November; check the widget and organizer settings before announcing availability. Never auto-change external ticket settings from this document.

## Next steps in order

1. Launch consistency: confirm Sympla description, canonical URL, all three lots/fees/quantities and opening. Check purchase journey on Pixel and iPhone. Confirm teacher names/bios and final event logistics.
2. Lock only the first seven days: choose ready posts, interleave an exercise, community, Gabriel, venue/event and practice. Keep missing footage visible; defer unapproved spotlights.
3. Paulo + Gabriel filming batch: silent demonstrations, voiceover later. Prioritize hollow-body legs/upper body, scapular shrug/bear, belly-to-wall progression, one-foot release, controlled kick-up and safe star exit. Film full-body plus useful shoulder/hand close-ups. Technical review before instructional narration.
4. Publishing package: final MP4/PNG, separate action-led cover, caption, credits, Story plan and upload QA. Add music natively where chosen. Preview remains separate from final render and published status.
5. First-week review: useful conversations, questions and saves; refine topics and pacing. Build Handstand Life from reviewed lessons, not the whole experimental library.
6. Keep new visual tests isolated until chosen: stepped press engraving animation requested 14 November (ten poses, variable holds, camera accents, ONE quick independent ochre entrance/exit + zoom on a selected hold; technique approved, pool clip rejected as final source due to initial occlusion; next test ~12 semantically selected full-body poses). Paulo prefers the +30% zoom; register poses at hand contact and anchor the zoom there, avoiding artificial lateral drift and scale-reset jumps. This alignment correction is pending.

## Where to read or edit

- Brand history and decisions: `MARCA.md`; image layers/prompts/catalogue: `IMAGERY.md`, `acervo/gravuras.json`, `acervo/catalogo.yaml`.
- Instagram strategy: `ig2/ESTRATEGIA.md`; actual sequence: `ig2/editorial.ts`; filming list: `ig2/production-plan.ts` and `/instagram/gabriel/`.
- Rendering/composition: `ig2/README.md`; Meta source and HF typography judgement: `docs/instagram/2026-11-14-meta-typography.md`.
- Shared global playbooks: `~/.claude/skills/instagram-creation/SKILL.md` and `videos-remotion/SKILL.md`.
- Old initial configuration only: `docs/festival-direction-history.md`. Do not copy stale prices, old palette or placeholder URLs from it.

## Reference research — 14 November 2026

See `docs/instagram/2026-11-14-handstand-references.md` and the adjacent `2026-11-14-handstand-sample.json`: 20 non-pinned grid entries each from Darin, Miguel, Yuval and Handstand Vinyasa Brasil, plus exploratory hashtag/Shorts searches. Specific drills, visible progress and real community suggest owned-content hypotheses. Missing shares are unknown, not zero; Share counts do not identify DM forwards. No popularity claim across accounts and no automatic technique endorsement.

## Editorial order refinement — 14 November 2026

The explicit 35-day plan now opens with event invitation, wrists, training together, frog stand, Gabriel, lateral exit and nature. Week 2 introduces the wall before foot releases, interleaving venue, hollow body and real attempts. Week 3 adds compression; week 4 compares two filmed perspectives; week 5 revisits practice and collects real questions. See `ig2/editorial.ts`. Both participants use `instagram/gabriel/` (stable URL), with separate completion boxes; capture briefs live in `ig2/gabriel-filming.json`. New slots remain pending footage, not finished pieces.

## Cover review correction — 14 November 2026

The opening week uses distinct hero photos: invitation = Gabriel on sand (IMG_3377); Gabriel introduction = indoor profile (IMG_3372); landscape = Gabriel on rocks (IMG_7876). André photo-saopaulo-2024-98 remains excluded. When changing a composition, rebuild its actual thumbnail and downloadable cover, inspect both, and check neighbouring calendar items by source image, not only piece ID. The still-render script now creates a fresh bundle and content-hashed URLs to prevent stale generated assets/cache from surviving a source correction.

## Future training app — 16 November 2026

Prepare reusable exercise-library material while producing social drills: clean full takes, stable IDs, separate voiceover/graphics, person/angle/variation and technical review. Decision and verified pose-analysis reuse map: `docs/handstand-life/TRAINING-APP.md`. Existing Python extraction is reused; browser inference and HF skeleton/angle overlays are future work.

## Gabriel training intake — 17 November 2026
See `acervo/lotes/gabriel-training-2026-11-17.md`: 40 unique assets, eight clean clips and Remotion previews (including complementary angles), technical review pending. `/instagram/recebidos/` collects review notes. Keep original, clean demonstration and social render separate for Handstand Life. Paulo confirmed student/group media may be used in pieces on 17 November; technical/context review remains pending.

## Review and pinned opening — 17 November 2026
`/instagram/recebidos/` now separates branded Remotion previews from source curation: three large frames, reversible crop simulation, explicit use/keep recommendations and exported local comments/zoom choices. Source masters stay untouched. `training-art-direction.ts` controls fixed per-cut framing and varied ochre/P&B/natural holds; chair exit has no added freeze. Calendar now starts with three proposed pinned briefs (18–20 November), then the interleaved agenda. See `docs/instagram/2026-11-17-pinned-opening.md`; three dedicated compositions are now available for review (5-slide event carousel, 36-second practice Reel, 4-slide participation carousel), not published on Instagram. Controlled wall entry follows the trio; wrists is deferred beyond week one.

## Copy rule: no dashes (Paulo, 18 November 2026)

Festival copy (site, Instagram art, captions, Stories) uses **no em dash, en dash or hyphen as a separator**: Paulo finds
it reads as AI. Write full sentences with a verb, plain and concrete; he also rejected "mysterious" or over-condensed
verbless lines. Use "a" for ranges in running text (`QUANDO` is now "16 a 18 abr 2027"), commas, colons or parentheses.
Hyphenated words and the middle dot in labels stay. Still open: the schedule grid on Sobre keeps "9h — 9h45" time ranges.

## First seven posts (18 November 2026)

`/instagram/inicio/` (`ig2/FirstPosts.tsx`) shows the first seven calendar posts as they would go out: all slides or the
Reel, the Reel cover frame, the caption with a copy button and the Story idea. Paulo edited the texts in
the first review file (replaced by `docs/instagram/2026-11-18-primeiros-15-posts-textos.md`, now 15 posts); final captions live in `ig2/voice-copy.json`.
The three pinned posts use Paulo and Gabriel (stills from the 04/11 Trapézio Voador footage in
`public/festival/ig/abertura-v1/`), not retreat group photos from Thailand or Greece.

## Voice and vocabulary (18 November 2026)

`src/festival/VOZ.md` (pt-BR) is the copy guide: tone taken from Paulo's draft post "Handstand, jornadas e presença"
(his reference for how the event thinks and writes), writing rules, and Gabriel's vocabulary for entries
("entrada na parede para o handstand", "subida", "chute" for the L entry, "entrada afastada/straddle", "grupada/tuck").
Read it before writing any festival copy. Dany García is no longer a teacher (Paulo, 18/11/2026): the lineup is
Gabriel Agustin and Louisse Aldrigues. The teacher card on the home is now a 9:16 composition like the other posters
(the 4:5 one was cropped on phones and cut the first letters of the name).

## Opening review and instructional pointers — 18 November 2026
Opening Reel defines handstand first; the festival and Gabriel carousels use more concrete headlines. Post 10 is now wall distance (pending capture), distinct from the existing wall-entry post. Post 11 covers scapular movement in plank, not shoulder opening. Its complete source take precedes an explicitly labelled closer replay, a 2-second exact-frame pause with one ochre pointer, and resumed motion. The pointer identifies a visible region; it is not force direction, pose tracking or a measured angle. No generated anatomy for this technical demonstration. Clean masters remain unchanged.

## Approved explanatory Reel format — 30 November 2026
Paulo approved the venue Reel's alternating real scenes + concise explanation as a recurring option for locations, exercises and handstand shapes. Keep immediate context and action-led opening. For future examples, try ~1 extra second per scene when helpful; preserve real demonstration speed. Recipe and published reference: `ig2/README.md`, “Approved explanatory montage Reel”. Existing publication stays unchanged.

## Recurring subjects (Paulo, 1 December 2026)

Shapes and forms (straddle/afastado, tuck/grupado, estrela, diamante, reta, pike and others) are a recurring Instagram
subject: Paulo says the audience likes them, so plan them often, next to the exercise series. Several exercises still
wait for Paulo to record them (`ig2/capture-needs.json`). A shapes post may close with a question about the viewer's
practice ("Qual shape você está treinando?", `analysis/ShapesAsk.tsx`) instead of the standard sharing invitation;
carousels otherwise keep `ShareClose`. One engraved figure per shape lives in `public/festival/ig/arte/` and is indexed in
`acervo/gravuras.json`; add a figure per new shape from a real photo, never an invented pose.
