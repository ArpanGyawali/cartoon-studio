"""Case #002 voice lines (script-v1.md v1.2): narrator (bm_fable), Mr. Sure (am_puck), Proof (af_heart).

Adapted from episodes/001-emu-war/voice-v2/ (voice_pipeline.py: words / wer / span / master / measure; proof_sure.py:
feats / pitch_shift / multi-call render; n00.py: respelled TTS text scored against the real spelling). The helpers are
copied here unchanged so this folder stands on its own.

Every render goes through voice/tts.py's synth(), which verifies the ref (refs folder + manifest + sha256) and has no
fallback voice. Raw takes live in ONE folder, $CV/ep002/takes (punim0406 is at its file-count quota); `finalize --prune`
keeps the top 2 per line and deletes the rest.

    sbatch render.sh                        (GPU)  python voice_pipeline.py render  -> $CV/ep002/takes
    sbatch score.sh                         (CPU)  python voice_pipeline.py score   -> $CV/ep002/scores.json
    sbatch finalize.sh                      (CPU)  python voice_pipeline.py finalize [picks.json] --prune
                                                   top 2 -> takes/, masters -> final/orig/, post shifts -> final/,
                                                   manifest, ASR check, pitch report; then remotion copy + Rhubarb
"""
import json, os, re, shutil, sys
from pathlib import Path

CV = Path(os.environ.get("CV", "/data/gpfs/projects/punim0406/cartoon_voice"))
WORK = CV / "ep002"
TAKES = WORK / "takes"
EP = Path(__file__).resolve().parent                     # episodes/002-brown-mms/voice
REPO = EP.parents[2]
PUB = REPO / "remotion" / "public" / "episodes" / "002" / "voice"
sys.path.insert(0, str(REPO / "voice"))
REFS = {"N": str(CV / "refs" / "ref_narrator_bm_fable.wav"), "S": str(CV / "refs" / "ref_sure_am_puck.wav"),
        "P": str(CV / "refs" / "ref_proof_af_heart.wav")}
SPEAKER = {"N": "narrator", "S": "mr_sure", "P": "proof"}
SETTINGS = {  # exaggeration, cfg_weight, temperature (docs/production-playbook.md section 8)
    "dry": (0.35, 0.50, 0.70),      # narrator dry / payoff
    "setup": (0.50, 0.50, 0.80),    # narrator setup
    "lively": (0.60, 0.45, 0.80),   # narrator hook (Case #001 N00)
    "smug": (0.85, 0.30, 0.80),     # Mr. Sure smug
    "big": (1.00, 0.30, 0.80),      # Mr. Sure excited (S03 only)
    "caught": (0.40, 0.50, 0.70),   # Mr. Sure caught out
    "hopeful": (0.60, 0.40, 0.80),  # Mr. Sure, S04 alternative
    "proof": (0.35, 0.50, 0.70),    # Proof dry (af_heart dryA)
}
# Post (playbook): narrator -1.5 st, Mr. Sure +5 st, both formants at half the shift; Proof none.
SHIFT = {"N": (-1.5, 0.5), "S": (5.0, 0.5), "P": None}
SEEDS = [101, 202, 303, 404, 505, 606, 707, 808, 909, 1010]

# Respelled TTS text (voice/SETUP.md rule): "M&M's" must be "em and ems". Two spellings are tried.
MM = {"mm1": "M and M's", "mm2": "em-and-ems"}

# Each line: id, scene, text (script spelling, used for WER / manifest / captions), syl (target), and
# runs = [(variant, class, n seeds, [(tts segment, gap after in s), ...])]. One generation call per segment.
def L(id, scene, text, syl, runs, **kw):
    return dict(id=id, scene=scene, text=text, syl=syl, runs=runs, **kw)


def mm(seg_fn, cls, n):
    return [(k, cls, n, seg_fn(v)) for k, v in MM.items()]


