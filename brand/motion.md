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
| Blink | 4-6 | every 2-5 s at random (seeded) |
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
- Punch-in on the reveal: scale 1.0 -> 1.15-1.25 over 4-6 frames, snap spring.
- Whip pan desk <-> screen wall: 6-8 frames, motion blur on those frames only (`CameraMotionBlur` costs up to ~N samples x render time; never wrap the whole reel).
- Parallax: three planes (wall, desk, foreground props) at 0.3x / 0.6x / 1.0x of a slow 20-40 px drift.
- Stamp shake: 12-16 px decaying offset over 6-8 frames, on the thud.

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
