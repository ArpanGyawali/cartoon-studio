"""Score every audition take without ears, pick finalists, and build audition reels.
    sbatch voice/audition/score.sh        (CPU job; runs this with the env from voice/SETUP.md)

Per take: ASR (faster-whisper medium.en) -> WER against the script; speech length; words per minute over the whole
line and articulation rate without pauses; longest internal pause; pitch median / spread (p10-p90 semitones of voiced
f0) and the final pitch move (last 0.3 s vs line median); level; clipping. A take is BROKEN if the words are wrong,
it babbles extra words, it has a dead-air pause > 1 s, or its length is far off for the word count.
Outputs in $CV/audition: scores.csv, scores.json, selection.json, results_tables.md, reels/.
"""
import csv, glob, json, os, re, subprocess, sys
from pathlib import Path
import numpy as np, librosa, soundfile as sf

OUT = Path(os.environ.get("CV", "/data/gpfs/projects/punim0406/cartoon_voice")) / "audition"
PLAN = json.load(open(Path(__file__).with_name("plan.json")))
LINES = {l["id"]: l for l in PLAN["lines"]}
for l in PLAN["turbo_extras"]["lines"]:
    LINES[l["id"]] = dict(l, role="sure", kind="turbo")
SR = 24000
# pacing targets (wpm over the whole line incl. its pauses), from brand/characters.md and the brief
TARGET = {"smug": (140, 20), "neutral": (165, 15), "setup": (175, 20), "dry": (170, 20)}  # narrator: "quick", not solemn
EQUIV = {"mr": "mister", "ok": "okay", "14": "fourteen", "hm": "huh", "hmm": "huh", "huh": "huh", "ha": "huh", "uh": "huh"}


def words(t):
    t = re.sub(r"\[[a-z]+\]", " ", t.lower())
    t = t.replace("’", "'")
    ws = re.findall(r"[a-z0-9']+", t)
    return [EQUIV.get(w.strip("'"), w.strip("'")) for w in ws if w.strip("'")]


def wer(ref, hyp):
    r, h = words(ref), words(hyp)
    d = np.zeros((len(r) + 1, len(h) + 1), dtype=int)
    d[:, 0] = range(len(r) + 1); d[0, :] = range(len(h) + 1)
    for i in range(1, len(r) + 1):
        for j in range(1, len(h) + 1):
            d[i, j] = min(d[i - 1, j] + 1, d[i, j - 1] + 1, d[i - 1, j - 1] + (r[i - 1] != h[j - 1]))
    return d[-1, -1] / max(1, len(r)), len(h) - len(r)


def feats(y):
    e = librosa.feature.rms(y=y, frame_length=480, hop_length=240)[0]  # 10 ms hop
    thr = max(10 ** (-48 / 20), e.max() * 10 ** (-30 / 20))  # 30 dB below the loudest frame
    on = np.where(e > thr)[0]
    if len(on) == 0:
        return None
    a, b = on[0], on[-1]
    act = e[a:b + 1] > thr
    runs, cur, pauses = [], 0, []
    for v in act:
        if v:
            if cur >= 20: pauses.append(cur)
            cur = 0
        else:
            cur += 1
        runs.append(cur)
    sp = y[a * 240:(b + 1) * 240]
    f0, vf, _ = librosa.pyin(sp, fmin=60, fmax=400, sr=SR, frame_length=1024, hop_length=240)
    f = f0[vf & ~np.isnan(f0)]
    if len(f) < 5:
        spread, end_st, med = 0.0, 0.0, 0.0
    else:
        med = float(np.median(f))
        st = 12 * np.log2(f / med)
        spread = float(np.percentile(st, 90) - np.percentile(st, 10))
        tail = f0[-30:]; tail = tail[~np.isnan(tail)]
        end_st = float(12 * np.log2(np.median(tail) / med)) if len(tail) else 0.0
    dur = len(sp) / SR
    return dict(dur=round(dur, 2), talk=round(act.sum() * 0.01, 2), maxgap=round(max(runs) * 0.01, 2),
                f0=round(med, 1), spread=round(spread, 2), end_st=round(end_st, 2),
                lvl=round(float(20 * np.log10(np.sqrt(np.mean(sp ** 2)) + 1e-9)), 1),
                clip=round(float(np.mean(np.abs(y) > 0.99)), 4))


