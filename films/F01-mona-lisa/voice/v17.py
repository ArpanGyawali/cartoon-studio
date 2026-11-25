"""Film F01: voice r045_sure and r071_sure_b (Mr. Sure's subscribe lines, 2026-11-25). One CPU job: takes, score, pick, lip sync."""
import json, os, re, shutil, subprocess, sys
from pathlib import Path
import final as F
import tts, voice_pipeline as vp
def one(LID):
    l = F.line(LID); st = F.settings(l)
    jobs = [F.job_for(l, "g", sd, l["tts"], st) for sd in (101, 202, 303, 404, 505, 606, 707, 808)]
    jf = F.WORK / f"jobs_r17_{LID}.jsonl"; jf.write_text("".join(json.dumps(j) + "\n" for j in jobs)); tts.run_jobs(str(jf))
    allr = json.loads((F.WORK / "scores.json").read_text())
    rows = [F.score_take(Path(j["out"])) for j in jobs]
    fp, med = F.f0_pen(allr + rows)
    for r in rows:
        r["tot"] = r["pen"] + fp[r["file"]]
        print(f"{r['file']} pen {r['tot']:.2f} WER {r['wer']} {r['wpm']} (raw {r['raw_wpm']}) f0 {r['f0']} (med {med['sure']:.0f}) {r['speech']}s | {r['heard']}", flush=True)
    b = min(rows, key=lambda r: r["tot"])
    out = F.PUB / f"{LID}.wav"; shutil.copy2(F.POST / b["file"], out)
    secs_, speech, _, _ = vp.measure(str(out))
    d = F.WORK / "dialog" / f"{LID}.txt"; d.write_text(l["text"] + "\n")
    subprocess.run(["bash", str(F.REPO / "scripts/lipsync.sh"), str(out), str(out.with_suffix(".json")), str(d)], check=True, env=dict(os.environ, LIPSYNC_IN_JOB="1"))
    hyp = " ".join(w.word.strip() for w in F.transcribe(out))
    man = json.loads((F.PUB / "manifest.json").read_text()); words = json.loads((F.PUB / "words.json").read_text())
    m = next((x for x in man["lines"] if x["id"] == LID), None)
    if m is None:
        m = dict(next(x for x in man["lines"] if x["id"] == "r032_sure")); m.update(id=LID, row=l["row"], file=LID + ".wav", pre_pause=0.0, pause_after=0.0); man["lines"].append(m)
    ex, cfg, temp = b["set"]
    m.update(text=l["text"], tts_text=b["tts"], duration=secs_, speech=speech, exaggeration=ex, cfg_weight=cfg, temperature=temp, seed=b["seed"], var="g",
             take=b["file"], post=f"SoX tempo {b['tempo']}" if b["tempo"] != 1.0 else "master only", tempo=b["tempo"], raw_wpm=b["raw_wpm"], wpm=b["wpm"],
             asr_take=b["heard"], wer=b["wer"], names=b["names"], asr_final=hyp, f0=b["f0"], pen=b["pen"])
    words[LID] = F.word_times(out, l["text"])
    (F.PUB / "manifest.json").write_text(json.dumps(man, indent=1, ensure_ascii=False)); (F.PUB / "words.json").write_text(json.dumps(words, indent=1, ensure_ascii=False))
    print("PICK", b["file"], hyp, words[LID])


for x in ("r045_sure", "r071_sure_b"):
    one(x)
