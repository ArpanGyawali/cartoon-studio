"""Sketch #006 "I Can't Wait" voices: casting + final lines for BOY and GIRL (script-v1.1.md, "Lines for voice").

Two NEW synthetic voices, both Chatterbox voice transfer from Kokoro refs rendered by voice/tts.py (sha256-checked,
no fallback voice). Candidates are Kokoro English voices not used by the cast (narrator bm_fable, Mr. Sure am_puck,
Proof af_heart) or by Sketch #004 (Son hm_psi, Mum hf_alpha). Copied from episodes/004-delete-for-me/voice/voice_004.py.

New here: BOY 2 ("I can't wait... I mean... I can't... wait.") is rendered as four separate pieces with their own
settings (the energy drains piece by piece), then assembled with real pauses so the line lands at about 3.25 s.
Assemblies: "b" = the four pieces of one seed (plain "I can't..."), "c" = same with "I CAN'T..." (caps, for stress),
"x1"/"x2" = the best / second-best scored piece of each slot for a voice. A one-call version ("a") is rendered too.

Steps (each one a Slurm job; nothing heavy on the login node; wrappers in run_006.sh):
    refs      CPU  register the candidate refs via tts.py ref (-> $CV/refs + refs_manifest.json, sha256)
    render    GPU  every (voice, line, variant, seed) take via tts.py jobs -> $CV/ep006/takes/<voice>/<line>__s<seed>.wav
    score     CPU  ASR (faster-whisper medium.en) + duration / pitch + speaker similarity to the existing cast; builds
                   the BOY 2 assemblies, scores them -> $CV/ep006/scores.json, ranking.json
    finalize  CPU  master the picks into episodes/006-cant-wait/voice/*.wav, runner-ups into voice/alt/, manifest.json,
                   Rhubarb via scripts/lipsync.sh (inside the same job), words.json, remotion/public copies
"""
import json, os, re, shutil, subprocess, sys
from pathlib import Path

CV = Path(os.environ.get("CV", "/data/gpfs/projects/punim0406/cartoon_voice"))
WORK = CV / "ep006"
TAKES = WORK / "takes"
EP = Path(__file__).resolve().parent                      # episodes/006-cant-wait/voice
REPO = EP.parents[2]
SCRIPT = "episodes/006-cant-wait/script-v1.1.md"
PUB = REPO / "remotion/public/episodes/006/voice"

REF_TEXT = {
    # young man, eager and expressive: giddy -> deflated -> panicky, so Chatterbox gets range to transfer
    "boy": ("Wait, are you serious? That's amazing! Okay, okay, I'm calm. I'm totally cool. Oh. Oh, it's cancelled? "
            "No, no, that's fine. Totally fine. I didn't even want to go. Hey, what's that smell? Is something burning? "
            "I'll get the bucket!"),
    # young woman, warm, sweet and sincere
    "girl": ("Hi! I'm so glad you called. I was just thinking about you, honestly. I made us some hot chocolate, and "
             "I found that soft blanket you like. Don't worry about anything tonight, okay? We can just sit, and talk, "
             "and watch something silly together."),
}
SPEED = {"boy": 1.05, "girl": 1.0}
# voices already used: bm_fable narrator, am_puck Mr. Sure, af_heart Proof, hm_psi Son, hf_alpha Mum (am_echo: retired stinger)
CANDIDATES = {"boy": ["am_liam", "am_michael", "am_eric"], "girl": ["af_bella", "af_sarah", "af_nova"]}
SEEDS = [101, 202, 303, 404]
SEEDS6 = [101, 202, 303, 404, 505, 606]
S8 = [101, 202, 303, 404, 505, 606, 707, 808]
R2B, R2G = ["am_eric", "am_liam"], ["af_sarah", "af_nova"]       # round 2 voices (the top two per role after round 1)

