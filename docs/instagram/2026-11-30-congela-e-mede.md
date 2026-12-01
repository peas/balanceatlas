# "Congela e mede" (freeze and measure) — a Reel mechanism available to port

Recorded 30 November 2026 at Paulo's request. **Not implemented in this repository.** It lives in
`~/handstand` (private repo `peas/handstand`; until 1 December 2026 inside `~/paulo.com.br-render`) and was built for Paulo's own one-arm analysis. This note
exists so an agent working on HandstandFest knows it exists, what it does and what a port would take.

## Why it matters here

HandstandFest already has **Congela e pinta** (`src/festival/ig2/EngravedFreeze.tsx`): footage freezes and the
frame becomes an engraved figure with ochre paint. *Congela e mede* is the same gesture with a measurement on
top: the brush paints a clean figure of the frozen frame and the **measured angle** is drawn over it, then the
brush gives the footage back.

Paulo's instruction (30 November 2026): **sometimes it will be good to use this to vary the pattern we have.**
Read that as an occasional alternative, not a replacement and not a new default. It suits a piece whose point
is one visible, measurable thing in a handstand (a straddle closing, a shoulder line, a leg drifting) and
teaching posts between events. It does not suit atmosphere, venue, group or announcement pieces.

## What it does

1. Footage plays with the **measured skeleton** over the body (and the centre of mass, when relevant).
2. At a chosen instant the clip stops. Optionally an *impact frame*: short flash, speed lines, a small shake
   and a zoom that punches in and settles.
3. A **brush** sweeps the screen and paints the figure of that exact frame, registered on the body.
4. Lines, arcs and the **number** are drawn over the figure. With a "before" frame given, a dashed ghost of
   the earlier position stays and the number runs from the old value to the new one.
5. The brush can sweep back and the footage continues (`volta`), so one clip can stop twice: the shape to
   keep, then the shape after it broke.

## Where the code is (`~/handstand`)

| Piece | File | Role |
|---|---|---|
| Composition `reel-rotacao` | `src/rotacao/ReelRotacao.tsx` | The Reel. Each clip is a list of beats: `toca` (source interval, speed, zoom, joint to focus) and `pausa` (source second, figure, mark, `desde`, `volta`, `impacto`). `Trecho` plays a list; `Pincel`, `Marcas`, `Esqueleto`, `Titulo` are the parts. |
| Figures | `scripts/onearm/figura.py` + `scripts/onearm/receitas/*.json` | Takes the frames, crops them 2:3 around the body, asks Codex/ImageGen to redraw each as a figure in the same pose and framing, and draws measured overlays for still images. |
| Pose and series | `scripts/onearm/pose3d.py`, `rotacao.py` | MediaPipe heavy + RTMW-x fused, each on the frame as filmed and rotated 180 degrees; angles, centre of mass, phases. |
| Playbook | `docs/ANALISADOR.md` | Section "Congela e mede" (the Reel) and "Imagens de foco" (the stills). |

Three things make it work and are worth keeping in a port:

- **One geometry.** Video, skeleton and figure share the crop box of the recipe, so they land on the same
  pixels. The figure is generated from the cropped frame at the same aspect ratio.
- **The generator never writes a number.** Codex draws the figure with no text; code draws every line and
  value from the measured keypoints. A figure can be regenerated without changing a number, and
  `figura.py montar --ossos` overlays the measured skeleton to check that the figure sits on the pose.
- **Variable speed is frame choice** (`<Freeze frame={seconds * fps}>` around the video), not `playbackRate`.

## Pace (Paulo's correction, 30 November 2026)

The first cut was paced like an anime edit and he found it too fast. The rule now: footage at real speed or
slower, each figure held 2.5 to 3 seconds (time to read the title and the number), calm scene changes. Fast
cuts and the impact frame are a specific effect for the instant the shape breaks, or for the close. This
agrees with the pacing notes already in `src/festival/ig2/README.md`.

## What a port would take

- **Identity.** The original uses the dark analysis palette (ground `#0f1419`, mint, blue, amber) and a
  cream mannequin figure. HandstandFest would use ochre/cream/green and probably the engraved figure of
  `IMAGERY.md` in place of the mannequin. The brush here is a plain clip of polygon bands; the v07 ochre
  brush of this repository is the natural replacement.
- **Pose.** `scripts/handstand/pose.py` and `src/festival/analysis/` here give MediaPipe joints and internal
  angles. That is enough for shoulder, hip, knee, straddle and line tilts. The centre of mass, the phases and
  the side-view leg direction come from `rotacao.py`, which was not ported.
- **Figures.** One generated figure per frozen frame, reviewed by eye (hands, feet, hair, proportions),
  with source, timecode, prompt and file recorded as `acervo/gravuras.json` already does.
- **Language and people.** On-screen text follows this repository's voice guide. A measured angle on a
  coach's or a participant's body is a statement about that person: use it only with their agreement, and
  never present a generated figure as proof of alignment. Figures of third parties made in the original
  project (Miguel Sant'Ana, Yuval Ayalon) were for Paulo's private study and are not to be published.
- **Honesty of the number.** One camera gives angles in the image plane. Say which reference the angle uses
  (vertical, trunk, horizontal) and from how many attempts the claim comes.

## Status

Reference only. Nothing in the editorial calendar depends on it. Before building it here, confirm with
Paulo which piece would use it.

## HF candidate review — 30 November 2026

Editorial recommendation only, not a port or a change of schedule:

1. **First pilot: Gabriel, tuck to straight** (`gabriel-transicoes-tela`, original `gabriel-img-3372`). Already planned; catalogue confirms a single full-body profile-view performer repeatedly moving from tuck to straight, not a press entry. Current edit plays 0–6 s and holds the straight at 6 s. Proposed revision: show a complete transition, pause in tuck for ~3 s with ONE hip-angle arc, resume, then pause in straight for ~3 s with the same definition and optionally a dashed prior position. Hook: “O que muda do tuck à reta?”. Extract/review pose on the source before choosing timestamps or values. Existing straight engraving does not substitute for a new exact tuck-frame illustration; review both against source. No target angle or right/wrong score.
2. **Later: Paulo's ‘Parada não é imobilidade’**, source `paulo-20261125-parada-um-minuto`, already analysed. Compare two readable moments in the same hold and one metric. Do not turn detector jitter or 1–2 degrees into a physiological claim. Useful future piece, not a reason to reverse the decision to defer Paulo-led posts.
3. **Later planned press: `natureza-deck-pike-reta`**. Potential shoulder/hip comparison, conditional on a useful side view, full visible landmarks and reliable tracking. Do not mistake image-plane shoulder angle for scapular motion or a universal correct press.

Do not prioritize numbers for the next scapular-in-plank post: the present wrist–shoulder–hip angle does not measure scapular elevation/protraction. Its existing ochre pointer is more honest. Lateral exit is also better served by motion/path and an explanatory pause. Wall-distance comparison still needs its requested capture; the new effect cannot supply missing evidence.

## First HF preview implemented

On Paulo's request, `gabriel-congela-mede` now renders a 14s local preview with two source-frame illustrations and hip-angle overlays, 3.5s holds including paint transitions, original-speed motion and no camera pan. This is a limited HF pilot, not the full rotacao engine port. Source/provenance and straight-knee low-confidence limitation: `design/handstandfest-arte/2026-11-30-congela-mede/README.md`. No publication/schedule change. Technical approval pending.
