# Local voice stack: setup and rebuild

Voices are Chatterbox voice transfer from synthetic Kokoro reference clips, rendered by this repo's
`voice/tts.py`. No ElevenLabs, no cloud TTS, no real person, never the creator's own voice. `tts.py` has no
fallback voice: a missing, foreign or edited ref is a hard error (exit 2).

Chatterbox is retired research upstream ("As of August 2026 ... no longer maintained"). Keep every version pinned
(`voice/requirements.lock`) and do not upgrade casually.

## Where things live
| What | Path | Notes |
| --- | --- | --- |
| Env (venv + its Python) | `/data/gpfs/projects/punim0406/cartoon_voice/envs/cvenv_tts_py311.tar` (7.1 GB, ONE file) | unpacked by `voice/env.sh` to node-local `/tmp/cvenv` (about 1 min per node) |
| Model weights | `/data/gpfs/projects/punim0406/cartoon_voice/hf_cache` (8.5 GB, about 350 files) | `HF_HOME`; jobs run with `HF_HUB_OFFLINE=1` |
| Kokoro refs | `/data/gpfs/projects/punim0406/cartoon_voice/refs/ref_<role>_<voice>.wav` + `refs_manifest.json` | sha256-checked by `tts.py` |
| Audition takes, reels, scores | `/data/gpfs/projects/punim0406/cartoon_voice/audition/` | |
| Slurm logs | `/data/gpfs/projects/punim0406/cartoon_voice/logs/` | |

Why a tarball: punim0406 sits at its **file-count** quota (about 993k of 1,000,000 files; `check_project_usage`),
and a Python env with torch is about 45k files. A first attempt to install straight onto punim0406 died with
"Disk quota exceeded (os error 122)". punim0401 is 95% full on bytes. Home is 49 of 50 GB. So the venv is built
in node-local `/tmp/cvenv` and stored as one tar file.

## Pinned versions (full list in requirements.lock)
Python 3.11.12 (uv-managed), chatterbox-tts 0.1.7 (standard model + `ChatterboxTurboTTS`), kokoro 0.9.4,
misaki 0.9.4 (+ en_core_web_sm 3.8.0), torch 2.6.0 / torchaudio 2.6.0 (CUDA 12.4 wheels), transformers 5.2.0,
numpy 1.26.4, librosa 0.11.0, resemble-perth 1.0.1, faster-whisper 1.2.1 (ctranslate2 4.9.0),
imageio-ffmpeg 0.8.1 (ffmpeg binary for mp3; there is no system ffmpeg), huggingface-hub 1.33.0.

Model snapshots (HF revisions as downloaded 15 Nov 2026):
- `ResembleAI/chatterbox` 5bb1f6ee58e50c3b8d408bc82a6d3740c2db6e18 (ve, t3_cfg, s3gen, tokenizer.json, conds.pt; 3.0 GB)
- `ResembleAI/chatterbox-turbo` 749d1c1a46eb10492095d68fbcf55691ccf137cd (3.8 GB; Turbo only loads s3gen_meanflow, the plain s3gen.safetensors there is unused)
- `hexgrad/Kokoro-82M` f3ff3571791e39611d31c381e3a41a3af07b4987 (config, kokoro-v1_0.pth, the 28 English voices af_/am_/bf_/bm_)
- `Systran/faster-whisper-medium.en` a29b04bd15381511a9af671baec01072039215e3 (ASR scoring only)

## Rebuild in one go
Rule: nothing compute-heavy on the login node. Pure downloads may run there; installs, renders and scoring run under Slurm.