# Line table. text = script spelling (captions, WER); tts = text sent to Chatterbox; set = (exaggeration, cfg, temp);
# gap = silence between sentence calls; max_s = speech length the shot allows (script-v1 shot table).
# script-v1.1: shot 1 (3.5 s) holds BOY 0, GIRL 0, BOY 0b, GIRL 1, BOY 1; shot 2 = 2.0 s; shot 3 = 4.0 s (BOY 2
# target 3.0-3.5 s); shot 4 = 2.0 s with a 0.5 s glance first (BOY 3 ~1.5 s); shot 5 gives GIRL 3 a 1.5 s close-up;
# shot 6e = 4.0 s for GIRL 4 + BOY 4 + a 1 s hold.
LINES = {
    # shot 1 (0-3.5 s, v1.1): BOY 0, GIRL 0, BOY 0b, GIRL 1, BOY 1 all have to fit, so every line is bright and quick
    "boy_00": dict(role="boy", text="Hey, sweetheart!", variants={"a": "Hey, sweetheart!",
                   "b": dict(tts="Hey sweetheart!", set=(0.85, 0.50, 0.80))},
                   set=(0.70, 0.50, 0.80), gap=0.0, max_s=0.75, mood="giddy", seeds=SEEDS6),
    "girl_00": dict(role="girl", text="Hey babe, you home?", variants={"a": "Hey babe, you home?",
                    "b": dict(tts="Hey babe, you home?", set=(0.65, 0.50, 0.75)),
                    # round 2 (faster)
                    "d": dict(tts="Hey babe, you home?", set=(0.65, 0.70, 0.75), voices=R2G)},
                    set=(0.50, 0.50, 0.70), gap=0.0, max_s=0.95, mood="sweet", seeds=SEEDS6),
    "boy_00b": dict(role="boy", text="Yeah!", variants={"a": "Yeah!", "b": dict(tts="Yeah!", set=(0.90, 0.40, 0.80))},
                    set=(0.70, 0.50, 0.80), gap=0.0, max_s=0.45, mood="giddy", seeds=SEEDS6),
    "girl_01": dict(role="girl", text="Good. I'm on my way to see you.", variants={
                    "a": "Good. I'm on my way to see you.",
                    "b": dict(tts="Good, I'm on my way to see you.", split=False),
                    "c": dict(tts="Good! I'm on my way to see you!", set=(0.65, 0.50, 0.75)),
                    # round 2 (faster, one call)
                    "d": dict(tts="Good, I'm on my way to see you.", split=False, set=(0.60, 0.70, 0.70), voices=R2G),
                    "e": dict(tts="Good, I'm on my way to see you.", split=False, set=(0.75, 0.60, 0.75), voices=R2G)},
                    set=(0.50, 0.50, 0.70), gap=0.08, max_s=1.4, mood="sweet", seeds=SEEDS6),
    "boy_01": dict(role="boy", text="I can't WAIT!", variants={"a": "I can't WAIT!", "b": "I can't wait!"},
                   set=(0.90, 0.30, 0.80), gap=0.0, max_s=0.95, mood="giddy", seeds=SEEDS6),
    "girl_02": dict(role="girl", text="One thing… I'm on my period.", variants={
                    "a": dict(tts="One thing. I'm on my period.", gap=0.28),
                    "b": dict(tts="One thing... I'm on my period.", split=False)},
                    set=(0.45, 0.50, 0.70), gap=0.28, max_s=1.9, mood="sweet"),
    # BOY 2, one call (for comparison)
    "boy_02": dict(role="boy", text="I can't wait… I mean… I can't… wait.", variants={
                   "a": dict(tts="I can't wait... I mean... I can't... wait.", split=False),
                   # assemblies built in score (not rendered)
                   "b": dict(asm="seed", p3="a"), "c": dict(asm="seed", p3="c"), "x1": dict(asm="best", rank=0), "x2": dict(asm="best", rank=1),
                   # m: hand-picked pieces per voice (round 1 pitch: p1 high, p2 lower, p3 stressed, p4 lowest and falling)
                   "m": dict(asm="list", pieces={"am_eric": [("a", 202), ("a", 606), ("c", 101), ("a", 101)],
                                                 "am_liam": [("a", 606), ("a", 202), ("c", 101), ("b", 404)]})},
                   set=(0.40, 0.30, 0.70), gap=0.0, max_s=3.6, min_s=2.8, mood="deflate", seeds=SEEDS6),
    # BOY 2 pieces: energy drains piece by piece (lower exaggeration and cfg = flatter, slower)
    "boy_02p1": dict(role="boy", text="I can't wait", variants={"a": "I can't wait..."}, piece=1,
                     set=(0.55, 0.35, 0.70), gap=0.0, max_s=1.1, mood="", seeds=SEEDS6),
    "boy_02p2": dict(role="boy", text="I mean", variants={"a": "I mean..."}, piece=2,
                     set=(0.30, 0.30, 0.60), gap=0.0, max_s=0.8, mood="", seeds=SEEDS6),
    "boy_02p3": dict(role="boy", text="I can't", variants={"a": "I can't...", "c": "I CAN'T..."}, piece=3,
                     set=(0.55, 0.30, 0.70), gap=0.0, max_s=0.85, mood="stress", seeds=SEEDS6),
    "boy_02p4": dict(role="boy", text="wait", variants={"a": "wait.", "b": "wait..."}, piece=4,
                     set=(0.25, 0.30, 0.60), gap=0.0, max_s=0.75, mood="fall", seeds=SEEDS6),
    # v1.1: shorter line; shot 4 is 2.0 s and opens on a ~0.5 s glance, so ~1.5 s of fast panic
    "boy_03": dict(role="boy", text="My neighbour's house is ON FIRE! Gotta go!", variants={
                   "a": "My neighbour's house is ON FIRE! Gotta go!",
                   "b": dict(tts="My neighbor's house is on fire! Gotta go!", set=(0.90, 0.30, 0.80)),
                   "c": dict(tts="My neighbor's house is on fire! Gotta go!", split=False),
                   # round 2 (faster): hotter exaggeration, higher cfg, one call or no gap
                   "d": dict(tts="My neighbor's house is on fire! Gotta go!", split=False, set=(1.00, 0.70, 0.80), voices=R2B, seeds=S8),
                   "e": dict(tts="My neighbor's house is on fire! Gotta go!", gap=0.0, set=(1.00, 0.70, 0.80), voices=R2B, seeds=S8),
                   "f": dict(tts="My neighbor's house is on fire! Gotta go!", split=False, set=(1.20, 0.50, 0.85), voices=R2B, seeds=S8)},
                   set=(0.85, 0.50, 0.80), gap=0.05, max_s=1.5, mood="panic", seeds=SEEDS6),
    "girl_03": dict(role="girl", text="Oh no! I'm on your street. I'll help!", variants={
                    "a": "Oh no! I'm on your street. I'll help!",
                    "b": dict(tts="Oh no! I'm on your street. I'll help!", split=False),
                    "c": dict(tts="Oh no! I'm on your street. I'll help!", set=(0.40, 0.50, 0.65)),
                    # round 2 (faster, still sincere): one call
                    "d": dict(tts="Oh no! I'm on your street. I'll help!", split=False, set=(0.60, 0.70, 0.70), voices=R2G, seeds=S8),
                    "e": dict(tts="Oh no! I'm on your street. I'll help!", split=False, set=(0.75, 0.60, 0.70), voices=R2G, seeds=S8),
                    "f": dict(tts="Oh no! I'm on your street, I'll help!", split=False, set=(0.60, 0.70, 0.70), voices=R2G, seeds=S8)},
                    # v1.1: COMPLETELY sincere, worried and kind (no edge): moderate exaggeration, scored like "sweet"
                    set=(0.55, 0.50, 0.70), gap=0.05, max_s=1.5, mood="sweet", seeds=SEEDS6),
    "girl_04": dict(role="girl", text="I just came for cuddles.", variants={"a": "I just came for cuddles.",
                    "b": dict(tts="I just came for cuddles.", set=(0.35, 0.50, 0.60))},
                    set=(0.50, 0.50, 0.70), gap=0.0, max_s=2.0, mood="sweet"),
    "boy_04": dict(role="boy", text="…Cuddles?", variants={"a": "Cuddles?", "b": dict(tts="Cuddles?", set=(0.20, 0.50, 0.60))},
                   set=(0.30, 0.50, 0.70), gap=0.0, max_s=1.0, mood="tiny", seeds=SEEDS6),
}
# ---- script v1.2 (2026-11-21): new opening + new BOY 3 + BOY 5; am_eric only (cast). Output names via picks "src_line".
V12 = dict(voices=["am_eric"], seeds=S8)
LINES.update({
    "boy_00L": dict(role="boy", text="Hey, sweetheart.", v12=True, variants={          # lazy, flat, half-asleep
                    "l1": dict(tts="Hey, sweetheart.", set=(0.25, 0.30, 0.60), **V12),
                    "l2": dict(tts="Hey... sweetheart.", set=(0.15, 0.40, 0.50), split=False, **V12)},
                    set=(0.25, 0.30, 0.60), gap=0.0, max_s=1.3, mood="lazy"),
    "boy_00bL": dict(role="boy", text="Yeah.", v12=True, variants={
                     "l1": dict(tts="Yeah.", set=(0.25, 0.30, 0.60), **V12),
                     "l2": dict(tts="Yeah.", set=(0.15, 0.40, 0.50), **V12)},
                     set=(0.25, 0.30, 0.60), gap=0.0, max_s=0.7, mood="lazy"),
    "boy_01N": dict(role="boy", text="Oh REALLY? I can't WAIT!", v12=True, variants={    # bursting, excited
                    "r1": dict(tts="Oh really? I can't wait!", gap=0.10, **V12),
                    "r2": dict(tts="Oh REALLY? I can't WAIT!", gap=0.10, **V12),
                    "r3": dict(tts="Oh really? I can't wait!", split=False, set=(1.00, 0.50, 0.80), **V12)},
                    set=(0.90, 0.30, 0.80), gap=0.10, max_s=2.0, mood="giddy"),
    "boy_03N": dict(role="boy", text="I can't… WAIT! My neighbour's house is on fire! I have to go!", v12=True, variants={
                    # a: 3 calls ("I can't... WAIT!" / "My neighbor's..." / "I have to go!")
                    "a": dict(tts="I can't... WAIT! My neighbor's house is on fire! I have to go!", set=(0.80, 0.40, 0.80), gap=0.08, **V12),
                    # assemblies of the pieces below: hesitant "I can't..." + 0.40 s + "Wait!" + 0.12 s + the urgent rest
                    "b": dict(asm="seed3", p2="a"), "c": dict(asm="seed3", p2="c"), "x1": dict(asm="best3", rank=0), "x2": dict(asm="best3", rank=1)},
                    set=(0.80, 0.40, 0.80), gap=0.08, max_s=3.6, mood="panic"),
    "boy_03Np1": dict(role="boy", text="I can't", piece=1, v12=True, variants={"a": dict(tts="I can't...", **V12)},
                      set=(0.35, 0.30, 0.60), gap=0.0, max_s=0.9, mood=""),
    "boy_03Np2": dict(role="boy", text="wait", piece=2, v12=True, variants={"a": dict(tts="Wait!", **V12), "c": dict(tts="WAIT!", **V12)},
                      set=(0.90, 0.30, 0.80), gap=0.0, max_s=0.6, mood="giddy"),
    "boy_03Np3": dict(role="boy", text="My neighbour's house is on fire! I have to go!", piece=3, v12=True,
                      variants={"a": dict(tts="My neighbor's house is on fire! I have to go!", **V12)},
                      set=(0.85, 0.50, 0.80), gap=0.05, max_s=2.2, mood="panic"),
    "boy_05": dict(role="boy", text="Sorry! Sorry! Sorry!", v12=True, variants={         # wincing, rising panic
                   "a": dict(tts="Sorry! Sorry! Sorry!", gap=0.06, **V12),
                   "b": dict(tts="Sorry! Sorry! Sorry!", split=False, set=(0.90, 0.40, 0.80), **V12),
                   "c": dict(tts="Sorry, sorry, sorry!", split=False, set=(1.00, 0.50, 0.80), **V12)},
                   set=(0.80, 0.40, 0.80), gap=0.06, max_s=1.6, min_s=1.3, mood="panic"),
    # BOY 2 short: the first two pieces of the v1.1 final (m), same pause
    "boy_02s": dict(role="boy", text="I can't wait… I mean…", v12=True, variants={"a": dict(asm="fixed")},
                    set=(0.55, 0.35, 0.70), gap=0.0, max_s=2.0, mood=""),
})
P3N = ["boy_03Np1", "boy_03Np2", "boy_03Np3"]
GAPS3N = [0.40, 0.12]
PIECES = ["boy_02p1", "boy_02p2", "boy_02p3", "boy_02p4"]
ASM_TARGET, ASM_W, ASM_GAP = 3.4, [1.0, 0.9, 1.25], (0.25, 0.70)   # speech target, pause weights, pause clamp
FINAL_LINES = [k for k, l in LINES.items() if not l.get("piece") and not l.get("v12")]   # v1.1 casting ranking
# existing cast, for the "clearly distinct" check (raw refs + final takes)
P4 = REPO / "remotion/public/episodes/004/voice"
CAST = {"narrator": [CV / "refs/ref_narrator_bm_fable.wav", REPO / "remotion/public/episodes/003/voice_v2/N01.wav"],
        "sure": [CV / "refs/ref_sure_am_puck.wav", REPO / "remotion/public/episodes/003/voice_v2/S01.wav"],
        "proof": [CV / "refs/ref_proof_af_heart.wav", REPO / "remotion/public/episodes/003/voice_v2/P01.wav"],
        "son": [CV / "refs/ref_son_hm_psi.wav", P4 / "son_01.wav", P4 / "son_02.wav"],
        "mum": [CV / "refs/ref_mum_hf_alpha.wav", P4 / "mum_01.wav"]}