LINES = [
    L("N01", 1, "A rock band banned brown M&M's.", 8,
      mm(lambda m: [(f"A rock band banned brown {m}.", 0)], "setup", 5)),
    L("N02", 1, "Diva... or genius?", 6,
      [("v0", "setup", 3, [("Diva... or genius?", 0)]), ("v0", "lively", 3, [("Diva... or genius?", 0)])]),
    L("S01", 2, "Diva. Rock stars. Obviously.", 8,
      [("v0", "smug", 8, [("Diva.", 0.15), ("Rock stars.", 0.15), ("Obviously.", 0)])], target=2.4),
    L("P01", 2, "He's sure. Open the file.", 6,
      [("v0", "proof", 6, [("He's sure.", 0.20), ("Open the file.", 0)])], gaps=0.20),
    L("N03", 3, "Van Halen's giant rock show came with a rider:", 12,
      [("v0", "setup", 5, [("Van Halen's giant rock show came with a rider:", 0)])]),
    L("N04", 3, "forty-plus pages of rules.", 7,
      [("v0", "dry", 5, [("Forty-plus pages of rules.", 0)])]),
    L("N05", 4, "And on page forty, under 'Munchies'...", 9,
      [("v0", "setup", 5, [("And on page forty, under Munchies...", 0)])]),
    L("N06", 4, "M&M's. Warning: absolutely no brown ones.", 12,
      mm(lambda m: [(f"{m}.", 0.30), ("Warning: absolutely no brown ones.", 0)], "dry", 4), gaps=0.30),
    L("S02", 5, "Told you. Diva.", 4,
      [("v0", "smug", 10, [("Told you.", 0.15), ("Diva.", 0)])], target=1.3),
    L("N07", 6, "So somebody sorted them. By hand.", 9,
      [("v0", "dry", 5, [("So somebody sorted them.", 0.30), ("By hand.", 0)])], gaps=0.30),
    L("N08", 6, "Back then, there was a tan one too.", 8,
      [("v0", "dry", 5, [("Back then, there was a tan one too.", 0)])]),
    L("N09", 7, "Pueblo, Colorado. The student crew reportedly laughed at the candy line...", 20,
      [("v0", "setup", 4, [("Pueblo, Colorado.", 0.25), ("The student crew reportedly laughed at the candy line...", 0)]),
       ("pw", "setup", 3, [("Pweblo, Colorado.", 0.25), ("The student crew reportedly laughed at the candy line...", 0)])],
      gaps=0.25),
    L("N10", 7, "and passed it on.", 4,
      [("v0", "dry", 10, [("And passed it on.", 0)])]),
    L("N11", 8, "The brown ones stayed.", 4,
      [("v0", "dry", 6, [("The brown ones stayed.", 0)])]),
    L("N12", 9, "Backstage: a food fight.", 5,
      [("v0", "dry", 6, [("Backstage: a food fight.", 0)])]),
    L("N13", 9, "Lasagna met wall.", 5,
      [("v0", "dry", 10, [("Lasagna met wall.", 0)])]),
    L("S03", 10, "Then the stage fell through the floor!", 9,
      [("v0", "smug", 5, [("Then the stage fell through the floor!", 0)]),
       ("v0", "big", 5, [("Then the stage fell through the floor!", 0)])], target=2.3),
    L("N14", 11, "Days later, the university banned rock concerts.", 13,
      [("v0", "setup", 5, [("Days later, the university banned rock concerts.", 0)])]),
    L("N15", 12, "The band says it was a test.", 7,
      [("v0", "dry", 5, [("The band says it was a test.", 0)])]),
    L("N16", 12, "Brown candy meant nobody read the rules closely.", 12,
      [("v0", "setup", 5, [("Brown candy meant nobody read the rules closely.", 0)])]),
    L("N17", 12, "So they re-checked everything.", 7,
      [("v0", "dry", 5, [("So they re-checked everything.", 0)])]),
    L("N18", 14, "Skeptics say it might just have been a joke.", 10,
      [("v0", "dry", 5, [("Skeptics say it might just have been a joke.", 0)])]),
    L("S04", 15, "So... half right?", 3,
      [("one", "caught", 5, [("So... half right?", 0)]),
       ("two", "caught", 5, [("So...", 0.25), ("Half right?", 0)]),
       ("one", "hopeful", 4, [("So... half right?", 0)])], target=1.4),
    L("P02", 15, "Real rule. Page forty. Filed under 'Munchies.'", 10,
      [("v0", "proof", 6, [("Real rule.", 0.30), ("Page forty.", 0.30), ("Filed under Munchies.", 0)])], gaps=0.60),
]
BYID = {l["id"]: l for l in LINES}


def tag(cls):
    e, c, t = SETTINGS[cls]
    return f"{cls}"


