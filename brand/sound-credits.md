# Sound kit credits
List every audio file used, its source URL and licence. No file goes into a reel unless it is listed here.

Accepted: CC0, or purchased with a receipt or licence certificate (link it). Check each file's own licence: Freesound mixes CC0 with CC-BY and NC.
Not accepted: Pixabay (not CC0; tracks can still trigger Content ID), BBC Sound Effects / RemArc (personal and educational use only), any CC-BY or NC file, any trending or commercial song.
Good sources: Freesound filtered to `license:"Creative Commons 0"`, Kenney audio packs (CC0), Sonniss GDC bundles (royalty-free commercial, no attribution; no AI training).

| File | Source | Licence | Proof (receipt / page) |
| --- | --- | --- | --- |
| assets/sfx/stamp_thud.wav | original, made with numpy/scipy (script assets/sfx/make_sfx.py, `stamp_thud()`) | ours | n/a (synthesised, no third-party audio) |
| assets/sfx/wrong_buzz.wav | original, made with numpy/scipy (script assets/sfx/make_sfx.py, `wrong_buzz()`) | ours | n/a (synthesised) |
| assets/sfx/whoosh.wav | original, made with numpy/scipy (script assets/sfx/make_sfx.py, `whoosh()`) | ours | n/a (synthesised) |
| assets/sfx/cat_chirp_synth.wav | original, made with numpy/scipy (script assets/sfx/make_sfx.py, `cat_chirp_synth()`); stylised fallback for cat_chirp | ours | n/a (synthesised) |
| assets/sfx/cat_chirp.wav | "Cat trilling" by jsbarrett, Freesound #200336, https://freesound.org/people/jsbarrett/sounds/200336/ ; the 6.07-6.70 s trill cut from the public HQ preview (https://cdn.freesound.org/previews/200/200336_3159560-hq.mp3, no login), then trimmed, high-passed and normalised by make_sfx.py. Source kept in assets/sfx/_src/freesound/. Fetched 2026-11-15 | CC0 1.0 | Licence shown on the sound page above; deed https://creativecommons.org/publicdomain/zero/1.0/ |
| assets/sfx/tie_adjust.wav | Kenney "RPG Audio" pack, cloth1.ogg, https://kenney.nl/assets/rpg-audio ; edited by make_sfx.py. Source in assets/sfx/_src/kenney/. Fetched 2026-11-15 | CC0 1.0 | Pack page states CC0; assets/sfx/_src/kenney/License_rpg-audio.txt; https://creativecommons.org/publicdomain/zero/1.0/ |
| assets/sfx/paper_shuffle.wav | Kenney "RPG Audio" pack, bookFlip2.ogg, https://kenney.nl/assets/rpg-audio ; edited by make_sfx.py. Fetched 2026-11-15 | CC0 1.0 | as above (License_rpg-audio.txt) |
| assets/sfx/pen_click.wav | Kenney "RPG Audio" pack, metalClick.ogg, https://kenney.nl/assets/rpg-audio ; edited by make_sfx.py. Fetched 2026-11-15 | CC0 1.0 | as above (License_rpg-audio.txt) |
| assets/sfx/pop.wav | Kenney "Interface Sounds" pack, drop_001.ogg, https://kenney.nl/assets/interface-sounds ; edited by make_sfx.py. Fetched 2026-11-15 | CC0 1.0 | Pack page states CC0; assets/sfx/_src/kenney/License_interface-sounds.txt; https://creativecommons.org/publicdomain/zero/1.0/ |
| assets/sfx/tick_soft.wav | Kenney "Interface Sounds" pack, tick_004.ogg, https://kenney.nl/assets/interface-sounds ; edited by make_sfx.py. Fetched 2026-11-15 | CC0 1.0 | as above (License_interface-sounds.txt) |

Kit notes: every file above is 48 kHz mono 24-bit WAV, peak -3.0 dBFS, high-passed (110-300 Hz) for phone speakers. Rebuild with `python3 assets/sfx/make_sfx.py` (deterministic); spectrograms and measurements land in assets/sfx/_qc/. The cat_chirp source is Freesound's 128 kbps preview, not the lossless original (the original needs a Freesound login, which we do not use); it is the same CC0 recording.

## Voice config
Voices are synthetic: Chatterbox voice transfer from Kokoro reference voices (no real person cloned). Chatterbox output carries Resemble's inaudible Perth watermark. Chatterbox is retired upstream (Aug 2026), so versions are pinned in voice/SETUP.md.

| Character | Kokoro voice | Reference file | Model (std / Turbo) | exaggeration | cfg_weight | temperature | seed |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Mr. Sure (smug / catchphrase) | am_puck | cartoon_voice/refs/ref_sure_am_puck.wav | std (chatterbox-tts 0.1.7) | 0.85 | 0.30 | 0.80 | per line, best of N |
| Mr. Sure (caught out) | am_puck | same | std | 0.40 | 0.50 | 0.70 | per line |
| Mr. Sure (setup) | am_puck | same | std | 0.50 | 0.50 | 0.80 | per line |
| Case #001 L01 "Australia sent machine guns after emus. Who won?" (setup) | am_puck | same | std | 0.50 | 0.50 | 0.80 | 101 (alt 303); sentence gap 0.10 s |
| Case #001 L02 "Two guns. Ten thousand rounds." (setup) | am_puck | same | std | 0.50 | 0.50 | 0.80 | 202 (alt 404); sentence gap 0.10 s |
| Case #001 L03 "About twenty thousand emus." (setup) | am_puck | same | std | 0.50 | 0.50 | 0.80 | 303 (alt 202) |
| Case #001 L04 "Easy. Machine guns. The army wins." (smug) | am_puck | same | std | 0.85 | 0.30 | 0.80 | 1010 (alt 606); sentence gap 0.12 s |
| Case #001 L05 "Withdrawn? After six days?" (caught out) | am_puck | same | std | 0.40 | 0.50 | 0.70 | 404 (alt 101) |
| Case #001 L06 "Fine. They went back. Round two!" (smug) | am_puck | same | std | 0.85 | 0.30 | 0.80 | 303 (alt 505) |
| Case #001 L07 "Ten bullets... per emu?" (caught out) | am_puck | same | std | 0.40 | 0.50 | 0.70 | 303 (alt 202) |
| Case #001 L08 "Huh." reaction, rendered as "Huh... [sigh]" | am_puck | same | Turbo | n/a (Turbo ignores it) | n/a | 0.80 | 101 (alt 1212) |
