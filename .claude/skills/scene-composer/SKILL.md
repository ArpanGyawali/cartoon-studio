---
name: scene-composer
description: Build the Remotion composition for an approved episode from its beats.json using existing rigs, sets, captions and stamps. Use after the creator approves the beat sheet.
---

# Scene composer
0. Storyboard first: build each scene as a static key frame (final characters, set, props and caption) and render one still per scene to renders/<case>/storyboard/. Show them to the creator and animate only after approval. The story world carries most of the reel: every scene gets a distinct staging and its own visual gag.
1. Read brief.md and beats.json. Reuse existing sets, props and rigs first; list anything new that must be built and keep it minimal.
2. One component per beat, timed from beats.json so a pause is a one-number change.
3. Frame one shows the strangest image with the question card. The reveal is carried by the picture: motion, a stamp, a reaction. Captions support it.
4. Motion from brand/motion.md: frame table, spring presets, anticipation before every pose change. Use the `<Camera>` wrapper for punch-in on the reveal, whip pans (motion blur on those frames only), three-plane parallax and stamp shake. In setup beats change the picture every 1.5-3 s, at most ~0.8 changes per second on average.
5. Characters stand in front of the lamp pool or a lighter shape, never bare night wall (style.md contrast).
6. Full spoken captions from the voice manifest's word timings (template: remotion/src/episodes/E002/reel/Captions.tsx): 2-4-word pages, active word highlighted, key words in the highlight colour, pages never cross a cut, nothing over the punchline hold. Don't double-caption lines already shown in a GUESS cloud. Derive every timing from the manifest (template: E002/reel/timing.ts) so re-recorded lines re-time the reel.
7. Breathing room (brand/motion.md): honour `holdFrames` on every `"type": "punchline"` beat (no new caption, no cut, no sound over it) and `holdAfterFrames` after the caught-out beat. Never shorten these to fit the length.
8. Play the Proof reaction named in brief.md. Put the case number and next-case tease on the folder during it (vary the card position), and end on a frame that loops into the opening desk shot. No separate end card.
9. Lip-sync Mr. Sure (and talking objects) from the voice track with Rhubarb mouth shapes A-F. Real people get captions only.
10. Keep text and faces inside the safe area; toggle the overlay to check.
11. For realistic AI inserts (rare): note them in the brief so the upload can be labelled.

## Look v2.1 (default for every reel and sketch from #009; docs/production-playbook.md 1d, brand/motion.md "Camera")
- Import from `remotion/src/lib/look.tsx`; copy the wiring from `E008/reel/Sketch008.tsx` (LookDefs, Lit with blobs + castClip, Atmosphere, Paper, Depth, layerXf parallax, creep, kick, whipAt, blinkV2).
- Sets: wrap layers in `Depth` far (blurred) / mid (`on={false}`, sharp) with parallax xf, and add one blurred foreground prop.
- One scene light per set (`SceneLight`), key amount 0.12-0.18; let it follow the story where it can.
- Never a second character copy under a filter/clip/opacity; check sharpness with `scripts/sharpness.py` against a plain render.

## Lessons from Case #001 (see docs/production-playbook.md sections 5-7)
- Storyboard as full frames (no stacked panels), plus a contact sheet with the line under each thumbnail; name your 3 weakest scenes.
- Comedy pass on every scene before the final render: a clear subject, one readable gag, something every 1.5-3 s, anticipation/squash/secondary motion, a deadpan guest, Mr. Sure's curl as mood meter, the badge swinging on hits.
- Office about 16-20% of the reel; the story world carries the rest. Push in and out through the wall screen.
- Fix still-shot failures with slow punch-ins. Never show an animal hurt.
- Timing lives in one table (timing.ts) driven by the voice manifest; guard against placeholder audio in QA.
- Reuse the library listed in the playbook (section 12) before building new assets.
