---
name: rig-builder
description: Build or extend SVG character rigs (the clerk, the cat, guest caricatures, talking objects) as reusable Remotion components. Use when a new character or pose is needed.
---

# Rig builder
1. Start from a sketch or description. For real public figures pick 2-3 signature features; keep it a flat, friendly caricature.
2. Build 5-8 SVG parts (head, body, arms, legs, eyes, brows, mouth shapes) with pivot points, 4 px ink outline, flat fills from brand/style.md. If starting from a Gemini image, vectorise with vtracer and clean with SVGO, then simplify by hand.
3. Expose props: pose (idle, point, shrug, walk), eyes (open, blink, wide, side), brows, mouth, facing, scale.
4. Add an idle loop (breath + blink) and a sine walk. No close-up acting.
5. Save to remotion/src/rigs/, add a preview composition, and show it in Remotion Studio at phone size to confirm it reads.