def ref_path(role, voice):
    return CV / "refs" / f"ref_{role}_{voice}.wav"


# ------------------------------------------------------------------------------------------------ helpers
def words(t):
    t = t.lower().replace("’", "'").replace("neighbour", "neighbor")
    return [w.strip("'") for w in re.findall(r"[a-z0-9']+", t) if w.strip("'")]


def wer(ref, hyp):
    import numpy as np
    r, h = words(ref), words(hyp)
    d = np.zeros((len(r) + 1, len(h) + 1), dtype=int)
    d[:, 0] = range(len(r) + 1); d[0, :] = range(len(h) + 1)
    for i in range(1, len(r) + 1):
        for j in range(1, len(h) + 1):
            d[i, j] = min(d[i - 1, j] + 1, d[i, j - 1] + 1, d[i - 1, j - 1] + (r[i - 1] != h[j - 1]))
    return round(d[-1, -1] / max(1, len(r)), 3), len(h) - len(r)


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
        return dict(dur=0.0, maxgap=0.0, f0=0.0, spread=0.0, end_st=0.0, clip=0.0)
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
                end_st=round(end_st, 2), clip=round(float(np.mean(np.abs(y) > 0.99)), 4))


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


# ------------------------------------------------------------------------------------------------ refs
def cmd_refs(_):
    for role, vs in CANDIDATES.items():
        for v in vs:
            if ref_path(role, v).exists():
                print("exists", ref_path(role, v).name, flush=True)
                continue
            cmd = [sys.executable, str(REPO / "voice/tts.py"), "ref", "--role", role, "--voice", v,
                   "--text", REF_TEXT[role], "--speed", str(SPEED[role])]
            print(" ".join(cmd[2:7]), flush=True)
            subprocess.run(cmd, check=True)