```bash
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
CV=/data/gpfs/projects/punim0406/cartoon_voice
mkdir -p $CV/{envs,hf_cache,refs,audition,logs}

# 1. env -> $CV/envs/cvenv_tts_py311.tar (CPU job; builds /tmp/cvenv from voice/requirements.lock and tars it)
sbatch $REPO/voice/build_env.sh

# 2. weights (a pure download; allowed on the login node). Uses the env's huggingface_hub after step 1:
source $REPO/voice/env.sh; unset HF_HUB_OFFLINE TRANSFORMERS_OFFLINE
$PY - <<'EOF'
from huggingface_hub import hf_hub_download, snapshot_download, list_repo_files
for f in ["ve.safetensors", "t3_cfg.safetensors", "s3gen.safetensors", "tokenizer.json", "conds.pt"]:
    hf_hub_download("ResembleAI/chatterbox", f, revision="5bb1f6ee58e50c3b8d408bc82a6d3740c2db6e18")
snapshot_download("ResembleAI/chatterbox-turbo", allow_patterns=["*.safetensors", "*.json", "*.txt", "*.pt", "*.model"])
fs = list_repo_files("hexgrad/Kokoro-82M")
snapshot_download("hexgrad/Kokoro-82M", allow_patterns=["config.json", "kokoro-v1_0.pth"] +
                  [f for f in fs if f.startswith("voices/") and f.split("/")[1][:2] in ("af", "am", "bf", "bm")])
snapshot_download("Systran/faster-whisper-medium.en")
EOF
```
(The plain `snapshot_download` calls take the current revision; Chatterbox is frozen upstream, so this is the same
snapshot unless Resemble deletes it. Pass `revision=` with the hashes above to be exact.)

Offline fallback if a compute node has no internet (untested; the 15 Nov build had internet on the login node):
on the login node do only the download,
`python3 -m pip download -r voice/requirements.lock -d /tmp/wheels --only-binary=:all: --python-version 3.11 --platform manylinux_2_28_x86_64`,
then `tar -cf $CV/envs/wheels.tar -C /tmp wheels` (one file, because of the file quota). In the Slurm job untar it to
`/tmp/wheels` and install with `uv pip install --offline --no-index --find-links /tmp/wheels -r voice/requirements.lock`.

