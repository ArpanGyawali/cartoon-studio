# Film F01 voices: TABLE READ (temp casting, 2026-11-23)

Stage-4 table read of `films/F01-mona-lisa/script-v1.md` (film skill, script.md "Table read before the creator sees it").
**Temporary voices, not final casting** (final voices are stage 6). Results and timing: `TABLEREAD.md`.

All voices are synthetic: Chatterbox standard (chatterbox-tts 0.1.7, pinned, MIT) voice transfer from Kokoro-82M
(Apache-2.0) reference clips rendered by `voice/tts.py` (sha256 manifest, hard fail, no fallback voice). No real person
cloned, never the creator's voice. Chatterbox output carries Resemble's inaudible Perth watermark. Accents are light and
never the joke (creator, 2026-11-23): Kokoro's Italian / French / Spanish voice embeddings speaking English text through
Kokoro's British-English G2P (`--lang b`), as the Hindi voices in #004 and #006. **Chatterbox transfer was used for every
character** (not Kokoro-direct), so the whole read has the same production quality and pacing behaviour as the final
pipeline.

## Files
| What | Where |
| --- | --- |
| Line table (parsed from the HEAR column) | `lines.json` (`parse_script.py`) |
| Pipeline (refs / render / score / assemble / report) | `tableread.py`, Slurm wrapper `run_tr.sh` |
| Round-2 fixes (respellings, reseeds, settings) | `redo_r2.json` |
| Table read, mono 64 kbps mp3 | `tableread-v1.mp3` (+ `tableread-v1_labels.txt`, Audacity labels: row, speaker, line) |
| Per-row timing, picks, ASR | `timing.json` |
| Raw takes, posted takes, scores, full wav | `/data/gpfs/projects/punim0406/cartoon_voice/f01/` (`takes/`, `post/`, `scores.json`, `tableread.wav`) |

## Casting (temp)
Refs: `cartoon_voice/refs/`, Kokoro speed as listed, `--lang b`. Ref texts are generic (`REF_TEXT` in tableread.py:
earnest / formal / lively), no names, no script lines. Median pitch = pyin median over the picked takes (after post).

| Role | Kokoro voice / blend | Ref file (sha256) | Kokoro speed | Ref text | Settings exag / cfg / temp | Post | Median f0 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Narrator | bm_fable (locked v3 ref) | ref_narrator_bm_fable.wav | 1.15 | (v3) | 0.65 / 0.50 / 0.80, one call per row paragraph; a "(beat)" splits the paragraph into two calls joined by 0.4 s | SoX `tempo -s` per line to 190 wpm (clamp 0.85-1.10) + `pitch -150` | 114 Hz |
| Mr. Sure | am_puck | ref_sure_am_puck.wav | 1.0 | (cast) | 0.85 / 0.30 / 0.80, one call per sentence, 0.15 s gaps | +5 st, formants +2.5 | 142 Hz |
| Peruggia | im_nicola (Italian male, pure: the strongest accent for the lead) | ref_peruggia_im_nicola.wav (f2533023dbcd) | 1.05 | earnest | 0.55 / 0.50 / 0.80; loud lines 0.80 / 0.40 / 0.80; quiet / V.O. 0.40 / 0.50 / 0.70 | master only | 78 Hz |
| Geri | im_nicola 60 + bm_george 40 | ref_geri_mix_im_nicola60_bm_george40.wav (edf9d1556e5b) | 1.0 | formal | as Peruggia | master only | 103 Hz |
| Poggi | im_nicola 60 + bm_daniel 40 | ref_poggi_mix_im_nicola60_bm_daniel40.wav (000b760c4d4e) | 1.0 | formal | " | " | 102 Hz |
| Judge | im_nicola 50 + bm_george 50 | ref_judge_mix_im_nicola50_bm_george50.wav (9b802f190387) | 0.95 | formal | " (round 2: 0.45 / 0.30 / 0.70) | " | 118 Hz |
| Prosecutor | im_nicola 60 + am_adam 40 | ref_prosecutor_mix_im_nicola60_am_adam40.wav (eeb405bb7de8) | 1.0 | formal | " | " | 107 Hz |
| Lawyer | im_nicola 60 + am_liam 40 | ref_lawyer_mix_im_nicola60_am_liam40.wav (1ef486d1dd78) | 1.0 | lively | " | " | 115 Hz |
| Clerk (Florence hotel) | if_sara (Italian female) | ref_clerk_if_sara.wav (b360780c7f21) | 1.05 | lively | " | " | 231 Hz |
| Plumber | ff_siwis 25 + am_michael 75 | ref_plumber_mix_ff_siwis25_am_michael75.wav (ae774b842164) | 1.0 | lively | " | " | 120 Hz |
| Guard | ff_siwis 20 + im_nicola 20 + am_eric 60 | ref_guard_mix_ff_siwis20_im_nicola20_am_eric60.wav (5f6da5837600) | 1.0 | lively | " | " | 114 Hz |
| Maintenance chief | ff_siwis 20 + im_nicola 20 + am_santa 60 | ref_chief_mix_ff_siwis20_im_nicola20_am_santa60.wav (4217d4163e3e) | 1.0 | lively | " | " | 142 Hz |
| Béroud | ff_siwis 25 + bm_lewis 75 | ref_beroud_mix_ff_siwis25_bm_lewis75.wav (c5fcdf3e8f38) | 1.0 | formal | " | " | n/a (3 words) |
| Official | ff_siwis 20 + im_nicola 20 + bm_george 60 | ref_official_mix_ff_siwis20_im_nicola20_bm_george60.wav (6ee96135f070) | 1.0 | formal | " | " | 147 Hz |
| Newsboy | ff_siwis 60 + am_liam 40 (a boy) | ref_newsboy_mix_ff_siwis60_am_liam40.wav (bc6034a43d47) | 1.1 | lively | " | " | 185 Hz |
| Detective | ff_siwis 25 + am_adam 75 | ref_detective_mix_ff_siwis25_am_adam75.wav (ae77a59b57f7) | 1.0 | formal | " | " | 108 Hz |
| Magistrate | ff_siwis 25 + am_onyx 75 | ref_magistrate_mix_ff_siwis25_am_onyx75.wav (90d3436c9a38) | 0.95 | formal | " | " | 126 Hz |
| Co-worker | ff_siwis 25 + am_echo 75 | ref_coworker_mix_ff_siwis25_am_echo75.wav (e963500bcf8f) | 1.05 | lively | " | " | 167 Hz |
| Picasso | em_alex (Spanish male) | ref_picasso_em_alex.wav (6f273fa920c3) | 1.0 | earnest | " (round 2: 0.50 / 0.30 / 0.70) | " | 153 Hz |

