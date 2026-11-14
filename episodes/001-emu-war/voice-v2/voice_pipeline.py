"""Case #001 v2 voice lines (script-v2.md): narrator (bm_fable) + Mr. Sure (am_puck).

Adapted from ../voice/voice_pipeline.py (v1). Every render goes through voice/tts.py with one of the TWO approved refs;
tts.py verifies it (manifest + sha256) and has no fallback voice. Raw takes live in ONE folder, $CV/ep001v2/takes
(punim0406 is at its file-count quota) and rejects are deleted by `finalize --prune`.

    python voice_pipeline.py jobs [--round 2]       # writes $CV/ep001v2/jobs_rN.jsonl (text only; login node is fine)
    sbatch ../../../voice/audition/run_audition.sh $CV/ep001v2/jobs_r1.jsonl   # GPU
    python voice_pipeline.py score                  # CPU (sapphire): ASR + features -> $CV/ep001v2/scores.json
    python voice_pipeline.py finalize [picks.json] [--prune]   # top 2 -> takes/, pick -> final/, S03/S04 reuse v1, manifest
"""
import json, os, re, shutil, sys
from pathlib import Path

CV = Path(os.environ.get("CV", "/data/gpfs/projects/punim0406/cartoon_voice"))
WORK = CV / "ep001v2"
TAKES = WORK / "takes"
EP = Path(__file__).resolve().parent            # episodes/001-emu-war/voice-v2
V1 = EP.parent / "voice"
REFS = {"N": str(CV / "refs" / "ref_narrator_bm_fable.wav"), "S": str(CV / "refs" / "ref_sure_am_puck.wav")}

SETTINGS = {  # exaggeration, cfg_weight, temperature (brand/characters.md)
    "dry": (0.35, 0.50, 0.70),      # narrator dry / payoff
    "setup": (0.50, 0.50, 0.80),    # narrator setup
    "smug": (0.85, 0.30, 0.80),     # Mr. Sure smug
}
SEEDS = [101, 202, 303, 404, 505, 606, 707, 808]
NTAKES = {"dry": 4, "setup": 4, "smug": 8}
NARR_WPM = 170

# id, scene, class, text, target speech span (s; None = from wpm), wpm target. Script order is ORDER below.
LINES = [
    dict(id="S01", scene=2, cls="smug", text="Easy. The army.", target=1.6, wpm=None, gap=0.15),
    dict(id="N01", scene=2, cls="dry", text="He's sure.", syl=2),
    dict(id="N02", scene=2, cls="dry", text="Let's check the file.", syl=4),
    dict(id="N03", scene=3, cls="setup", text="Western Australia, nineteen thirty-two.", syl=11),
    dict(id="N04", scene=3, cls="setup", text="Ex-soldiers had been given land to farm.", syl=10),
    dict(id="N05", scene=3, cls="setup", text="The government told them: grow more wheat.", syl=9),
    dict(id="N06", scene=4, cls="dry", text="They did.", syl=2),
    dict(id="N07", scene=4, cls="dry", text="The promised help never came.", syl=7),
    dict(id="N08", scene=5, cls="setup", text="Then, in a dry spell, about twenty thousand emus arrived.", syl=15),
    dict(id="N09", scene=6, cls="setup", text="They flattened the crops, and knocked down the rabbit fences.", syl=13),
    dict(id="N10", scene=6, cls="dry", text="So the rabbits came too.", syl=6),
    dict(id="N11", scene=7, cls="setup", text="Rifles were useless: the birds just scattered.", syl=10),
    dict(id="N12", scene=7, cls="setup", text="So the farmers asked the Minister of Defence for machine guns.", syl=16),
    dict(id="N13", scene=8, cls="dry", text="He sent two machine guns, ten thousand bullets... and three soldiers.", syl=15),
    dict(id="N14", scene=8, cls="dry", text="The farmers paid for the bullets.", syl=8),
    dict(id="S02", scene=9, cls="smug", text="Three's plenty.", target=1.1, wpm=None, gap=0.15),
    dict(id="N15", scene=10, cls="dry", text="Day one.", syl=2),
    dict(id="N16", scene=10, cls="setup", text="The emus split into small groups and ran.", syl=10),
    dict(id="N17", scene=11, cls="setup", text="Two days later, about a thousand came to drink.", syl=12),
    dict(id="N18", scene=11, cls="dry", text="The perfect ambush.", syl=5),
    dict(id="N19", scene=11, cls="dry", text="Then the gun jammed.", syl=4),
    dict(id="N20", scene=12, cls="setup", text="So they put a gun on a truck.", syl=8),
    dict(id="N21", scene=12, cls="dry", text="Reportedly, the emus were faster.", syl=10),
    dict(id="N22", scene=13, cls="dry", text="Withdrawn after six days.", syl=6),
    dict(id="N23", scene=13, cls="dry", text="Sent back.", syl=2),
    dict(id="N24", scene=13, cls="dry", text="Withdrawn again in December.", syl=8),
    dict(id="S03", scene=14, cls="reuse", text="Ten bullets... per emu?", v1="L07"),
    dict(id="N25", scene=15, cls="setup", text="Asked in Parliament if it was an expensive failure, the government said...", syl=19),
    dict(id="N26", scene=15, cls="dry", text="No.", target=0.5, wpm=None),
    dict(id="S04", scene=17, cls="reuse", text="Huh.", v1="L08"),
]
BYID = {l["id"]: l for l in LINES}
# N13 alternative with a real deadpan pause: tts.py joins two generation calls with `gap` of silence
N13_SPLIT = "He sent two machine guns, ten thousand bullets. And three soldiers."