# ------------------------------------------------------------------------------------------------ render
def variant(lid, var):
    """Resolved settings of one variant: a plain string inherits the line's settings, a dict overrides them."""
    l = LINES[lid]
    v = l["variants"][var]
    v = dict(tts=v) if isinstance(v, str) else dict(v)
    v.setdefault("set", l["set"]); v.setdefault("gap", l["gap"]); v.setdefault("split", True)
    v.setdefault("voices", CANDIDATES[l["role"]]); v.setdefault("seeds", l.get("seeds", SEEDS))
    return v


def take_path(voice, line, var, seed):
    return TAKES / voice / f"{line}{'' if var == 'a' else '-' + var}__s{seed}.wav"


def cmd_render(_):
    jobs = []
    for lid, l in LINES.items():
        for var in l["variants"]:
            vs = variant(lid, var)
            if "asm" in vs:
                continue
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


# ------------------------------------------------------------------------------------------------ BOY 2 assembly
def assemble(pieces, out, fixed_gaps=None):
    """pieces: 4 take paths (p1..p4). Trim each to its voice, join with pauses sized so the speech is ~ASM_TARGET s.
    No time-stretch or pitch change: only silence is added. Writes a 24 kHz PCM16 take plus a sidecar .json."""
    import numpy as np, soundfile as sf
    segs = []
    for fp in pieces:
        y, sr = sf.read(str(fp), dtype="float32")
        a, b, _, _ = span(y, sr, below_peak_db=45.0, floor_db=-60.0)
        y = y[max(0, int((a - 0.02) * sr)):min(len(y), int((b + 0.02) * sr))].copy()
        f = int(0.005 * sr); y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
        segs.append(y)
    speech = sum(len(s) for s in segs) / sr
    unit = (ASM_TARGET - speech) / sum(ASM_W)
    gaps = list(fixed_gaps) if fixed_gaps else [round(min(ASM_GAP[1], max(ASM_GAP[0], unit * w)), 3) for w in ASM_W]
    pad = np.zeros(int(0.12 * sr), np.float32)
    parts = [pad]
    for i, s in enumerate(segs):
        if i:
            parts.append(np.zeros(int(gaps[i - 1] * sr), np.float32))
        parts.append(s)
    parts.append(pad)
    y = np.concatenate(parts)
    Path(out).parent.mkdir(parents=True, exist_ok=True)
    sf.write(str(out), y, sr, subtype="PCM_16")
    json.dump(dict(pieces=[str(p) for p in pieces], gaps=gaps, pieces_s=round(speech, 2)), open(Path(out).with_suffix(".json"), "w"), indent=1)
    return gaps