def take_path(lid, var, cls, sd):
    return TAKES / f"{lid}__{var}__{cls}__s{sd}.wav"


def tts_text(l, var):
    for v, cls, n, segs in l["runs"]:
        if v == var:
            return " ".join(s for s, _ in segs)
    return l["text"]


# ------------------------------------------------------------------------------------------------ render (GPU)
def cmd_render(args):
    import numpy as np, soundfile as sf, time
    import tts
    for r in REFS.values():
        tts.verify_ref(r)                                   # hard stop before any GPU work (no fallback voice)
    TAKES.mkdir(parents=True, exist_ok=True)
    pad = int(0.12 * tts.SR)
    only = args[args.index("--lines") + 1].split(",") if "--lines" in args else None
    seeds = SEEDS if "--seeds" not in args else [int(x) for x in args[args.index("--seeds") + 1].split(",")]
    t0, n = time.time(), 0
    for l in LINES:
        if only and l["id"] not in only:
            continue
        for var, cls, k, segs in l["runs"]:
            if "--cls" in args and cls != args[args.index("--cls") + 1]:
                continue
            e, c, t = SETTINGS[cls]
            for sd in (seeds[:k] if "--seeds" not in args else seeds):
                out = take_path(l["id"], var, cls, sd)
                if out.exists():
                    continue
                parts = []
                for i, (s, gap) in enumerate(segs):
                    y, sr = tts.synth(s, REFS[l["id"][0]], "std", e, c, t, sd + 1000 * i)   # verify_ref inside
                    parts.append(y[pad:-pad])
                    if gap:
                        parts.append(np.zeros(int(gap * sr), dtype=np.float32))
                z = np.zeros(pad, dtype=np.float32)
                sf.write(out, np.concatenate([z] + parts + [z]), sr, subtype="PCM_16")
                n += 1
        print(f"{l['id']}: {n} takes so far, {time.time() - t0:.0f} s", flush=True)
    print(f"done: {n} takes in {time.time() - t0:.0f} s", flush=True)


# ------------------------------------------------------------------------------------------------ text normalising
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()


