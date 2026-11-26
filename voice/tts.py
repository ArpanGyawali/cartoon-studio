#!/usr/bin/env python
"""Local voice tool for the cartoon channel: Kokoro reference renders + Chatterbox voice transfer.

Rules this script enforces (see CLAUDE.md, Voice):
  * Chatterbox only ever conditions on a Kokoro reference clip that THIS script rendered into REFS_DIR
    (name ref_<role>_<voice>.wav, listed in REFS_DIR/refs_manifest.json with a matching sha256).
  * There is NO fallback voice: a missing, unknown or edited ref is a hard error (exit 2). The built-in
    Chatterbox voice is never used (audio_prompt_path is always passed). No real person, no creator voice.

Usage (run with the env from voice/SETUP.md; HF_HOME points at the pre-downloaded weights):
  python voice/tts.py ref --role sure --voice am_puck --text "..." [--speed 1.0]
  python voice/tts.py check-ref /path/to/ref.wav
  python voice/tts.py line --ref REF --text "Easy." --exaggeration 0.7 --cfg 0.3 --temperature 0.8 --seed 101 --out x.wav
  python voice/tts.py jobs jobs.jsonl          # one JSON object per line, see run_jobs(); resumable (skips existing outs)
"""
import argparse, hashlib, json, os, random, re, sys, time
from pathlib import Path

REFS_DIR = Path(os.environ.get("CV_REFS_DIR", "/data/gpfs/projects/punim0406/cartoon_voice/refs")).resolve()
MANIFEST = REFS_DIR / "refs_manifest.json"
SR = 24000
KOKORO_ENGLISH = ("af_", "am_", "bf_", "bm_")
# Kokoro v1.0 Hindi voices (Case #004 Son/Mum). Their refs are rendered with the ENGLISH G2P (--lang a|b):
# the Hindi voice embedding speaking English text. Added 2026-11-20 (episodes/004-delete-for-me/voice/VOICE.md).
KOKORO_HINDI = ("hf_", "hm_")
# Kokoro v1.0 Italian / French / Spanish voices (Film F01 table read, 2026-11-23): same rule as Hindi, English G2P only.
KOKORO_ACCENT = KOKORO_HINDI + ("if_", "im_", "ff_", "ef_", "em_")
ROLES = ("sure", "narrator", "proof", "son", "mum", "hr", "boy", "girl", "dave",  # boy/girl: Sketch #006 (2026-11-20); dave: #005 (2026-11-21)
         # Film F01 (Mona Lisa) speaking parts, 2026-11-23
         "peruggia", "geri", "poggi", "judge", "prosecutor", "lawyer", "clerk", "plumber", "guard", "chief", "beroud",
         "official", "newsboy", "detective", "magistrate", "coworker", "picasso",
         # Film F01 final voices (script v1.2), 2026-11-23: the acting head of the Louvre and the cabaret chorus
         "curator", "singers",
         # Sketch #007 v2 (2026-11-26): mood refs of the same three Kokoro voices
         "sonup", "sonlow", "mumup", "mumlow", "hrup", "hrlow",
         # Sketch #008 (2026-11-26): Bunty (wacky boy) and Pinky (innocent girl) mood refs
         "buntyup", "buntylow", "pinkyup", "pinkylow", "pinkyflat")
_VOICE = r"(?:af|am|bf|bm|hf|hm|if|im|ff|ef|em)_[a-z]+"
# A ref is one Kokoro voice (ref_<role>_am_puck.wav) or a weighted blend of 2-3 voices whose style vectors are mixed
# before synthesis (ref_<role>_mix_im_nicola60_am_adam40.wav; weights in percent, summing to 100). Blends: 2026-11-23.
REF_NAME = re.compile(rf"ref_({'|'.join(ROLES)})_({_VOICE}|mix(?:_{_VOICE}\d{{1,3}}){{2,3}})\.wav")


def parse_voice(spec):
    """'am_puck' -> [('am_puck', 1.0)]; 'im_nicola:60,am_adam:40' -> [('im_nicola', .6), ('am_adam', .4)]. Returns
    (parts, file tag). Every part must be a known Kokoro prefix; blend weights are whole percents summing to 100."""
    parts = []
    for item in spec.split(","):
        v, _, w = item.strip().partition(":")
        if not re.fullmatch(_VOICE, v):
            die(f"{v!r} is not a Kokoro voice id")
        parts.append((v, int(w) if w else 100))
    if len(parts) == 1:
        if parts[0][1] != 100:
            die("a single voice takes no weight")
        return [(parts[0][0], 1.0)], parts[0][0]
    if not 2 <= len(parts) <= 3 or sum(w for _, w in parts) != 100 or len({v for v, _ in parts}) != len(parts):
        die(f"blend {spec!r}: 2-3 distinct voices with integer percent weights summing to 100")
    return [(v, w / 100) for v, w in parts], "mix_" + "_".join(f"{v}{w}" for v, w in parts)


def die(msg, code=2):
    print(f"FATAL: {msg}", file=sys.stderr, flush=True)
    sys.exit(code)