def piece_info(fp):
    """(line, var, seed) of a piece take path."""
    p = Path(fp); stem, seed = p.stem.split("__s")
    lid, var = (stem.split("-") + ["a"])[:2]
    return lid, var, int(seed)


# ------------------------------------------------------------------------------------------------ score
def penalty(r):
    l = LINES[r["line"]]
    p = 2.0 * bool(r["broken"]) + r["wer"]
    p += max(0.0, r["dur"] - l["max_s"]) * 0.5                     # too long for the shot
    p += max(0.0, l.get("min_s", 0) - r["dur"]) * 0.5               # BOY 2: too rushed for the shot
    mood = l["mood"]
    if mood in ("giddy", "panic", "stress"):
        p -= 0.02 * min(r["spread"], 10)                            # livelier pitch
    if mood == "fall":
        p -= 0.02 * min(max(0.0, -r["end_st"]), 6)                  # last "wait": falling, deflated
    if mood == "lazy":
        p += 0.03 * max(0.0, r["spread"] - 5.0)                     # v1.2 lazy BOY 0: flat, half-asleep
    if mood == "sweet":
        p += 0.02 * max(0.0, r["spread"] - 8.0)                     # warm, not sing-song
    return round(p, 3)


def score_file(asr, cast, fp, voice, lid, var, seed):
    l = LINES[lid]
    hyp = transcribe(asr, fp)
    w, extra = wer(l["text"], hyp)
    f = feats(fp)
    e = embed(fp)
    sim = {k: round(float(max(e @ c for c in cs)), 3) for k, cs in cast.items() if cs}
    why = []
    if w > (0 if len(words(l["text"])) <= 3 else 0.2): why.append("words")
    if extra > 0: why.append("extra words")
    if f["maxgap"] > (1.0 if lid == "boy_02" else 0.8): why.append("dead air")
    if f["clip"] > 0.001: why.append("clipping")
    if f["dur"] > 2 * l["max_s"]: why.append("length")
    r = dict(file=str(fp), role=l["role"], voice=voice, line=lid, var=var, seed=int(seed), asr=hyp, wer=w, extra=extra,
             broken="; ".join(why), sim_cast=sim, emb=e.tolist(), **f)
    r["pen"] = penalty(r)
    print(f"{voice:10s} {lid}-{var} s{seed} dur={f['dur']:.2f} wer={w} pen={r['pen']} sim={sim} asr='{hyp}' {r['broken']}", flush=True)
    return r


