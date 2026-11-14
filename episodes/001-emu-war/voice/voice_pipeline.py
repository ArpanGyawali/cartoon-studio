"""Case #001 voice lines: render takes, score them without ears, finalise the picks.

Every render goes through voice/tts.py with the ONE approved ref (am_puck); tts.py verifies it (manifest + sha256)
and has no fallback voice. Takes live in ONE folder, $CV/ep001/takes (punim0406 is at its file-count quota).

    python voice_pipeline.py jobs [--round 2]       # writes $CV/ep001/jobs.jsonl (login node is fine: text only)
    sbatch ... tts.py jobs $CV/ep001/jobs.jsonl     # GPU (gpu-a100 / gpu-a100-short)
    python voice_pipeline.py score                  # CPU (sapphire): ASR + features -> $CV/ep001/scores.json
    python voice_pipeline.py finalize [picks.json]  # CPU: top 2 per line -> takes/, recommended -> final/, prune rejects
"""
import json, os, re, sys
from pathlib import Path

CV = Path(os.environ.get("CV", "/data/gpfs/projects/punim0406/cartoon_voice"))
WORK = CV / "ep001"
TAKES = WORK / "takes"
EP = Path(__file__).resolve().parent            # episodes/001-emu-war/voice
REF = str(CV / "refs" / "ref_sure_am_puck.wav")  # the only voice allowed

SETTINGS = {  # exaggeration, cfg_weight, temperature (creator's decision, brand/sound-credits.md)
    "smug": (0.85, 0.30, 0.80),
    "caught": (0.40, 0.50, 0.70),
    "setup": (0.50, 0.50, 0.80),
}
NTAKES = {"smug": 6, "caught": 4, "setup": 3}
SEEDS = [101, 202, 303, 404, 505, 606]
GAP = {"smug": 0.30, "caught": 0.30, "setup": 0.20}   # silence between sentences inside one line (one call each)

# target = speech span in seconds (onset to offset); wpm = pacing target (None = judge by duration only)
LINES = [
    dict(id="L01", beat="question", cls="setup", text="Australia sent machine guns after emus. Who won?", target=2.8, wpm=165, window=3.0),
    dict(id="L02", beat="setup1", cls="setup", text="Two guns. Ten thousand rounds.", target=1.8, wpm=165, window=1.8),
    dict(id="L03", beat="setup2", cls="setup", text="About twenty thousand emus.", target=1.5, wpm=165, window=1.7),
    dict(id="L04", beat="wrongGuess", cls="smug", text="Easy. Machine guns. The army wins.", target=2.6, wpm=140, window=3.0),
    dict(id="L05", beat="reveal1", cls="caught", text="Withdrawn? After six days?", target=1.8, wpm=None, window=3.0),
    dict(id="L06", beat="doubleDown", cls="smug", text="Fine. They went back. Round two!", target=2.4, wpm=150, window=2.6),
    dict(id="L07", beat="reveal2", cls="caught", text="Ten bullets... per emu?", target=2.0, wpm=None, window=5.0),
    dict(id="L08", beat="caughtOut", cls="caught", text="Huh.", target=0.65, wpm=None, window=0.6),
]
BYID = {l["id"]: l for l in LINES}
# "Huh." experiments (step 4): text variants x {caught-out, softer + slower} + Turbo with a tag
HUH_TEXTS = {"v0": "Huh.", "v1": "Huh...", "v2": "Hhuh.", "v3": "Huhh."}
HUH_SOFT = (0.25, 0.30, 0.70)
HUH_TURBO = {"t1": "[sigh] Huh.", "t2": "Huh... [sigh]"}

def tag(e, c, t):
    return f"x{e:.2f}_c{c:.2f}_t{t:.2f}"


