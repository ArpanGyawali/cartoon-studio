"""Sketch #007 "We'll Call You" voices. SON (hm_psi) and MUM (hf_alpha) reuse the #004 refs; HR (hm_omega) is new.
Copied from episodes/004-delete-for-me/voice/voice_004.py. Steps: refs, render, score, autopick, finalize (run_007.sh).
"""
import json, os, re, shutil, subprocess, sys
from pathlib import Path

CV = Path(os.environ.get("CV", "/data/gpfs/projects/punim0406/cartoon_voice"))
WORK = CV / "ep007"
TAKES = WORK / "takes"
EP = Path(__file__).resolve().parent                      # episodes/004-delete-for-me/voice
REPO = EP.parents[2]
sys.path.insert(0, str(REPO / "voice"))
KOKORO_REPO, KOKORO_REV = "hexgrad/Kokoro-82M", "f3ff3571791e39611d31c381e3a41a3af07b4987"
HINDI = ["hf_alpha", "hf_beta", "hm_omega", "hm_psi"]

REF_TEXT = {
    "hr": ("Good morning, and thank you for joining us today. I have your file here in front of me. Let us begin with a few "
           "simple questions. There are no wrong answers. Oh. Really? Well, that is very interesting. Please, go on."),
}
SPEED = {"hr": 1.0}
CANDIDATES = {"son": ["hm_psi"], "mum": ["hf_alpha"], "hr": ["hm_omega"]}
S8 = [101, 202, 303, 404, 505, 606, 707, 808]
FLAT = (0.25, 0.50, 0.60)
DRY = (0.35, 0.50, 0.65)
def L(role, text, st, max_s, tts=None, gap=0.2, mood="", alts=()):
    v = {"a": dict(tts=tts or text, seeds=S8)}
    for k, (t2, s2) in zip("bcd", alts):
        v[k] = dict(tts=t2 or tts or text, set=s2, seeds=S8)
    return dict(role=role, text=text, variants=v, set=st, gap=gap, max_s=max_s, mood=mood)
