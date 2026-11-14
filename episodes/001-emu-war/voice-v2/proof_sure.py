"""Case #001 v2, round 3: Proof's two lines (P01, P02) and the Mr. Sure brightening (S01-S04 pitch shift).

Every Proof render goes through voice/tts.py's synth(), which verifies the ref (refs folder + manifest + sha256) and has
no fallback voice. Raw takes live in ONE folder, $CV/ep001v2/proof (punim0406 is at its file-count quota).

    sbatch proof_refs.sh                    (CPU)  Kokoro refs ref_proof_<voice>.wav -> $CV/refs + manifest
    python proof_sure.py render             (GPU)  3 voices x 2 settings x 4 seeds x {P01, P02 colon, P02 split}
    python proof_sure.py score              (CPU)  ASR + features for the takes and for the narrator / Mr. Sure finals
    python proof_sure.py shift              (CPU)  S01-S04 at +1.5 / +2.0 / +2.5 st (two FFT sizes), ASR + flatness
    python proof_sure.py finalize picks     (CPU)  P01/P02 -> final/ + remotion, manifests, chosen shift, prune
"""
import json, os, shutil, sys
from pathlib import Path

EP = Path(__file__).resolve().parent                     # episodes/001-emu-war/voice-v2
REPO = EP.parents[2]
sys.path.insert(0, str(EP)); sys.path.insert(0, str(REPO / "voice"))
import voice_pipeline as vp                              # words / wer / span / master (same mastering as N/S lines)

CV = Path(os.environ.get("CV", "/data/gpfs/projects/punim0406/cartoon_voice"))
WORK = CV / "ep001v2" / "proof"
SHIFT = CV / "ep001v2" / "shift"
PUB = REPO / "remotion" / "public" / "episodes" / "001v2"
VOICES = ["af_heart", "af_bella", "bf_emma"]
SETTINGS = {"dryA": (0.35, 0.50, 0.70), "dryB": (0.50, 0.40, 0.75)}   # exaggeration, cfg_weight, temperature
SEEDS = [101, 202, 303, 404]
# Each variant: list of (sentence, gap after it in s). One generation call per sentence, so a gap is a real beat.
VARIANTS = {
    "P01": {"v0": [("He's sure.", 0.20), ("Let's check the file.", 0)]},
    "P02": {"colon": [("Fact check: the army left.", 0.30), ("Twice.", 0.30), ("The emus stayed.", 0)],
            "split": [("Fact check.", 0.15), ("The army left.", 0.30), ("Twice.", 0.30), ("The emus stayed.", 0)]},
}
TEXT = {"P01": "He's sure. Let's check the file.", "P02": "Fact check: the army left. Twice. The emus stayed."}
SCENE = {"P01": 2, "P02": 17}
TARGET = {"P01": 6 / 3.9 + 0.20 + 0.15, "P02": 11 / 3.9 + 0.75 + 0.15}   # syllables / 3.9 per s + gaps + final lengthening


def wer(ref, hyp):
    """vp.wer, plus "3's" read as "three's" (Whisper writes the digit; the audio is the word)."""
    import re
    hyp = re.sub(r"\b(\d+)'s\b", lambda m: vp.num2words(int(m.group(1))) + "'s", hyp)
    return vp.wer(ref, hyp)


def ref(v):
    return str(CV / "refs" / f"ref_proof_{v}.wav")


def take_path(line, var, v, st, sd):
    return WORK / f"{line}__{var}__{v}__{st}__s{sd}.wav"


