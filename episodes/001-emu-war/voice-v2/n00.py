"""Case #001 v2: N00, the narrator's spoken hook, "Machine guns... versus emus. Who won?" (scene 1).

Same voice and post chain as N03-N26: Chatterbox standard model from ref_narrator_bm_fable.wav through voice/tts.py's
synth() (verify_ref: refs folder + manifest + sha256, no fallback voice), mastered with voice_pipeline.master(), then
pitch-shifted with proof_sure.pitch_shift() at the narrator's -1.5 st / alpha 0.5 (formants -0.75 st).
Raw takes live in $CV/ep001v2/n00 (punim0406 is at its file-count quota); finalize --prune keeps the top 2.

    python n00.py render              (GPU)  round 1: 2 settings x 6 seeds x {one call, two calls (0.20 s gap)};
                                             round 2: 2 settings x 5 seeds x {two calls 0.10 s gap (ellipsis / full stop), comma}
    python n00.py score               (CPU)  faster-whisper medium.en + beat / rise / duration features -> scores.json
    python n00.py render --pron / score --pron      round 3: "emus" respelled (3 variants x 4 seeds, lively)
                                                    (stopped: 0/12 clean, takes deleted; the creator chose N00_b instead)
    python n00.py adopt_b                           N00_b -> final/N00 (shifted), v1 -> final/orig/N00_v1_badpron
    python n00.py finalize [--prune]  (CPU)  top 2 -> takes/N00_{a,b}; final/orig/N00 (unshifted), final/N00 (shifted),
                                             remotion copy, both manifests, takes.json, ASR check on the shipped file
"""
import json, os, shutil, sys
from pathlib import Path

EP = Path(__file__).resolve().parent
REPO = EP.parents[2]
sys.path.insert(0, str(EP)); sys.path.insert(0, str(REPO / "voice"))
import voice_pipeline as vp
import proof_sure as ps

CV = Path(os.environ.get("CV", "/data/gpfs/projects/punim0406/cartoon_voice"))
WORK = CV / "ep001v2" / "n00"
PUB = REPO / "remotion" / "public" / "episodes" / "001v2"
REF = str(CV / "refs" / "ref_narrator_bm_fable.wav")
TEXT = "Machine guns... versus emus. Who won?"
SETTINGS = {"setup": (0.50, 0.50, 0.80), "lively": (0.60, 0.45, 0.80)}   # exaggeration, cfg_weight, temperature
SEEDS = [101, 202, 303, 404, 505, 606]
SEEDS2 = [707, 808, 909, 1010, 1111]   # round 2 (CPU render on sapphire: GPU queue full) gets 5 fresh seeds
# One generation call per segment (passed whole to synth, so tts.py's sentence splitter never cuts it further).
VARIANTS = {
    "one": [("Machine guns... versus emus, who won?", 0)],
    "two": [("Machine guns...", 0.20), ("Versus emus, who won?", 0)],
    # round 2: round 1's two-call beats came out 0.3-0.46 s (gap + trim margins + decay) and the one-call ellipsis gave
    # none, so: a shorter gap, a full-stop first call (the bare ellipsis call sometimes added "Heh"/"Her"), and a comma.
    "two10": [("Machine guns...", 0.10), ("Versus emus, who won?", 0)],
    "two10s": [("Machine guns.", 0.10), ("Versus emus, who won?", 0)],
    "comma": [("Machine guns, versus emus, who won?", 0)],
}
ROUND1 = ("one", "two")
# round 3 (pronunciation fix): the creator heard "emus" wrong; it must be EE-myooz / EE-mooz. Chatterbox takes no
# phonemes, so the second clause is respelled. Same structure as the v1 pick (two10s), lively settings only.
PRON = {
    "pron1": [("Machine guns.", 0.10), ("Versus ee-mews, who won?", 0)],
    "pron2": [("Machine guns.", 0.10), ("Versus ee-myooz, who won?", 0)],
    "pron3": [("Machine guns.", 0.10), ("Versus eemews, who won?", 0)],
}
PRON_SEEDS = [707, 808, 909, 1010]
VARIANTS.update(PRON)
TARGET = (2.0, 2.4)
SHIFT = json.load(open(EP / "proof_picks.json"))["shift"]["N"]          # {"steps": -1.5, "alpha": 0.5}


def take_path(var, st, sd):
    return WORK / f"N00__{var}__{st}__s{sd}.wav"