def cmd_score(_):
    import numpy as np, glob
    asr = asr_model()
    cast = {k: [embed(p) for p in ps if Path(p).exists()] for k, ps in CAST.items()}
    print("cast refs:", {k: len(v) for k, v in cast.items()}, flush=True)
    asm_vars = [k for k, v in LINES["boy_02"]["variants"].items() if isinstance(v, dict) and "asm" in v]
    for fp in glob.glob(str(TAKES / "*" / "boy_02-*")):          # assemblies are rebuilt every time
        if piece_info(fp.replace(".json", ".wav"))[1] in asm_vars:
            os.remove(fp)
    for pat in ("boy_03N-*", "boy_02s__*"):
        for fp in glob.glob(str(TAKES / "*" / pat)):
            lid, var, _ = piece_info(fp.replace(".json", ".wav"))
            if "asm" in variant(lid, var):
                os.remove(fp)
    cache_p = WORK / "score_cache.json"
    cache = json.load(open(cache_p)) if cache_p.exists() else {}
    rows = []
    for fp in sorted(glob.glob(str(TAKES / "*" / "*.wav"))):
        lid, var, seed = piece_info(fp)
        key = f"{fp}@{os.path.getmtime(fp)}"
        if key in cache:
            r = dict(cache[key]); r["pen"] = penalty(r); rows.append(r); continue
        r = score_file(asr, cast, fp, Path(fp).parent.name, lid, var, seed)
        cache[key] = r; rows.append(r)
    json.dump(cache, open(cache_p, "w"))
    # BOY 2 assemblies
    for v in CANDIDATES["boy"]:
        made = []
        for sd in SEEDS6:
            for asm, p3 in (("b", "a"), ("c", "c")):
                ps = [take_path(v, "boy_02p1", "a", sd), take_path(v, "boy_02p2", "a", sd), take_path(v, "boy_02p3", p3, sd),
                      take_path(v, "boy_02p4", "a", sd)]
                if all(p.exists() for p in ps):
                    made.append((take_path(v, "boy_02", asm, sd), ps))
        for mv, mp in LINES["boy_02"]["variants"]["m"]["pieces"].items():
            if mv == v:
                ps = [take_path(v, pid, pv, psd) for pid, (pv, psd) in zip(PIECES, mp)]
                if all(p.exists() for p in ps):
                    made.append((take_path(v, "boy_02", "m", 1), ps))
        for rank in (0, 1):
            ps = []
            for pid in PIECES:
                c = sorted((r for r in rows if r["voice"] == v and r["line"] == pid), key=lambda r: r["pen"])
                if len(c) > rank:
                    ps.append(Path(c[rank]["file"]))
            if len(ps) == 4:
                made.append((take_path(v, "boy_02", f"x{rank + 1}", rank + 1), ps))
        fixed = {}
        if v == "am_eric":   # v1.2 assemblies
            for sd in S8:
                for asm, p2 in (("b", "a"), ("c", "c")):
                    ps = [take_path(v, "boy_03Np1", "a", sd), take_path(v, "boy_03Np2", p2, sd), take_path(v, "boy_03Np3", "a", sd)]
                    if all(p.exists() for p in ps):
                        out = take_path(v, "boy_03N", asm, sd); made.append((out, ps)); fixed[str(out)] = GAPS3N
            for rank in (0, 1):
                ps = []
                for pid in P3N:
                    c = sorted((r for r in rows if r["voice"] == v and r["line"] == pid), key=lambda r: r["pen"])
                    if len(c) > rank:
                        ps.append(Path(c[rank]["file"]))
                if len(ps) == 3:
                    out = take_path(v, "boy_03N", f"x{rank + 1}", rank + 1); made.append((out, ps)); fixed[str(out)] = GAPS3N
            mp = LINES["boy_02"]["variants"]["m"]["pieces"][v]
            ps = [take_path(v, pid, pv, psd) for pid, (pv, psd) in zip(PIECES[:2], mp[:2])]
            out = take_path(v, "boy_02s", "a", 1); made.append((out, ps)); fixed[str(out)] = "m_first_gap"
        for out, ps in made:
            fg = fixed.get(str(out))
            if fg == "m_first_gap":       # the m assembly was written earlier in this loop: reuse its first pause
                fg = json.load(open(take_path(v, "boy_02", "m", 1).with_suffix(".json")))["gaps"][:1]
            gaps = assemble(ps, out, fg)
            lid, var, seed = piece_info(out)
            r = score_file(asr, cast, out, v, lid, var, seed)
            r["pieces"] = [str(p) for p in ps]; r["gaps"] = gaps
            rows.append(r)
    vemb = {}
    for r in rows:
        vemb.setdefault((r["role"], r["voice"]), []).append(np.array(r["emb"]))
    vemb = {k: (np.mean(v, 0) / np.linalg.norm(np.mean(v, 0))) for k, v in vemb.items()}
    ranking = {}
    for role, vs in CANDIDATES.items():
        out = []
        for v in vs:
            rr = [r for r in rows if r["voice"] == v and r["role"] == role and not LINES[r["line"]].get("v12")]
            best = {}
            for lid in [k for k in FINAL_LINES + PIECES if LINES[k]["role"] == role]:
                c = sorted((r for r in rr if r["line"] == lid), key=lambda r: r["pen"])
                if c:
                    best[lid] = [dict(file=x["file"], var=x["var"], seed=x["seed"], pen=x["pen"], wer=x["wer"], dur=x["dur"],
                                      spread=x["spread"], end_st=x["end_st"], broken=x["broken"], asr=x["asr"]) for x in c[:3]]
            fr = [r for r in rr if not LINES[r["line"]].get("piece")]
            cast_sim = max(max(r["sim_cast"].values()) for r in fr) if fr else 1
            mean_cast_sim = float(np.mean([max(r["sim_cast"].values()) for r in fr])) if fr else 1
            score = float(np.mean([best[k][0]["pen"] for k in FINAL_LINES if k in best]))
            broken_rate = sum(bool(r["broken"]) for r in rr) / max(1, len(rr))
            dist_pen = max(0.0, mean_cast_sim - 0.75) * 2
            nearest = {}
            for r in fr:
                for k, s in r["sim_cast"].items():
                    nearest.setdefault(k, []).append(s)
            out.append(dict(voice=v, score=round(score, 3), broken_rate=round(broken_rate, 2), mean_cast_sim=round(mean_cast_sim, 3),
                            max_cast_sim=round(cast_sim, 3), sim_by_cast={k: round(float(np.mean(s)), 3) for k, s in nearest.items()},
                            total=round(score + 0.5 * broken_rate + dist_pen, 3),
                            f0=round(float(np.median([r["f0"] for r in rr if r["f0"]])), 1), best=best))
        ranking[role] = sorted(out, key=lambda c: c["total"])
    cross = {f"{a[1]}~{b[1]}": round(float(vemb[a] @ vemb[b]), 3) for a in vemb for b in vemb if a[0] == "boy" and b[0] == "girl"}
    for r in rows:
        r.pop("emb")
    json.dump(rows, open(WORK / "scores.json", "w"), indent=1)
    json.dump(dict(ranking=ranking, boy_girl_sim=cross), open(WORK / "ranking.json", "w"), indent=1)
    for role, cs in ranking.items():
        for c in cs:
            print(role, c["voice"], "total", c["total"], "score", c["score"], "broken", c["broken_rate"], "cast_sim",
                  c["mean_cast_sim"], c["max_cast_sim"], c["sim_by_cast"], "f0", c["f0"])
    print("boy~girl similarity", json.dumps(cross))