def parse(p):
    p = Path(p)
    role, voice = p.parts[-3], p.parts[-2]
    lid, setting, seed = p.stem.split("__")
    return dict(file=str(p), role=role, voice=voice, line=lid, setting=setting, seed=int(seed[1:]))


LAUGH = {"ha", "haha", "hahaha", "heh", "hehe", "heh-heh", "ah", "hah"}
SHAW = {"shaw", "shore"}


def judge(r):
    """WER + broken flags from the cached ASR text and features (re-run without ASR: score.py, no --rescore)."""
    hyp = r["asr"]
    hw = words(hyp)
    notes = []
    if r["kind"] == "turbo":   # the tag should come out as an audible laugh; do not count it as a word error
        laughs = [w for w in hw if w.replace("-", "") in {x.replace("-", "") for x in LAUGH}]
        notes.append("laugh heard" if laughs else "no laugh heard")
        hyp = " ".join(w for w in hw if w not in laughs)
    if any(w in SHAW for w in hw) and "sure" in words(r["text"]):
        notes.append("Sure heard as Shaw/Shore")
        hyp = " ".join("sure" if w in SHAW else w for w in words(hyp))
    w, extra = wer(r["text"], hyp)
    n = r["words"]
    exp_dur = n / (165 / 60) + 0.45 * (len(re.findall(r"[.!?](\s|$)", r["text"])) - 1)
    why = []
    if n <= 2:
        if w > 0 and not (r["line"] == "ms06_huh" and words(hyp) and words(hyp)[0] == "huh"):
            why.append("words")
    elif w > 0.2:
        why.append("words")
    if extra >= 4 and 60 * len(hw) / max(r["talk"], 0.05) > 320:   # nobody says that many words in that little audio
        notes.append("ASR hallucination (audio too short for those words)")
        why = [x for x in why if x != "words"]
    elif extra >= 1:
        why.append("babble")
    if r["maxgap"] > 1.0: why.append("dead-air")
    if r["dur"] > max(1.5, 2.2 * exp_dur) or r["dur"] < 0.4 * exp_dur: why.append("length")
    if r["clip"] > 0.001: why.append("clipping")
    r.update(wer=round(w, 3), extra=extra, broken=";".join(why), notes="; ".join(notes))
    return r


def score_all():
    from faster_whisper import WhisperModel
    asr = WhisperModel("medium.en", device="cpu", compute_type="int8", cpu_threads=int(os.environ.get("SLURM_CPUS_PER_TASK", 4)))
    rows = []
    files = sorted(glob.glob(str(OUT / "takes" / "*" / "*" / "*.wav")))
    print(f"{len(files)} takes", flush=True)
    for i, fp in enumerate(files):
        r = parse(fp)
        ln = LINES[r["line"]]
        y, _ = librosa.load(fp, sr=SR)
        segs, _ = asr.transcribe(fp, language="en", beam_size=5, vad_filter=False, condition_on_previous_text=False)
        hyp = " ".join(s.text.strip() for s in segs)
        f = feats(y) or dict(dur=0, talk=0, maxgap=0, f0=0, spread=0, end_st=0, lvl=-99, clip=0)
        n = len(words(ln["text"]))
        wpm = round(60 * n / f["dur"], 0) if f["dur"] else 0
        art = round(60 * n / f["talk"], 0) if f["talk"] else 0
        rows.append(judge(dict(r, kind=ln["kind"], text=ln["text"], asr=hyp, words=n, wpm=wpm, artic=art, **f)))
        if i % 25 == 0:
            print(f"  {i}/{len(files)} {Path(fp).name} wer={w:.2f} asr='{hyp}'", flush=True)
    return rows