def cmd_jobs(args):
    rnd = int(args[args.index("--round") + 1]) if "--round" in args else 1
    only = args[args.index("--lines") + 1].split(",") if "--lines" in args else None
    seeds = SEEDS if rnd == 1 else [s + 7 * rnd for s in (707, 808, 909, 1010, 1111, 1212)]
    TAKES.mkdir(parents=True, exist_ok=True)
    jobs = []

    def add(lid, var, text, model, e, c, t, sd, gap):
        out = TAKES / f"{lid}__{var}__{'turbo_t%.2f' % t if model == 'turbo' else tag(e, c, t)}__s{sd}.wav"
        jobs.append(dict(id=lid, var=var, text=text, ref=REF, model=model, exaggeration=e, cfg_weight=c,
                         temperature=t, seed=sd, gap=gap, out=str(out)))

    if rnd == 2:
        # Round 2 (after round-1 scoring): the inter-sentence gap is ours, not the model's, so tighten it where the
        # line ran long (same seeds re-render the same sentences), add seeds where takes babbled, and push "Huh."
        more = [707, 808, 909, 1010, 1111, 1212]
        for lid, gap, seeds_ in (("L01", 0.10, SEEDS[:3]), ("L02", 0.10, SEEDS), ("L04", 0.12, SEEDS + more)):
            l = BYID[lid]; e, c, t = SETTINGS[l["cls"]]
            for sd in seeds_:
                add(lid, f"g{int(gap * 100):02d}", l["text"], "std", e, c, t, sd, gap)
        for var, text in {"t2": "Huh... [sigh]", "t3": "[sigh] Huh...", "t4": "Huh. [sigh]"}.items():
            for sd in (more if var == "t2" else SEEDS):
                add("L08", var, text, "turbo", 0, 0, 0.8, sd, 0.3)
        for (e, c, t) in (HUH_SOFT, (0.15, 0.20, 0.70)):
            for sd in SEEDS[:4]:
                add("L08", "v4", "Huhh...", "std", e, c, t, sd, 0.3)
        p = WORK / "jobs_r2.jsonl"
        p.write_text("".join(json.dumps(j) + "\n" for j in jobs))
        print(f"{len(jobs)} jobs -> {p}")
        return
    for l in LINES:
        if only and l["id"] not in only:
            continue
        e, c, t = SETTINGS[l["cls"]]
        for sd in seeds[:NTAKES[l["cls"]]]:
            if l["id"] == "L08":
                continue
            add(l["id"], "v0", l["text"], "std", e, c, t, sd, GAP[l["cls"]])
    if not only or "L08" in only:
        for var, text in HUH_TEXTS.items():
            for (e, c, t) in (SETTINGS["caught"], HUH_SOFT):
                for sd in seeds[:4]:
                    add("L08", var, text, "std", e, c, t, sd, 0.3)
        for var, text in HUH_TURBO.items():
            for sd in seeds[:4]:
                add("L08", var, text, "turbo", 0, 0, 0.8, sd, 0.3)
    p = WORK / f"jobs_r{rnd}.jsonl"
    p.write_text("".join(json.dumps(j) + "\n" for j in jobs))
    print(f"{len(jobs)} jobs -> {p}")


# ------------------------------------------------------------------------------------------------ scoring
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()


