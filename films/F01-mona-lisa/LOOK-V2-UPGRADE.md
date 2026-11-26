# F01 Mona Lisa: Look v2.1 upgrade plan (written 2026-11-27, for the next session)

Goal: bring the posted-ready film (`renders/F01-film-v7.mp4`, 10:20) up to the look the creator approved on Sketch #008 (v1.6),
then re-render as **v8**. Script, voices, timing, captions and music stay as they are (F01 already has its CC0 score).
Rules: brand/motion.md "Camera", docs/production-playbook.md 1d. Library: `remotion/src/lib/look.tsx` (pass `frame={LANDSCAPE}`).
Reference implementation: `remotion/src/episodes/E008/reel/Sketch008.tsx` + `E008/scene.tsx`.

## What exists in F01 today (2026-11-27 census)
- Camera is central: every act uses `remotion/src/rigs/moves/camera.ts` through `<Shot>` (`films/F01/anim/Shot.tsx`):
  `push(` 368 keys, `shake(` 68, `punchIn(` 25, `drift(` 2, `whip(` 1.
- Blinks: `blink` from `lib/springs` in `films/F01/anim/Performer.tsx` (every 2-5 s).
- Sets: 9 files in `remotion/src/sets/f01/` (SalonCarre, ServiceStair, ParisStreet, PeruggiaRoom, PeriodOffice, FlorenceHotel, FlorenceCourt, Paintings, Inserts) + `common.tsx`.
- No scene light, no cast shadows, no depth blur, no grade.

## Order of work (cheapest, biggest win first; check stills after each step with `scripts/film-stills.sh`)
1. **Camera, centrally in camera.ts** (one file changes the whole film; keep the old behaviour behind a flag `LOOK` so v7 can still render):
   - `push` ease -> smootherstep; minimum glide 18 f (stretch shorter keys).
   - Holds creep in: between keys add `creep` (~0.12 %/f, cap ~6 %), reset at every hard cut.
   - `punchIn`: keep at most ONE snap per act (the act's biggest beat); turn the rest into 18-24 f glides (amount stays).
   - `shake` -> v2 `kick` behaviour (sign flips every frame, 7 f decay); `drift` (hand-held float) -> creep.
   - The one `whip`: make it a continuous pan across both shots (see `whipAt`); no black frames.
2. **Blinks**: Performer uses `blinkV2` (0.6-2.3 s, 4 f, plus one on each expression swap).
3. **Sets**: wrap each set's layers in `Depth` far (sky, far walls, distant crowds: blurred 9 px at 1080 portrait; check the value at 1920x1080) and mid (`on={false}`, sharp) with `layerXf` parallax; add ONE blurred foreground prop per set (a frame edge, a lamp, a rope barrier, a plant). Paintings, signs, the Mona Lisa itself and every joke prop stay sharp.
4. **Light per set** (`SceneLight` + `Lit` with blobs + castClip on walls/floors, `Atmosphere`, grade): Louvre gallery cool daylight, service stair dim violet, Peruggia's room warm lamp, Paris street grey morning, Florence warm. Key amount 0.12-0.18. Light can follow the story (the empty wall colder).
5. **Sharpness check** (mandatory): v7 vs v8 face crops with `scripts/sharpness.py`; must stay within ~10 %.
6. **A/B before the full render**: one act (the cold open is ~1 min) v7 vs v8 side by side for the creator (pattern `scripts/ab-sketch008.sh`); the creator approves, then render all acts.
7. Full render per act on Slurm, `film-master.sh` (loudness), `film-qa.sh`, `short_qa.py`, thumbnails re-checked. Save as v8; delete superseded renders after the creator OKs.

## Credit/compute budget
- Steps 1-2 are a couple of files. Steps 3-4 touch 9 set files and the act wrappers: do it inline, set by set, no parallel agents (memory `save-credits`).
- Render: 18.6k frames at 1920x1080; light filters cost render time. Render one act first to measure, then the rest.
- Disk: ~20 GB free on punim0401. Clean `build-*` bundles and half-res A/B files afterwards.
