"""#005 "The Crows Never Forgot" voices (script-v4.1.md, "Voice lines": 13 lines).

Cast: narrator (bm_fable v3 ref), Mr. Sure (am_puck), Proof (af_heart), and DAVE, a new one-off character: a synthetic
Kokoro-reference voice chosen here by audition (3 candidates, same speaker-similarity + ASR method as Sketch #006,
episodes/006-cant-wait/voice/voice_006.py, from which most of this file is copied). Every take is Chatterbox standard
voice transfer from a Kokoro ref rendered by voice/tts.py (sha256-checked, no fallback voice). No real person, no cloning.

Post per speaker (applied BEFORE scoring, so the ASR pick judges what ships):
  narrator  v3: master, SoX `tempo -s T pitch -150` with T per take so the line lands near 190 wpm (clamped 0.85-1.10),
            master again (playbook 1b; WSOLA, never the phase vocoder)
  sure      his established post from Cases #001-#003: +5 st, formants +2.5 st (episodes/003-wadsworth-sheep/voice/
            voice_pipeline.pitch_shift). A SoX `pitch 500` version of each final goes to alt/ for an A/B.
  proof     master only
  dave      master only; D05 / D06 (whispers): LPC "stage whisper" (noise-excited LPC resynthesis with 15 % of the voiced
            take mixed back for intelligibility), then master. finalize also writes D*_masked.wav: a gentle rubber-mask
            muffle (SoX high-pass 140 Hz, 2-pole low-pass 3.3 kHz, +2.5 dB at 900 Hz), same length and timing.

Steps (each one a Slurm job; wrappers in run_005.sh):
    refs      CPU  Dave candidate refs via tts.py ref (role dave)
    render    GPU  every (voice, line, variant, seed) take -> $CV/ep005/takes/<voice>/<line>[-var]__s<seed>.wav
    score     CPU  post + ASR (faster-whisper medium.en) + duration / pitch + speaker similarity -> scores.json, ranking.json
    picks     CPU  (light) write picks_auto.json from ranking.json (best take per line; alts)
    finalize  CPU  master picks -> episodes/005-crow-grudge/voice/*.wav, alt/, masked Dave, manifest, words.json, Rhubarb
"""
import json, os, re, shutil, subprocess, sys
from pathlib import Path

CV = Path(os.environ.get("CV", "/data/gpfs/projects/punim0406/cartoon_voice"))
WORK = CV / "ep005"
TAKES = WORK / "takes"
POSTED = WORK / "posted"
EP = Path(__file__).resolve().parent                      # episodes/005-crow-grudge/voice
REPO = EP.parents[2]
SCRIPT = "episodes/005-crow-grudge/script-v4.1.md"

REF_TEXT = {
    # 30s office guy with range: chirpy -> nervous -> panicked -> hushed, so Chatterbox has range to transfer
    "dave": ("Morning, everyone! Great news, the printer works again. Okay, nobody touch it. Wait, why is it beeping? "
             "Is that smoke? Okay, okay, don't panic. I'm not panicking, you're panicking! Sorry. Sorry. "
             "Shh, here comes the boss. Just act normal. Totally normal. Nailed it."),
}
SPEED = {"dave": 1.0}
# voices already used: bm_fable narrator, am_puck Mr. Sure, af_heart Proof, hm_psi / hf_alpha Son / Mum (#004),
# am_eric / af_sarah Boy / Girl (#006), am_echo (retired #004 stinger)
CANDIDATES = {"dave": ["am_michael", "am_fenrir", "bm_lewis"]}
FIXED = {"narrator": "bm_fable", "sure": "am_puck", "proof": "af_heart"}
S8 = [101, 202, 303, 404, 505, 606, 707, 808]
S10 = S8 + [909, 1010]

LIVE = (0.65, 0.50, 0.80)        # narrator v3
CALM = (0.50, 0.50, 0.80)        # narrator, if a take rushes
SMUG = (0.85, 0.30, 0.80)        # Mr. Sure
CAUGHT = (0.40, 0.50, 0.70)
PROOF = (0.35, 0.50, 0.70)
TARGET_WPM, TEMPO_MIN, TEMPO_MAX = 190, 0.85, 1.10