def cmd_render(args):
    import numpy as np, soundfile as sf, time
    import tts
    tts.verify_ref(REF)
    WORK.mkdir(parents=True, exist_ok=True)
    pad = int(0.12 * tts.SR)
    t0, n = time.time(), 0
    for st, (e, c, t) in SETTINGS.items():
        for var, segs in VARIANTS.items():
            if var in PRON and st != "lively":
                continue
            if "--pron" in args and var not in PRON:
                continue
            for sd in (SEEDS if var in ROUND1 else PRON_SEEDS if var in PRON else SEEDS2):
                out = take_path(var, st, sd)
                if out.exists():
                    continue
                parts = []
                for i, (s, gap) in enumerate(segs):
                    y, sr = tts.synth(s, REF, "std", e, c, t, sd + 1000 * i)        # verify_ref inside
                    parts.append(y[pad:-pad])
                    if gap:
                        parts.append(np.zeros(int(gap * sr), dtype=np.float32))
                z = np.zeros(pad, dtype=np.float32)
                sf.write(out, np.concatenate([z] + parts + [z]), sr, subtype="PCM_16")
                n += 1
    print(f"done: {n} takes in {time.time() - t0:.0f} s", flush=True)


def asr_words(asr, fp):
    segs, _ = asr.transcribe(str(fp), language="en", beam_size=5, vad_filter=False, condition_on_previous_text=False,
                             word_timestamps=True)
    segs = list(segs)
    ws = [(w.word.strip(), round(w.start, 2), round(w.end, 2)) for s in segs for w in (s.words or [])]
    return " ".join(s.text.strip() for s in segs), ws


def contour(fp, ws):
    """Beat after "guns" (ASR gap and the energy pause) and the pitch move on "Who won?" (st, median f0 of "won"'s
    second half vs the median f0 of "who" and of the whole line)."""
    import numpy as np, librosa, soundfile as sf, soxr
    y, sr = sf.read(fp, dtype="float32")
    y16 = soxr.resample(y, sr, 16000).astype(np.float32)
    f0, vf, _ = librosa.pyin(y16, fmin=60, fmax=400, sr=16000, frame_length=1024, hop_length=160)
    t = np.arange(len(f0)) * 0.01
    ok = vf & ~np.isnan(f0)
    med_all = float(np.median(f0[ok])) if ok.sum() >= 5 else 0.0
    def seg_med(a, b):
        m = ok & (t >= a) & (t <= b)
        return float(np.median(f0[m])) if m.sum() >= 2 else 0.0
    low = [w[0].lower().strip(".,?!") for w in ws]
    out = dict(beat_asr=None, rise_who=None, rise_all=None)
    if "guns" in low and len(low) > low.index("guns") + 1:
        i = low.index("guns")
        out["beat_asr"] = round(ws[i + 1][1] - ws[i][2], 2)
    if low[-2:] == ["who", "won"] and med_all:
        who, won = ws[-2], ws[-1]
        fw = seg_med(who[1], who[2]); fn = seg_med((won[1] + won[2]) / 2, won[2] + 0.1)
        if fw and fn:
            out["rise_who"] = round(12 * np.log2(fn / fw), 2)
        if fn:
            out["rise_all"] = round(12 * np.log2(fn / med_all), 2)
    return out


import re
RESPELL = re.compile(r"\b(?:e+-?m(?:ew|yoo|oo)[sz]e?|e-?mus)\b", re.I)   # e-mews, emews, ee-myooz, e-mus -> emus


def norm_asr(a):
    return RESPELL.sub("emus", a)