## Use
```bash
source voice/env.sh     # unpacks the env if needed; sets PY, HF_HOME, HF_HUB_OFFLINE=1, CV_REFS_DIR
$PY voice/tts.py ref --role sure --voice am_puck --text "..."            # Kokoro ref -> $CV/refs + manifest (CPU)
$PY voice/tts.py line --ref $CV/refs/ref_sure_am_puck.wav --text "Easy." --exaggeration 0.7 --cfg 0.3 \
    --temperature 0.8 --seed 101 --out /some/dir/easy.wav                  # GPU (run in a Slurm job)
$PY voice/tts.py jobs jobs.jsonl                                           # batch, resumable
```
### Accent voices and blends (added 2026-11-23, Film F01 table read)
- Besides the English voices (af_/am_/bf_/bm_) and the Hindi ones (hf_/hm_, #004), `tts.py ref` accepts Kokoro's
  Italian (`im_nicola`, `if_sara`), French (`ff_siwis`) and Spanish (`em_alex`, `em_santa`, `ef_dora`) voices. Like the
  Hindi voices they are only rendered on English text through the English G2P (`--lang a` or `--lang b`): a light accent.
  The six `.pt` files were fetched at the pinned Kokoro revision by `films/F01-mona-lisa/voice/tableread.py refs`.
- **Blends:** `--voice "im_nicola:60,am_adam:40"` mixes 2-3 voices' style vectors with whole-percent weights summing to
  100 (Kokoro's own "a,b" form only averages equally). The ref is named `ref_<role>_mix_im_nicola60_am_adam40.wav` and
  recorded in the manifest like any other ref (`voice` = the blend spec). Used to get several distinct Italian men out
  of Kokoro's one Italian male, and French-accented men out of its one (female) French voice.
- New roles: the F01 speaking parts (peruggia, geri, poggi, judge, prosecutor, lawyer, clerk, plumber, guard, chief,
  beroud, official, newsboy, detective, magistrate, coworker, picasso). All guarantees are unchanged: refs only from
  this script, sha256 manifest, hard fail, no fallback voice; existing refs and roles validate as before.
- Two more roles (2026-11-23, F01 final voices, script v1.2): `curator` (the Louvre's acting head) and `singers` (the
  cabaret chorus: a lead ref plus two backing refs, all role `singers`, told apart by their voice tag in the file name,
  e.g. `ref_singers_ff_siwis.wav`, `ref_singers_mix_ff_siwis50_af_bella50.wav`). Only the `ROLES` tuple changed; the
  guarantees above are untouched. Pipeline: `films/F01-mona-lisa/voice/final.py` (`run_final.sh`).

Audition pipeline: `voice/audition/` (plan.json -> make_jobs.py -> run_audition.sh (GPU) -> score.sh (CPU)).
Results: `voice/audition/RESULTS.md`.

## Build log (15 Nov 2026)
- `wap-std` (old envs, tts.py, hf_cache) was deleted; the old `hf_cache_da` Chatterbox/Kokoro entries are empty shells.
- The env install and the ten Kokoro reference renders for the first audition were run on the login node,
  before the "nothing heavy on the login node" rule arrived. `build_env.sh` is the compliant path for any rebuild.
- First GPU run failed at model load: resemble-perth imports `pkg_resources`, which setuptools 81+ removed (the env
  had 84.2.1), so `perth.PerthImplicitWatermarker` was None. Fixed by pinning `setuptools==80.9.0` (now in
  requirements.lock), installed in a sapphire CPU job that also showed compute nodes DO have outbound internet
  (uv fetched setuptools from PyPI there), so the offline fallback is not needed today.
- `gpu-a100` had a queue estimate of more than a day, so the audition job was submitted to
  `gpu-a100,gpu-a100-short` (same A100 nodes class, 4 h limit), whichever starts first.

## Respelling tricky words in TTS text
Chatterbox takes plain text only, with no phoneme or SSML input. It guesses how to say rare words, and sometimes guesses
wrong. In Case #001 v2 it said "emus" wrong. Write the respelled form in the text sent to `tts.py`, and keep the real
spelling in the script, captions and manifests (`text`). Record the respelled form as `tts_text` in the manifest entry.

**Rule:** always write "emu" as **"ee-mew"** and "emus" as **"ee-mews"** in TTS text.

| Word | Say | TTS text | Notes |
| --- | --- | --- | --- |
| emu | /ˈiː.mjuː/ EE-myoo | ee-mew | |
| emus | /ˈiː.mjuːz/ EE-myooz | ee-mews | Case #001 N00: the seed-808 take said it wrong. A respelling round was stopped untested by ear (see `episodes/001-emu-war/voice-v2/VOICE.md`, N00) |
| lire | /ˈliː.re/ LEE-reh | lee-reh | F01 table read: plain "lire" came out as one syllable ("lir"); "lee-reh" heard as "lire" (`films/F01-mona-lisa/voice/TABLEREAD.md`) |
| yacht | /jɒt/ YOT | Yot | F01 table read (Mr. Sure): "Yacht." alone came out as "Faejig"; "Yot." clean on 2 of 2 seeds |
| (all caps, e.g. WE'D) | | lowercase | F01: Chatterbox spelled caps out as letters ("doubly we'd"). Never send all-caps words; stress goes in the delivery |
| (leading "...") | | strip it | F01: a line opening with "..." got a stray syllable ("Ah", "Gee", "Di-") on 3 of 6 lines. Keep the pause as a gap |
| Rue de l'Hôpital Saint-Louis | roo duh loh-pee-TAHL san loo-EE | keep the real spelling | F01: the plain spelling came back right from ASR; the phonetic respelling made it worse. Ear check pending |

Add a row whenever a word needs a respelling. Whisper usually writes the real spelling back, so the ASR scoring should
treat the respelled forms as correct (as `n00.py`'s `norm_asr` does). ASR can't tell you whether the vowel is right: no
phoneme recogniser is cached offline (`$HF_HOME` has only Kokoro, Chatterbox and faster-whisper), so a person has to listen.