LINES = {
    "hr_01":  L("hr", "What is your biggest weakness?", (0.45, 0.45, 0.7), 2.2),
    "son_01": L("son", "I work too hard.", (0.55, 0.40, 0.75), 1.7, alts=[("I work... too hard.", (0.6, 0.35, 0.75))]),
    "mum_01": L("mum", "He woke up at noon.", FLAT, 1.6, mood="flat", alts=[(None, DRY)]),
    "hr_02":  L("hr", "Who is that?", (0.55, 0.45, 0.7), 1.2),
    "son_02": L("son", "My... assistant.", (0.45, 0.45, 0.7), 1.8),
    "mum_02": L("mum", "Assistant? Nine months I carried you.", DRY, 3.4, gap=0.35, mood="flat", alts=[(None, (0.5, 0.45, 0.7))]),
    "hr_03":  L("hr", "Can you handle pressure?", (0.45, 0.45, 0.7), 1.8),
    "son_03": L("son", "I LOVE pressure.", (0.75, 0.35, 0.8), 1.7, tts="I love pressure!", alts=[("I LOVE pressure!", (0.9, 0.3, 0.8))]),
    "mum_03": L("mum", "Pressure cooker.", FLAT, 1.3, mood="flat", alts=[(None, DRY)]),
    "hr_04":  L("hr", "Where do you see him in five years?", (0.5, 0.45, 0.7), 2.3),
    "mum_04": L("mum", "Same chair.", FLAT, 1.1, mood="flat", alts=[(None, DRY)]),
    "hr_05a": L("hr", "Finally. Someone honest.", (0.6, 0.40, 0.75), 2.4, gap=0.25),
    "hr_05b": L("hr", "Ma'am, do YOU want to be our recruiter?", (0.65, 0.40, 0.75), 3.0, tts="Ma'am... do you want to be our recruiter?", alts=[("Ma'am, do YOU want to be our recruiter?", (0.6, 0.4, 0.7))]),
    "mum_05": L("mum", "First. Your salary?", DRY, 2.0, gap=0.25, mood="flat", alts=[(None, FLAT)]),
    "hr_06":  L("hr", "Ninety thousand.", (0.5, 0.45, 0.7), 1.4),
    "mum_06": L("mum", "Only?", DRY, 0.9, mood="flat", alts=[(None, (0.5, 0.5, 0.6)), ("Only this?", DRY)]),
    "mum_07": L("mum", "Age?", FLAT, 0.8, mood="flat", alts=[(None, (0.45, 0.5, 0.6)), ("Your age?", DRY)]),
    "hr_07":  L("hr", "Thirty-four.", (0.35, 0.5, 0.65), 1.1),
    "mum_08": L("mum", "Married?", DRY, 0.9, mood="flat", alts=[(None, FLAT)]),
    "hr_08":  L("hr", "No, aunty.", (0.30, 0.55, 0.6), 1.2, alts=[("No... aunty.", (0.35, 0.5, 0.65))]),
    "hr_10":  L("hr", "Can you recruit someone good?", (0.40, 0.45, 0.7), 2.0),
    "mum_09": L("mum", "I know a girl.", DRY, 1.4, mood="flat", alts=[(None, FLAT)]),
    "hr_09":  L("hr", "You're HIRED!", (0.85, 0.30, 0.8), 1.2, tts="You're hired!", alts=[("You are HIRED!", (0.9, 0.3, 0.8)), (None, (0.65, 0.4, 0.75))]),
    "son_04": L("son", "And me?", (0.35, 0.5, 0.7), 0.9, alts=[(None, (0.5, 0.45, 0.7))]),
    "mum_10": L("mum", "We'll call you.", FLAT, 1.3, mood="flat", alts=[(None, DRY)]),
}
LINES["hr_05a"]["variants"].update(b=dict(tts="Finally, someone honest.", split=False, seeds=S8), c=dict(tts="Finally... someone honest.", split=False, set=(0.5, 0.45, 0.7), seeds=S8))
# "Age?" alone is too short for Chatterbox (babble): d = carrier sentence, e = the word cut out of it (cmd_patch)
CARRIER = "Tell me your name, and your age?"
LINES["mum_07"]["variants"].update(d=dict(tts=CARRIER, split=False, seeds=S8), e=dict(tts=CARRIER, split=False, seeds=S8))
SEEDS = [101, 202, 303, 404]
# existing cast, for the "clearly distinct" check (raw refs + Case #003 final, post-processed takes)
CAST = {"narrator": [CV / "refs/ref_narrator_bm_fable.wav", REPO / "remotion/public/episodes/003/voice_v2/N01.wav"],
        "sure": [CV / "refs/ref_sure_am_puck.wav", REPO / "remotion/public/episodes/003/voice_v2/S01.wav"],
        "proof": [CV / "refs/ref_proof_af_heart.wav", REPO / "remotion/public/episodes/003/voice_v2/P01.wav"]}


def ref_path(role, voice):
    return CV / "refs" / f"ref_{role}_{voice}.wav"


# ------------------------------------------------------------------------------------------------ helpers
def words(t):
    t = t.lower().replace("’", "'")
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


BETA = {"beta", "bita", "bayta", "baita", "beda", "vita", "peta", "betta", "beeta", "bata", "beitar", "bayda"}


def norm_hyp(line, hyp):
    """Whisper spells the Hindi word 'Beta' many ways; any of them counts as 'beta'."""
    if line == "none":
        hyp = re.sub(r"\b(bay|bey|bae|bai)[\s-]+(tah|ta|tuh|tha)\b", "bayta", hyp, flags=re.I)
    ws = words(hyp)
    if line == "none":
        ws = ["beta" if w in BETA else w for w in ws]
    return " ".join(ws)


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


def cmd_refs(_):
    for role, t in REF_TEXT.items():
        for v in CANDIDATES[role]:
            subprocess.run([sys.executable, str(REPO / "voice/tts.py"), "ref", "--role", role, "--voice", v, "--text", t,
                            "--speed", str(SPEED[role]), "--lang", "b"], check=True)