def vowel_formants(fp, ws, word_pat=r"(e+-?m|emu|amu|imu|emo|ami|ama|ema)", frac=(0.10, 0.40), word_idx=None):
    """Objective proxy for the first vowel of "emus" (no phoneme recogniser is cached offline): median F1/F2 (Hz) by
    LPC (order 12 at 10 kHz, 25 ms frames, 5 ms hop) over the 10-40 % stretch of the ASR word. /i:/ has F2 about
    2000-2300 Hz for a low male voice; /e/ about 1700-1900, /@/ or /V/ about 1200-1500."""
    import numpy as np, librosa, soundfile as sf, soxr
    hit = None
    for i, w in enumerate(ws):
        if (word_idx is not None and i == word_idx) or (word_idx is None and re.match(word_pat, w[0].lower().strip(" .,?!"))):
            hit = w; break
    if hit is None:
        return dict(F1=None, F2=None)
    y, sr = sf.read(fp, dtype="float32")
    a, b = hit[1] + frac[0] * (hit[2] - hit[1]), hit[1] + frac[1] * (hit[2] - hit[1])
    seg = soxr.resample(y[int(a * sr):int(b * sr)], sr, 10000).astype(np.float64)
    seg = np.append(seg[0], seg[1:] - 0.97 * seg[:-1])
    F1s, F2s = [], []
    for st in range(0, max(1, len(seg) - 250), 50):
        fr = seg[st:st + 250] * np.hamming(min(250, len(seg) - st))
        if len(fr) < 200 or np.sqrt(np.mean(fr ** 2)) < 1e-4:
            continue
        A = librosa.lpc(fr, order=12)
        roots = [z for z in np.roots(A) if np.imag(z) > 0]
        fs = sorted(f for f, bw in ((np.angle(z) * 10000 / (2 * np.pi), -10000 / np.pi * np.log(abs(z))) for z in roots)
                    if f > 200 and bw < 400)
        if len(fs) >= 2:
            F1s.append(fs[0]); F2s.append(fs[1])
    return dict(F1=round(float(np.median(F1s))) if F1s else None, F2=round(float(np.median(F2s))) if F2s else None,
                vowel_win=[round(a, 2), round(b, 2)])


def judge(r):
    w, extra = ps.wer(TEXT, norm_asr(r["asr"]))
    rej = []
    if w > 0: rej.append(f"WER {w:.2f}")
    if extra > 0: rej.append("extra words")
    if "versus" not in r["asr"].lower(): rej.append("'versus' not transcribed as versus")
    if not r.get("dur"): rej.append("silent")
    elif not (TARGET[0] - 0.15 <= r["dur"] <= TARGET[1] + 0.25): rej.append(f"duration {r['dur']}")
    if r.get("clip", 0) > 0.0005: rej.append("clipping")
    if r.get("maxgap", 0) > 0.5: rej.append(f"dead air {r['maxgap']}")
    if r.get("w_end") is not None and r["off"] - r["w_end"] > 0.5: rej.append(f"tail {r['off'] - r['w_end']:.2f} s")
    beat = r.get("beat_asr") or 0.0
    mid = sum(TARGET) / 2
    pen = abs(r.get("dur", 0) - mid) / mid if not TARGET[0] <= r.get("dur", 0) <= TARGET[1] else 0.0
    pen += 1.5 * max(0.0, 0.12 - beat) + 1.0 * max(0.0, beat - 0.35)     # a tiny beat: about 0.12-0.35 s
    rise = r.get("rise_who")
    pen += 0.04 * max(0.0, 2.0 - (rise if rise is not None else -2.0))   # a slight rise on "won" (>= +2 st vs "who")
    pen += 0.05 * max(0.0, r.get("flat_hi", -20) + 20)
    if r.get("F2"):                                   # /i:/ in "emus": reward a high F2 (pronunciation proxy)
        pen += 0.3 * max(0.0, (1900 - r["F2"]) / 400)
    r.update(wer=round(w, 3), extra=extra, reject="; ".join(rej), pen=round(pen, 3))
    return r


