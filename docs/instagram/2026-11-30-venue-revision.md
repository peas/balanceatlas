# Venue Reel and mural still, 30 November 2026

`lugar` is now 32 seconds: facade 5.8 s, glass room 5.6 s, Paulo/Gabriel practice 5 s, stage 5.6 s, mural practice 5 s, exact-frame photographic monochrome hold 5 s with ochre date stroke. Opening subtitle: “Festival de parada de mãos”. Room footage plays at 0.70× to extend the existing environment-only cuts; practice stays real-time. No music or voiceover. Not published to Instagram.

Mural source: `local/festival/originais/videos-do-trapezio-voador/IMG_3173.mov`, 38–43 s. New web clip and exact endpoint still: `public/festival/ig/venue-mural-dupla.mp4`, `venue-mural-freeze.jpg`. Practice indoors uses existing `dupla-reta`, from PXL_20261104_183102030 (29.5–37.2 s). Review source recordings before making technical claims.

Requested still: 43 s has Paulo's diagonally extended arm and fingertip support, Gabriel in scorpion looking toward camera. Original extracted crop and edited PNG are in `local/festival/revisao-local-2026-11-30/`. Built-in imagegen removed background woman and black bin, with conservative enhancement; generated detail is not original camera detail. Prompt constraints: preserve both poses, hands, fingertips, proportions, mural and framing; remove only woman and bin. This photo is separate from the untouched footage/exact freeze in the Reel.

Export: `python3 scripts/festival_ready_posts.py --manifest src/festival/ig2/production-2026-11-26.json --only 6`. Local output `local/festival/prontos/2026-11-26/06-trapezio-voador.mp4` supersedes the old 14.5 s render. Review copy also at `local/festival/revisao-local-2026-11-30/onde-sera-handstandfest-v2.mp4`. Existing release download is not replaced by local export alone.

## Follow-up approved
Open directly on Paulo and Gabriel practicing, with “ONDE SERÁ O HANDSTAND FEST?” and the explanatory subtitle below. The facade answers the question next. The retouched 43 s still is now a reusable catalogue asset `paulo-gabriel-mural-limpo-20261130`; master under `design/fotos/`, web derivative under `public/festival/ig/fotos/`. Do not confuse its generative retouching with the unedited footage.

## Publishing revision
Paulo requested immediate location context and authorized publishing. Opening now says “Butantã · São Paulo” below the event definition. Separate `lugar-capa` composition uses the approved retouched mural photograph. Publication package: `local/festival/publicacao/2026-11-30-trapezio/`. Cover exported at 1080×1920; connected HF SVG composited at (805,1640), 190px, after the one-frame still omitted the animated seal. Cover composition duration corrected to allow its freeze frame.

Music: existing licensed Hip Latin Jazz Groove, Alejandro Magaña (A. M.), Mixkit 112, source from 8s, -18 LUFS target, 0.4s/2.5s fades, AAC 192k. Silent master retained. Caption includes location, dates, event definition, invitation and music credit. Publication status/receipt belongs in `social/queue.yaml`. Fixed indentation of the existing Gabriel receipt so YAML reads all prior posts without losing its receipt.

Published and verified: https://www.instagram.com/handstandfest/reel/DgXYJlgqtd5/ . Native Chrome uploader used after the legacy script could not find the renamed Post control.