Loud lines (0.80 / 0.40 / 0.80): r10 co-worker, r14 official, r23 chief, r28 newsboy, r56 clerk, r63 / r65 Peruggia, r66 lawyer.
Quiet lines (0.40 / 0.50 / 0.70): r04, r43 (V.O.), r48 (V.O.), r58, r65 "...Duveen" (Peruggia), r26 guard, r51 Geri "That's fine", r54 Geri (V.O.).

### Casting notes
- Kokoro has one Italian male (im_nicola), one Italian female (if_sara), one French voice (ff_siwis, female) and Spanish
  em_alex / em_santa / ef_dora. Blends mix the voices' style vectors with percent weights (`voice/tts.py`, new
  2026-11-23, documented in `voice/SETUP.md`).
- **French men:** at 40 % ff_siwis the male refs measured 137-200 Hz and would read as women. 25 % siwis (or 20 % siwis
  + 20 % im_nicola for the brighter partners am_eric / am_santa / bm_george) put the refs at 109-166 Hz; Chatterbox then
  pulled the takes lower still (guard 160 Hz ref -> 114 Hz takes). The 40 % refs and the other candidates stay in the
  refs folder and manifest (audition leftovers, unused).
- **Judge** was first im_nicola 50 + am_onyx 50 (ref 84 Hz, too close to Peruggia's 80 Hz in the same scene); recast to
  im_nicola 50 + bm_george 50 (111 Hz).
- **Unverified by ear:** whether 20-25 % siwis still carries an audible French colour. ASR cannot judge accent. If the
  Paris men sound plain English, the fallback for the final casting is 30 % siwis with a deeper partner, or the creator's
  call (the brief allows plain English male voices for them).

## Picks (final takes in the table read)
Round 1: every line seed 101 with the settings above. Round 2 (`redo_r2.json`, 24 takes) for lines that failed ASR or ran
rushed. Final picks differing from round 1 (TTS text = what was sent; captions keep the script spelling):

| Line | Take | TTS text / change |
| --- | --- | --- |
| r18 narrator | s202 | reseed ("heavier" heard as "happier" on s101) |
| r20 narrator 2 | s101 | "You know who opened it." (leading "..." voiced as "Ah") |
| r23 chief | s202 | "...They think we'd steal her!" (caps WE'D spelled out) |
| r26 guard | s202 | "They don't have her." at 0.40 / 0.30 / 0.70 |
| r27 narrator | s202 | "...The borders, checked. Ships searched, all the way to New York..." ("borders" swallowed) |
| r32 Mr. Sure | s202 | "Yacht" -> "Yot" ("Faejig") |
| r37 Picasso | s303 | 0.50 / 0.30 / 0.70 (forced in picks.json: least rushed) |
| r49 Poggi | s101 | "Or the Mona Lisa." (leading "..." voiced) |
| r51 Peruggia | s101 | "Five hundred thousand lee-reh. For expenses." ("lire" said as one syllable) |
| r58 Peruggia | s303 | "Me?" (leading "..." voiced as "Gee") |
| r63 judge | s202 | 0.45 / 0.30 / 0.70 (was 291 wpm) |
| r63 Peruggia | s202 | 0.55 / 0.30 / 0.80 (loud take garbled "carts full of paintings, leaving") |
| r65 judge | s303 | 0.45 / 0.30 / 0.70 (forced in picks.json: keeps the question) |