def num2words(n):
    if 1900 <= n <= 1999:
        return ONES[n // 100] + " " + num2words(n % 100)
    if n < 20: return ONES[n]
    if n < 100: return TENS[n // 10] + ("" if n % 10 == 0 else " " + ONES[n % 10])
    if n < 1000: return ONES[n // 100] + " hundred" + ("" if n % 100 == 0 else " " + num2words(n % 100))
    return num2words(n // 1000) + " thousand" + ("" if n % 1000 == 0 else " " + num2words(n % 1000))


# "M&M's", "M and M's", "M&Ms", "em-and-ems", "M-n-Ms" -> one token. The respelled "Pweblo" counts as "Pueblo"
# (Whisper usually writes the real spelling back; voice/SETUP.md).
MM_RE = re.compile(r"\b(?:m|em)\s*(?:&|-?\s*and\s*-?|-?n-?|'n')\s*(?:m|em)(?:'?s)\b", re.I)
DVA_RE = re.compile(r"\bd\.\s?va\b", re.I)
SAME = {"rockstars": "rock stars", "rockstar": "rock star", "pweblo": "pueblo", "skeptic": "skeptics", "sceptics": "skeptics", "munchie": "munchies", "okay": "ok"}


def words(t):
    t = MM_RE.sub(" mandms ", t.replace("’", "'"))
    t = DVA_RE.sub("diva", t)                               # Whisper spells "diva" as the game name D.Va (same sound)
    t = re.sub(r"\[[a-z ]+\]", " ", t.lower())
    t = t.replace("+", " plus ")
    t = re.sub(r"(\d),(\d)", r"\1\2", t)
    t = re.sub(r"\d+", lambda m: " " + num2words(int(m.group())) + " ", t)
    t = t.replace("-", " ")
    out = []
    for w in re.findall(r"[a-z']+", t):
        w = w.strip("'")
        if not w: continue
        if w.endswith("'s") and w not in ("he's",): w = w[:-2] + "s"
        out.extend(SAME.get(w, w).split())
    j = []                                                  # "re checked" == "rechecked"; "back stage" == "backstage"
    for w in out:
        if j and (j[-1], w) in (("re", "checked"), ("back", "stage")):
            j[-1] = j[-1] + w
        else:
            j.append(w)
    return j


def nwords(l):
    return len(words(l["text"]))


def wer(ref, hyp):
    import numpy as np
    r, h = words(ref), words(hyp)
    d = np.zeros((len(r) + 1, len(h) + 1), dtype=int)
    d[:, 0] = range(len(r) + 1); d[0, :] = range(len(h) + 1)
    for i in range(1, len(r) + 1):
        for j in range(1, len(h) + 1):
            d[i, j] = min(d[i - 1, j] + 1, d[i, j - 1] + 1, d[i - 1, j - 1] + (r[i - 1] != h[j - 1]))
    return d[-1, -1] / max(1, len(r)), len(h) - len(r)


SYL_RATE = 3.9


def target(l):
    return l.get("target") or round(l["syl"] / SYL_RATE + 0.15 + l.get("gaps", 0), 2)


# ------------------------------------------------------------------------------------------------ features
def span(y, sr, below_peak_db=35.0, floor_db=-55.0):
    """Speech onset/offset (s) from 10 ms RMS frames: first/last frame above max(peak-35 dB, -55 dBFS)."""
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
    """proof_sure.feats: speech span, pitch (pyin 16 kHz, 64 ms frames), centroid, 1-8 kHz flatness, pauses, plus
    voice_pipeline's end pitch move and tail flatness."""
    import numpy as np, librosa, soundfile as sf, soxr
    y, sr = fp if isinstance(fp, tuple) else sf.read(fp, dtype="float32")
    s = span(y, sr)
    if s is None:
        return dict(dur=0.0, on=0, off=0, maxgap=0, clip=0, f0=0, st_std=0, spread=0, end_st=0, tail_flat=0, pauses=[])
    a, b, maxgap, talk = s
    sp = y[int(a * sr):int(b * sr)]
    s16 = soxr.resample(sp, sr, 16000).astype(np.float32)
    f0, vf, _ = librosa.pyin(s16, fmin=60, fmax=500, sr=16000, frame_length=1024, hop_length=160)
    good = vf & ~np.isnan(f0)
    f = f0[good]
    med = float(np.median(f)) if len(f) >= 5 else 0.0
    st = 12 * np.log2(f / med) if med else np.zeros(1)
    end_st = 0.0
    if med:
        tail = f0[-30:]; tail = tail[~np.isnan(tail)]
        end_st = float(12 * np.log2(np.median(tail) / med)) if len(tail) else 0.0
    nfft = 2048 if sr > 30000 else 1024
    S = np.abs(librosa.stft(sp, n_fft=nfft, hop_length=sr // 100))
    e = (S ** 2).sum(0); act = e > e.max() * 10 ** (-3.0)
    cen = librosa.feature.spectral_centroid(S=S, sr=sr)[0][act]
    fr = librosa.fft_frequencies(sr=sr, n_fft=nfft); band = (fr >= 1000) & (fr <= 8000)
    P = S[band][:, act] ** 2 + 1e-12
    flat_hi = float(np.median(10 * np.log10(np.exp(np.mean(np.log(P), 0)) / np.mean(P, 0))))
    hop = sr // 100
    rms = librosa.feature.rms(y=sp, frame_length=2 * hop, hop_length=hop)[0]
    thr = max(10 ** (-55 / 20), rms.max() * 10 ** (-35 / 20))
    pauses, cur = [], 0
    for x in list(rms > thr) + [True]:
        if not x: cur += 1
        else:
            if cur >= 8: pauses.append(round(cur / 100, 2))
            cur = 0
    last = sp[-int(0.15 * sr):]
    tflat = float(np.mean(librosa.feature.spectral_flatness(y=last, n_fft=512, hop_length=128))) if len(last) > 512 else 0.0
    return dict(dur=round(b - a, 2), on=round(a, 2), off=round(b, 2), maxgap=round(maxgap, 2),
                clip=round(float(np.mean(np.abs(y) > 0.99)), 4), f0=round(med, 1),
                st_std=round(float(np.std(st)), 2), spread=round(float(np.percentile(st, 90) - np.percentile(st, 10)), 2),
                end_st=round(end_st, 2), centroid=round(float(np.median(cen)), 0) if len(cen) else 0,
                flat_hi=round(flat_hi, 2), pauses=pauses, tail_flat=round(tflat, 3),
                lvl=round(float(20 * np.log10(np.sqrt(np.mean(sp ** 2)) + 1e-9)), 1))


def f0_frames(fp):
    """All voiced pyin frames (16 kHz, 64 ms) over the speech span: pooled per voice for a robust median."""
    import numpy as np, librosa, soundfile as sf, soxr
    y, sr = sf.read(fp, dtype="float32")
    a, b, _, _ = span(y, sr)
    s16 = soxr.resample(y[int(a * sr):int(b * sr)], sr, 16000).astype(np.float32)
    f0, vf, _ = librosa.pyin(s16, fmin=60, fmax=500, sr=16000, frame_length=1024, hop_length=160)
    return f0[vf & ~np.isnan(f0)]


def late_rel(r):
    import numpy as np, soundfile as sf
    if r.get("w_end") is None or r["off"] - r["w_end"] < 0.3:
        return -99.0
    y, sr = sf.read(r["file"], dtype="float32")
    db = lambda a, b: 20 * np.log10(np.sqrt(np.mean(y[int(a * sr):int(b * sr)] ** 2)) + 1e-9)
    return round(float(db(r["w_end"] + 0.2, r["off"]) - db(r["on"], r["w_end"])), 1)


def asr_model():
    from faster_whisper import WhisperModel
    return WhisperModel("medium.en", device="cpu", compute_type="int8", cpu_threads=int(os.environ.get("SLURM_CPUS_PER_TASK", 4)))


def transcribe(asr, fp):
    if isinstance(fp, tuple):
        import soxr
        fp = soxr.resample(fp[0], fp[1], 16000).astype("float32")
    segs, _ = asr.transcribe(fp if not isinstance(fp, (str, Path)) else str(fp), language="en", beam_size=5,
                             vad_filter=False, condition_on_previous_text=False, word_timestamps=True)
    segs = list(segs)
    ws = [w for s in segs for w in (s.words or [])]
    return (" ".join(s.text.strip() for s in segs), round(ws[0].start, 2) if ws else None,
            round(ws[-1].end, 2) if ws else None)


def judge(r):
    l = BYID[r["line"]]
    tg = target(l)
    w, extra = wer(l["text"], r["asr"])
    reasons = []
    if w > 0: reasons.append(f"WER {w:.2f}")
    if extra > 0: reasons.append("extra words")
    nseg = len(next(segs for v, c, k, segs in l["runs"] if v == r["var"]))
    if not r["dur"]:
        reasons.append("silent")
    else:
        tol = 0.30 if nwords(l) > 3 else 0.40
        if abs(r["dur"] - tg) / tg > tol: reasons.append(f"duration {r['dur']} vs {tg}")
    if r["clip"] > 0.0005: reasons.append("clipping")
    if r["maxgap"] > (0.75 if nseg > 1 else 0.6): reasons.append(f"dead air {r['maxgap']} s")
    tl = r["off"] - r["w_end"] if r.get("w_end") is not None else 0
    if tl > 0.45 and (tl > 0.75 or r.get("late_rel", 0) > -18):
        reasons.append(f"tail {tl:.2f} s past last word ({r.get('late_rel')} dB)")
    if r["tail_flat"] > 0.30: reasons.append(f"noisy tail (flatness {r['tail_flat']})")
    onset_lag = (r["w_start"] - r["on"]) if r.get("w_start") is not None else 0.0
    if onset_lag > 0.45: reasons.append(f"onset {onset_lag:.2f} s before first word")
    n = nwords(l)
    wpm = round(60 * n / r["dur"]) if r["dur"] else 0
    pen = 10 * w + abs(r["dur"] - tg) / tg
    pen += max(0.0, onset_lag - 0.15) + max(0.0, tl - 0.25) * (0.3 if r.get("late_rel", 0) <= -18 else 1.0)
    cls = r["cls"]
    if cls in ("smug", "big", "hopeful"): pen -= 0.01 * min(r["spread"], 10)          # livelier pitch reads as performed
    if cls in ("setup", "lively"): pen -= 0.005 * min(r["spread"], 10)
    if cls in ("dry", "proof"): pen -= 0.01 * min(max(-r["end_st"], 0), 6)            # falling, final ending
    if r["var"] == "pw": pen += 0.05
    if DVA_RE.search(r["asr"]): pen += 0.03                # prefer takes Whisper heard as "Diva"
    if r["line"][0] == "S" and r.get("f0"):
        # voice separation: after the +5 st post, Mr. Sure must stay >= 3 st below Proof (about 196 Hz), i.e. <= 165 Hz
        import math
        post = r["f0"] * 2 ** (SHIFT["S"][0] / 12)
        r["f0_post"] = round(post, 1)
        pen += 0.05 * max(0.0, 12 * math.log2(post / 165.0))                       # prefer the real spelling when both are clean
    r.update(wer=round(w, 3), extra=extra, wpm=wpm, onset_lag=round(onset_lag, 2), reject="; ".join(reasons),
             pen=round(pen, 3), target=tg)
    return r


def parse(fp):
    lid, var, cls, seed = Path(fp).stem.split("__")
    return dict(file=str(fp), line=lid, var=var, cls=cls, seed=int(seed[1:]))


def cmd_score(args):
    asr = asr_model()
    cache = WORK / "scores.json"
    old = {Path(r["file"]).name: r for r in json.load(open(cache))} if cache.exists() else {}
    rows = []
    for fp in sorted(TAKES.glob("[NSP]*__*.wav")):
        if fp.name in old and "--rescore" not in args:
            rows.append(judge(old[fp.name])); continue
        r = parse(fp)
        r["asr"], r["w_start"], r["w_end"] = transcribe(asr, fp)
        r.update(feats(fp)); r["late_rel"] = late_rel(r)
        rows.append(judge(r))
        print(f"{fp.name:44s} dur={r['dur']:.2f} f0={r['f0']} wer={r['wer']:.2f} pen={r['pen']:.2f} asr='{r['asr']}' {r['reject']}", flush=True)
    json.dump(rows, open(cache, "w"), indent=1)
    summary(rows)


def cmd_rejudge(args):
    """Re-apply judge() to the cached ASR + features (no new ASR, no audio read)."""
    cache = WORK / "scores.json"
    rows = [judge(r) for r in json.load(open(cache))]
    json.dump(rows, open(cache, "w"), indent=1)
    summary(rows)


def summary(rows):
    for l in LINES:
        lid = l["id"]
        R = [r for r in rows if r["line"] == lid]
        ok = sorted((r for r in R if not r["reject"]), key=lambda r: r["pen"])
        print(f"{lid} (target {target(l)} s): {len(ok)} clean of {len(R)}; top: " +
              ", ".join(f"{Path(r['file']).stem.split('__', 1)[1]} dur={r['dur']} pen={r['pen']}" for r in ok[:3]))
        if not ok:
            for r in R:
                print(f"     {Path(r['file']).stem}: '{r['asr']}' {r['reject']}")


# ------------------------------------------------------------------------------------------------ mastering + post
def master(fp, out, sr_out=48000, pad=0.05, tone_db=-70.0, target_rms=-20.0, peak_cap=-3.0):
    """Case #001 v2 master: trim to speech (20 ms margin, 5 ms fades), soxr to 48 kHz, -20 dBFS RMS over the speech
    with a -3 dBFS peak cap, 50 ms of -70 dBFS room tone each side and in digital-silence gaps; 24-bit."""
    import numpy as np, librosa, soundfile as sf
    y, sr = sf.read(fp, dtype="float32")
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
    sf.write(out, y, sr_out, subtype="PCM_24")
    return round(len(y) / sr_out, 3), round(20 * np.log10(g), 1)


def pitch_shift(y, sr, steps, alpha=1.0, nfft=2048):
    """proof_sure.pitch_shift: torchaudio phase vocoder + per-frame cepstral envelope correction leaving the formants
    moved by alpha*steps; then -20 dBFS RMS over the speech with a -3 dBFS peak cap. Duration unchanged."""
    import torch, torchaudio, numpy as np, librosa
    hop = nfft // 8
    z = torchaudio.functional.pitch_shift(torch.from_numpy(y)[None], sr, n_steps=steps, bins_per_octave=12,
                                          n_fft=nfft, hop_length=hop)[0].numpy()
    assert len(z) == len(y)
    if alpha < 1.0:
        X = librosa.stft(y, n_fft=nfft, hop_length=hop); Z = librosa.stft(z, n_fft=nfft, hop_length=hop)
        L = int(0.00125 * sr)
        def env(S):
            c = np.fft.irfft(np.log(np.abs(S) + 1e-7), axis=0)
            c[L:-L] = 0
            return np.fft.rfft(c, axis=0).real[: S.shape[0]]
        ex, ez = env(X), env(Z)
        freqs = np.linspace(0, sr / 2, X.shape[0]); r = 2 ** (alpha * steps / 12)
        et = np.stack([np.interp(freqs / r, freqs, ex[:, i]) for i in range(ex.shape[1])], axis=1)
        g = np.clip(et - ez, np.log(10 ** (-18 / 20)), np.log(10 ** (18 / 20)))
        z = librosa.istft(Z * np.exp(g), hop_length=hop, length=len(y)).astype(np.float32)
    a, b, _, _ = span(z, sr)
    rms = np.sqrt(np.mean(z[int(a * sr):int(b * sr)] ** 2)) + 1e-9
    gain = min(10 ** (-20 / 20) / rms, 10 ** (-3 / 20) / (np.abs(z).max() + 1e-9))
    return (z * gain).astype(np.float32)


def measure(fp):
    import soundfile as sf
    y, sr = sf.read(fp, dtype="float32")
    a, b, _, _ = span(y, sr)
    return round(len(y) / sr, 3), round(b - a, 2), round(a, 2), round(b, 2)


def cmd_finalize(args):
    """picks.json (optional): {"N01": ["<take stem a>", "<take stem b>"], ...} overrides the ranking for that line."""
    import numpy as np, soundfile as sf
    rows = json.load(open(WORK / "scores.json"))
    picks = json.load(open(args[0])) if args else {}
    by = {Path(r["file"]).stem: r for r in rows}
    for d in ("takes", "final", "final/orig"):
        (EP / d).mkdir(parents=True, exist_ok=True)
    out, manifest, missing = {}, [], []
    asr = asr_model()
    for order, l in enumerate(LINES, 1):
        lid = l["id"]
        ok = sorted((r for r in rows if r["line"] == lid and not r["reject"]), key=lambda r: r["pen"])
        if lid in picks:
            ok = [by[s] for s in picks[lid]]
        if not ok:
            print(f"!! {lid}: no clean take"); missing.append(lid); continue
        ok = [r for r in ok if Path(r["file"]).exists()]      # raw takes pruned by an earlier run are gone
        sh = SHIFT[lid[0]]

        def post(r):
            """master -> final/orig, post shift -> final; return (passes ASR, steps, alpha, asr text)."""
            master(r["file"], EP / "final" / "orig" / f"{lid}.wav")
            y, sr = sf.read(EP / "final" / "orig" / f"{lid}.wav", dtype="float32")
            z, steps, al = (pitch_shift(y, sr, *sh), *sh) if sh else (y, 0.0, 0.0)
            sf.write(EP / "final" / f"{lid}.wav", z, sr, subtype="PCM_24")
            a, _, _ = transcribe(asr, EP / "final" / f"{lid}.wav")
            w = wer(l["text"], a)[0]
            print(f"{lid} try {Path(r['file']).stem} shift {steps:+} a{al}: WER {w:.2f} '{a}'", flush=True)
            return w == 0, steps, al
        # first candidate whose SHIPPED file (mastered + shifted, read back from the WAV) is still WER 0
        chosen = None
        for r in ok:
            good, steps, al = post(r)
            if good:
                chosen = r; break
        if chosen is None:
            chosen = ok[0]; good, steps, al = post(chosen)
            print(f"!! {lid}: no candidate passes ASR after post; shipping {Path(chosen['file']).stem} flagged", flush=True)
        ab = [chosen] + [r for r in ok if r is not chosen][:1]
        for k, r in zip("ab", ab):
            secs, gain = master(r["file"], EP / "takes" / f"{lid}_{k}.wav")
            e, c, t = SETTINGS[r["cls"]]
            out[f"{lid}_{k}"] = dict(source=Path(r["file"]).name, seconds=secs, gain_db=gain, text=l["text"],
                                     tts_text=tts_text(l, r["var"]), var=r["var"], cls=r["cls"], exaggeration=e,
                                     cfg_weight=c, temperature=t, seed=r["seed"], model="std", asr=r["asr"],
                                     **{x: r.get(x) for x in ("wer", "dur", "wpm", "pen", "f0", "spread", "end_st", "pauses")})
        entry = dict(order=order, file=f"{lid}.wav", scene=l["scene"], speaker=SPEAKER[lid[0]], text=l["text"])
        tt = out[f"{lid}_a"]["tts_text"]
        if tt != l["text"]:
            entry["tts_text"] = tt
        if sh:
            entry.update(pitch_shift_st=steps, formant_shift_st=round(steps * al, 2))
        secs, speech, on, off = measure(EP / "final" / f"{lid}.wav")
        a, _, _ = transcribe(asr, EP / "final" / f"{lid}.wav")
        w = wer(l["text"], a)[0]
        f = feats(EP / "final" / f"{lid}.wav")
        entry.update(duration=secs, speech=speech, speech_onset=on, speech_offset=off,
                     take=f"{lid}_a", seed=out[f"{lid}_a"]["seed"], settings=out[f"{lid}_a"]["cls"])
        out[f"{lid}_a"].update(final_asr=a, final_wer=round(w, 3), final_f0=f["f0"], final_centroid=f["centroid"])
        manifest.append(entry)
        print(f"{lid} {out[f'{lid}_a']['source']} file={secs} speech={speech} f0={f['f0']} final WER {w:.2f} '{a}'", flush=True)
    json.dump(out, open(EP / "takes.json", "w"), indent=1)
    json.dump(dict(episode="002-brown-mms", script="episodes/002-brown-mms/script-v1.md (v1.2)", sample_rate=48000,
                   note=("duration = file length incl. 50 ms room tone each side; speech = voice onset to offset; "
                         "speech_onset / speech_offset in s from the file start; text = script spelling, tts_text = what "
                         "was sent to tts.py when it differs"),
                   voices={"narrator": "bm_fable, -1.5 st in post (formants -0.75)",
                           "mr_sure": "am_puck, +5.0 st in post (formants +2.5)", "proof": "af_heart, no post"},
                   lines=manifest), open(EP / "final" / "manifest.json", "w"), indent=1)
    # pitch per voice on the shipped files
    rep = {}
    for p, who in SPEAKER.items():
        fs = [out[f"{l['file'][:3]}_a"]["final_f0"] for l in manifest if l["file"][0] == p and out[f"{l['file'][:3]}_a"]["final_f0"]]
        rep[who] = dict(median_f0=round(float(np.median(fs)), 1) if fs else None, per_line=fs)
    st = lambda a, b: round(12 * np.log2(rep[a]["median_f0"] / rep[b]["median_f0"]), 2)
    pooled = {}
    for p, who in SPEAKER.items():
        fr = np.concatenate([f0_frames(EP / "final" / l["file"]) for l in manifest if l["file"][0] == p])
        pooled[who] = round(float(np.median(fr)), 1)
        rep[who]["pooled_frame_median_f0"] = pooled[who]
    ps = lambda a, b: round(12 * np.log2(pooled[a] / pooled[b]), 2)
    rep["pooled_gaps_st"] = {"mr_sure-narrator": ps("mr_sure", "narrator"), "proof-mr_sure": ps("proof", "mr_sure"),
                             "proof-narrator": ps("proof", "narrator")}
    rep["gaps_st"] = {"mr_sure-narrator": st("mr_sure", "narrator"), "proof-mr_sure": st("proof", "mr_sure"),
                      "proof-narrator": st("proof", "narrator")}
    rep["narrator_speech_s"] = round(sum(l["speech"] for l in manifest if l["speaker"] == "narrator"), 2)
    rep["narrator_file_s"] = round(sum(l["duration"] for l in manifest if l["speaker"] == "narrator"), 2)
    rep["missing"] = missing
    json.dump(rep, open(EP / "pitch_report.json", "w"), indent=1)
    print("PITCH", json.dumps(rep))
    if "--prune" in sys.argv:
        keep = {v["source"] for v in out.values()}
        gone = [p for p in TAKES.glob("*.wav") if p.name not in keep]
        for p in gone:
            p.unlink()
        print(f"pruned {len(gone)} rejected / unused takes; kept {len(keep)} in {TAKES}")


if __name__ == "__main__":
    cmd, rest = sys.argv[1], [a for a in sys.argv[2:] if a != "--prune"]
    {"render": cmd_render, "score": cmd_score, "finalize": cmd_finalize,
     "summary": lambda a: summary(json.load(open(WORK / "scores.json"))), "rejudge": cmd_rejudge}[cmd](rest)
