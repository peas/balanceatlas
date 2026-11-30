# Duo: freeze and observe

30 November 2026. Requested local preview, not an Instagram publication. Uses the side-by-side hall take already used on the site: `dupla-reta`, catalogue `pxl-20261104_183102030`, original interval 29.5–37.2s. Freeze at proxy 4s (original 33.5s). Proxy 540×960; fixed crop x30,y135,w480,h615. Generated transparent illustration keeps both people on this shared canvas; small contour/anatomical changes remain interpretive, not pixel-perfect evidence.

Composition `src/festival/analysis/DuoFreeze.tsx`, CLI ID `dupla-congela-observa`, 396frames/30fps (13.2s). Plays 4s, holds 5.5s, resumes original motion. First reveals approximate skeletons on the original photograph, then one paint wipe reveals the engraved duo and independent ochre stroke, then returns to footage. No degrees, rankings, ideal alignment or injury claims. No music/voiceover. No invented camera motion. The source ends before either performer exits.

Skeleton landmarks are manually traced approximate shoulder/elbow/wrist/hip/knee/ankle positions on the original photo, stored in the composition. They are illustrative, not a validated pose result. Existing automatic duo pose files were not reused blindly: the left-person output did not match the visible body. No measurements were computed from generated art. Caption/visible footer explicitly rejects correct/incorrect comparison. Technical/source alignment still subject to user review.

Master source/illustration/prompt beside this file; web figure `public/festival/ig/congela-mede/dupla.webp`. Local MP4: `local/festival/analysis/dupla-freeze/dupla-congela-observa-v1.mp4`. Rebuild shared render bundle with `python3 scripts/festival_ready_posts.py --list`, then render the composition with the Remotion CLI. Keep clean footage and drawing separate.

User-approved general rule: angles vary between people, shapes and attempts; explicitly communicate that they are not execution rules. Added to IMAGERY.md and VOZ.md, and to Gabriel preview source copy. Do not turn occasional freeze/analysis into the default for every post.

Visual QA: generated right figure shifts some contours relative to the source. Therefore skeleton fades OUT with the paint and stays only on the original photograph; it never falsely claims registration on the interpreted illustration. The two stages are deliberately sequential.