def cmd_score(args):
    asr = ps.asr_model()
    rows = []
    pat = "N00__pron*.wav" if "--pron" in args else "N00__*.wav"
    for fp in sorted(WORK.glob(pat)):
        _, var, st, sd = fp.stem.split("__")
        r = dict(file=str(fp), var=var, setting=st, seed=int(sd[1:]))
        r["asr"], ws = asr_words(asr, fp)
        r["words"] = ws
        r["w_end"] = ws[-1][2] if ws else None
        r.update(ps.feats(fp)); r.update(contour(fp, ws))
        if "--pron" in args: r.update(vowel_formants(fp, ws))
        rows.append(judge(r))
        print(f"{fp.stem:36s} dur={r['dur']:.2f} beat={r['beat_asr']} pauses={r.get('pauses')} rise_who={r['rise_who']} "
              f"rise_all={r['rise_all']} f0={r.get('f0')} F1/F2={r.get('F1')}/{r.get('F2')} pen={r['pen']} asr='{r['asr']}' {r['reject']}", flush=True)
    json.dump(rows, open(WORK / ("scores_pron.json" if "--pron" in args else "scores.json"), "w"), indent=1)
    if "--pron" in args:
        # references for the formant proxy: the old N00 (heard as wrong) and the narrator's /i:/ in "three" (N13)
        for f, idx in ((WORK / "N00__two10s__lively__s808.wav", None), (EP / "final" / "orig" / "N13.wav", "three")):
            a, ws2 = asr_words(asr, f)
            wi = next((i for i, w in enumerate(ws2) if w[0].lower().strip(" .,?!") == idx), None) if idx else None
            print(f"reference {f.name} ({idx or 'emus'}): {vowel_formants(f, ws2, word_idx=wi, frac=(0.45, 0.85) if idx else (0.10, 0.40))} asr='{a}'")
    ok = sorted((r for r in rows if not r["reject"]), key=lambda r: r["pen"])
    print(f"\n{len(ok)} clean of {len(rows)}; ranked:")
    for r in ok:
        print(f"  {Path(r['file']).stem} pen={r['pen']} dur={r['dur']} beat={r['beat_asr']} rise_who={r['rise_who']} F2={r.get('F2')}")


def cmd_finalize(args):
    import soundfile as sf
    rows = json.load(open(WORK / "scores.json"))
    by = {Path(r["file"]).stem: r for r in rows}
    picks = args[0].split(",") if args else [Path(r["file"]).stem for r in sorted((r for r in rows if not r["reject"]),
                                                                                  key=lambda r: r["pen"])][:2]
    assert picks and all(not by[p]["reject"] for p in picks), picks
    tj = json.load(open(EP / "takes.json"))
    for k, stem in zip("ab", picks):
        r = by[stem]
        secs, gain = vp.master(r["file"], EP / "takes" / f"N00_{k}.wav")
        e, c, t = SETTINGS[r["setting"]]
        tj[f"N00_{k}"] = dict(source=Path(r["file"]).name, seconds=secs, gain_db=gain, text=TEXT, var=r["var"],
                              segments=VARIANTS[r["var"]], setting=r["setting"], exaggeration=e, cfg_weight=c,
                              temperature=t, seed=r["seed"], model="std", asr=r["asr"], wer=r["wer"], dur=r["dur"],
                              beat_asr=r["beat_asr"], pauses=r.get("pauses"), rise_who=r["rise_who"],
                              rise_all=r["rise_all"], f0=r.get("f0"), flat_hi=r.get("flat_hi"), pen=r["pen"])
    json.dump(tj, open(EP / "takes.json", "w"), indent=1)

    # unshifted master -> final/orig/N00.wav; shifted (same code path and settings as N03-N26) -> final/N00.wav
    orig = EP / "final" / "orig"; orig.mkdir(exist_ok=True)
    shutil.copyfile(EP / "takes" / "N00_a.wav", orig / "N00.wav")
    y, sr = sf.read(orig / "N00.wav", dtype="float32")
    sf.write(EP / "final" / "N00.wav", ps.pitch_shift(y, sr, SHIFT["steps"], SHIFT["alpha"]), sr, subtype="PCM_24")

    man = json.load(open(EP / "final" / "manifest.json"))
    lines = [l for l in man["lines"] if l["file"] != "N00.wav"]
    secs, speech = vp.measure(EP / "final" / "N00.wav")
    lines.insert(0, dict(order=1, file="N00.wav", scene=1, speaker="narrator", text=TEXT, duration=secs, speech=speech,
                         pitch_shift_st=SHIFT["steps"], formant_shift_st=round(SHIFT["steps"] * SHIFT["alpha"], 2),
                         note=(f"spoken hook; pitch-shifted {SHIFT['steps']:+} st (formants {SHIFT['steps'] * SHIFT['alpha']:+.2f} st), "
                               "duration unchanged; original in episodes/001-emu-war/voice-v2/final/orig/")))
    for i, l in enumerate(lines, 1):
        l["order"] = i
    man["lines"] = lines
    man["voices"]["narrator"] = f"bm_fable, N00 and N03-N26 {SHIFT['steps']:+} st in post"
    json.dump(man, open(EP / "final" / "manifest.json", "w"), indent=1)
    (PUB / "voice").mkdir(parents=True, exist_ok=True)
    for f in ("N00.wav", "manifest.json"):
        shutil.copyfile(EP / "final" / f, PUB / "voice" / f)
    print("manifest:", lines[0])

    asr = ps.asr_model()
    for f in (orig / "N00.wav", EP / "final" / "N00.wav", EP / "takes" / "N00_b.wav"):
        a, ws = asr_words(asr, f)
        print(f"verify {f.relative_to(EP)}: WER {ps.wer(TEXT, a)[0]:.2f} '{a}' feats={ps.feats(f)} {contour(f, ws)}", flush=True)

    if "--prune" in sys.argv:
        keep = {Path(by[s]["file"]).name for s in picks}
        gone = [p for p in WORK.glob("*.wav") if p.name not in keep]
        for p in gone:
            p.unlink()
        print(f"pruned {len(gone)} raw takes; kept {sorted(keep)} in {WORK}")