N01 = "Scientists wore a mask to catch some crows. Two years later, the crows STILL hadn't forgiven them."
P01 = "Real experiment. Crows remembered that caveman mask for at least two point seven years."
# text = script spelling (captions, WER); variants: tts text + overrides; set = (exaggeration, cfg, temperature);
# max_s = rough speech budget from the scene table; mood steers the score; strict = only WER 0 counts as clean.
LINES = {
    "N01": dict(role="narrator", text=N01, mood="narr", strict=True, max_s=6.0, split=False, set=LIVE, seeds=S8, variants={
                "a": N01, "b": N01.replace("STILL", "still"), "c": dict(tts=N01, set=CALM)}),
    "S01": dict(role="sure", text="Relax. They're birds. They'll forget in five seconds.", mood="smug", max_s=3.0,
                set=SMUG, gap=0.15, seeds=S8, variants={"a": "Relax. They're birds. They'll forget in five seconds.",
                "b": dict(tts="Relax. They're birds. They'll forget in five seconds.", split=False)}),
    "D01": dict(role="dave", text="There you go, buddy! No hard feelings!", mood="cheer", max_s=2.2, set=(0.70, 0.50, 0.80),
                gap=0.08, variants={"a": "There you go, buddy! No hard feelings!",
                "b": dict(tts="There you go, buddy! No hard feelings!", split=False, set=(0.85, 0.40, 0.80))}),
    "D02": dict(role="dave", text="Two years. Surely they've forgotten.", mood="relaxed", max_s=2.6, set=(0.40, 0.50, 0.70),
                gap=0.20, variants={"a": "Two years. Surely they've forgotten.",
                "b": dict(tts="Two years... Surely they've forgotten.", split=False, set=(0.30, 0.40, 0.65))}),
    "D03": dict(role="dave", text="Hey! Remember me?", mood="cheer", max_s=1.4, set=(0.60, 0.50, 0.80), gap=0.08,
                variants={"a": "Hey! Remember me?", "b": dict(tts="Hey! Remember me?", split=False, set=(0.75, 0.40, 0.80))}),
    "D04": dict(role="dave", text="OKAY! SO YOU REMEMBER!", mood="big", max_s=1.9, set=(1.00, 0.50, 0.80), split=False,
                variants={"a": "OKAY! SO YOU REMEMBER!", "b": dict(tts="Okay! So you remember!", set=(1.20, 0.40, 0.85))}),
    "D05": dict(role="dave", text="See? New face.", mood="whisper", max_s=1.4, set=(0.30, 0.40, 0.60), gap=0.15,
                variants={"a": "See? New face.", "b": dict(tts="See? New face.", split=False, set=(0.45, 0.40, 0.70))}),
    "D06": dict(role="dave", text="Oh, come ON!", mood="whisper", max_s=1.2, set=(0.70, 0.40, 0.75), split=False,
                variants={"a": "Oh, come ON!", "b": dict(tts="Oh, come on!", set=(0.90, 0.40, 0.80))}),
    "D07": dict(role="dave", text="YOU'RE TEACHING YOUR KIDS ABOUT ME?!", mood="big", max_s=2.4, set=(1.00, 0.50, 0.80),
                split=False, variants={"a": "You're teaching your KIDS about ME?!",
                "b": dict(tts="You're teaching your kids about me?!", set=(1.20, 0.40, 0.85))}),
    "D08": dict(role="dave", text="Look... peanuts. Friends?", mood="hope", max_s=2.8, set=(0.45, 0.50, 0.70), gap=0.30,
                variants={"a": "Look... peanuts. Friends?",
                "b": dict(tts="Look... peanuts. Friends?", split=False, set=(0.55, 0.45, 0.75))}),
    "P01": dict(role="proof", text=P01, mood="dry", strict=True, max_s=5.5, set=PROOF, split=False, seeds=S10, variants={
                "a": P01, "b": dict(tts=P01, split=True, gap=0.25)}),
    "S02": dict(role="sure", text="Does it know me?", mood="quiet", max_s=1.5, set=CAUGHT, seeds=S8, variants={
                "a": "Does it know me?", "b": dict(tts="Does it know me?", set=(0.30, 0.50, 0.60))}),
    "P02": dict(role="proof", text="Now it does.", mood="dry", max_s=1.2, set=PROOF, seeds=S8, variants={
                "a": "Now it does.", "b": dict(tts="Now it does.", set=(0.25, 0.50, 0.60))}),
}
ORDER = list(LINES)
DAVE = [k for k in ORDER if LINES[k]["role"] == "dave"]
WHISPER = [k for k in DAVE if LINES[k]["mood"] == "whisper"]
RHUBARB_ROLES = ("dave", "sure", "proof")

P3, P4, P6 = (REPO / f"remotion/public/episodes/{n}" for n in ("003/voice_v2", "004/voice", "006/voice"))
CAST = {"narrator": [CV / "refs/ref_narrator_bm_fable.wav", P3 / "N01.wav", P3 / "N04.wav"],
        "sure": [CV / "refs/ref_sure_am_puck.wav", P3 / "S01.wav"],
        "proof": [CV / "refs/ref_proof_af_heart.wav", P3 / "P01.wav"],
        "son": [CV / "refs/ref_son_hm_psi.wav", P4 / "son_01.wav", P4 / "son_02.wav"],
        "mum": [CV / "refs/ref_mum_hf_alpha.wav", P4 / "mum_01.wav"],
        "boy": [CV / "refs/ref_boy_am_eric.wav", P6 / "boy_01.wav", P6 / "boy_03.wav", P6 / "boy_05.wav"],
        "girl": [CV / "refs/ref_girl_af_sarah.wav", P6 / "girl_01.wav", P6 / "girl_03.wav"],
        "echo": [CV / "refs/ref_son_am_echo.wav"]}


def ref_path(role, voice):
    return CV / "refs" / f"ref_{role}_{voice}.wav"


def voices_of(lid):
    r = LINES[lid]["role"]
    return CANDIDATES[r] if r in CANDIDATES else [FIXED[r]]


# ------------------------------------------------------------------------------------------------ text helpers
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()


