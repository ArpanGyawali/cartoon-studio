# Film defaults: what F01 (Mona Lisa) already decided

Start every film from these. They are settled: don't re-ask or re-research them. Follow them, and raise one only if this film's story truly needs something else. They win over the other stage files where they differ; CLAUDE.md wins over this file. Finished example: film v7 (`films/F01-mona-lisa/`, `remotion/src/films/F01/`).

## Why F01 took so long, and the order that fixes it
Most of F01's extra time was late changes: each one re-voiced, re-timed and re-rendered acts. So decide these on paper, BEFORE voices:

| F01 found it late | Now done at |
|---|---|
| Flat, rushed narrator; asides added after the first voices | script: Historically pass done and asides marked; voice: varied pace from take 1 |
| Viewer lost in "found and arrested" (an aside sat between cause and effect) | script: clarity pass (below) |
| A stiff real quote nobody understood | script: clarity pass |
| Character lines looked like narrator captions | built in: pill for the narrator, bubbles for characters |
| Music added at the end | cue sheet at the script; score built as soon as timing exists |
| Subscribe sign, ballot, end scene, Mr. Sure's lines added in v5-v6 | script rows from v1, voiced with everything else |
| Five parallel act agents used up the usage limits (a 20 h wait) | one main session, one act at a time |
| Creator's own narration still undecided after animation | ask before the voice gate; synthetic unless the recording exists by then |

**Ask the creator everything for a gate in one message.** Gates: (1) spine + packaging together, (2) script including engagement rows, cue sheet and next-film tease, (3) storyboard. At gate 3 ask once: "run straight through to the finished film, as on F01?" On yes, the rough cut is a self-check and is sent without waiting; on no, it is a gate.

## Choosing the story
Score four things /10: plot (twists, hook), comedy, long-form potential, **click appeal** (would a stranger click before knowing it is good? check search/readership interest and how crowded the topic is). A strong plot with weak click appeal loses. Slate: playbook section 13.

## Script
- **Open question:** the film asks one question it never answers for the viewer (patriot or thief?). Plant both sides from act 1, show evidence for each, let the audience decide; the essence sentence must not answer it.
- **Cold open:** the most absurd true moment as a small visual comedy, ending in a short flat line. Not a static strange image.
- **Midpoint button** that turns the story's question over ("a very expensive tablecloth").
- **Subplots:** fast in, joke, out. One clean final ending: tighten everything between the verdict and the last gag.
- **Gag tiers:** 2-3 full sequences; the rest are single shots or background. Not every row needs a joke.
- **Clarity pass (do it before showing the script):** read only cause and effect. Can a first-time viewer say who found out, who told whom, why the police came? Keep aside scenes out of a cause-effect chain (F01: the Paris dinner moved to after the arrest). Plain words: replace any line people would have to decode (mark it as a paraphrase of the real quote). New people and places get one clear line.
- **Fact precision:** check primary sources and archives first; separate similar events (examining judge vs trial court); say what was argued, not what it proves; use words that fit every motive ("reward") when the question is open; "the story goes" for hedged details. Tell the creator when their suggested wording goes beyond the sources, and offer one that holds.
- **Historically pass** (rules in script.md): spoken wording, 8-12 marked asides, no written laughter.
- Aim for 9:30-10:20 finished. Mr. Sure: one story interruption plus the subscribe boast (below).

## Engagement rows (write them as script rows from v1)
Make every ask a joke at a moment the viewer already feels something. Never in the first minute; no rewards for subscribing (YouTube rule). Three beats plus the pinned comment, worded anew for each film:
1. **Subscribe, around the midpoint, at a "time passes" line:** a sign in the story world that compares the story's effort with subscribing ("He waited two years. Subscribing takes one second."), ~2 s, then Mr. Sure leans in with one short wrong boast ("I subscribed in four seconds."), others look at him, cut. ~4 s in total.
2. **Comment, right after the open question:** a visual vote on the two answers ("PATRIOT / THIEF, vote in the comments"), 2-3 s, no voice, then the story goes on.
3. **End scene after a 0.4 s black, ~13 s:** Mr. Sure's wrong verdict, the story disproves it behind him, Proof rings SUBSCRIBE, the plaque shows NEXT FILM + tease, Mr. Sure recovers with "Subscribe for more. I am never wrong." style line, the disproof comes back, end. Leave a 16:9 frame and a round spot free, visible for 5+ s each, for YouTube's video and subscribe elements. Code to adapt: `F01/acts/payoff/endscene.tsx`, sign `F01/acts/act3/rows45_47.tsx`, ballot `F01/acts/act4/Verdict.tsx`.
4. **Pinned comment:** one specific question answerable in one word; reply early; post the vote result.
Give each silent sign or ballot one small SFX.

## Look and animation
- Smooth and easy to watch for 9 minutes: funny caricatures with the real person's recognisable features, SIMPLE softer backgrounds, one focal point per shot, faces big. Uniforms on police and soldiers so roles read at a glance.
- No hold over 1.5 s without motion; brow anticipation before takes; punchlines held 30-45 frames; the aside lands on the face it comments on; every gag readable on mute.
- Captions: narrator pill in the lower band; character lines in coloured comic bubbles near the speaker, never over a face, sign or the bottom band.
- Mr. Sure facing left mirrors his badge: pass `badge={false}`. Boater hat floats on him in close shots.
- Check frames where bubble, sign and Proof can collide, and that Proof doesn't cover text.

