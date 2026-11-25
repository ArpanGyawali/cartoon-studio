# F01 animation brief (stage 7), shared by every act builder

Repo: /data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel. The creator approved the script (films/F01-mona-lisa/script-v1.3.md), the storyboard and the voices, and asked us to run straight through animation without stopping for review. So there is no creator gate here: quality is on us.

## Read first
- CLAUDE.md
- .claude/skills/film/production.md
- films/F01-mona-lisa/sets.md, especially the creator's BINDING visual direction: smooth and easy to watch; funny characters with accurate features; simple, good backgrounds; faces big.
- films/F01-mona-lisa/storyboard/STORYBOARD.md and PLAN.md, for the SB frames per row. The remaining weak frames (SB20, SB26, SB38, SB29 coffee pot) must be fixed during animation.
- films/F01-mona-lisa/ROUGHCUT.md: the weakest minutes and the borrowed stills that now need their own shots.
- remotion/src/films/F01/anim/ActTemplate.tsx: THE pattern and the quality bar (rows 3-6).
- The anim API: clock.tsx, Performer.tsx, Shot.tsx, stagecraft.tsx, ik.ts, face.ts, and remotion/src/rigs/moves/.
- remotion/src/films/F01/roughcut/: timing.ts is the single timing source; framing.ts has the rough-cut camera views per row, a good starting point; sfx.ts.
- The cast in remotion/src/films/F01/cast/, the props, and the sets in remotion/src/sets/f01/. The storyboard scenes are in remotion/src/films/F01/sb/act*.tsx: reuse their stage layouts.

## What "done" means for each row
- A real animated scene. No still holds longer than about 1.5 s without some motion: a camera move, a blink, a reaction, breathing.
- Every on-screen speaker lip-syncs (Performer speaker=…). Brow anticipation comes before takes. Every punchline gets a punchlineHold of 30-45 frames.
- The script's visual gags (the ★ in its Visual column) are performed, not just shown. Visual-only laughs must land on mute.
- Faces stay big. Wides are for geography and gags only, held for no more than a beat.
- Smooth: eased moves, no jitter, no popping parts. Keep one focal point per shot.
- Captions come from <Film> and keep the bottom caption band clear: no key prop or small text behind it.
- Use the rough cut's SFX for the act's rows (the Film rows prop) and add cues where the animation needs them, from licensed files logged in brand/sound-credits.md only. There is no music yet; it comes at stage 8.
- Narrator asides tagged "(button)" in the script land on a reaction shot: hold or punch in on the face the aside comments on.

## Ownership (agents run in parallel; avoid collisions)
- **Files you own:** your own act file(s) in remotion/src/films/F01/acts/ (replace the stub body and keep its exports and names), anything under remotion/src/films/F01/acts/<yourAct>/, and your own render script remotion/scripts/render-f01-<act>.sh.
- **Shared files** (anim/, rigs/moves/, cast/, props.tsx, sets/f01/, sb/, roughcut/, Root.tsx, kit.tsx): do NOT edit them. If you need a new prop, set variant, pose or move, build it in your acts/<yourAct>/ folder, by wrapping or composing the shared ones. If a shared file has a real bug, work around it locally and report it.
- Never edit the voice files, timing.ts, the script, episodes/ or other acts' files.

## Rendering
- Slurm only: remotion/scripts/slurm.sh. Copy the pattern of scripts/render-f01-anim-demo.sh.
- The QOS allows about 3 running jobs for the whole account and four other act builders share it, so run one job at a time and keep it short.
- Iterate on drafts (crf 26, or still frames with `npx remotion still`), then do one final render: renders/f01/anim/<act>-v1.mp4 at crf 18 with AAC.
- Scratch goes to /data/gpfs/projects/punim0406/std/cart/f01_anim_<act>/. punim0401 is about 97% full.
- Typecheck with `npx tsc --noEmit` via Slurm before the final render.

## Self-review before reporting
- Grab frames at every row start, on every punchline and every 3 s.
- Read the images yourself. Check: the right scene for the line, faces big, lip sync visible, nothing broken or clipped, captions readable and not covering the action, gags readable.
- Fix and re-render.

## Report (concise)
- the final render path and length
- for each row: what was animated and the gag
- what you checked in the grabs
- anything that is still weak
- workarounds for shared-file bugs
- files created

## Captions update (creator, 2026-11-24): characters and narrator must look different
- The narrator keeps the lower-band pill.
- Character lines are comic speech BUBBLES in a funkier style, placed near the speaker. Another agent is building them in the shared code (do not build your own). Film gets a new prop: `bubbles={{ [lineId]: { x, y, tail?: "left"|"right"|"down"|"up"|"none", maxW? } }}`, in final-frame 1920x1080 screen coordinates (the bubble's centre), one entry per character line. A line with no entry falls back to top-centre.
- Your job: for every character line in your act, choose where the bubble sits: next to the speaker's head, on the empty side, above or beside, never over a face, a key prop, the gag or the bottom band. The tail points at the mouth. Compose shots with that space in mind.
- The prop may not exist when you first typecheck. Write it anyway once the bubble agent has landed it (check remotion/src/films/F01/anim/Shot.tsx). Until then keep the positions in a `BUBBLES` const in your act folder.