def take_penalty(r):
    pen = 2.0 * bool(r["broken"]) + r["wer"] + 0.3 * ("Shaw" in r.get("notes", ""))
    if r["kind"] in TARGET and r["words"] >= 3:
        t, tol = TARGET[r["kind"]]
        pen += max(0.0, abs(r["wpm"] - t) - tol) / 100
    if r["kind"] == "smug":
        pen -= 0.02 * min(r["spread"], 10)          # livelier pitch reads as more "performed"
    if r["kind"] == "caught":
        pen -= 0.02 * min(max(-r["end_st"], 0), 6)  # a falling, deflated ending
    return round(pen, 3)


def pick(rows):
    for r in rows:
        r["pen"] = take_penalty(r)
    std = [r for r in rows if r["role"] in ("sure", "narrator")]
    combos = {}
    for role in ("sure", "narrator"):
        presets = PLAN["presets"][role]
        role_lines = [l["id"] for l in PLAN["lines"] if l["role"] == role]
        for v in PLAN["voices"][role]:
            for pn, table in presets.items():
                best, ok = {}, True
                for lid in role_lines:
                    e, c, t = table[LINES[lid]["kind"]]
                    tag = f"x{e:.2f}_c{c:.2f}_t{t:.2f}"
                    cands = sorted((r for r in std if r["role"] == role and r["voice"] == v and r["line"] == lid and r["setting"] == tag),
                                   key=lambda r: r["pen"])
                    if not cands:
                        ok = False; break
                    best[lid] = cands[0]
                if not ok:
                    continue
                takes = list(best.values())
                all_takes = [r for r in std if r["role"] == role and r["voice"] == v and r["setting"] in
                             {f"x{a:.2f}_c{b:.2f}_t{c:.2f}" for a, b, c in table.values()}]
                combos[(role, v, pn)] = dict(role=role, voice=v, preset=pn, params=table,
                                             score=round(float(np.mean([r["pen"] for r in takes])), 3),
                                             broken_best=sum(bool(r["broken"]) for r in takes),
                                             broken_rate=round(sum(bool(r["broken"]) for r in all_takes) / max(1, len(all_takes)), 2),
                                             mean_wer=round(float(np.mean([r["wer"] for r in all_takes])), 3),
                                             takes={k: dict(file=r["file"], seed=r["seed"], setting=r["setting"], wer=r["wer"],
                                                            wpm=r["wpm"], spread=r["spread"], end_st=r["end_st"], broken=r["broken"],
                                                            asr=r["asr"]) for k, r in best.items()})
    ranked = sorted(combos.values(), key=lambda c: (c["broken_best"], c["score"] + 0.5 * c["broken_rate"]))
    final = {}
    for role, n in (("sure", 3), ("narrator", 2)):
        seen = []
        for c in ranked:
            if c["role"] == role and c["voice"] not in seen:
                seen.append(c["voice"])
                final.setdefault(role, []).append(c)
            if len(seen) == n:
                break
    per_line = {}
    for lid in LINES:
        cands = sorted((r for r in rows if r["line"] == lid and not r["broken"]), key=lambda r: r["pen"])
        per_line[lid] = [dict(voice=r["voice"], setting=r["setting"], seed=r["seed"], wer=r["wer"], wpm=r["wpm"],
                              spread=r["spread"], file=r["file"]) for r in cands[:3]]
    return ranked, final, per_line


def norm(y, target=-20.0):
    rms = np.sqrt(np.mean(y ** 2)) + 1e-9
    y = y * (10 ** (target / 20) / rms)
    pk = np.abs(y).max()
    return y * (0.89 / pk) if pk > 0.89 else y