# ------------------------------------------------------------------------------------------------ render
def variant(lid, var):
    """Resolved settings of one variant: a plain string inherits the line's settings, a dict overrides them."""
    l = LINES[lid]
    v = l["variants"][var]
    v = dict(tts=v) if isinstance(v, str) else dict(v)
    v.setdefault("set", l["set"]); v.setdefault("gap", l["gap"]); v.setdefault("split", True)
    v.setdefault("voices", CANDIDATES[l["role"]]); v.setdefault("seeds", SEEDS)
    return v


def take_path(voice, line, var, seed):
    return TAKES / voice / f"{line}{'' if var == 'a' else '-' + var}__s{seed}.wav"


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
def penalty(r):
    l = LINES[r["line"]]
    p = 2.0 * bool(r["broken"]) + r["wer"]
    p += max(0.0, r["dur"] - l["max_s"]) * 0.5                     # too long for the shot
    if l["mood"] == "flat":
        p += 0.02 * max(0.0, r["spread"] - 3.0)                     # Mum: level, weather-report pitch
    if l["mood"] == "panic":
        p -= 0.02 * min(r["spread"], 10)                            # Son panic: livelier pitch
    return round(p, 3)


def cmd_patch(_):
    """Render the new variants, then cut the final word ("age") out of each mum_07-d carrier into mum_07-e."""
    import soundfile as sf, numpy as np
    cmd_render(None)
    asr = asr_model()
    for sd in S8:
        src = take_path("hf_alpha", "mum_07", "d", sd); y, sr = sf.read(str(src), dtype="float32")
        segs, _ = asr.transcribe(str(src), language="en", beam_size=5, word_timestamps=True, initial_prompt=CARRIER)
        ws = [w for g in segs for w in g.words]
        hit = [w for w in ws if "age" in w.word.lower()]
        if not hit: print("no age", sd, [w.word for w in ws]); continue
        w = hit[-1]; a = max(0, int((w.start + 0.0) * sr))
        # move the cut to the quietest 10 ms within +-90 ms of the word start
        h = sr // 100; c = [(float(np.sqrt(np.mean(y[i:i + h] ** 2))), i) for i in range(max(0, a - 9 * h), a + 9 * h, h // 2)]
        a = min(c)[1]
        cut = np.concatenate([np.zeros(int(.12 * sr), np.float32), y[a:], np.zeros(int(.12 * sr), np.float32)])
        sf.write(str(take_path("hf_alpha", "mum_07", "e", sd)), cut, sr, subtype="PCM_16")
    cmd_score(["hr_05a", "mum_07"])


