# Case #002 SFX kit

Phase 1 of the sound pass: the effects only, not yet placed or mixed. All new files are original,
synthesised in-house by `remotion/scripts/make_sfx_case002.py` (numpy/scipy, no third-party audio, deterministic seeds), 48 kHz
mono 24-bit WAV, high-passed for phone speakers, peak-normalised to -3 dBFS. Reused files are
referenced from `remotion/public/sfx/` (not copied); the signature three stay identical to Case #001.
Every file is logged in `brand/sound-credits.md`. No music bed; no melodies (single notes, glides,
a two-hit sting only). Rebuild: `scripts/slurm.sh -- 'python3 scripts/make_sfx_case002.py'` from remotion/.

| File | Scene | Cue | Duration | Peak | Source |
| --- | --- | --- | --- | --- | --- |
| candy_pour.wav | 1 | candy-pour rattle, frame-0 hook (loud from sample 0) | 1.50 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `candy_pour` |
| tweezers_tink.wav | 1 | tweezers tink (picking a brown candy) | 0.12 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `tweezers_tink` |
| tin_ping.wav | 1 | candy into tin ping (drop, bounce, settle) | 0.60 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `tin_ping` |
| air_guitar_twang.wav | 2 | tiny air-guitar twang, one note with whammy dive | 0.90 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `air_guitar_twang` |
| mug_knock.wav | 2 | mug knocked over: ceramic tok, rocks, settles | 0.70 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `mug_knock` |
| truck_rumble.wav | 3 | truck convoy rumble (3 trucks, staggered; trim) | 3.00 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `truck_rumble` |
| air_brake.wav | 3 | air-brake squeal + hiss | 0.90 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `air_brake` |
| whump_buckle.wav | 3 | WHUMP rider onto desk, wood creak, legs buckle (crack 0.88 s, clonk 0.98 s) | 1.60 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `whump_buckle` |
| page_flip_run.wav | 4 | paper page-flip run, accelerating over a whoosh (trim to the scratch) | 1.80 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `page_flip_run` |
| slink.wav | 4 | cartoon slink, descending slide whistle (fork slinks away) | 0.75 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `slink` |
| hide_squeak.wav | 4 | little hide-squeak (half banana) | 0.18 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `hide_squeak` |
| record_scratch.wav | 4 | record-scratch SKRRT (stop at page 40) | 0.45 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `record_scratch` |
| mug_slide.wav | 5 | mug slide on desk, two slow paw pushes | 1.40 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `mug_slide` |
| plane_whoosh_loop.wav | 7 | paper-plane whoosh with loop-the-loop | 1.50 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `plane_whoosh_loop` |
| bin_clang.wav | 7 | metal bin clang + crumple (plane lands) | 0.90 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `bin_clang` |
| dun_dun.wav | 8 | dun-dun dramatic sting, two hits (second at 0.38 s) | 1.60 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `dun_dun` |
| splat.wav | 9 | lasagna splat on wall | 0.50 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `splat` |
| slide_squelch.wav | 9 | slow lasagna slide squelch (trim to the slide) | 2.20 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `slide_squelch` |
| cushion_pop_feathers.wav | 9 | cushion pop + feathers flutter | 1.60 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `cushion_pop_feathers` |
| door_creak_click.wav | 9 | door creak + soft latch click (click at 1.36-1.40 s) | 1.60 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `door_creak_click` |
| siren_whoop.wav | 12 | warning siren WHOOP x2, short and cartoony | 1.10 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `siren_whoop` |
| check_tick_1.wav | 12 | checklist tick 1 (power) | 0.15 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `check_tick_1` |
| check_tick_2.wav | 12 | checklist tick 2 (rigging), a step higher | 0.15 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `check_tick_2` |
| check_tick_3.wav | 12 | checklist tick 3 (weight), a step higher | 0.15 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `check_tick_3` |
| ding.wav | 14 | tiny ding, scales settle level | 0.90 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `ding` |
| balloon_wheeze.wav | 15 | balloon wheeze, GUESS cloud half-deflates (stops at 0.95 s, pft at 1.0 s) | 1.25 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `balloon_wheeze` |
| tail_swish.wav | 15 | tail swish (Proof wipes the half point) | 0.40 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `tail_swish` |
| gym_roomtone.wav | 7 | optional: gym room tone with distant murmur, loopable | 3.00 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `gym_roomtone` |
| candy_plop.wav | 13 | v2.1: candy plops into his mug (rising bloop + droplets) | 0.35 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `candy_plop` |
| coffee_splash.wav | 13 | v2.1: coffee splash onto his sunglasses (wet burst, slap at 0.16 s, droplets) | 0.60 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `coffee_splash` |
| shades_tap.wav | 2 | v2.1: paw taps the sunglasses off (plastic tick, clatter) | 0.45 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `shades_tap` |
| case_latches.wav | 12 | v2.1: road-case latches, two snaps (second at 0.11 s) | 0.40 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_case002.py `case_latches` |
| crew_laugh_1.wav | 7 | v2.1: student crew laugh 1 of 4 | 1.00 s | -5.9 dBFS | Chatterbox Turbo [laugh]-tag render from the channel's synthetic Kokoro refs (no real voice), SoX trim/pitch variety; episodes/002-brown-mms/voice/run_v2.sh |
| crew_laugh_2.wav | 7 | v2.1: student crew laugh 2 of 4 | 1.26 s | -6.0 dBFS | Chatterbox Turbo [laugh]-tag render from the channel's synthetic Kokoro refs (no real voice), SoX trim/pitch variety; episodes/002-brown-mms/voice/run_v2.sh |
| crew_laugh_3.wav | 7 | v2.1: student crew laugh 3 of 4 | 1.32 s | -5.9 dBFS | Chatterbox Turbo [laugh]-tag render from the channel's synthetic Kokoro refs (no real voice), SoX trim/pitch variety; episodes/002-brown-mms/voice/run_v2.sh |
| crew_laugh_4.wav | 7 | v2.1: student crew laugh 4 of 4 | 1.31 s | -5.8 dBFS | Chatterbox Turbo [laugh]-tag render from the channel's synthetic Kokoro refs (no real voice), SoX trim/pitch variety; episodes/002-brown-mms/voice/run_v2.sh |
| ../../../sfx/stamp_thud.wav (reused, public/sfx) | 10, 11 | stamp thud (signature): ALLEGED s10, REPORTED s7/s10, BANNED s11 | 0.26 s | -3.0 dBFS | assets/sfx/make_sfx.py `stamp_thud()` (in-house) |
| ../../../sfx/wrong_buzz.wav (reused, public/sfx) | 2/10 | wrong-answer buzz (signature), if a moment needs it | 0.50 s | -3.0 dBFS | assets/sfx/make_sfx.py `wrong_buzz()` (in-house) |
| ../../../sfx/cat_chirp.wav (reused, public/sfx) | 2, 15 | cat chirp (signature), Proof's reaction | 0.63 s | -3.0 dBFS | Freesound #200336 by jsbarrett, CC0, https://freesound.org/people/jsbarrett/sounds/200336/ |
| ../../../sfx/v2_chalk.wav (reused, public/sfx) | 15 | chalk scratch (Proof chalks half a tick) | 0.38 s | -3.0 dBFS | remotion/scripts/make_sfx_v2.py `chalk()` (in-house) |
