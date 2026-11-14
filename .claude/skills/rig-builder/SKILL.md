---
name: rig-builder
description: Build or extend SVG character rigs (Mr. Sure, Proof, guest caricatures, talking objects) as reusable Remotion components, and run the silhouette test. Use when a new character or pose is needed.
---

# Rig builder
1. Start from a sketch or description. For real public figures pick 2-3 signature features; keep it a flat, friendly caricature. For Mr. Sure and Proof follow the silhouette spec in brand/characters.md.
2. Build 5-8 SVG parts (head, body, arms, legs, eyes, brows, mouth shapes) with pivot points, 4 px ink outline, flat fills from brand/style.md. If starting from a Gemini image, vectorise with vtracer and clean with SVGO, then simplify by hand.
3. Expose props: pose (idle, point, shrug, walk), eyes (open, blink, wide, side), `lookAt` (pupil target), brows (shapes morphed with `@remotion/paths` interpolatePath), mouth (six shapes named A-F so Rhubarb Lip Sync output plugs in directly), `squash`, `lean`, facing, scale, `blinkSeed`.
4. Add an idle loop (breath + seeded blink every 2-5 s, 4-6 frames) and a sine walk. Tail and curl follow the body with a 3-5 frame delayed spring (motion.md "jiggle"), with a slow `@remotion/noise` sway at rest. Use the motion.md frame table for anticipation, overshoot and squash. No close-up acting.
5. Save to remotion/src/rigs/, add a preview composition, and show it in Remotion Studio at phone size to confirm it reads.

## Silhouette test (run for every new or changed rig)
Render every key pose as: (a) a solid black shape, (b) greyscale, (c) 98 px tall, (d) on the night background with the rim, to prove the outline survives (ink on night is only 1.41:1, see style.md). Key poses:
- Mr. Sure: resting, catchphrase, caught out.
- Proof: every pose she uses (sit, look, paw-push, tail flick, back turned, asleep, walking out, ...), with tail curl and pointed ears readable.
Check: Mr. Sure is recognisable as himself (question-mark curl, low tiny glasses, wide triangular tie, block brows, angled pen); no two poses can be confused with each other at 98 px.
If two poses cannot be told apart, change the pose (arms, lean, prop, tail), not the colours.
Keep a `Silhouette` composition in remotion/src/ that shows all of this as a grid, and ask the creator to check it in Remotion Studio.

## Lessons from Case #001
- Any character who speaks on screen needs a Rhubarb-driven mouth (A-F/X folded to at least 3 shapes) that works in front and profile views (Proof has one).
- Mr. Sure carries the MR. SURE badge ("never wrong*" / "*so far"); keep it readable at phone size and outside his silhouette-defining shapes.
- New guests go in rigs/guests/ with poses named for the story beats, and a deadpan face that can slow-blink.
