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

## Progress (2026-11-27, session 2)
- Done, steps 1-5: camera.ts v2.1 grammar behind the `look` input prop (default v2.1; `--props '{"look":"v1"}'` = v7):
  smootherstep glides >= 18 f, creep 0.08 %/f cap 6 % from the last settle/hard cut, kicks for shakes, no drift,
  punch-ins glide 18-24 f except one `snapIn` per act (cold open: her eyes; act 1: the lock springs; act 2: "except
  on Mondays!"; act 3: the discount; acts 4 + payoff: none). Performer: blinkV2 + swap blinks, Lit key/shade + floor
  contact shadow (`shadow={false}` to turn off per performer). `films/F01/anim/look.tsx`: per-set light presets
  (sets call useSetLook; act-local sets use <SetLook/>), <Plane k far> parallax anchored on each cut's opening view
  (window views, gallery beyond the door, skyline, Notre-Dame, Duomo, far bank), Atmosphere pools + vignette, a blurred
  foreground prop on wide shots only (opening zoom <= 1.2), film grade + paper. Set <Cam> re-expresses the camera (NestCam).
- Sharpness v7 vs v8 face crops: 0.91-0.98 (OK). Stills A/B: renders/F01/ab8/sheet.jpg + ab-f*.jpg.
- Cold open A/B: renders/F01/ab8/ab-coldopen.mp4 (half-res BEFORE|AFTER), coldopen-v8.mp4 (full res, audio).
  short_qa: held 3 % -> 2 %, pops 40 -> 34. Render cost: 100 s per 1150 frames on 32 cpus (whole film ~30 min).
- NEXT: creator approves the cold open A/B -> render all acts (scripts/ab-coldopen-f01.sh pattern, look v2.1),
  film-master.sh, film-qa.sh, short_qa.py, thumbnails, save as renders/F01-film-v8.mp4.
- Creator OK'd the cold open A/B (2026-11-27) with two notes, both done: (1) subtle shadows: soft body+head blobs on the
  wall behind each character, opacity 0.17, cut at the floor line, interiors only (`noWall` on street/graphic presets);
  (2) foreground props must never cover the story (the rope crossed the title banner on a push-in): props now scale about
  the frame centre (a push-in carries them out of frame), never shrink back in, drift inwards <= 40 px, and are smaller
  (rope, plant, bed post without its bar). Stills: renders/F01/ab8b/sheet.jpg. Full render: Slurm job 35819991 (VER=v8r,
  then film-master.sh -> F01-film-v8.mp4).
- v8 DONE 2026-11-27: renders/F01-film-v8.mp4 (10:20, mastered with the score). film-qa identical to v7 (-14.1 LUFS,
  peak -1.7 dB, same 4 deliberate pauses + 0.4 s black at 10:07, no freezes); all six acts from the fresh bundle.
  Thumbnails unaffected (Thumbs.tsx draws Person directly, none of the look code). Awaiting creator OK, then delete
  F01-film-v8r.mp4 (pre-master), the f01_film_v8r scratch, renders/F01/ab8*, and F01-film-v7.mp4 if no longer wanted.