# ------------------------------------------------------------------------------------------------ finalize
def master(fp, out, sr_out=48000, pad=0.05, tone_db=-70.0, target_rms=-20.0, peak_cap=-3.0):
    """Same master as Cases #001-#004 (episodes/004-delete-for-me/voice/voice_004.py master(), copied)."""
    import numpy as np, librosa, soundfile as sf
    y, sr = sf.read(str(fp), dtype="float32")
    a, b, _, _ = span(y, sr, below_peak_db=45.0, floor_db=-60.0)
    y = y[max(0, int((a - 0.02) * sr)):min(len(y), int((b + 0.02) * sr))]
    f = int(0.005 * sr)
    y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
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


def settings_row(lid, var, src):
    """TTS text and settings of a take; for a BOY 2 assembly, one entry per piece (from the sidecar)."""
    vs = variant(lid, var)
    if "asm" not in vs:
        e, c, t = vs["set"]
        return dict(tts_text=vs["tts"], split=vs["split"], exaggeration=e, cfg_weight=c, temperature=t, gap=vs["gap"])
    side = json.load(open(Path(src).with_suffix(".json")))
    pieces = []
    for p in side["pieces"]:
        plid, pvar, psd = piece_info(p)
        pv = variant(plid, pvar); e, c, t = pv["set"]
        pieces.append(dict(tts_text=pv["tts"], exaggeration=e, cfg_weight=c, temperature=t, seed=psd, take=p))
    return dict(tts_text=" / ".join(p["tts_text"] for p in pieces), assembled=True, pieces=pieces, gaps=side["gaps"])