def num_words(tok):
    if re.fullmatch(r"\d+\.\d+", tok):
        a, b = tok.split(".")
        return num_words(a) + ["point"] + [ONES[int(d)] for d in b]
    n = int(tok)
    if n < 20:
        return [ONES[n]]
    if n < 100:
        return [TENS[n // 10]] + ([ONES[n % 10]] if n % 10 else [])
    return [tok]


def words(t):
    t = t.lower().replace("’", "'")
    t = re.sub(r"cave[\s-]+man", "caveman", t)
    out = []
    for w in re.findall(r"\d+(?:\.\d+)?|[a-z']+", t):
        w = w.strip("'")
        if not w:
            continue
        if w[0].isdigit():
            out += num_words(w)
        else:
            out.append({"ok": "okay"}.get(w, w))
    return out


def wer(ref, hyp):
    import numpy as np
    r, h = words(ref), words(hyp)
    d = np.zeros((len(r) + 1, len(h) + 1), dtype=int)
    d[:, 0] = range(len(r) + 1); d[0, :] = range(len(h) + 1)
    for i in range(1, len(r) + 1):
        for j in range(1, len(h) + 1):
            d[i, j] = min(d[i - 1, j] + 1, d[i, j - 1] + 1, d[i - 1, j - 1] + (r[i - 1] != h[j - 1]))
    return round(d[-1, -1] / max(1, len(r)), 3), len(h) - len(r)


# ------------------------------------------------------------------------------------------------ audio helpers
def asr_model():
    from faster_whisper import WhisperModel
    return WhisperModel("medium.en", device="cpu", compute_type="int8", cpu_threads=int(os.environ.get("SLURM_CPUS_PER_TASK", 4)))


def transcribe(asr, fp):
    segs, _ = asr.transcribe(str(fp), language="en", beam_size=5, vad_filter=False, condition_on_previous_text=False)
    return " ".join(s.text.strip() for s in segs)


def span(y, sr, below_peak_db=35.0, floor_db=-55.0):
    import numpy as np, librosa
    hop = sr // 100
    e = librosa.feature.rms(y=y, frame_length=2 * hop, hop_length=hop)[0]
    thr = max(10 ** (floor_db / 20), e.max() * 10 ** (-below_peak_db / 20))
    on = np.where(e > thr)[0]
    if len(on) == 0:
        return None
    act = e[on[0]:on[-1] + 1] > thr
    gaps, cur = [0], 0
    for v in act:
        cur = 0 if v else cur + 1
        gaps.append(cur)
    return on[0] / 100, (on[-1] + 1) / 100, max(gaps) / 100, act.sum() / 100


def feats(fp):
    import numpy as np, librosa, soundfile as sf, soxr
    y, sr = sf.read(str(fp), dtype="float32")
    s = span(y, sr)
    if s is None:
        return dict(dur=0.0, maxgap=0.0, f0=0.0, spread=0.0, end_st=0.0, clip=0.0, voiced=0.0)
    a, b, maxgap, talk = s
    sp = y[int(a * sr):int(b * sr)]
    s16 = soxr.resample(sp, sr, 16000).astype(np.float32)
    f0, vf, _ = librosa.pyin(s16, fmin=60, fmax=500, sr=16000, frame_length=1024, hop_length=160)
    f = f0[vf & ~np.isnan(f0)]
    med = float(np.median(f)) if len(f) >= 5 else 0.0
    spread = end_st = 0.0
    if med:
        st = 12 * np.log2(f / med)
        spread = float(np.percentile(st, 90) - np.percentile(st, 10))
        tail = f0[-30:]; tail = tail[~np.isnan(tail)]
        end_st = float(12 * np.log2(np.median(tail) / med)) if len(tail) else 0.0
    return dict(dur=round(b - a, 2), maxgap=round(maxgap, 2), f0=round(med, 1), spread=round(spread, 2),
                end_st=round(end_st, 2), clip=round(float(np.mean(np.abs(y) > 0.99)), 4),
                voiced=round(float(np.mean(vf)), 3))


_VE = []


def embed(fp):
    """Chatterbox's own speaker encoder (ve.safetensors, offline cache): unit 256-d embedding of one file."""
    import numpy as np, librosa, torch
    if not _VE:
        from chatterbox.models.voice_encoder import VoiceEncoder
        from safetensors.torch import load_file
        from huggingface_hub import hf_hub_download
        ve = VoiceEncoder()
        ve.load_state_dict(load_file(hf_hub_download("ResembleAI/chatterbox", "ve.safetensors",
                                                     revision="5bb1f6ee58e50c3b8d408bc82a6d3740c2db6e18")))
        ve.eval(); _VE.append(ve)
    y, _ = librosa.load(str(fp), sr=16000)
    with torch.inference_mode():
        e = _VE[0].embeds_from_wavs([y], sample_rate=16000)
    e = np.asarray(e).reshape(-1)
    return e / (np.linalg.norm(e) + 1e-9)


def master(fp, out, sr_out=48000, pad=0.05, tone_db=-70.0, target_rms=-20.0, peak_cap=-3.0):
    """Same master as Cases #001-#004 and Sketch #006 (voice_006.py master(), copied)."""
    import numpy as np, librosa, soundfile as sf
    y, sr = sf.read(str(fp), dtype="float32")
    a, b, _, _ = span(y, sr, below_peak_db=45.0, floor_db=-60.0)
    y = y[max(0, int((a - 0.02) * sr)):min(len(y), int((b + 0.02) * sr))].copy()
    f = int(0.005 * sr)
    y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
    if sr != sr_out:
        y = librosa.resample(y, orig_sr=sr, target_sr=sr_out, res_type="soxr_hq")
    s = span(y, sr_out)
    rms = np.sqrt(np.mean(y[int(s[0] * sr_out):int(s[1] * sr_out)] ** 2)) + 1e-9
    g = 10 ** (target_rms / 20) / rms
    g = min(g, 10 ** (peak_cap / 20) / (np.abs(y).max() + 1e-9))
    y = y * g
    rng = np.random.default_rng(1)
    n = int(pad * sr_out)
    tone = lambda: np.convolve(rng.standard_normal(n + 31), np.hanning(32) / np.hanning(32).sum(), "valid")[:n]
    t1, t2 = tone(), tone()
    t1 *= 10 ** (tone_db / 20) / (np.sqrt(np.mean(t1 ** 2)) + 1e-12); t2 *= 10 ** (tone_db / 20) / (np.sqrt(np.mean(t2 ** 2)) + 1e-12)
    quiet = np.abs(y) < 10 ** (-90 / 20)
    if quiet.any():
        fill = np.concatenate([tone() for _ in range(len(y) // n + 1)])[:len(y)]
        fill *= 10 ** (tone_db / 20) / (np.sqrt(np.mean(fill ** 2)) + 1e-12)
        m = np.convolve(quiet.astype(float), np.ones(int(0.005 * sr_out)) / int(0.005 * sr_out), "same")
        y = y + fill * np.clip(m, 0, 1)
    y = np.concatenate([t1, y, t2]).astype(np.float32)
    Path(out).parent.mkdir(parents=True, exist_ok=True)
    sf.write(str(out), y, sr_out, subtype="PCM_24")
    return round(len(y) / sr_out, 3)


def level(fp, out, target_rms=-20.0, peak_cap=-3.0):
    """Gain only (no trim, length unchanged): -20 dBFS RMS over the speech, -3 dBFS peak cap."""
    import numpy as np, soundfile as sf
    y, sr = sf.read(str(fp), dtype="float32")
    s = span(y, sr)
    rms = np.sqrt(np.mean(y[int(s[0] * sr):int(s[1] * sr)] ** 2)) + 1e-9
    g = min(10 ** (target_rms / 20) / rms, 10 ** (peak_cap / 20) / (np.abs(y).max() + 1e-9))
    sf.write(str(out), (y * g).astype(np.float32), sr, subtype="PCM_24")


def sox(src, dst, *effects):
    subprocess.run(["sox", str(src), "-b", "24", str(dst), *map(str, effects)], check=True)


MASK_FX = ("highpass", 140, "lowpass", "-2", 3300, "equalizer", 900, "1.2q", 2.5)


def whisperize(src, dst, voiced_mix=0.15, seed=7):
    """Stage whisper: per 25 ms frame (75 % overlap) fit LPC (order 2 + sr/1000) to the pre-emphasised take, replace
    the excitation by white noise of the same residual energy, resynthesise, overlap-add, de-emphasise; mix back
    `voiced_mix` of the original so the words stay clear; high-pass 200 Hz (a whisper has no chest). No stretching."""
    import numpy as np, librosa, soundfile as sf
    from scipy.signal import lfilter, butter, sosfilt
    y, sr = sf.read(str(src), dtype="float32")
    y = y.astype(np.float64)
    pe = lfilter([1, -0.95], [1], y)
    n = int(0.025 * sr); hop = n // 4; order = 2 + sr // 1000
    win = np.hanning(n)
    out = np.zeros(len(pe) + n); norm = np.zeros(len(pe) + n)
    rng = np.random.default_rng(seed)
    for i in range(0, len(pe) - n, hop):
        seg = pe[i:i + n] * win
        if np.sqrt(np.mean(seg ** 2)) < 1e-5:
            norm[i:i + n] += win ** 2; continue
        try:
            a = librosa.lpc(seg, order=order)
        except Exception:
            norm[i:i + n] += win ** 2; continue
        if not np.all(np.isfinite(a)):
            norm[i:i + n] += win ** 2; continue
        res = lfilter(a, [1], seg)
        z = rng.standard_normal(n)
        z *= np.sqrt(np.mean(res ** 2)) / (np.sqrt(np.mean(z ** 2)) + 1e-12)
        syn = lfilter([1], a, z)
        if not np.all(np.isfinite(syn)) or np.abs(syn).max() > 50 * (np.abs(seg).max() + 1e-9):
            syn = np.zeros(n)
        out[i:i + n] += syn * win; norm[i:i + n] += win ** 2
    w = out[:len(pe)] / np.maximum(norm[:len(pe)], 1e-3)
    w = lfilter([1], [1, -0.95], w)
    w *= np.sqrt(np.mean(y ** 2)) / (np.sqrt(np.mean(w ** 2)) + 1e-12)
    mix = (1 - voiced_mix) * w + voiced_mix * y
    mix = sosfilt(butter(2, 200, "highpass", fs=sr, output="sos"), mix)
    mix = 0.89 * mix / (np.abs(mix).max() + 1e-9)
    Path(dst).parent.mkdir(parents=True, exist_ok=True)
    sf.write(str(dst), mix.astype(np.float32), sr, subtype="PCM_16")


_VP = []


def sure_shift(fp):
    """Mr. Sure's established +5 st / formants +2.5 post (Case #003 voice_pipeline.pitch_shift), in place."""
    import soundfile as sf
    if not _VP:
        sys.path.insert(0, str(REPO / "episodes/003-wadsworth-sheep/voice"))
        import voice_pipeline as vp
        _VP.append(vp)
    y, sr = sf.read(str(fp), dtype="float32")
    sf.write(str(fp), _VP[0].pitch_shift(y, sr, 5.0, 0.5), sr, subtype="PCM_24")


def post(lid, src, dst, voiced_mix=0.15):
    """The speaker's post (see module doc). Returns a dict of what was done (tempo for the narrator)."""
    role = LINES[lid]["role"]
    info = {}
    if role == "dave" and lid in WHISPER:
        tmp = Path(str(dst) + ".w.wav")
        whisperize(src, tmp, voiced_mix=voiced_mix)
        master(tmp, dst); tmp.unlink()
        info["whisper_voiced_mix"] = voiced_mix
        return info
    master(src, dst)
    if role == "narrator":
        f = feats(dst)
        tempo = round(min(TEMPO_MAX, max(TEMPO_MIN, TARGET_WPM / (60 * len(words(LINES[lid]["text"])) / f["dur"]))), 3)
        tmp = Path(str(dst) + ".t.wav")
        sox(dst, tmp, "tempo", "-s", tempo, "pitch", -150)
        master(tmp, dst); tmp.unlink()
        info.update(tempo=tempo, pitch_cents=-150)
    elif role == "sure":
        sure_shift(dst)
        info.update(pitch_st=5.0, formant_st=2.5)
    return info


# ------------------------------------------------------------------------------------------------ refs / render
def cmd_refs(_):
    for role, vs in CANDIDATES.items():
        for v in vs:
            if ref_path(role, v).exists():
                print("exists", ref_path(role, v).name, flush=True); continue
            subprocess.run([sys.executable, str(REPO / "voice/tts.py"), "ref", "--role", role, "--voice", v,
                            "--text", REF_TEXT[role], "--speed", str(SPEED[role])], check=True)


def variant(lid, var):
    l = LINES[lid]
    v = l["variants"][var]
    v = dict(tts=v) if isinstance(v, str) else dict(v)
    v.setdefault("set", l["set"]); v.setdefault("gap", l.get("gap", 0.0)); v.setdefault("split", l.get("split", True))
    v.setdefault("voices", voices_of(lid)); v.setdefault("seeds", l.get("seeds", S8))
    return v


def take_path(voice, line, var, seed):
    return TAKES / voice / f"{line}{'' if var == 'a' else '-' + var}__s{seed}.wav"


def posted_path(voice, line, var, seed):
    return POSTED / voice / f"{line}{'' if var == 'a' else '-' + var}__s{seed}.wav"


def take_info(fp):
    p = Path(fp); stem, seed = p.stem.split("__s")
    lid, var = (stem.split("-") + ["a"])[:2]
    return lid, var, int(seed)


def cmd_render(_):
    jobs = []
    for lid, l in LINES.items():
        for var in l["variants"]:
            vs = variant(lid, var)
            e, c, t = vs["set"]
            for v in vs["voices"]:
                for sd in vs["seeds"]:
                    jobs.append(dict(id=f"{v}/{lid}-{var}/{sd}", text=vs["tts"], ref=str(ref_path(l["role"], v)), model="std",
                                     exaggeration=e, cfg_weight=c, temperature=t, seed=sd, gap=vs["gap"], split=vs["split"],
                                     out=str(take_path(v, lid, var, sd))))
    WORK.mkdir(parents=True, exist_ok=True)
    jp = WORK / "jobs.jsonl"
    jp.write_text("".join(json.dumps(j) + "\n" for j in jobs))
    print(f"{len(jobs)} jobs -> {jp}", flush=True)
    subprocess.run([sys.executable, str(REPO / "voice/tts.py"), "jobs", str(jp)], check=True)


# ------------------------------------------------------------------------------------------------ score
def penalty(r, med_f0, med_dur):
    l = LINES[r["line"]]
    p = 2.0 * bool(r["broken"]) + r["wer"] + 0.5 * max(0.0, r["dur"] - l["max_s"])
    m = l["mood"]
    if m == "big":                     # D04 / D07: big, high, lively
        p -= 0.02 * min(r["spread"], 10)
        if med_f0 and r["f0"]:
            import math
            p -= 0.03 * min(6.0, max(0.0, 12 * math.log2(r["f0"] / med_f0)))
    elif m in ("cheer", "hope"):
        p -= 0.01 * min(r["spread"], 10)
    elif m == "relaxed":
        p += 0.02 * max(0.0, r["spread"] - 6.0)
    elif m == "narr":
        p += 0.01 * abs(r.get("wpm", TARGET_WPM) - TARGET_WPM)
    elif m in ("smug", "dry", "quiet") and med_dur:
        p += 0.3 * abs(r["dur"] - med_dur) / med_dur
    if m == "quiet" and med_f0 and r["f0"] and r["f0"] > med_f0 * 1.12:
        p += 0.1                       # S02 should not come out shouty
    return round(p, 3)


def score_file(asr, cast, fp, voice, lid, var, seed):
    l = LINES[lid]
    raw = Path(fp)
    pp = posted_path(voice, lid, var, seed)
    info = post(lid, raw, pp)
    hyp = transcribe(asr, pp)
    w, extra = wer(l["text"], hyp)
    f = feats(pp)
    e = embed(raw if l["role"] != "sure" else pp)      # speaker identity on the raw take (Dave), shipped for Sure
    sim = {k: round(float(max(e @ c for c in cs)), 3) for k, cs in cast.items() if cs}
    nw = len(words(l["text"]))
    why = []
    lim = 0 if (l.get("strict") or nw <= 3) else 0.15
    if w > lim: why.append("words")
    if extra > 0: why.append("extra words")
    if f["maxgap"] > 0.8: why.append("dead air")
    if f["clip"] > 0.001: why.append("clipping")
    if f["dur"] > 2 * l["max_s"] or f["dur"] < 0.25: why.append("length")
    r = dict(file=str(pp), raw=str(raw), role=l["role"], voice=voice, line=lid, var=var, seed=int(seed), asr=hyp, wer=w,
             extra=extra, broken="; ".join(why), sim_cast=sim, emb=e.tolist(), post=info,
             wpm=round(60 * nw / f["dur"]) if f["dur"] else 0, **f)
    print(f"{voice:10s} {lid}-{var} s{seed} dur={f['dur']:.2f} f0={f['f0']} wer={w} sim={max(sim.values()):.2f} "
          f"asr='{hyp}' {r['broken']} {info}", flush=True)
    return r


def cmd_score(_):
    import numpy as np, glob
    asr = asr_model()
    cast = {k: [embed(p) for p in ps if Path(p).exists()] for k, ps in CAST.items()}
    print("cast refs:", {k: len(v) for k, v in cast.items()}, flush=True)
    cache_p = WORK / "score_cache.json"
    cache = json.load(open(cache_p)) if cache_p.exists() else {}
    rows = []
    for fp in sorted(glob.glob(str(TAKES / "*" / "*.wav"))):
        lid, var, seed = take_info(fp)
        if lid not in LINES:
            continue
        key = f"{fp}@{os.path.getmtime(fp)}"
        if key in cache and Path(cache[key]["file"]).exists():
            rows.append(dict(cache[key])); continue
        r = score_file(asr, cast, fp, Path(fp).parent.name, lid, var, seed)
        cache[key] = r; rows.append(r)
        if len(rows) % 50 == 0:
            json.dump(cache, open(cache_p, "w"))
    json.dump(cache, open(cache_p, "w"))
    # penalties need per-voice medians (pitch over the voice's non-whisper takes, duration per line)
    med_f0 = {v: float(np.median([r["f0"] for r in rows if r["voice"] == v and r["f0"] and r["line"] not in WHISPER] or [0]))
              for v in {r["voice"] for r in rows}}
    med_dur = {}
    for r in rows:
        med_dur.setdefault((r["voice"], r["line"]), []).append(r["dur"])
    med_dur = {k: float(np.median(v)) for k, v in med_dur.items()}
    for r in rows:
        r["pen"] = penalty(r, med_f0[r["voice"]], med_dur[(r["voice"], r["line"])])
    best = {}
    for r in rows:
        best.setdefault((r["voice"], r["line"]), []).append(r)
    best = {k: sorted(v, key=lambda r: r["pen"]) for k, v in best.items()}
    # Dave casting
    ranking = []
    for v in CANDIDATES["dave"]:
        rr = [r for r in rows if r["voice"] == v]
        if not rr:
            continue
        bl = {lid: best[(v, lid)][0] for lid in DAVE if (v, lid) in best}
        score = float(np.mean([b["pen"] for b in bl.values()]))
        broken_rate = sum(bool(r["broken"]) for r in rr) / len(rr)
        mean_sim = float(np.mean([max(r["sim_cast"].values()) for r in rr]))
        max_sim = float(max(max(r["sim_cast"].values()) for r in rr))
        by_cast = {k: round(float(np.mean([r["sim_cast"][k] for r in rr])), 3) for k in rr[0]["sim_cast"]}
        hi = [bl[k]["f0"] for k in ("D04", "D07") if k in bl and bl[k]["f0"]]
        lo = [bl[k]["f0"] for k in ("D02", "D08") if k in bl and bl[k]["f0"]]
        rng_st = float(12 * np.log2(np.mean(hi) / np.mean(lo))) if hi and lo else 0.0
        total = score + 0.5 * broken_rate + 2 * max(0.0, mean_sim - 0.70) - 0.02 * min(max(rng_st, 0), 8)
        ranking.append(dict(voice=v, total=round(total, 3), score=round(score, 3), broken_rate=round(broken_rate, 2),
                            mean_cast_sim=round(mean_sim, 3), max_cast_sim=round(max_sim, 3), sim_by_cast=by_cast,
                            f0=round(med_f0[v], 1), range_st=round(rng_st, 1),
                            best={k: dict(file=b["file"], var=b["var"], seed=b["seed"], pen=b["pen"], dur=b["dur"], f0=b["f0"],
                                          asr=b["asr"], broken=b["broken"]) for k, b in bl.items()}))
    ranking.sort(key=lambda c: c["total"])
    vemb = {}
    for r in rows:
        vemb.setdefault(r["voice"], []).append(np.array(r["emb"]))
    vemb = {k: np.mean(v, 0) / np.linalg.norm(np.mean(v, 0)) for k, v in vemb.items()}
    pair = {f"{a}~{b}": round(float(vemb[a] @ vemb[b]), 3) for a in vemb for b in vemb if a < b}
    lines = {f"{v}/{lid}": [dict(file=r["file"], var=r["var"], seed=r["seed"], pen=r["pen"], wer=r["wer"], dur=r["dur"],
                                 f0=r["f0"], spread=r["spread"], wpm=r["wpm"], broken=r["broken"], asr=r["asr"], post=r["post"])
                            for r in rs[:4]] for (v, lid), rs in best.items()}
    for r in rows:
        r.pop("emb", None)
    json.dump(rows, open(WORK / "scores.json", "w"), indent=1)
    json.dump(dict(dave=ranking, voice_pair_sim=pair, voice_f0=med_f0, top=lines), open(WORK / "ranking.json", "w"), indent=1)
    for c in ranking:
        print("DAVE", c["voice"], "total", c["total"], "score", c["score"], "broken", c["broken_rate"], "cast_sim",
              c["mean_cast_sim"], c["max_cast_sim"], c["sim_by_cast"], "f0", c["f0"], "range", c["range_st"], flush=True)
    for k in sorted(lines, key=lambda k: (ORDER.index(k.split("/")[1]), k)):
        b = lines[k][0]
        print(f"{k:16s} best {b['var']} s{b['seed']} pen={b['pen']} dur={b['dur']} f0={b['f0']} wpm={b['wpm']} "
              f"'{b['asr']}' {b['broken']}", flush=True)
    print("voice pair similarity", json.dumps(pair))


def cmd_picks(args):
    """picks_auto.json: Dave = args[0] (default: top of the ranking); final = best take per line, alt = second best of
    the same voice + the best take of each other Dave candidate."""
    rk = json.load(open(WORK / "ranking.json"))
    dave = args[0] if args else rk["dave"][0]["voice"]
    top = rk["top"]
    final, alt = {}, []
    for lid in ORDER:
        v = dave if LINES[lid]["role"] == "dave" else FIXED[LINES[lid]["role"]]
        c = top[f"{v}/{lid}"]
        final[lid] = dict(voice=v, var=c[0]["var"], seed=c[0]["seed"])
        if len(c) > 1:
            alt.append(dict(line=lid, voice=v, var=c[1]["var"], seed=c[1]["seed"]))
        if LINES[lid]["role"] == "dave":
            for o in CANDIDATES["dave"]:
                if o != dave and f"{o}/{lid}" in top:
                    b = top[f"{o}/{lid}"][0]
                    alt.append(dict(line=lid, voice=o, var=b["var"], seed=b["seed"]))
    json.dump(dict(dave=dave, final=final, alt=alt), open(EP / "picks_auto.json", "w"), indent=1)
    print("wrote", EP / "picks_auto.json")


# ------------------------------------------------------------------------------------------------ finalize
def settings_row(lid, var):
    vs = variant(lid, var)
    e, c, t = vs["set"]
    return dict(tts_text=vs["tts"], split=vs["split"], exaggeration=e, cfg_weight=c, temperature=t, gap=vs["gap"])


def word_times(asr, fp, text):
    """Word timings from Whisper (word_timestamps, initial_prompt = the script line). Whisper's numerals are expanded to
    words (their span split evenly) before matching; when the count matches the script, the script spelling is used."""
    import soundfile as sf
    info = sf.info(str(fp))
    segs, _ = asr.transcribe(str(fp), language="en", beam_size=5, vad_filter=False, condition_on_previous_text=False,
                             word_timestamps=True, initial_prompt=text)
    ws = []
    for s in segs:
        for w in (s.words or []):
            t = w.word.strip()
            m = re.fullmatch(r"([^\w]*)(\d+(?:\.\d+)?)([^\w]*)", t)
            if m:
                parts = num_words(m.group(2)); d = (w.end - w.start) / len(parts)
                ws += [(p, w.start + i * d, w.start + (i + 1) * d) for i, p in enumerate(parts)]
            elif t.startswith("'") and ws:          # Whisper splits "YOU'RE" into "YOU" + "'RE": join them
                ws[-1] = (ws[-1][0] + t, ws[-1][1], w.end)
            else:
                ws.append((t, w.start, w.end))
    script = text.split()
    forced = len(ws) == len(script)
    out = [dict(text=(script[i] if forced else ws[i][0]), start=round(ws[i][1], 3), end=round(ws[i][2], 3)) for i in range(len(ws))]
    d = dict(duration=round(info.frames / info.samplerate, 3), words=out)
    if not forced:
        d["note"] = f"Whisper heard {len(ws)} words, script has {len(script)}: Whisper text kept: {' '.join(w[0] for w in ws)}"
    return d


def cmd_finalize(args):
    """picks.json: {"dave": voice, "final": {line: {voice, var, seed}}, "alt": [{line, voice, var, seed}, ...]}"""
    picks = json.load(open(args[0] if args else EP / "picks.json"))
    scores = {(r["voice"], r["line"], r["var"], r["seed"]): r for r in json.load(open(WORK / "scores.json"))}
    man = dict(script=SCRIPT, dave_voice=picks["dave"], sample_rate=48000,
               master="trim, 48 kHz mono 24-bit, -20 dBFS RMS over speech, -3 dBFS peak cap, 50 ms room tone each end",
               lines=[], masked=[], alt=[])
    dialog = WORK / "dialog"; dialog.mkdir(parents=True, exist_ok=True)
    if (EP / "alt").exists():
        shutil.rmtree(EP / "alt")
    (EP / "alt").mkdir()
    asr = asr_model()
    env = dict(os.environ, LIPSYNC_IN_JOB="1")

    def row_for(lid, p, out, src_posted):
        l = LINES[lid]
        f = feats(out); hyp = transcribe(asr, out)
        sc = scores.get((p["voice"], lid, p["var"], p["seed"]), {})
        nw = len(words(l["text"]))
        import soundfile as sf
        return dict(file=str(out.relative_to(REPO)), line=lid, speaker=l["role"], text=l["text"], voice=p["voice"], var=p["var"],
                    ref=f"cartoon_voice/refs/ref_{l['role']}_{p['voice']}.wav", model="chatterbox std 0.1.7", seed=p["seed"],
                    **settings_row(lid, p["var"]), post=sc.get("post", {}), seconds_file=round(sf.info(str(out)).duration, 3),
                    seconds_speech=f["dur"], wpm=round(60 * nw / f["dur"]) if f["dur"] else 0, max_s=l["max_s"],
                    f0=f["f0"], asr_master=hyp, wer_master=wer(l["text"], hyp)[0], pen=sc.get("pen"),
                    sim_cast=sc.get("sim_cast"), source_take=sc.get("raw"), posted_take=str(src_posted))

    for lid in ORDER:
        p = picks["final"][lid]
        src = posted_path(p["voice"], lid, p["var"], p["seed"])
        out = EP / f"{lid}.wav"
        master(src, out)                 # posted takes are already mastered; this re-trims identically and re-levels
        row = row_for(lid, p, out, src)
        man["lines"].append(row)
        print("final", lid, row["seconds_speech"], row["asr_master"], flush=True)
        if LINES[lid]["role"] in RHUBARB_ROLES:
            d = dialog / f"{lid}.txt"; d.write_text(re.sub(r"\s+", " ", LINES[lid]["text"].replace("...", " ")).strip() + "\n")
            subprocess.run(["bash", str(REPO / "scripts/lipsync.sh"), str(out), str(out.with_suffix(".json")), str(d)], check=True, env=env)
        if LINES[lid]["role"] == "dave":     # masked variant: same length and timing, gentle muffle
            mo = EP / f"{lid}_masked.wav"; tmp = WORK / f"{lid}_masked.tmp.wav"
            sox(out, tmp, *MASK_FX); level(tmp, mo); tmp.unlink()
            shutil.copy2(out.with_suffix(".json"), mo.with_suffix(".json"))
            hyp = transcribe(asr, mo)
            man["masked"].append(dict(file=str(mo.relative_to(REPO)), line=f"{lid}_masked", of=lid, sox=" ".join(map(str, MASK_FX)),
                                      asr_master=hyp, wer_master=wer(LINES[lid]["text"], hyp)[0],
                                      lipsync=str(mo.with_suffix(".json").relative_to(REPO)) + " (copy of the clean line's cues; same timing)"))
            print("masked", lid, hyp, flush=True)
    for p in picks["alt"]:
        lid = p["line"]
        src = posted_path(p["voice"], lid, p["var"], p["seed"])
        name = f"{lid}__{p['voice']}__s{p['seed']}{'' if p['var'] == 'a' else '-' + p['var']}.wav"
        out = EP / "alt" / name
        master(src, out)
        man["alt"].append(dict(row_for(lid, p, out, src), note=p.get("note", "")))
        print("alt", name, flush=True)
    # extra A/B alts: Mr. Sure with a plain SoX pitch +500 cents (no phase vocoder); D05/D06 as a full whisper (no voiced mix)
    for lid in ORDER:
        p = picks["final"][lid]; l = LINES[lid]
        raw = take_path(p["voice"], lid, p["var"], p["seed"])
        if l["role"] == "sure":
            out = EP / "alt" / f"{lid}__soxpitch500.wav"; tmp = WORK / "tmp_m.wav"; tmp2 = WORK / "tmp_s.wav"
            master(raw, tmp); sox(tmp, tmp2, "pitch", 500); master(tmp2, out); tmp.unlink(); tmp2.unlink()
            man["alt"].append(dict(row_for(lid, p, out, raw), post=dict(sox="pitch 500"), note="same take, SoX pitch +500 cents (WSOLA) instead of the phase-vocoder +5 st"))
        if lid in WHISPER:
            out = EP / "alt" / f"{lid}__fullwhisper.wav"; tmp = WORK / "tmp_w.wav"
            post(lid, raw, tmp, voiced_mix=0.0); master(tmp, out); tmp.unlink()
            man["alt"].append(dict(row_for(lid, p, out, raw), post=dict(whisper_voiced_mix=0.0), note="same take, full whisper (no voiced mix)"))
            out = EP / "alt" / f"{lid}__voiced.wav"
            master(raw, out)
            man["alt"].append(dict(row_for(lid, p, out, raw), post={}, note="same take, unwhispered (the raw TTS delivery)"))
    json.dump(man, open(EP / "manifest.json", "w"), indent=1)
    wj = {}
    for row in man["lines"]:
        wj[row["line"]] = word_times(asr, REPO / row["file"], row["text"])
        print("words", row["line"], json.dumps(wj[row["line"]]), flush=True)
    wj["_note"] = "D0x_masked.wav files have exactly the same length and timing as D0x.wav: use the D0x entry."
    json.dump(wj, open(EP / "words.json", "w"), indent=1)
    tot = sum(r["seconds_speech"] for r in man["lines"])
    print(f"total speech {tot:.2f} s", flush=True)


if __name__ == "__main__":
    cmd, rest = sys.argv[1], sys.argv[2:]
    dict(refs=cmd_refs, render=cmd_render, score=cmd_score, picks=cmd_picks, finalize=cmd_finalize)[cmd](rest)