def cmd_score(only=None):
    import numpy as np, glob
    asr = asr_model()
    cast = {k: [embed(p) for p in ps if Path(p).exists()] for k, ps in CAST.items()}
    rows = []
    for fp in sorted(glob.glob(str(TAKES / "*" / "*.wav"))):
        p = Path(fp); voice = p.parent.name
        stem, seed = p.stem.split("__s")
        lid, var = (stem.split("-") + ["a"])[:2]
        if only and lid not in only: continue
        l = LINES[lid]
        hyp = transcribe(asr, fp)
        w, extra = wer(l["text"], norm_hyp(lid, hyp))
        f = feats(fp)
        e = embed(fp)
        sim = {k: round(float(max(e @ c for c in cs)), 3) for k, cs in cast.items() if cs}
        why = []
        if w > (0 if len(words(l["text"])) <= 3 else 0.2): why.append("words")
        if extra > 0: why.append("extra words")
        if f["maxgap"] > 0.8: why.append("dead air")
        if f["clip"] > 0.001: why.append("clipping")
        if f["dur"] > 2 * l["max_s"]: why.append("length")
        r = dict(file=fp, role=l["role"], voice=voice, line=lid, var=var, seed=int(seed), asr=hyp, wer=w, extra=extra,
                 broken="; ".join(why), sim_cast=sim, emb=e.tolist(), **f)
        r["pen"] = penalty(r)
        rows.append(r)
        print(f"{voice:9s} {lid}-{var} s{seed} dur={f['dur']:.2f} wer={w} pen={r['pen']} sim={sim} asr='{hyp}'", flush=True)
    if only:
        old = [r for r in json.load(open(WORK / "scores.json")) if r["line"] not in only]
        for r in rows: r.pop("emb")
        json.dump(old + rows, open(WORK / "scores.json", "w"), indent=1)
        for r in sorted(rows, key=lambda r: r["pen"])[:24]: print("BEST", r["line"], r["var"], r["seed"], r["pen"], r["dur"], r["asr"])
        return
    # son vs mum candidates must also differ from each other; voice-level mean embedding
    vemb = {}
    for r in rows:
        vemb.setdefault((r["role"], r["voice"]), []).append(np.array(r["emb"]))
    vemb = {k: (np.mean(v, 0) / np.linalg.norm(np.mean(v, 0))) for k, v in vemb.items()}
    ranking = {}
    for role, vs in CANDIDATES.items():
        out = []
        for v in vs:
            rr = [r for r in rows if r["voice"] == v and r["role"] == role]
            best = {}
            for lid in [k for k, l in LINES.items() if l["role"] == role]:
                c = sorted((r for r in rr if r["line"] == lid), key=lambda r: r["pen"])
                if c:
                    best[lid] = [dict(file=x["file"], var=x["var"], seed=x["seed"], pen=x["pen"], wer=x["wer"], dur=x["dur"],
                                      spread=x["spread"], broken=x["broken"], asr=x["asr"]) for x in c[:3]]
            cast_sim = max(max(r["sim_cast"].values()) for r in rr) if rr else 1
            mean_cast_sim = float(np.mean([max(r["sim_cast"].values()) for r in rr])) if rr else 1
            score = float(np.mean([b[0]["pen"] for b in best.values()]))
            broken_rate = sum(bool(r["broken"]) for r in rr) / max(1, len(rr))
            # distinctness: penalise a voice that sits close to the existing cast (cosine > 0.75)
            dist_pen = max(0.0, mean_cast_sim - 0.75) * 2
            out.append(dict(voice=v, score=round(score, 3), broken_rate=round(broken_rate, 2), mean_cast_sim=round(mean_cast_sim, 3),
                            max_cast_sim=round(cast_sim, 3), total=round(score + 0.5 * broken_rate + dist_pen, 3),
                            f0=round(float(np.median([r["f0"] for r in rr if r["f0"]])), 1), best=best))
        ranking[role] = sorted(out, key=lambda c: c["total"])
    cross = {f"{a[1]}~{b[1]}": round(float(vemb[a] @ vemb[b]), 3) for a in vemb for b in vemb if a[0] == "son" and b[0] == "mum"}
    for r in rows:
        r.pop("emb")
    json.dump(rows, open(WORK / "scores.json", "w"), indent=1)
    json.dump(dict(ranking=ranking, son_mum_sim=cross), open(WORK / "ranking.json", "w"), indent=1)
    for role, cs in ranking.items():
        for c in cs:
            print(role, c["voice"], "total", c["total"], "score", c["score"], "broken", c["broken_rate"], "cast_sim",
                  c["mean_cast_sim"], c["max_cast_sim"], "f0", c["f0"])
    print("son~mum similarity", json.dumps(cross))


# ------------------------------------------------------------------------------------------------ finalize
def master(fp, out, sr_out=48000, pad=0.05, tone_db=-70.0, target_rms=-20.0, peak_cap=-3.0):
    """Same master as Cases #001-#003 (episodes/002-brown-mms/voice/voice_pipeline.py master(), copied)."""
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