def reel(paths, out, gap=0.7):
    import imageio_ffmpeg
    parts = []
    for p in paths:
        y, _ = librosa.load(p, sr=SR)
        parts += [norm(y), np.zeros(int(gap * SR), dtype=np.float32)]
    y = np.concatenate([np.zeros(int(0.3 * SR), dtype=np.float32)] + parts)
    out.parent.mkdir(parents=True, exist_ok=True)
    sf.write(out.with_suffix(".wav"), y, SR, subtype="PCM_16")
    subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-loglevel", "error", "-i", str(out.with_suffix(".wav")),
                    "-codec:a", "libmp3lame", "-b:a", "160k", str(out.with_suffix(".mp3"))], check=True)
    return dict(wav=str(out.with_suffix(".wav")), mp3=str(out.with_suffix(".mp3")), seconds=round(len(y) / SR, 1))


def main():
    cache = OUT / "scores.json"
    rows = [judge(r) for r in json.load(open(cache))] if (cache.exists() and "--rescore" not in sys.argv) else score_all()
    json.dump(rows, open(cache, "w"), indent=1)
    with open(OUT / "scores.csv", "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)
    ranked, final, per_line = pick(rows)
    reels = {}
    for role, cs in final.items():
        order = [l["id"] for l in PLAN["lines"] if l["role"] == role]
        for i, c in enumerate(cs, 1):
            name = f"{role}{i}_{c['voice']}_{c['preset']}"
            c["reel"] = reels[name] = reel([c["takes"][k]["file"] for k in order], OUT / "reels" / name)
    if final.get("sure") and final.get("narrator"):
        s, n = final["sure"][0]["takes"], final["narrator"][0]["takes"]
        seq = [n["nr01_setup"]["file"], s["ms03_iknow"]["file"], s["ms04_wrong"]["file"], n["nr02_reveal"]["file"],
               s["ms06_huh"]["file"], s["ms07_new"]["file"], n["nr03_tag"]["file"]]
        reels["scene_demo"] = reel(seq, OUT / "reels" / f"scene_demo_{final['sure'][0]['voice']}_x_{final['narrator'][0]['voice']}", gap=0.5)
    turbo = [r for r in rows if r["role"] == "turbo"]
    json.dump(dict(ranked=ranked, final=final, per_line=per_line, reels=reels, turbo=turbo), open(OUT / "selection.json", "w"), indent=1)
    # summary tables
    L = ["## Combo ranking (best seed per line; lower score is better)", "",
         "| rank | role | voice | preset | score | broken (best takes) | broken rate (all takes) | mean WER (all takes) |",
         "| --- | --- | --- | --- | --- | --- | --- | --- |"]
    for i, c in enumerate(ranked, 1):
        L.append(f"| {i} | {c['role']} | {c['voice']} | {c['preset']} | {c['score']} | {c['broken_best']} | {c['broken_rate']} | {c['mean_wer']} |")
    L += ["", "## Per-line top 3 clean takes", "", "| line | voice | setting | seed | WER | wpm | pitch spread (st) |", "| --- | --- | --- | --- | --- | --- | --- |"]
    for lid, cs in per_line.items():
        for c in cs:
            L.append(f"| {lid} | {c['voice']} | {c['setting']} | {c['seed']} | {c['wer']} | {c['wpm']} | {c['spread']} |")
    bad = [r for r in rows if r["broken"]]
    L += ["", f"## Broken takes: {len(bad)} of {len(rows)}", "", "| file | why | ASR heard |", "| --- | --- | --- |"]
    for r in bad:
        L.append(f"| {Path(r['file']).relative_to(OUT)} | {r['broken']} | {r['asr']} |")
    flagged = [r for r in rows if r.get("notes")]
    L += ["", "## Notes (not broken)", "", "| file | note | ASR heard |", "| --- | --- | --- |"]
    L += [f"| {Path(r['file']).relative_to(OUT)} | {r['notes']} | {r['asr']} |" for r in flagged]
    (OUT / "results_tables.md").write_text("\n".join(L) + "\n")
    print(json.dumps({k: [(c["voice"], c["preset"], c["score"]) for c in v] for k, v in final.items()}, indent=1))
    print(json.dumps(reels, indent=1))


if __name__ == "__main__":
    main()