def sha256(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for b in iter(lambda: f.read(1 << 20), b""):
            h.update(b)
    return h.hexdigest()


def load_manifest():
    if not MANIFEST.exists():
        return {}
    return json.loads(MANIFEST.read_text())


def verify_ref(ref):
    """Return the resolved ref path, or exit. Never returns a substitute."""
    if not ref:
        die("no reference given (there is no fallback voice)")
    p = Path(ref).resolve()
    if p.parent != REFS_DIR:
        die(f"ref {p} is not inside {REFS_DIR}")
    if not REF_NAME.fullmatch(p.name):
        die(f"ref name {p.name} is not ref_<role>_<kokoro voice or mix_...>.wav")
    if not p.is_file():
        die(f"ref {p} does not exist")
    entry = load_manifest().get(p.name)
    if not entry or entry.get("engine") != "kokoro":
        die(f"ref {p.name} is not a Kokoro ref recorded in {MANIFEST}")
    if sha256(p) != entry["sha256"]:
        die(f"ref {p.name} changed since it was rendered (sha256 mismatch)")
    return str(p)


# ---------------------------------------------------------------- Kokoro reference
def cmd_ref(a):
    import numpy as np, soundfile as sf
    from kokoro import KPipeline
    blend, tag = parse_voice(a.voice)
    lang = a.lang or blend[0][0][0]
    for v, _ in blend:
        if v.startswith(KOKORO_ACCENT):
            if lang not in ("a", "b"):
                die(f"{v}: Hindi/Italian/French/Spanish voices are only used with the English G2P (--lang a or b)")
        elif not v.startswith(KOKORO_ENGLISH):
            die(f"{v} is not a Kokoro English or accent voice")
    if len(blend) > 1 and lang not in ("a", "b"):
        die("blends are only rendered with the English G2P (--lang a or b)")
    REFS_DIR.mkdir(parents=True, exist_ok=True)
    out = REFS_DIR / f"ref_{a.role}_{tag}.wav"
    if not REF_NAME.fullmatch(out.name):
        die(f"bad ref name {out.name}")
    pipe = KPipeline(lang_code=lang, repo_id="hexgrad/Kokoro-82M", device="cpu")
    if len(blend) == 1:
        voice = blend[0][0]
    else:  # weighted mix of the voices' style tensors (Kokoro's own "a,b" form only does equal weights)
        voice = sum(w * pipe.load_single_voice(v) for v, w in blend)
    parts = []
    for _, _, audio in pipe(a.text, voice=voice, speed=a.speed):
        parts += [audio.numpy() if hasattr(audio, "numpy") else np.asarray(audio), np.zeros(int(0.25 * SR), dtype=np.float32)]
    y = np.concatenate(parts).astype(np.float32)
    if a.shift or a.range != 1.0:  # livelier melody for a mood ref (Praat PSOLA on our own Kokoro render)
        sys.path.insert(0, str(Path(__file__).resolve().parent))
        from prosody import direct
        y = direct(y, SR, shift=a.shift, rng=a.range)
    y = 0.89 * y / max(1e-6, float(np.abs(y).max()))
    sf.write(out, y, SR, subtype="PCM_16")
    man = load_manifest()
    man[out.name] = dict(engine="kokoro", model="hexgrad/Kokoro-82M", voice=tag if len(blend) == 1 else a.voice, lang=lang, speed=a.speed,
                         role=a.role, text=a.text, shift=a.shift, range=a.range, seconds=round(len(y) / SR, 2), sha256=sha256(out),
                         created=time.strftime("%Y-%m-%dT%H:%M:%S"))
    MANIFEST.write_text(json.dumps(man, indent=1))
    print(f"ref {out} {len(y) / SR:.1f} s")


# ---------------------------------------------------------------- Chatterbox
_MODELS = {}


def model(kind):
    if kind not in _MODELS:
        import torch
        dev = "cuda" if torch.cuda.is_available() else "cpu"
        t = time.time()
        if kind == "std":
            from chatterbox.tts import ChatterboxTTS
            _MODELS[kind] = ChatterboxTTS.from_pretrained(device=dev)
        elif kind == "turbo":
            from chatterbox.tts_turbo import ChatterboxTurboTTS
            _MODELS[kind] = ChatterboxTurboTTS.from_pretrained(device=dev)
        else:
            die(f"unknown model {kind}")
        print(f"loaded chatterbox {kind} on {dev} in {time.time() - t:.0f} s", flush=True)
    return _MODELS[kind]


_ABBR = re.compile(r"\b(Mr|Mrs|Ms|Dr|St)\.")


def sentences(text):
    """One short sentence per generation call. Ellipses and Mr./Dr. do not split."""
    t = _ABBR.sub(lambda m: m.group(1) + "<DOT>", text.strip())
    parts = re.split(r"(?<=[^.][.!?])\s+(?=[A-Z\[])", t)
    return [p.replace("<DOT>", ".") for p in parts if p.strip()]


def trim(y, top_db=40, pad=0.04):
    import librosa, numpy as np
    if len(y) == 0:
        return y
    _, (a, b) = librosa.effects.trim(y, top_db=top_db, frame_length=512, hop_length=128)
    a, b = max(0, a - int(pad * SR)), min(len(y), b + int(pad * SR))
    return y[a:b]


def synth(text, ref, kind="std", exaggeration=0.5, cfg_weight=0.5, temperature=0.8, seed=0, gap=0.3, split=True):
    import numpy as np, torch
    ref = verify_ref(ref)
    m = model(kind)
    out = []
    # split=False: the whole text (a scene paragraph) in one call, for natural flow (v3 rule, 2026-11-17).
    chunks = sentences(text) if (kind == "std" and split) else [text]  # Turbo: keep [chuckle]-style tags with their line
    for i, s in enumerate(chunks):
        sd = int(seed) + 1000 * i
        random.seed(sd); np.random.seed(sd); torch.manual_seed(sd)
        if torch.cuda.is_available():
            torch.cuda.manual_seed_all(sd)
        kw = dict(audio_prompt_path=ref, temperature=temperature)
        if kind == "std":
            kw.update(exaggeration=exaggeration, cfg_weight=cfg_weight)
        wav = m.generate(s, **kw)
        y = trim(wav.squeeze(0).detach().cpu().numpy().astype(np.float32))
        if out:
            out.append(np.zeros(int(gap * SR), dtype=np.float32))
        out.append(y)
    pad = np.zeros(int(0.12 * SR), dtype=np.float32)
    return np.concatenate([pad] + out + [pad]), int(m.sr)


def write(path, y, sr):
    import soundfile as sf
    Path(path).parent.mkdir(parents=True, exist_ok=True)
    sf.write(path, y, sr, subtype="PCM_16")


def cmd_line(a):
    y, sr = synth(a.text, a.ref, a.model, a.exaggeration, a.cfg, a.temperature, a.seed, a.gap, split=not a.whole)
    write(a.out, y, sr)
    print(f"{a.out} {len(y) / sr:.2f} s")


def run_jobs(path):
    """jobs.jsonl rows: {id, text, ref, model: std|turbo, exaggeration, cfg_weight, temperature, seed, gap, split (default true), out}.
    Every ref is verified up front, so a bad ref stops the job before any GPU work."""
    jobs = [json.loads(l) for l in open(path) if l.strip()]
    for r in sorted({j["ref"] for j in jobs}):
        verify_ref(r)
    print(f"{len(jobs)} jobs, all refs verified", flush=True)
    log = open(Path(path).with_suffix(".done.jsonl"), "a")
    t0, made, audio = time.time(), 0, 0.0
    for j in jobs:
        if Path(j["out"]).exists():
            continue
        t = time.time()
        y, sr = synth(j["text"], j["ref"], j.get("model", "std"), j.get("exaggeration", 0.5), j.get("cfg_weight", 0.5),
                      j.get("temperature", 0.8), j.get("seed", 0), j.get("gap", 0.3), split=j.get("split", True))
        write(j["out"], y, sr)
        made += 1; audio += len(y) / sr
        log.write(json.dumps(dict(j, seconds=round(len(y) / sr, 2), gen_s=round(time.time() - t, 2))) + "\n"); log.flush()
        if made % 20 == 0:
            print(f"  {made} made, {audio:.0f} s audio in {time.time() - t0:.0f} s", flush=True)
    print(f"done: {made} clips, {audio:.0f} s audio in {time.time() - t0:.0f} s", flush=True)


def main():
    ap = argparse.ArgumentParser()
    sp = ap.add_subparsers(dest="cmd", required=True)
    r = sp.add_parser("ref"); r.add_argument("--role", choices=list(ROLES), required=True)
    r.add_argument("--voice", required=True, help="one Kokoro voice, or a blend 'im_nicola:60,am_adam:40'"); r.add_argument("--text", required=True); r.add_argument("--speed", type=float, default=1.0)
    r.add_argument("--shift", type=float, default=0.0, help="semitones, mood refs only"); r.add_argument("--range", type=float, default=1.0, help="melody width, mood refs only")
    r.add_argument("--lang", choices=["a", "b"], default=None, help="Kokoro G2P (default: the voice's own; required a|b for hf_/hm_/if_/im_/ff_/ef_/em_ voices and blends)")
    c = sp.add_parser("check-ref"); c.add_argument("ref")
    l = sp.add_parser("line")
    for k, d in [("--ref", None), ("--text", None), ("--out", None)]:
        l.add_argument(k, required=True)
    l.add_argument("--model", choices=["std", "turbo"], default="std")
    l.add_argument("--exaggeration", type=float, default=0.5); l.add_argument("--cfg", type=float, default=0.5)
    l.add_argument("--temperature", type=float, default=0.8); l.add_argument("--seed", type=int, default=0)
    l.add_argument("--gap", type=float, default=0.3)
    l.add_argument("--whole", action="store_true", help="one call for the whole text (no sentence split)")
    j = sp.add_parser("jobs"); j.add_argument("path")
    a = ap.parse_args()
    if a.cmd == "ref":
        cmd_ref(a)
    elif a.cmd == "check-ref":
        print("ok", verify_ref(a.ref))
    elif a.cmd == "line":
        cmd_line(a)
    else:
        run_jobs(a.path)


if __name__ == "__main__":
    main()