def tag(e, c, t):
    return f"x{e:.2f}_c{c:.2f}_t{t:.2f}"


ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()


def num2words(n):
    if 1900 <= n <= 1999:  # years are read as "nineteen thirty-two"
        return ONES[n // 100] + " " + num2words(n % 100)
    if n < 20: return ONES[n]
    if n < 100: return TENS[n // 10] + ("" if n % 10 == 0 else " " + ONES[n % 10])
    if n < 1000: return ONES[n // 100] + " hundred" + ("" if n % 100 == 0 else " " + num2words(n % 100))
    return num2words(n // 1000) + " thousand" + ("" if n % 1000 == 0 else " " + num2words(n % 1000))


SAME = {"defense": "defence", "huhh": "huh", "hm": "huh", "hmm": "huh", "nope": "no"}


def words(t):
    t = re.sub(r"\[[a-z ]+\]", " ", t.lower()).replace("’", "'")
    t = re.sub(r"(\d),(\d)", r"\1\2", t)
    t = re.sub(r"\d+", lambda m: " " + num2words(int(m.group())) + " ", t)
    out = []
    for w in re.findall(r"[a-z']+", t):
        w = w.strip("'")
        if not w: continue
        if w.endswith("'s") and w not in ("he's", "let's", "three's"): w = w[:-2] + "s"
        out.append(SAME.get(w, w))
    return out


def nwords(l):
    return len(words(l["text"]))


SYL_RATE = 3.9   # syllables/s over the speech span; ~170 wpm at this script's 1.39 syllables/word


def target(l):
    """Speech-span target: syllable-based (monosyllabic lines would be unfair under a wpm target), plus 0.15 s of
    phrase-final lengthening."""
    return l.get("target") or round(l["syl"] / SYL_RATE + 0.15, 2)


def cmd_jobs(args):
    rnd = int(args[args.index("--round") + 1]) if "--round" in args else 1
    only = args[args.index("--lines") + 1].split(",") if "--lines" in args else None
    TAKES.mkdir(parents=True, exist_ok=True)
    jobs = []

    def add(lid, var, text, e, c, t, sd, gap):
        out = TAKES / f"{lid}__{var}__{tag(e, c, t)}__s{sd}.wav"
        jobs.append(dict(id=lid, var=var, text=text, ref=REFS[lid[0]], model="std", exaggeration=e, cfg_weight=c,
                         temperature=t, seed=sd, gap=gap, out=str(out)))

    if rnd == 1:
        for l in LINES:
            if l["cls"] == "reuse" or (only and l["id"] not in only):
                continue
            e, c, t = SETTINGS[l["cls"]]
            n = 8 if l["id"] == "N26" else NTAKES[l["cls"]]
            for sd in SEEDS[:n]:
                add(l["id"], "v0", l["text"], e, c, t, sd, l.get("gap", 0.3))
        if not only or "N13" in only:
            e, c, t = SETTINGS["dry"]
            for sd in SEEDS[:4]:
                add("N13", "p40", N13_SPLIT, e, c, t, sd, 0.40)
    else:
        # Round 2 (after round-1 scoring). bm_fable rushes long setup lines (~5.5 syll/s vs 3.9 wanted): Chatterbox's
        # advice for a fast reference is a lower cfg_weight, so those lines get cfg 0.30 plus fresh seeds at 0.50.
        # Short dry lines that were misread or blipped get more seeds at the same settings.
        new = [909, 1010, 1111, 1212, 1313, 1414]
        for lid in ("N03", "N12", "N17", "N25"):
            l = BYID[lid]
            for sd in new[:4]:
                add(lid, "r2", l["text"], 0.50, 0.50, 0.80, sd, 0.3)
                add(lid, "slow", l["text"], 0.50, 0.30, 0.80, sd, 0.3)
        for sd in new[:4]:   # N03 as two calls: a title-card pause between place and year
            add("N03", "p25", "Western Australia. Nineteen thirty-two.", 0.50, 0.30, 0.80, sd, 0.25)
        for lid in ("N15", "N19", "N23"):
            for sd in new:
                add(lid, "r2", BYID[lid]["text"], *SETTINGS["dry"], sd, 0.3)
    p = WORK / f"jobs_r{rnd}.jsonl"
    p.write_text("".join(json.dumps(j) + "\n" for j in jobs))
    print(f"{len(jobs)} jobs -> {p}")


# ------------------------------------------------------------------------------------------------ scoring
def wer(ref, hyp):
    import numpy as np
    r, h = words(ref), words(hyp)
    d = np.zeros((len(r) + 1, len(h) + 1), dtype=int)
    d[:, 0] = range(len(r) + 1); d[0, :] = range(len(h) + 1)
    for i in range(1, len(r) + 1):
        for j in range(1, len(h) + 1):
            d[i, j] = min(d[i - 1, j] + 1, d[i, j - 1] + 1, d[i - 1, j - 1] + (r[i - 1] != h[j - 1]))
    return d[-1, -1] / max(1, len(r)), len(h) - len(r)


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


def features(fp):
    import numpy as np, librosa, soundfile as sf
    y, sr = sf.read(fp, dtype="float32")
    s = span(y, sr)
    if s is None:
        return dict(dur=0.0, on=0, off=0, maxgap=0, talk=0, clip=0, lvl=-99, f0=0, spread=0, end_st=0, tail_flat=0)
    a, b, maxgap, talk = s
    sp = y[int(a * sr):int(b * sr)]
    f0, vf, _ = librosa.pyin(sp, fmin=60, fmax=400, sr=sr, frame_length=1024, hop_length=240)
    f = f0[vf & ~np.isnan(f0)]
    med = float(np.median(f)) if len(f) >= 5 else 0.0
    spread = end_st = 0.0
    if med:
        st = 12 * np.log2(f / med)
        spread = float(np.percentile(st, 90) - np.percentile(st, 10))
        tail = f0[-30:]; tail = tail[~np.isnan(tail)]
        end_st = float(12 * np.log2(np.median(tail) / med)) if len(tail) else 0.0
    last = sp[-int(0.15 * sr):]
    flat = float(np.mean(librosa.feature.spectral_flatness(y=last, n_fft=512, hop_length=128))) if len(last) > 512 else 0.0
    return dict(dur=round(b - a, 2), on=round(a, 2), off=round(b, 2), maxgap=round(maxgap, 2), talk=round(talk, 2),
                clip=round(float(np.mean(np.abs(y) > 0.99)), 4),
                lvl=round(float(20 * np.log10(np.sqrt(np.mean(sp ** 2)) + 1e-9)), 1),
                f0=round(med, 1), spread=round(spread, 2), end_st=round(end_st, 2), tail_flat=round(flat, 3))


def late_rel(r):
    """Level (dB, relative to the speech) of the audio from 0.2 s after the last ASR word to the offset."""
    import numpy as np, soundfile as sf
    if r.get("w_end") is None or r["off"] - r["w_end"] < 0.3:
        return -99.0
    y, sr = sf.read(r["file"], dtype="float32")
    db = lambda a, b: 20 * np.log10(np.sqrt(np.mean(y[int(a * sr):int(b * sr)] ** 2)) + 1e-9)
    return round(float(db(r["w_end"] + 0.2, r["off"]) - db(r["on"], r["w_end"])), 1)


def parse(fp):
    lid, var, setting, seed = Path(fp).stem.split("__")
    return dict(file=str(fp), line=lid, var=var, setting=setting, seed=int(seed[1:]), model="std")


def judge(r):
    l = BYID[r["line"]]
    tg = target(l)
    w, extra = wer(l["text"], r["asr"])
    reasons = []
    if w > 0.05: reasons.append(f"WER {w:.2f}")
    if extra > 0: reasons.append("extra words")
    if not r["dur"]:
        reasons.append("silent")
    elif l["id"] == "N26":
        if not 0.38 <= r["dur"] <= 0.65: reasons.append(f"duration {r['dur']} outside 0.4-0.6")
    else:
        tol = 0.30 if nwords(l) > 3 else 0.40
        if abs(r["dur"] - tg) / tg > tol: reasons.append(f"duration {r['dur']} vs {tg}")
    if r["clip"] > 0.0005: reasons.append("clipping")
    if r["maxgap"] > (0.9 if r["var"] == "p40" else 0.6): reasons.append(f"dead air {r['maxgap']} s")
    # energy past the last ASR word: a quiet decay (late_rel < -18 dB vs the speech) is not an extra sound; Whisper
    # often ends the final word early. Loud energy there, or a long tail, is rejected.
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
    if l["cls"] == "smug": pen -= 0.01 * min(r["spread"], 10)            # livelier pitch reads as performed
    if l["cls"] == "setup" and l["id"][0] == "N": pen -= 0.005 * min(r["spread"], 10)   # avoid flat narration
    if l["cls"] == "dry": pen -= 0.01 * min(max(-r["end_st"], 0), 6)     # falling, final, deadpan ending
    r.update(wer=round(w, 3), extra=extra, wpm=wpm, onset_lag=round(onset_lag, 2), reject="; ".join(reasons), pen=round(pen, 3))
    return r


def cmd_score(args):
    from faster_whisper import WhisperModel
    jobs = {}
    for p in sorted(WORK.glob("jobs_r*.jsonl")):
        for ln in open(p):
            if ln.strip():
                j = json.loads(ln); jobs[Path(j["out"]).name] = j
    cache = WORK / "scores.json"
    old = {Path(r["file"]).name: r for r in json.load(open(cache))} if cache.exists() else {}
    asr = WhisperModel("medium.en", device="cpu", compute_type="int8", cpu_threads=int(os.environ.get("SLURM_CPUS_PER_TASK", 4)))
    rows = []
    for fp in sorted(TAKES.glob("[NS]*__*.wav")):
        if fp.name in old and "--rescore" not in args:
            r = old[fp.name]
            if "late_rel" not in r: r["late_rel"] = late_rel(r)
            rows.append(judge(r)); continue
        r = parse(fp); j = jobs.get(fp.name, {})
        segs, _ = asr.transcribe(str(fp), language="en", beam_size=5, vad_filter=False,
                                 condition_on_previous_text=False, word_timestamps=True)
        segs = list(segs)
        ws = [w for s in segs for w in (s.words or [])]
        r.update(text=j.get("text", BYID[r["line"]]["text"]), asr=" ".join(s.text.strip() for s in segs),
                 w_start=round(ws[0].start, 2) if ws else None, w_end=round(ws[-1].end, 2) if ws else None,
                 exaggeration=j.get("exaggeration"), cfg_weight=j.get("cfg_weight"), temperature=j.get("temperature"),
                 gap=j.get("gap"))
        r.update(features(fp)); r["late_rel"] = late_rel(r)
        rows.append(judge(r))
        print(f"{fp.name:56s} dur={r['dur']:.2f} wer={r['wer']:.2f} pen={r['pen']:.2f} asr='{r['asr']}' {r['reject']}", flush=True)
    json.dump(rows, open(cache, "w"), indent=1)
    for l in LINES:
        lid = l["id"]
        if l["cls"] == "reuse": continue
        ok = sorted((r for r in rows if r["line"] == lid and not r["reject"]), key=lambda r: r["pen"])
        print(f"{lid} (target {target(l)} s): {len(ok)} clean of {sum(r['line'] == lid for r in rows)}; top: " +
              ", ".join(f"{Path(r['file']).stem.split('__', 1)[1]} dur={r['dur']} pen={r['pen']}" for r in ok[:3]))


# ------------------------------------------------------------------------------------------------ finalise
def master(fp, out, sr_out=48000, pad=0.05, tone_db=-70.0, target_rms=-20.0, peak_cap=-3.0):
    """Same as v1: trim to speech (20 ms margin), loudness-match, 48 kHz, 50 ms room tone each side."""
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


def measure(fp):
    import soundfile as sf
    y, sr = sf.read(fp, dtype="float32")
    a, b, _, _ = span(y, sr)
    return round(len(y) / sr, 3), round(b - a, 2)


def cmd_finalize(args):
    rows = json.load(open(WORK / "scores.json"))
    picks = json.load(open(args[0])) if args else {}   # {"N01": ["<take stem>", "<take stem>"]}, first = recommended
    by = {Path(r["file"]).stem: r for r in rows}
    (EP / "takes").mkdir(parents=True, exist_ok=True); (EP / "final").mkdir(parents=True, exist_ok=True)
    out, manifest = {}, []
    v1takes = json.load(open(V1 / "takes.json"))
    for order, l in enumerate(LINES, 1):
        lid = l["id"]
        if l["cls"] == "reuse":
            for k in "ab":
                shutil.copyfile(V1 / "takes" / f"{l['v1']}_{k}.wav", EP / "takes" / f"{lid}_{k}.wav")
                out[f"{lid}_{k}"] = dict(v1takes[f"{l['v1']}_{k}"], reused_from=f"v1 {l['v1']}_{k}")
        else:
            ok = sorted((r for r in rows if r["line"] == lid and not r["reject"]), key=lambda r: r["pen"])
            if lid in picks:
                ok = [by[s] for s in picks[lid]]
            if not ok:
                print(f"!! {lid}: no clean take"); continue
            for k, r in zip("ab", ok[:2]):
                secs, gain = master(r["file"], EP / "takes" / f"{lid}_{k}.wav")
                out[f"{lid}_{k}"] = dict(source=Path(r["file"]).name, seconds=secs, gain_db=gain,
                                         **{x: r.get(x) for x in ("text", "var", "setting", "seed", "model", "exaggeration", "cfg_weight",
                                                                  "temperature", "gap", "asr", "wer", "dur", "wpm", "pen", "spread",
                                                                  "end_st", "onset_lag")})
        shutil.copyfile(EP / "takes" / f"{lid}_a.wav", EP / "final" / f"{lid}.wav")
        secs, speech = measure(EP / "final" / f"{lid}.wav")
        manifest.append(dict(order=order, file=f"{lid}.wav", scene=l["scene"],
                             speaker="narrator" if lid[0] == "N" else "mr_sure", text=l["text"],
                             duration=secs, speech=speech))
        print(lid, out[f"{lid}_a"].get("source"), secs)
    json.dump(out, open(EP / "takes.json", "w"), indent=1)
    json.dump(dict(episode="001-emu-war v2", script="episodes/001-emu-war/script-v2.md", sample_rate=48000,
                   note="duration = file length incl. 50 ms room tone each side; speech = voice onset to offset",
                   lines=manifest), open(EP / "final" / "manifest.json", "w"), indent=1)
    if "--prune" in sys.argv:
        keep = {v["source"] for k, v in out.items() if "reused_from" not in v}
        gone = [p for p in TAKES.glob("*.wav") if p.name not in keep]
        for p in gone:
            p.unlink()
        print(f"pruned {len(gone)} rejected / unused takes; kept {len(keep)} in {TAKES}")


if __name__ == "__main__":
    cmd, rest = sys.argv[1], [a for a in sys.argv[2:] if a != "--prune"]
    {"jobs": cmd_jobs, "score": cmd_score, "finalize": cmd_finalize}[cmd](rest)