def cmd_finalize(args):
    """picks.json: {"final": {line: {voice, var, seed}}, "alt": [{line, voice, var, seed}, ...]}"""
    picks = json.load(open(args[0] if args else EP / "picks.json"))
    scores = {(r["voice"], r["line"], r["var"], r["seed"]): r for r in json.load(open(WORK / "scores.json"))}
    man = dict(script="episodes/007-mum-interview/script-v1.3.md", lines=[], alt=[])
    dialog = WORK / "dialog"; dialog.mkdir(parents=True, exist_ok=True)
    asr = asr_model()
    for kind, items in (("final", [dict(line=k, **v) for k, v in picks["final"].items()]), ("alt", picks["alt"])):
        for p in items:
            l = LINES[p["line"]]
            src = take_path(p["voice"], p["line"], p["var"], p["seed"])
            name = f"{p['line']}.wav" if kind == "final" else f"{p['line']}__{p['voice']}__s{p['seed']}{'' if p['var'] == 'a' else '-' + p['var']}.wav"
            out = EP / name if kind == "final" else EP / "alt" / name
            total = master(src, out)
            f = feats(out)
            hyp = transcribe(asr, out)
            sc = scores[(p["voice"], p["line"], p["var"], p["seed"])]
            vs = variant(p["line"], p["var"])
            e, c, t = vs["set"]
            row = dict(file=str(out.relative_to(REPO)), line=p["line"], speaker=l["role"], text=l["text"],
                       tts_text=vs["tts"], split=vs["split"], voice=p["voice"], ref=f"cartoon_voice/refs/ref_{l['role']}_{p['voice']}.wav",
                       model="chatterbox std 0.1.7", exaggeration=e, cfg_weight=c, temperature=t, seed=p["seed"], gap=vs["gap"],
                       seconds_file=total, seconds_speech=f["dur"], f0=f["f0"], asr_master=hyp, wer_take=sc["wer"],
                       pen=sc["pen"], sim_cast=sc["sim_cast"], source_take=str(src))
            man["lines" if kind == "final" else "alt"].append(row)
            print(kind, name, total, f["dur"], hyp, flush=True)
            if kind == "final":
                d = dialog / f"{p['line']}.txt"; d.write_text(l["text"].lstrip(".") + "\n")
                env = dict(os.environ, LIPSYNC_IN_JOB="1")
                subprocess.run(["bash", str(REPO / "scripts/lipsync.sh"), str(out), str(out.with_suffix(".json")), str(d)],
                               check=True, env=env)
    json.dump(man, open(EP / "manifest.json", "w"), indent=1)
    # word-level timestamps for every final take (faster-whisper medium.en, biased to the script text)
    wj = {}
    for row in man["lines"]:
        out = REPO / row["file"]
        wj[row["line"]] = word_times(asr, out, row["text"])
        print("words", row["line"], json.dumps(wj[row["line"]]), flush=True)
    json.dump(wj, open(EP / "words.json", "w"), indent=1)
    # copies for Remotion's staticFile()
    pub = REPO / "remotion/public/episodes/007/voice"; pub.mkdir(parents=True, exist_ok=True)
    for row in man["lines"]:
        out = REPO / row["file"]
        for f in (out, out.with_suffix(".json")):
            shutil.copy2(f, pub / f.name)
    print("copied finals ->", pub, flush=True)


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


def cmd_autopick(_):
    rows = json.load(open(WORK / "scores.json"))
    final, alt = {}, []
    for lid in LINES:
        c = sorted((r for r in rows if r["line"] == lid), key=lambda r: (r["pen"], r["wer"]))
        pick = lambda r: dict(voice=r["voice"], var=r["var"], seed=r["seed"])
        final[lid] = pick(c[0])
        alt += [dict(line=lid, **pick(r)) for r in c[1:2]]
        print(lid, "|", " | ".join(f"{r['var']}{r['seed']} pen={r['pen']} {r['dur']}s sp={r['spread']} '{r['asr']}'" for r in c[:4]))
    json.dump(dict(final=final, alt=alt), open(EP / "picks.json", "w"), indent=1)


if __name__ == "__main__":
    cmd, rest = sys.argv[1], sys.argv[2:]
    dict(refs=cmd_refs, render=cmd_render, score=cmd_score, patch=cmd_patch, autopick=cmd_autopick, finalize=cmd_finalize)[cmd](rest)
