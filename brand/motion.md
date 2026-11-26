# Motion rules

Snappy eases, overshoot on pops, holds before reveals, nothing floaty. Limited animation reads as polished when poses are strong and holds are deliberate: one moving part on a held pose looks intentional.

## Frame table (30 fps)
| Action | Frames | Notes |
| --- | --- | --- |
| Anticipation | 3-6 | move opposite before every pose change; the tie-adjust is Mr. Sure's built-in anticipation |
| Overshoot and settle | 6-10 | |
| Squash on impact | 2-3 | stamp hit, landing; keep volume: scaleX = 1/scaleY |
| Stretch | 2-4 | |
| Smear | 1 | stretched duplicate on whip moves (point, head turn) |
| Pose hold | 8-12 | before the next move |
| Blink | 4 | every 0.6-2.3 s (seeded, `blinkV2`) plus one on every expression swap |
| Secondary lag | 3-5 | Proof's tail, Mr. Sure's curl follow the body |

## Spring presets (Remotion defaults: mass 1, damping 10, stiffness 100 = bouncy)
| Preset | damping | stiffness | mass | Use |
| --- | --- | --- | --- | --- |
| pop | 12 | 200 | 0.6 | captions, props popping in |
| snap | 20 | 300 | 0.5 | pose changes |
| settle | 200 | 100 | 1 | camera (no bounce) |
| jiggle | 6 | 150 | 1 | tail, curl |
Set `durationInFrames` when timing must be exact.

## Camera (cheap ways to change the picture without a new shot)
Look v2.1 (default from 2026-11-27, Sketch #008; code `remotion/src/lib/look.tsx`, details docs/production-playbook.md 1d):
- Moves are smootherstep glides of 18-40 frames. Every hold creeps in slowly (`creep`, ~0.12-0.35 %/frame). No 4-6 frame snap punch-ins: at most ONE snap zoom per reel (films: per act), on the biggest beat.
- Impact = `kick`: a 7-frame offset that flips sign every frame and decays (replaces the old 12-16 px stamp shake). No hand-held drift/float.
- Parallax: `layerXf` depth factors sky 0.2-0.3, back wall 0.6, mid props 0.7, characters 1, foreground 1.3-1.6, plus a slow lateral truck (~0.5 px/frame).
- Whip pan: `whipAt`, ONE continuous pan across both scenes over ~10 frames with horizontal blur; never slide a scene off (it exposes black).
- Light: `Lit` (key colour on one side, violet/blue shade on the other, gradient-blob cast shadow on a wall or chair, never the sky) + `Atmosphere` (light pools, coloured vignette) + grade. Light can tell the story (a room cooling with each rejection).
- Depth: blur ONLY the far background (9 px) and near foreground props (14 px). Mid props, joke props, signs and characters stay sharp.
- Every set gets one blurred foreground prop (plant, lamp, fairy lights) and a Paper texture.
- Foreground props never cover the story (creator, 2026-11-27): small, tucked into a lower corner, wide shots only; a
  push-in carries them OUT of frame (scale about the frame centre), never across a face, sign, banner or joke prop.
- Subtle cast shadows: a soft body+head blob on the wall behind each character (~0.17 opacity, cut at the floor line,
  never on sky) plus a floor contact shadow. Reference: remotion/src/films/F01/anim/look.tsx.

## Visual cadence
- Setup beats: some visual change (cut, punch-in, pose change, graphic pop) every 45-90 frames (1.5-3 s).
- Do not exceed about 0.8 changes per second on average: in a 2026 experiment, medium cut rates beat low ones for completion and rewatch, and the gain eroded at high rates (Dost & Huang 2026, talking-head TikToks; see docs/research-2026-11.md).
- No shot stays still longer than 2.5 s except a marked punchline hold.

## Breathing room
The fast-pacing rule covers setup beats, not punchlines.
- No pause BEFORE the punchline: deliver it at speed (recorded joke performances show no pre-punchline pause; Attardo & Pickering 2011). The room comes after.
- After the reveal, hold the punchline image 30-45 frames (1-1.5 s) with no new caption and no cut.
- After Mr. Sure's caught-out reaction, hold 15-20 frames before the next beat.
- One joke per beat.
- Never put a caption or a sound effect over the punchline itself. Sound lands before the hold or after it.
- Mark each joke in beats.json with `"type": "punchline"` (and `holdFrames`). A marked hold is protected: do not trim it to save time.
- Post-joke budget: punchline hold ~1.2 s + caught-out ~0.6 s + Proof ~2 s. No separate end card: the case number and three-word tease sit on the folder during Proof's reaction, and the last frame loops back into the opening desk shot.