def num2words(n):
    if n < 20: return ONES[n]
    if n < 100: return TENS[n // 10] + ("" if n % 10 == 0 else " " + ONES[n % 10])
    if n < 1000: return ONES[n // 100] + " hundred" + ("" if n % 100 == 0 else " " + num2words(n % 100))
    return num2words(n // 1000) + " thousand" + ("" if n % 1000 == 0 else " " + num2words(n % 1000))


HUHS = {"huh", "hm", "hmm", "hmph", "uh", "ha", "hah", "huhh", "hhuh", "hu"}


def words(t):
    t = re.sub(r"\[[a-z ]+\]", " ", t.lower()).replace("’", "'")
    t = re.sub(r"(\d),(\d)", r"\1\2", t)
    t = re.sub(r"\d+", lambda m: " " + num2words(int(m.group())) + " ", t)
    out = []
    for w in re.findall(r"[a-z']+", t):
        w = w.strip("'")
        if not w: continue
        if w.endswith("'s"): w = w[:-2] + "s"
        out.append("huh" if w in HUHS else w)
    return out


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


def parse(fp):
    lid, var, setting, seed = Path(fp).stem.split("__")
    return dict(file=str(fp), line=lid, var=var, setting=setting, seed=int(seed[1:]),
                model="turbo" if setting.startswith("turbo") else "std")


def judge(r):
    l = BYID[r["line"]]
    w, extra = wer(r["text"], r["asr"])
    reasons = []
    if w > 0.05: reasons.append(f"WER {w:.2f}")
    if extra > 0: reasons.append("extra words")
    if r["dur"] and abs(r["dur"] - l["target"]) / l["target"] > 0.25: reasons.append(f"duration {r['dur']} vs {l['target']}")
    if not r["dur"]: reasons.append("silent")
    if r["clip"] > 0.0005: reasons.append("clipping")
    if r["maxgap"] > (1.0 if r["line"] == "L07" else 0.75): reasons.append(f"dead air {r['maxgap']} s")
    # noisy tail / onset: energy well outside the words ASR heard, or a hissy last 150 ms
    if r.get("w_end") is not None and r["off"] - r["w_end"] > 0.45: reasons.append(f"tail {r['off'] - r['w_end']:.2f} s past last word")
    if r["tail_flat"] > 0.30: reasons.append(f"noisy tail (flatness {r['tail_flat']})")
    onset_lag = (r["w_start"] - r["on"]) if r.get("w_start") is not None else 0.0
    if onset_lag > 0.45: reasons.append(f"onset {onset_lag:.2f} s before first word")
    n = len(words(l["text"])) if r["line"] != "L08" else 1
    wpm = round(60 * n / r["dur"]) if r["dur"] else 0
    pen = 10 * w + abs(r["dur"] - l["target"]) / l["target"]
    if l["wpm"]:
        pen += max(0, abs(wpm - l["wpm"]) - 8) / 100
    pen += max(0.0, onset_lag - 0.15) + max(0.0, (r["off"] - r["w_end"]) - 0.25 if r.get("w_end") is not None else 0)
    if l["cls"] == "smug": pen -= 0.01 * min(r["spread"], 10)            # livelier pitch reads as performed
    if l["cls"] == "caught": pen -= 0.02 * min(max(-r["end_st"], 0), 6)  # falling, deflated ending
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
    for fp in sorted(TAKES.glob("L*__*.wav")):
        if fp.name in old and "--rescore" not in args:
            rows.append(judge(old[fp.name])); continue
        r = parse(fp); j = jobs.get(fp.name, {})
        segs, _ = asr.transcribe(str(fp), language="en", beam_size=5, vad_filter=False,
                                 condition_on_previous_text=False, word_timestamps=True)
        segs = list(segs)
        ws = [w for s in segs for w in (s.words or [])]
        r.update(text=j.get("text", BYID[r["line"]]["text"]), asr=" ".join(s.text.strip() for s in segs),
                 w_start=round(ws[0].start, 2) if ws else None, w_end=round(ws[-1].end, 2) if ws else None,
                 exaggeration=j.get("exaggeration"), cfg_weight=j.get("cfg_weight"), temperature=j.get("temperature"))
        r.update(features(fp))
        rows.append(judge(r))
        print(f"{fp.name:52s} dur={r['dur']:.2f} wer={r['wer']:.2f} pen={r['pen']:.2f} asr='{r['asr']}' {r['reject']}", flush=True)
    json.dump(rows, open(cache, "w"), indent=1)
    for lid in BYID:
        ok = sorted((r for r in rows if r["line"] == lid and not r["reject"]), key=lambda r: r["pen"])
        print(f"{lid}: {len(ok)} clean of {sum(r['line'] == lid for r in rows)}; top: " +
              ", ".join(f"{Path(r['file']).stem.split('__', 1)[1]} pen={r['pen']}" for r in ok[:3]))


# ------------------------------------------------------------------------------------------------ finalise
def master(fp, out, sr_out=48000, pad=0.05, tone_db=-70.0, target_rms=-20.0, peak_cap=-3.0):
    """Trim to the speech span (20 ms margin), loudness-match, resample to 48 kHz, add 50 ms room tone each side."""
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
    rng = np.random.default_rng(1)   # deterministic "room tone": very low, gently low-passed noise (TTS has no room)
    n = int(pad * sr_out)
    tone = lambda: np.convolve(rng.standard_normal(n + 31), np.hanning(32) / np.hanning(32).sum(), "valid")[:n]
    t1, t2 = tone(), tone()
    t1 *= 10 ** (tone_db / 20) / (np.sqrt(np.mean(t1 ** 2)) + 1e-12); t2 *= 10 ** (tone_db / 20) / (np.sqrt(np.mean(t2 ** 2)) + 1e-12)
    # tts.py joins sentences with digital silence; fill those dropouts with the same room tone (no gating mid-line)
    quiet = np.abs(y) < 10 ** (-90 / 20)
    if quiet.any():
        fill = np.concatenate([tone() for _ in range(len(y) // n + 1)])[:len(y)]
        fill *= 10 ** (tone_db / 20) / (np.sqrt(np.mean(fill ** 2)) + 1e-12)
        m = np.convolve(quiet.astype(float), np.ones(int(0.005 * sr_out)) / int(0.005 * sr_out), "same")  # 5 ms soft edges
        y = y + fill * np.clip(m, 0, 1)
    y = np.concatenate([t1, y, t2]).astype(np.float32)
    Path(out).parent.mkdir(parents=True, exist_ok=True)
    sf.write(out, y, sr_out, subtype="PCM_24")
    return round(len(y) / sr_out, 3), round(20 * np.log10(g), 1)


def cmd_finalize(args):
    import shutil
    rows = json.load(open(WORK / "scores.json"))
    picks = json.load(open(args[0])) if args else {}   # {"L01": ["<take stem>", "<take stem>"], ...}, first = recommended
    sel = {}
    for lid in BYID:
        ok = sorted((r for r in rows if r["line"] == lid and not r["reject"]), key=lambda r: r["pen"])
        if lid in picks:
            by = {Path(r["file"]).stem: r for r in rows}
            ok = [by[s] for s in picks[lid]]
        sel[lid] = ok[:2]
    (EP / "takes").mkdir(parents=True, exist_ok=True)
    out = {}
    for lid, takes in sel.items():
        for k, r in zip("ab", takes):
            dst = EP / "takes" / f"{lid}_{k}.wav"
            secs, gain = master(r["file"], dst)
            out[f"{lid}_{k}"] = dict(source=Path(r["file"]).name, seconds=secs, gain_db=gain,
                                     **{x: r[x] for x in ("text", "var", "setting", "seed", "model", "exaggeration", "cfg_weight",
                                                          "temperature", "asr", "wer", "dur", "wpm", "pen", "spread", "end_st", "onset_lag")})
        if takes:
            (EP / "final").mkdir(parents=True, exist_ok=True)
            shutil.copyfile(EP / "takes" / f"{lid}_a.wav", EP / "final" / f"{lid}.wav")
        print(lid, [out.get(f"{lid}_{k}", {}).get("source") for k in "ab"])
    json.dump(out, open(EP / "takes.json", "w"), indent=1)
    if "--prune" in sys.argv:
        keep = {v["source"] for v in out.values()}
        gone = [p for p in TAKES.glob("*.wav") if p.name not in keep]
        for p in gone:
            p.unlink()
        print(f"pruned {len(gone)} rejected / unused takes; kept {len(keep)} in {TAKES}")


if __name__ == "__main__":
    cmd, rest = sys.argv[1], [a for a in sys.argv[2:] if a != "--prune"]
    {"jobs": cmd_jobs, "score": cmd_score, "finalize": cmd_finalize}[cmd](rest)