# ------------------------------------------------------------------------------------------------ render (GPU)
def cmd_render(args):
    import numpy as np, soundfile as sf, time
    import tts
    for v in VOICES:
        tts.verify_ref(ref(v))                              # hard stop before any GPU work
    WORK.mkdir(parents=True, exist_ok=True)
    pad = int(0.12 * tts.SR)
    t0, n = time.time(), 0
    for v in VOICES:
        for st, (e, c, t) in SETTINGS.items():
            for sd in SEEDS:
                for line, vars_ in VARIANTS.items():
                    for var, segs in vars_.items():
                        out = take_path(line, var, v, st, sd)
                        if out.exists():
                            continue
                        parts = []
                        for i, (s, gap) in enumerate(segs):
                            y, sr = tts.synth(s, ref(v), "std", e, c, t, sd + 1000 * i)   # verify_ref inside
                            parts.append(y[pad:-pad])
                            if gap:
                                parts.append(np.zeros(int(gap * sr), dtype=np.float32))
                        z = np.zeros(pad, dtype=np.float32)
                        sf.write(out, np.concatenate([z] + parts + [z]), sr, subtype="PCM_16")
                        n += 1
        print(f"{v}: done, {n} takes in {time.time() - t0:.0f} s", flush=True)


# ------------------------------------------------------------------------------------------------ features
def feats(fp):
    """Speech span, pitch (median Hz, std in st, p10-p90 spread), spectral centroid and flatness over the speech,
    internal pauses (>= 80 ms below the speech threshold), clipping, level."""
    import numpy as np, librosa, soundfile as sf
    y, sr = fp if isinstance(fp, tuple) else sf.read(fp, dtype="float32")
    s = vp.span(y, sr)
    if s is None:
        return dict(dur=0.0)
    a, b, maxgap, talk = s
    sp = y[int(a * sr):int(b * sr)]
    # pyin at 16 kHz with 64 ms frames over all voiced frames. Checked against the v2 pipeline's 48 kHz method on the
    # originals (same medians); at 48 kHz / 21 ms it fell to the 60 Hz floor on down-shifted narrator lines, and a
    # voicing-probability filter caused octave-up errors.
    import soxr
    s16 = soxr.resample(sp, sr, 16000).astype(np.float32)
    f0, vf, _ = librosa.pyin(s16, fmin=60, fmax=500, sr=16000, frame_length=1024, hop_length=160)
    good = vf & ~np.isnan(f0)
    f = f0[good]
    med = float(np.median(f)) if len(f) >= 5 else 0.0
    st = 12 * np.log2(f / med) if med else np.zeros(1)
    nfft = 2048 if sr > 30000 else 1024
    S = np.abs(librosa.stft(sp, n_fft=nfft, hop_length=sr // 100))
    e = (S ** 2).sum(0); act = e > e.max() * 10 ** (-3.0)          # frames within 30 dB of the loudest
    cen = librosa.feature.spectral_centroid(S=S, sr=sr)[0][act]
    flat = librosa.feature.spectral_flatness(S=S)[0][act]
    fr = librosa.fft_frequencies(sr=sr, n_fft=nfft); band = (fr >= 1000) & (fr <= 8000)
    P = S[band][:, act] ** 2 + 1e-12                                 # 1-8 kHz flatness (dB): phasey / noisy / buzzy rises
    flat_hi = float(np.median(10 * np.log10(np.exp(np.mean(np.log(P), 0)) / np.mean(P, 0))))
    vf = good
    hop = sr // 100
    rms = librosa.feature.rms(y=sp, frame_length=2 * hop, hop_length=hop)[0]
    thr = max(10 ** (-55 / 20), rms.max() * 10 ** (-35 / 20))
    pauses, cur = [], 0
    for x in list(rms > thr) + [True]:
        if not x: cur += 1
        else:
            if cur >= 8: pauses.append(round(cur / 100, 2))
            cur = 0
    return dict(dur=round(b - a, 2), on=round(a, 2), off=round(b, 2), maxgap=round(maxgap, 2),
                clip=round(float(np.mean(np.abs(y) > 0.99)), 4), f0=round(med, 1),
                st_std=round(float(np.std(st)), 2), spread=round(float(np.percentile(st, 90) - np.percentile(st, 10)), 2),
                centroid=round(float(np.median(cen)), 0), flat=round(float(np.mean(flat)), 4), flat_hi=round(flat_hi, 2), pauses=pauses,
                voiced=round(float(np.mean(vf)), 2))


def asr_model():
    from faster_whisper import WhisperModel
    return WhisperModel("medium.en", device="cpu", compute_type="int8", cpu_threads=int(os.environ.get("SLURM_CPUS_PER_TASK", 4)))


def transcribe(asr, fp):
    if isinstance(fp, tuple):                      # in-memory audio: faster-whisper takes 16 kHz float32
        import soxr
        fp = soxr.resample(fp[0], fp[1], 16000).astype("float32")
    segs, _ = asr.transcribe(fp if not isinstance(fp, (str, Path)) else str(fp), language="en", beam_size=5, vad_filter=False, condition_on_previous_text=False,
                             word_timestamps=True)
    segs = list(segs)
    ws = [w for s in segs for w in (s.words or [])]
    return " ".join(s.text.strip() for s in segs), (round(ws[-1].end, 2) if ws else None)


def refstats(after=False):
    """Median features of the narrator (N03-N26) and Mr. Sure (S01-S04) finals: before any pitch shift (originals in
    final/orig/ when they exist), or as shipped now (after=True: final/)."""
    import numpy as np
    out = {}
    src = shift_sources()
    if after:
        src = {k: EP / "final" / f"{k}.wav" for k in src}
    for who, pre in (("bm_fable", "N"), ("am_puck", "S")):
        rows = [feats(f) for k, f in src.items() if k[0] == pre]
        out[who] = {k: round(float(np.median([r[k] for r in rows if r.get("f0")])), 2) for k in ("f0", "centroid", "st_std", "flat_hi")}
    return out


def judge(r, refs):
    import numpy as np
    w, extra = wer(TEXT[r["line"]], r["asr"])
    rej = []
    if w > 0: rej.append(f"WER {w:.2f}")
    if extra > 0: rej.append("extra words")
    tg = TARGET[r["line"]]
    if not r.get("dur"): rej.append("silent")
    elif abs(r["dur"] - tg) / tg > 0.35: rej.append(f"duration {r['dur']} vs {tg:.2f}")
    if r.get("clip", 0) > 0.0005: rej.append("clipping")
    if r.get("maxgap", 0) > 0.7: rej.append(f"dead air {r['maxgap']}")
    if r.get("w_end") is not None and r["off"] - r["w_end"] > 0.6: rej.append(f"tail {r['off'] - r['w_end']:.2f} s past last word")
    if r["line"] == "P02" and r["var"] == "colon" and len(r.get("pauses", [])) < 3:
        rej.append(f"no beat after the colon (pauses {r.get('pauses')})")
    # distinctness: semitone distance of median pitch and of spectral centroid from the nearer of the two male voices
    if r.get("f0"):
        r["d_f0"] = round(min(abs(12 * np.log2(r["f0"] / refs[k]["f0"])) for k in refs), 2)
        r["d_cen"] = round(min(abs(12 * np.log2(r["centroid"] / refs[k]["centroid"])) for k in refs), 2)
    r.update(wer=round(w, 3), extra=extra, reject="; ".join(rej),
             pen=round(abs(r.get("dur", 0) - tg) / tg + 0.15 * r.get("st_std", 0) + 0.05 * (r.get("flat_hi", -20) + 20), 3))
    return r


def cmd_score(args):
    asr = asr_model()
    refs = refstats()
    print("reference voices:", json.dumps(refs), flush=True)
    rows = []
    for fp in sorted(WORK.glob("P0*__*.wav")):
        line, var, v, st, sd = fp.stem.split("__")
        r = dict(file=str(fp), line=line, var=var, voice=v, setting=st, seed=int(sd[1:]))
        r["asr"], r["w_end"] = transcribe(asr, fp)
        r.update(feats(fp))
        rows.append(judge(r, refs))
        print(f"{fp.stem:44s} dur={r['dur']:.2f} f0={r.get('f0')} sd={r.get('st_std')} cen={r.get('centroid')} "
              f"flat_hi={r.get('flat_hi')} pauses={r.get('pauses')} asr='{r['asr']}' {r['reject']}", flush=True)
    json.dump(dict(refs=refs, rows=rows), open(WORK / "scores.json", "w"), indent=1)
    summarize(rows, refs)


def summarize(rows, refs):
    import numpy as np
    print("\n== per voice (clean takes only) ==")
    for v in VOICES:
        R = [r for r in rows if r["voice"] == v]
        ok = [r for r in R if not r["reject"]]
        if not ok:
            print(f"{v}: 0 clean of {len(R)}"); continue
        m = lambda k: round(float(np.median([r[k] for r in ok])), 2)
        print(f"{v}: {len(ok)} clean of {len(R)} (P01 {sum(r['line'] == 'P01' for r in ok)}/{sum(r['line'] == 'P01' for r in R)}, "
              f"P02 {sum(r['line'] == 'P02' for r in ok)}/{sum(r['line'] == 'P02' for r in R)}); f0 {m('f0')} Hz, centroid {m('centroid')} Hz, "
              f"st_std {m('st_std')}, spread {m('spread')}, flat_hi {m('flat_hi')}, d_f0 {m('d_f0')} st, d_cen {m('d_cen')} st")
    for line in ("P01", "P02"):
        for v in VOICES:
            ok = sorted((r for r in rows if r["voice"] == v and r["line"] == line and not r["reject"]), key=lambda r: r["pen"])
            print(f"{line} {v}: " + ", ".join(f"{Path(r['file']).stem.split('__', 1)[1]} dur={r['dur']} sd={r['st_std']} "
                                               f"pen={r['pen']}" for r in ok[:3]))


# ------------------------------------------------------------------------------------------------ pitch shifts
def pitch_shift(y, sr, steps, alpha=1.0, nfft=2048):
    """Duration-preserving pitch shift. torchaudio's phase vocoder + resample moves the formants with the pitch
    (alpha=1). alpha<1 corrects the spectral envelope per frame (cepstral, 1.25 ms lifter) back towards the original,
    leaving a formant shift of alpha*steps: alpha=0 keeps the original formants, 0.5 moves them half way."""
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
    # same loudness rule as the masters: -20 dBFS RMS over the speech, -3 dBFS peak cap
    a, b, _, _ = vp.span(z, sr)
    rms = np.sqrt(np.mean(z[int(a * sr):int(b * sr)] ** 2)) + 1e-9
    gain = min(10 ** (-20 / 20) / rms, 10 ** (-3 / 20) / (np.abs(z).max() + 1e-9))
    return (z * gain).astype(np.float32)


SHIFT_TRIALS = {"S": [(st, al) for st in (3.5, 4.0, 4.5, 5.0) for al in (1.0, 0.5, 0.0)],
                "N": [(st, al) for st in (-1.0, -1.5, -2.0) for al in (1.0, 0.5, 0.0)]}


def shift_sources():
    orig = EP / "final" / "orig"
    ids = [f"S0{i}" for i in range(1, 5)] + [f"N{i:02d}" for i in range(3, 27)]
    return {lid: (orig / f"{lid}.wav" if (orig / f"{lid}.wav").exists() else EP / "final" / f"{lid}.wav") for lid in ids}


def cmd_shift(args):
    """Trial shifts scored in memory (no files written; punim0406 is at its file quota)."""
    import soundfile as sf, numpy as np, math
    text = {l["file"][:3]: l["text"] for l in json.load(open(EP / "final" / "manifest.json"))["lines"]}
    asr = asr_model()
    rows = []
    for lid, fp in shift_sources().items():
        y, sr = sf.read(fp, dtype="float32")
        base = feats((y, sr)); a0, _ = transcribe(asr, (y, sr))
        rows.append(dict(line=lid, steps=0, alpha=None, asr=a0, wer=wer(text[lid], a0)[0], **base))
        for steps, al in SHIFT_TRIALS[lid[0]]:
            z = pitch_shift(y, sr, steps, al)
            f = feats((z, sr)); a, _ = transcribe(asr, (z, sr))
            rows.append(dict(line=lid, steps=steps, alpha=al, asr=a, wer=wer(text[lid], a)[0], **f,
                             d_flat=round(f["flat_hi"] - base["flat_hi"], 2),
                             f0_gain=round(12 * math.log2(f["f0"] / base["f0"]), 2) if base["f0"] and f["f0"] else None,
                             cen_gain=round(12 * math.log2(f["centroid"] / base["centroid"]), 2)))
            print(f"{lid} {steps:+.1f} a{al} wer={rows[-1]['wer']:.2f} f0={f['f0']} ({rows[-1]['f0_gain']} st) cen={f['centroid']} "
                  f"flat_hi={f['flat_hi']} (d {rows[-1]['d_flat']}) sd={f['st_std']} asr='{a}'", flush=True)
            del z; __import__("gc").collect()
        print(f"{lid} base f0={base['f0']} cen={base['centroid']} flat_hi={base['flat_hi']} sd={base['st_std']} asr='{a0}'", flush=True)
    SHIFT.mkdir(parents=True, exist_ok=True)
    json.dump(rows, open(SHIFT / "shift_scores.json", "w"), indent=1)
    print("\n== summary (median over lines) ==")
    for who in "SN":
        R = [r for r in rows if r["line"][0] == who]
        b = [r for r in R if r["steps"] == 0]
        med = lambda X, k: round(float(np.median([x[k] for x in X if x.get(k) is not None])), 3)
        print(f"{who} original: f0 {med(b, 'f0')} Hz, centroid {med(b, 'centroid')} Hz, flat_hi {med(b, 'flat_hi')} dB, "
              f"WER>0 in {sum(x['wer'] > 0 for x in b)} of {len(b)}")
        for steps, al in SHIFT_TRIALS[who]:
            X = [r for r in R if r["steps"] == steps and r["alpha"] == al]
            print(f"{who} {steps:+.1f} alpha {al}: f0 {med(X, 'f0')} Hz (+{med(X, 'f0_gain')} st), centroid {med(X, 'centroid')} Hz "
                  f"({med(X, 'cen_gain')} st), flat_hi {med(X, 'flat_hi')} dB (d {med(X, 'd_flat')}, max d "
                  f"{round(max(x['d_flat'] for x in X), 4)}), st_std {med(X, 'st_std')}, WER>0 in {sum(x['wer'] > 0 for x in X)} of {len(X)}: "
                  + "; ".join(f"{x['line']} '{x['asr']}'" for x in X if x["wer"] > 0))


# ------------------------------------------------------------------------------------------------ finalise
def cmd_finalize(args):
    """picks.json: {"P01": [stem_a, stem_b, ...], "P02": [...], "shift": {"steps": 2.0, "nfft": 2048}}.
    Proof: first stem -> P01.wav/P02.wav; the others (runner-ups) are mastered to takes/P0x_<b,c,...>.wav."""
    picks = json.load(open(args[0]))
    sc = json.load(open(WORK / "scores.json"))
    by = {Path(r["file"]).stem: r for r in sc["rows"]}
    tj = json.load(open(EP / "takes.json"))
    for line in ("P01", "P02"):
        for k, stem in zip("abcdef", picks[line]):
            r = by[stem]
            secs, gain = vp.master(r["file"], EP / "takes" / f"{line}_{k}.wav")
            e, c, t = SETTINGS[r["setting"]]
            tj[f"{line}_{k}"] = dict(source=Path(r["file"]).name, voice=r["voice"], seconds=secs, gain_db=gain, text=TEXT[line],
                                     var=r["var"], segments=VARIANTS[line][r["var"]], setting=r["setting"], exaggeration=e,
                                     cfg_weight=c, temperature=t, seed=r["seed"], model="std", asr=r["asr"], wer=r["wer"],
                                     dur=r["dur"], f0=r["f0"], st_std=r["st_std"], centroid=r["centroid"], flat_hi=r["flat_hi"],
                                     pauses=r["pauses"])
        shutil.copyfile(EP / "takes" / f"{line}_a.wav", EP / "final" / f"{line}.wav")
    json.dump(tj, open(EP / "takes.json", "w"), indent=1)

    # Mr. Sure (S01-S04) and narrator (N03-N26): originals -> final/orig/ (once), shifted -> final/ and remotion
    import soundfile as sf
    orig = EP / "final" / "orig"; orig.mkdir(exist_ok=True)
    sh = picks["shift"]                                   # {"S": {"steps": .., "alpha": ..}, "N": {...}}
    for lid in shift_sources():
        if not (orig / f"{lid}.wav").exists():
            shutil.copyfile(EP / "final" / f"{lid}.wav", orig / f"{lid}.wav")
        y, sr = sf.read(orig / f"{lid}.wav", dtype="float32")
        p = sh[lid[0]]
        sf.write(EP / "final" / f"{lid}.wav", pitch_shift(y, sr, p["steps"], p["alpha"]), sr, subtype="PCM_24")

    man = json.load(open(EP / "final" / "manifest.json"))
    lines = [l for l in man["lines"] if l["file"] not in ("P01.wav", "P02.wav")]
    for l in lines:
        if l["file"] in ("N01.wav", "N02.wav"):
            l["unused"] = True
            l["note"] = "replaced by P01 (Proof's handover); file kept, not placed in the reel"
        if l["file"][:3] in shift_sources():
            p = sh[l["file"][0]]
            l["pitch_shift_st"] = p["steps"]; l["formant_shift_st"] = round(p["steps"] * p["alpha"], 2)
            l["note"] = (f"pitch-shifted {p['steps']:+} st (formants {p['steps'] * p['alpha']:+.2f} st), duration unchanged; "
                         "original in episodes/001-emu-war/voice-v2/final/orig/")
    for line in ("P01", "P02"):
        secs, speech = vp.measure(EP / "final" / f"{line}.wav")
        lines.append(dict(order=None, file=f"{line}.wav", scene=SCENE[line], speaker="proof", text=TEXT[line],
                          duration=secs, speech=speech))
    # script order: P01 right after N02 (scene 2 handover), P02 after S04 (scene 17)
    order = [l["file"] for l in lines if l["speaker"] != "proof"]
    order.insert(order.index("N02.wav") + 1, "P01.wav"); order.insert(order.index("S04.wav") + 1, "P02.wav")
    lines.sort(key=lambda l: order.index(l["file"]))
    for i, l in enumerate(lines, 1):
        l["order"] = i
    man["lines"] = lines
    man["voices"] = {"narrator": f"bm_fable, N03-N26 {sh['N']['steps']:+} st in post",
                     "mr_sure": f"am_puck, {sh['S']['steps']:+} st in post", "proof": by[picks["P01"][0]]["voice"]}
    json.dump(man, open(EP / "final" / "manifest.json", "w"), indent=1)
    (PUB / "voice").mkdir(parents=True, exist_ok=True)
    for f in ["P01.wav", "P02.wav", "manifest.json"] + [f"{k}.wav" for k in shift_sources()]:
        shutil.copyfile(EP / "final" / f, PUB / "voice" / f)
    for l in lines:
        if l["speaker"] in ("proof", "mr_sure"):
            print(l)
    before, after = refstats(), refstats(after=True)
    pf = [feats(EP / "final" / f"{x}.wav") for x in ("P01", "P02")]
    import numpy as np
    proof = {k: round(float(np.median([r[k] for r in pf])), 2) for k in ("f0", "centroid", "st_std", "flat_hi")}
    print("BEFORE", json.dumps(before)); print("AFTER", json.dumps(after)); print("PROOF", json.dumps(proof))
    json.dump(dict(before=before, after=after, proof=proof, shift=sh), open(WORK / "voice_separation.json", "w"), indent=1)

    asr = asr_model()
    bad = 0
    for l in lines:
        if l["file"][:3] in shift_sources() or l["speaker"] == "proof":
            a, _ = transcribe(asr, EP / "final" / l["file"])
            w = wer(l["text"], a)[0]; bad += w > 0
            print(f"verify {l['file']} WER {w:.2f} '{a}'", flush=True)
    print(f"verify: {bad} file(s) with WER > 0")

    if "--prune" in sys.argv:
        keep = {Path(by[s]["file"]).name for line in ("P01", "P02") for s in picks[line]}
        gone = [p for p in WORK.glob("*.wav") if p.name not in keep] 
        for p in gone:
            p.unlink()
        print(f"pruned {len(gone)} files; kept {len(keep)} raw Proof takes in {WORK}")

def cmd_refix(args):
    """refix N09 [N..]: re-shift a line whose shifted file failed ASR, trying gentler settings in order; first WER-0
    setting wins. Updates final/, remotion and both manifests."""
    import soundfile as sf
    picks = json.load(open(EP / "proof_picks.json"))
    asr = asr_model()
    man = json.load(open(EP / "final" / "manifest.json"))
    for lid in args:
        l = next(x for x in man["lines"] if x["file"] == f"{lid}.wav")
        y, sr = sf.read(EP / "final" / "orig" / f"{lid}.wav", dtype="float32")
        p0 = picks["shift"][lid[0]]
        tries = [(p0["steps"], a) for a in (p0["alpha"], 1.0, 0.0)] + [(round(p0["steps"] * f, 2), p0["alpha"]) for f in (0.83, 0.67)]
        for steps, al in tries:
            z = pitch_shift(y, sr, steps, al); a, _ = transcribe(asr, (z, sr)); w = wer(l["text"], a)[0]
            print(f"{lid} {steps:+} a{al}: WER {w:.2f} '{a}'", flush=True)
            if w == 0:
                sf.write(EP / "final" / f"{lid}.wav", z, sr, subtype="PCM_24")
                l["pitch_shift_st"] = steps; l["formant_shift_st"] = round(steps * al, 2)
                l["note"] = (f"pitch-shifted {steps:+} st (formants {steps * al:+.2f} st), duration unchanged; the default "
                             f"{p0['steps']:+} st / alpha {p0['alpha']} made ASR hear 'rabid'; original in final/orig/")
                break
        else:
            shutil.copyfile(EP / "final" / "orig" / f"{lid}.wav", EP / "final" / f"{lid}.wav")
            l["pitch_shift_st"] = 0; l["formant_shift_st"] = 0; l["note"] = "left unshifted: every shift setting failed ASR"
        shutil.copyfile(EP / "final" / f"{lid}.wav", PUB / "voice" / f"{lid}.wav")
    json.dump(man, open(EP / "final" / "manifest.json", "w"), indent=1)
    shutil.copyfile(EP / "final" / "manifest.json", PUB / "voice" / "manifest.json")


def cmd_report(args):
    """Per-line pitch / centroid before (final/orig) and after (final/), and medians per voice."""
    import numpy as np
    rows = {}
    for lid, src in shift_sources().items():
        b, a = feats(src), feats(EP / "final" / f"{lid}.wav")
        rows[lid] = (b, a)
        print(f"{lid}: f0 {b['f0']} -> {a['f0']} Hz, centroid {b['centroid']} -> {a['centroid']} Hz, flat_hi {b['flat_hi']} -> {a['flat_hi']} dB")
    for x in ("P01", "P02"):
        f = feats(EP / "final" / f"{x}.wav"); rows[x] = (f, f)
        print(f"{x}: f0 {f['f0']} Hz, centroid {f['centroid']} Hz, st_std {f['st_std']}, flat_hi {f['flat_hi']} dB, dur {f['dur']} s")
    med = lambda ks, i, k: round(float(np.median([rows[q][i][k] for q in ks if rows[q][i]["f0"]])), 1)
    groups = {"narrator N03-N26": [k for k in rows if k[0] == "N"], "Mr. Sure S01-S04": [k for k in rows if k[0] == "S"],
              "Mr. Sure S01-S03 (voiced lines)": ["S01", "S02", "S03"], "Proof P01-P02": ["P01", "P02"]}
    for g, ks in groups.items():
        print(f"{g}: f0 {med(ks, 0, 'f0')} -> {med(ks, 1, 'f0')} Hz, centroid {med(ks, 0, 'centroid')} -> {med(ks, 1, 'centroid')} Hz, "
              f"flat_hi {med(ks, 0, 'flat_hi')} -> {med(ks, 1, 'flat_hi')} dB")



if __name__ == "__main__":
    cmd, rest = sys.argv[1], [a for a in sys.argv[2:] if a != "--prune"]
    {"render": cmd_render, "score": cmd_score, "shift": cmd_shift, "finalize": cmd_finalize, "refix": cmd_refix,
     "report": cmd_report}[cmd](rest)