def cmd_finalize(args):
    """picks.json: {"final": {line: {voice, var, seed}}, "alt": [{line, voice, var, seed}, ...]}"""
    picks = json.load(open(args[0] if args else EP / "picks.json"))
    scores = {(r["voice"], r["line"], r["var"], r["seed"]): r for r in json.load(open(WORK / "scores.json"))}
    man = dict(script=SCRIPT, lines=[], alt=[])
    dialog = WORK / "dialog"; dialog.mkdir(parents=True, exist_ok=True)
    if (EP / "alt").exists():
        shutil.rmtree(EP / "alt")
    asr = asr_model()
    finals = [dict(v, out=k, line=v.get("src_line", k)) for k, v in picks["final"].items()]
    for kind, items in (("final", finals), ("alt", picks["alt"])):
        for p in items:
            l = LINES[p["line"]]
            src = take_path(p["voice"], p["line"], p["var"], p["seed"])
            name = f"{p['out']}.wav" if kind == "final" else f"{p['line']}__{p['voice']}__s{p['seed']}{'' if p['var'] == 'a' else '-' + p['var']}.wav"
            out = EP / name if kind == "final" else EP / "alt" / name
            total = master(src, out)
            f = feats(out)
            hyp = transcribe(asr, out)
            sc = scores[(p["voice"], p["line"], p["var"], p["seed"])]
            row = dict(file=str(out.relative_to(REPO)), line=p.get("out", p["line"]), src_line=p["line"], speaker=l["role"], text=l["text"], voice=p["voice"],
                       var=p["var"], ref=f"cartoon_voice/refs/ref_{l['role']}_{p['voice']}.wav", model="chatterbox std 0.1.7",
                       seed=p["seed"], **settings_row(p["line"], p["var"], src), seconds_file=total, seconds_speech=f["dur"],
                       max_s=l["max_s"], fits=bool(f["dur"] <= l["max_s"]), f0=f["f0"], asr_master=hyp, wer_take=sc["wer"],
                       pen=sc["pen"], sim_cast=sc["sim_cast"], source_take=str(src))
            man["lines" if kind == "final" else "alt"].append(row)
            print(kind, name, total, f["dur"], hyp, flush=True)
            if kind == "final":
                d = dialog / f"{p['out']}.txt"; d.write_text(re.sub(r"\s+", " ", l["text"].replace("…", " ")).strip() + "\n")
                env = dict(os.environ, LIPSYNC_IN_JOB="1")
                subprocess.run(["bash", str(REPO / "scripts/lipsync.sh"), str(out), str(out.with_suffix(".json")), str(d)],
                               check=True, env=env)
    json.dump(man, open(EP / "manifest.json", "w"), indent=1)
    wj = {}
    for row in man["lines"]:
        out = REPO / row["file"]
        wj[row["line"]] = word_times(asr, out, row["text"])
        print("words", row["line"], json.dumps(wj[row["line"]]), flush=True)
    json.dump(wj, open(EP / "words.json", "w"), indent=1)
    PUB.mkdir(parents=True, exist_ok=True)
    for row in man["lines"]:
        out = REPO / row["file"]
        for f in (out, out.with_suffix(".json")):
            shutil.copy2(f, PUB / f.name)
    shutil.copy2(EP / "words.json", PUB / "words.json")
    print("copied finals ->", PUB, flush=True)


def word_times(asr, fp, text):
    """Word timings from Whisper (word_timestamps, initial_prompt = the script line). When Whisper's word count matches
    the script, the script spelling replaces Whisper's text ("forced" to the known text); otherwise Whisper's words are
    kept and the entry is flagged."""
    import soundfile as sf
    info = sf.info(str(fp))
    segs, _ = asr.transcribe(str(fp), language="en", beam_size=5, vad_filter=False, condition_on_previous_text=False,
                             word_timestamps=True, initial_prompt=text)
    ws = [w for s in segs for w in (s.words or [])]
    script = text.split()
    asr_ws = [w.word.strip() for w in ws]
    forced = len(ws) == len(script)
    words_out = [dict(text=(script[i] if forced else asr_ws[i]), start=round(w.start, 3), end=round(w.end, 3))
                 for i, w in enumerate(ws)]
    d = dict(duration=round(info.frames / info.samplerate, 3), words=words_out)
    if not forced:
        d["note"] = f"Whisper heard {len(ws)} words, script has {len(script)}: Whisper text kept: {' '.join(asr_ws)}"
    return d


if __name__ == "__main__":
    cmd, rest = sys.argv[1], sys.argv[2:]
    dict(refs=cmd_refs, render=cmd_render, score=cmd_score, finalize=cmd_finalize)[cmd](rest)