def cmd_adopt_b(args):
    """The creator listened: N00_b (one call, lively, s606) says "emus" right; the v1 pick (N00_a) does not.
    takes/N00_b.wav is the vp.master() output (unshifted). Previous final/N00.wav -> final/orig/N00_v1_badpron.wav;
    N00_b unshifted -> final/orig/N00.wav; shifted (narrator -1.5 st, alpha 0.5) -> final/N00.wav + remotion."""
    import soundfile as sf
    orig = EP / "final" / "orig"
    src = EP / "takes" / "N00_b.wav"
    raw = WORK / "N00__one__lively__s606.wav"
    asr = ps.asr_model()
    fb, fr = ps.feats(src), ps.feats(raw)
    print(f"shift check: takes/N00_b f0 {fb['f0']} Hz vs raw take {fr['f0']} Hz "
          f"({12 * __import__('math').log2(fb['f0'] / fr['f0']):+.2f} st; ~0 means not yet shifted)", flush=True)
    bad = orig / "N00_v1_badpron.wav"
    if not bad.exists():
        shutil.move(EP / "final" / "N00.wav", bad)
    shutil.copyfile(src, orig / "N00.wav")
    y, sr = sf.read(src, dtype="float32")
    sf.write(EP / "final" / "N00.wav", ps.pitch_shift(y, sr, SHIFT["steps"], SHIFT["alpha"]), sr, subtype="PCM_24")
    info = sf.info(EP / "final" / "N00.wav")
    a, ws = asr_words(asr, EP / "final" / "N00.wav")
    f = ps.feats(EP / "final" / "N00.wav")
    print(f"final N00: {info.samplerate} Hz, {info.channels} ch, {info.subtype}; ASR '{a}' WER {ps.wer(TEXT, a)[0]:.2f}; "
          f"f0 {f['f0']} Hz ({12 * __import__('math').log2(f['f0'] / fb['f0']):+.2f} st vs unshifted); {contour(EP / 'final' / 'N00.wav', ws)}", flush=True)
    man = json.load(open(EP / "final" / "manifest.json"))
    l = next(x for x in man["lines"] if x["file"] == "N00.wav")
    l["duration"], l["speech"] = vp.measure(EP / "final" / "N00.wav")
    l.pop("tts_text", None)
    l["note"] = (f"spoken hook; take N00_b (one call, lively, seed 606), chosen by the creator for the 'emus' "
                 f"pronunciation; pitch-shifted {SHIFT['steps']:+} st (formants {SHIFT['steps'] * SHIFT['alpha']:+.2f} st), "
                 "duration unchanged; original in final/orig/N00.wav, the mispronounced v1 pick in final/orig/N00_v1_badpron.wav")
    json.dump(man, open(EP / "final" / "manifest.json", "w"), indent=1)
    for x in ("N00.wav", "manifest.json"):
        shutil.copyfile(EP / "final" / x, PUB / "voice" / x)
    tj = json.load(open(EP / "takes.json"))
    tj["N00_b"]["chosen"] = "final N00 (creator, pronunciation of 'emus')"
    tj["N00_a"]["rejected"] = "creator: 'emus' mispronounced; shipped briefly, kept as final/orig/N00_v1_badpron.wav"
    json.dump(tj, open(EP / "takes.json", "w"), indent=1)
    print("manifest:", l)


if __name__ == "__main__":
    cmd, rest = sys.argv[1], [a for a in sys.argv[2:] if a != "--prune"]
    {"render": cmd_render, "score": cmd_score, "finalize": cmd_finalize, "adopt_b": cmd_adopt_b}[cmd](rest)
