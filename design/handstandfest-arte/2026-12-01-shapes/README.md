# Shape figures for the "which shape are you training?" closing — 1 December 2026

Paulo asked for today's shapes Reel to end by asking which shape the viewer is training, with one engraved figure per
shape, generated through the Codex CLI with the saved anatomical-hatching prompt.

Existing figures reused: straddle (`gravura-straddle-montanha`) and tuck (`gravura-gabriel-mede-tuck-20261130`).
New figures, one Codex run each (`codex exec -C <repo> -s workspace-write -i <source> -o <reply> "<prompt>"`, built-in ImageGen):

| Shape | Source | Prompt | Master | Web |
|---|---|---|---|---|
| diamante | `photo-saopaulo-2024-82` (`diamante-source.png`) | `diamante-prompt.txt` | `diamante.png` (1024x1536, alpha) | `public/festival/ig/arte/shapes-v1/diamante.webp` |
| estrela | still `ig2-estrela-aberta.webp` from `img-2381`, left person cropped (`estrela-source.png`) | `estrela-prompt.txt` | `estrela.png` (868x1811, alpha) | `public/festival/ig/arte/shapes-v1/estrela.webp` |

Prompts are the 12 November editorial template with a new source description. Checked by eye against the sources:
hands with fingers, feet, joint angles and proportions match; the diamond keeps the forearm tattoo and the watch.
Generated illustration, not a measurement. The diamond source is a 2024 São Paulo retreat participant, not Paulo or Gabriel.
"Estrela" and "diamante" are Paulo's names for these shapes; Gabriel has not reviewed them yet.
Component: `src/festival/analysis/ShapesAsk.tsx` (figure, independent 65% ochre brush and label per shape).