- Look v2.1 (from 2026-11-27): camera glides + creep, one snap per act, kicks, parallax, scene light + blob shadows, far/near depth blur only, music under. Library `remotion/src/lib/look.tsx` with `frame={LANDSCAPE}`; rules in brand/motion.md and playbook 1d. F01 upgrade plan: `films/F01-mona-lisa/LOOK-V2-UPGRADE.md`.

## Voices
- All voices synthetic first, one file per line, via `voice/tts.py` (Slurm; CPU is fine for a few lines: 16 takes in about 10 min). Cast per VOICE-FINAL.md: narrator and Mr. Sure unchanged; light accents by setting, never the joke; similar-sounding characters re-blended apart.
- Pace per line: story ~180 wpm, 0.2-0.4 s pause then a slower flat punchline (~150-160), big moments slowest. Fresh take rather than tempo below 0.85.
- 3 seeds per line, 6-8 for key lines; pick by ASR exactness, pitch against the speaker's median, pace. Later single-line changes: copy `films/F01-mona-lisa/voice/v17.py` + `run_v17.sh` (takes, score, pick, lip sync in one job). Full pipeline to copy: `final.py`, `run_final.sh`.

## Music and sound (creator chose music after an A/B; no new A/B needed)
- Spotted music, 15-25% of the film, 9-12 dB under voice, no lyrics; one title theme that returns at the end; sneaking, chase, sad and sincere colours. It stops dead before punchlines. Silence on purpose: the open question, verdict lines, the final question, cold-open hold.
- CC0/public domain only. F01's tracks are FreePD CC0 (proof in `films/F01-mona-lisa/licences/`, sha256 in sound.md, mp3s in `/data/gpfs/projects/punim0406/std/cart/f01_music/raw`). Reuse the title theme; pick period colours per film; log everything in brand/sound-credits.md.
- Silences over 1.5 s must be deliberate. Claude can't hear: say so, and send the creator the timecodes to listen to.

## Ads
- Not in YouTube's Partner Program yet: set no ad breaks, post, add them later in Studio (no re-render).
- Once monetized: one hand-placed break at the midpoint cliffhanger, automatic slots unchecked; add a second only if retention holds past the first. Never inside a joke or within 30 s before a subscribe beat. Mark both points in the script.

## Commands (from `remotion/`, heavy ones in Slurm)
| Step | Command |
|---|---|
| New film code from the F01 engine | `scripts/film-scaffold.sh F02 F02-slug` |
| Timing from the voices (single source) | `source ../voice/env.sh; $PY scripts/f02_roughcut_timing.py` (never pipe to head: it kills the JSON write) |
| Lip-sync imports | `python3 scripts/f02_anim_mouths.py` |
| Stills of chosen frames, one sheet | `scripts/slurm.sh --cpus 8 -- 'FILM=F02 scripts/film-stills.sh 9640 18500'` |
| Render (only changed acts) | `FILM=F02 REUSE=<old scratch dir> ONLY="3 4" scripts/queue-film.sh all v2dry now 16 48G 01:30:00` |
| Music + final master | `scripts/slurm.sh -- 'FILM=F02 scripts/film-master.sh <scratch dir> v2'` |
| Word-time check + subtitles (run before every render and before upload) | `python3 scripts/film-srt.py F02 ../films/F02-slug/captions-en.srt` (F01 v6 had one line with broken word times, so its captions were out of sync; fix pattern: `v18.py`) |
| QA numbers + frame sheet | `scripts/slurm.sh -- 'FILM=F02 scripts/film-qa.sh v2 100 5000'` |
- `ONLY` uses act indices 0-5 (cold open, acts 1-4, payoff). When an act's length changes, re-render every act after it whose code uses global frames: all later acts. Reused acts are symlinks: never delete an old scratch dir that a newer one points to.
- Anchor everything to rows, lines and words, never to absolute seconds, so re-timing is free.
- Reusable: `rigs/moves/` (playbook section 12), `F01/cast/Person` + `costume`, `sets/f01/` (street, office, court, hotel), `F01/anim/ActTemplate.tsx` (the act pattern), `F01/acts/*/kit` helpers, `SureAt`.

## Credits (usage)
Main session only; no parallel or resumed agents. One act at a time. Review with one contact sheet per change, not many single images. Let Slurm run long work. Batch the creator's feedback into one revision. Commit at each approved gate (ask first unless told; no Claude trailer; never include #006 leftovers or renders).

## Finish line
Film QA (loudness -14 LUFS, peak <= -1 dBFS, no freezes) -> PUBLISH.md (copy F01's; final thumbnails are `F01/Thumbs.tsx` stills; title, description with "dramatised" + AI-voice note + sources, pinned comment, ad points, end-screen positions and times) -> creator watches once -> commit.
