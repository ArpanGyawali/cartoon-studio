---
name: rig-builder
description: Build or extend SVG character rigs (Mr. Sure, Proof, guest caricatures, talking objects) as reusable Remotion components, and run the silhouette test. Use when a new character or pose is needed.
---

# Rig builder
1. Start from a sketch or description. For real public figures pick 2-3 signature features; keep it a flat, friendly caricature. For Mr. Sure and Proof follow the silhouette spec in brand/characters.md.
2. Build 5-8 SVG parts (head, body, arms, legs, eyes, brows, mouth shapes) with pivot points, 4 px ink outline, flat fills from brand/style.md. If starting from a Gemini image, vectorise with vtracer and clean with SVGO, then simplify by hand.
3. Expose props: pose (idle, point, shrug, walk), eyes (open, blink, wide, side), brows, mouth, facing, scale.
4. Add an idle loop (breath + blink) and a sine walk. No close-up acting.
5. Save to remotion/src/rigs/, add a preview composition, and show it in Remotion Studio at phone size to confirm it reads.

## Silhouette test (run for every new or changed rig)
Render every key pose as: (a) a solid black shape, (b) greyscale, (c) 98 px tall. Key poses:
- Mr. Sure: resting, catchphrase, caught out.
- Proof: every pose she uses (sit, look, paw-push, tail flick, back turned, asleep, walking out, ...), with tail curl and pointed ears readable.
Check: Mr. Sure is recognisable as himself (question-mark curl, low tiny glasses, wide triangular tie, block brows, angled pen); no two poses can be confused with each other at 98 px.
If two poses cannot be told apart, change the pose (arms, lean, prop, tail), not the colours.
Keep a `Silhouette` composition in remotion/src/ that shows all of this as a grid, and ask the creator to check it in Remotion Studio.
