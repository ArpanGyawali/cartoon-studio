"""Film F01 script v1.4: re-voice only the changed narrator lines (same casting, refs, master, tempo rules as v3).
Steps (Slurm, via run_final.sh style wrapper run_v14.sh): render (GPU) -> score (CPU) -> final (CPU)."""
import json, os, shutil, subprocess, sys
from pathlib import Path
sys.argv = [sys.argv[0]] + sys.argv[1:]
import final as F
IDS = [l["id"] for l in F.load()["lines"] if l["changed"]]
SEEDS = (101, 202, 303, 404, 505, 606)
OUT = F.WORK / "scores_v14.json"


def render():
    import tts
    jobs = []
    for lid in IDS:
        l = F.line(lid)
        sets = [("p", F.LIVE)] if l["cls"] != "big" else [("p", (0.65, 0.35, 0.80)), ("q", F.SLOWSET)]
        if lid in ("r057_narrator_b", "r058_narrator_w"):
            sets.append(("q", (0.50, 0.40, 0.80)))
        for var, st in sets:
            for sd in SEEDS:
                j = F.job_for(l, var, sd, l["tts"], st)
                if not Path(j["out"]).exists():
                    jobs.append(j)
    k, n = (int(x) for x in (sys.argv[2] if len(sys.argv) > 2 else "0/1").split("/"))   # shard, e.g. render 0/2
    jobs = jobs[k::n]
    jf = F.WORK / f"jobs_r14{chr(97 + k)}.jsonl"
    if jobs or not jf.exists():
        jf.write_text("".join(json.dumps(j) + "\n" for j in jobs))
    print(len(jobs), "jobs", flush=True)
    tts.run_jobs(str(jf))


def score():
    F.POST.mkdir(parents=True, exist_ok=True)
    rows = []
    for lid in IDS:
        for var in "pq":
            for src in sorted(F.TAKES.glob(f"{lid}__{var}__s*.wav")):
                r = F.score_take(src); rows.append(r)
                print(f"{src.stem:34s} pen {r['pen']:5.2f} WER {r['wer']:.2f} {r['wpm']} (raw {r['raw_wpm']}) gap {r['max_gap']} f0 {r['f0']} | {r['heard']}", flush=True)
    OUT.write_text(json.dumps(rows, indent=1, ensure_ascii=False))


def final():
    import voice_pipeline as vp
    rows = json.loads(OUT.read_text()); man = json.loads((F.PUB / "manifest.json").read_text())
    words = json.loads((F.PUB / "words.json").read_text()); old = {m["id"]: m for m in man["lines"]}
    bk = F.WORK / "narrator_v3"; bk.mkdir(exist_ok=True)
    for f in ["manifest.json", "words.json"] + [i + ".wav" for i in IDS]:
        if (F.PUB / f).exists() and not (bk / f).exists():
            shutil.copy2(F.PUB / f, bk / f)
    allr = json.loads((F.WORK / "scores.json").read_text())
    fp, med = F.f0_pen(allr + rows)
    refman = json.loads((F.CV / "refs/refs_manifest.json").read_text())
    newman = []
    for l in F.load()["lines"]:
        lid = l["id"]
        if lid not in IDS:
            m = old[lid]; m.update(pre_pause=l["pre_pause"], pause_after=l["pause_after"], row=l["row"]); newman.append(m); continue
        tgt = F.v3_target(l); nw = F.nwords(l["text"])
        def cost(r):
            t = min(F.TEMPO_MAX, max(F.TEMPO_MIN, tgt / r["raw_wpm"]))
            return F.v3_pen0(r) + abs(r["raw_wpm"] * t - tgt) / 25 + fp[r["file"]]
        cand = sorted([r for r in rows if r["id"] == lid and r["raw_wpm"]], key=cost)
        force = dict(a.split("=") for a in sys.argv[2:])
        r = next((x for x in cand if x["file"] == force.get(lid)), cand[0])
        tempo = round(min(F.TEMPO_MAX, max(F.TEMPO_MIN, tgt / r["raw_wpm"])), 4)
        out = F.PUB / f"{lid}.wav"; tmp = F.WORK / f"v14_{lid}.wav"; t2 = str(tmp) + ".t.wav"
        vp.master(str(F.TAKES / r["file"]), str(tmp))
        subprocess.run(["sox", str(tmp), "-b", "24", t2, "tempo", "-s", str(tempo), "pitch", "-150"], check=True)
        vp.master(t2, str(out)); os.remove(t2); os.remove(tmp)
        secs_, speech, _, _ = vp.measure(str(out)); hyp = " ".join(w.word.strip() for w in F.transcribe(out))
        w = vp.wer(F.deacc(F.ref_norm(l["text"])), F.deacc(F.hyp_norm(hyp)))[0]
        j = F.sent_jobs().get(r["file"], {}); ref = Path(j.get("ref", F.ref_file("narrator"))); ex, cfg, temp = r["set"]
        wpm = round(60 * nw / speech)
        newman.append(dict(id=lid, row=l["row"], speaker="narrator", note="", vo=False, onscreen=False, key=l["key"], button=l["button"],
            aside=l["aside"], cls=l["cls"], changed=True, text=l["text"], tts_text=r["tts"], file=out.name, duration=secs_, speech=speech,
            pre_pause=l["pre_pause"], pause_after=l["pause_after"], voice=refman[ref.name]["voice"], ref=ref.name,
            ref_sha256=refman[ref.name]["sha256"], model="chatterbox std 0.1.7", exaggeration=ex, cfg_weight=cfg, temperature=temp,
            split=False, seed=r["seed"], var=r["var"], take=r["file"], post=f"SoX tempo {tempo} + pitch -150 (v4)", tempo=tempo,
            raw_wpm=r["raw_wpm"], wpm=wpm, target_wpm=tgt, asr_take=r["heard"], wer=r["wer"], names=F.name_check(l["text"], hyp),
            asr_final=hyp, wer_final=round(w, 3), f0=r["f0"], pen=round(cost(r), 3), lipsync=None))
        words[lid] = F.word_times(out, l["text"])
        print(f"{lid:18s} {r['file']} t {tempo} -> {wpm} wpm (target {tgt}) {speech:.2f}s WER {w:.2f} {F.name_check(l['text'], hyp)} f0 {r['f0']} (med {med['narrator']:.0f}) | {hyp}", flush=True)
        print("    ", [(x["text"], x["start"]) for x in words[lid]["words"]], words[lid].get("note", ""), flush=True)
    man["lines"] = newman; man["script"] = "films/F01-mona-lisa/script-v1.4.md"
    man["narrator_v4"] = "2026-11-25: script v1.4, only the changed narrator lines re-voiced; v3 backup in cartoon_voice/f01/final/narrator_v3/"
    (F.PUB / "manifest.json").write_text(json.dumps(man, indent=1, ensure_ascii=False))
    ids = {m["id"] for m in newman}
    (F.PUB / "words.json").write_text(json.dumps({k: v for k, v in words.items() if k in ids}, indent=1, ensure_ascii=False))


{"render": render, "score": score, "final": final}[sys.argv[1]]()
