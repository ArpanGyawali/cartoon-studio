"""Case #002 v2 voices (script-v2.md, v3 rules, 2026-11-17).
  jobs      write tts.py job files (narrator: one call per scene; Mr. Sure / Proof as listed)
  finalize  post every take, ASR-score it, pick per line, master, word timings, manifest -> v2/final + remotion/public
Post: narrator = SoX `tempo -s 1.1 pitch -150` (locked by ear test); Mr. Sure = his established +5 st post
(voice_pipeline.pitch_shift, formants +2.5); Proof = none.
"""
import json, os, subprocess, sys, tempfile
from pathlib import Path

EP = Path(__file__).resolve().parent
sys.path.insert(0, str(EP))
import voice_pipeline as vp  # noqa: E402  (master, measure, pitch_shift, asr_model, wer, words)

CV = Path(os.environ.get("CV", "/data/gpfs/projects/punim0406/cartoon_voice"))
RAW = CV / "ep002" / "v2_raw"
OUT = EP / "v2"
PUB = EP.parents[2] / "remotion" / "public" / "episodes" / "002" / "voice_v2"
REF = {"N": str(CV / "refs" / "ref_narrator_bm_fable.wav"), "S": str(CV / "refs" / "ref_sure_am_puck.wav"),
       "P": str(CV / "refs" / "ref_proof_af_heart.wav")}
SPK = {"N": "narrator", "S": "mr_sure", "P": "proof"}
LIVE = dict(exaggeration=0.65, cfg_weight=0.50, temperature=0.80)
CALM = dict(exaggeration=0.50, cfg_weight=0.50, temperature=0.80)  # N09: long line rushed at 0.65
TARGET_WPM, TEMPO_MIN, TEMPO_MAX = 190, 0.85, 1.10  # narrator tempo per line (fixed 1.1 made long lines 214-262 wpm)
SMUG = dict(exaggeration=0.85, cfg_weight=0.30, temperature=0.80)
HOPE = dict(exaggeration=0.60, cfg_weight=0.40, temperature=0.80)
PROOF = dict(exaggeration=0.35, cfg_weight=0.50, temperature=0.70)

# id, scene, script text (captions/WER), tts text, settings, split, seeds
LINES = [
    ("N01", 1, "This rock band made venues pick out every brown M&M. By hand.",
     "This rock band made venues pick out every brown M and M. By hand.", LIVE, False, 6),
    ("S01", 2, "Diva. Obviously.", None, SMUG, True, 10),
    ("N02", 3, "The band called it safety.", None, LIVE, False, 6),
    ("N03", 4, "Van Halen had a monster stage show, and a contract to match: more than forty pages of rules.", None, LIVE, False, 6),
    ("N04", 5, "Power. Rigging. Weight limits. Even the forks needed four prongs. Then page forty: Munchies. No brown M&M's.",
     "Power. Rigging. Weight limits. Even the forks needed four prongs. Then page forty: Munchies. No brown M and M's.", LIVE, False, 6),
    ("N05", 6, "And M&M's came in tan, too. Good luck sorting those.", "And M and M's came in tan, too. Good luck sorting those.", LIVE, False, 6),
    ("N06", 7, "1980: a college gym in Pueblo, Colorado, got the contract. The crew reportedly laughed at the candy rule. The brown ones stayed.",
     "Nineteen-eighty: a college gym in Pueblo, Colorado, got the contract. The crew reportedly laughed at the candy rule. The brown ones stayed.", LIVE, False, 6),
    ("N07", 8, "Backstage: a food fight. Lasagna on the walls.", None, LIVE, False, 6),
    ("S02", 8, "Relax. They'll just eat them.", None, SMUG, True, 8),
    ("N08", 10, "Days later, the university banned rock concerts.", None, LIVE, False, 6),
    ("N09", 11, "The band says it was a test. A brown M&M meant someone might have skipped the rules... including the ones about power and weight. So they checked everything again.",
     "The band says it was a test. A brown M and M meant someone might have skipped the rules... including the ones about power and weight. So they checked everything again.", CALM, True, 6),
    ("S03", 13, "Or... they just hated brown.", None, HOPE, True, 8),
    ("P01", 13, "Real rule. Page forty. Right next to the pretzels.", None, PROOF, False, 8),
]
SEEDS = [101, 202, 303, 404, 505, 606, 707, 808, 909, 1010]


def jobs():
    RAW.mkdir(parents=True, exist_ok=True)
    rows = []
    for lid, _, text, tts, st, split, n in LINES:
        for sd in SEEDS[:n]:
            rows.append(dict(id=f"{lid}_{sd}", text=tts or text, ref=REF[lid[0]], seed=sd, split=split, gap=0.15,
                             out=str(RAW / f"{lid}_{sd}.wav"), **st))
            if lid == "N09":
                rows[-1]["gap"] = 0.12
    laughs = []
    # wordless laughs: the crew are real (unnamed) people, so no words
    for k, (who, txt) in enumerate([("N", "[laugh] Ha ha ha!"), ("S", "[laugh] Ha ha ha!"),
                                    ("P", "[laugh] Ha ha!"), ("N", "[chuckle] Heh heh.")]):
        for sd in SEEDS[:3]:
            laughs.append(dict(id=f"L{k+1}_{sd}", text=txt, ref=REF[who], model="turbo", temperature=0.8, seed=sd,
                               out=str(RAW / f"L{k+1}_{sd}.wav")))
    (RAW / "laughs.jsonl").write_text("".join(json.dumps(r) + "\n" for r in laughs))
    (RAW / "jobs.jsonl").write_text("".join(json.dumps(r) + "\n" for r in rows))
    print(len(rows), "jobs")


def post(lid, src, dst, nwords=0):
    """master (trim, 48 kHz, -20 dBFS RMS, room tone) then the speaker's post. Narrator: SoX tempo chosen per line
    so the result lands near TARGET_WPM (clamped), plus pitch -150 cents. Returns the tempo used."""
    import soundfile as sf
    vp.master(src, dst)
    tempo = None
    if lid[0] == "N":
        _, speech, _, _ = vp.measure(dst)
        tempo = round(min(TEMPO_MAX, max(TEMPO_MIN, TARGET_WPM / (60 * nwords / speech))), 3) if speech else 1.1
        tmp = str(dst) + ".tmp.wav"
        subprocess.run(["sox", str(dst), "-b", "24", tmp, "tempo", "-s", str(tempo), "pitch", "-150"], check=True)
        os.replace(tmp, dst)
        vp.master(dst, dst)  # re-level after SoX
    elif lid[0] == "S":
        y, sr = sf.read(dst, dtype="float32")
        sf.write(dst, vp.pitch_shift(y, sr, 5.0, 0.5), sr, subtype="PCM_24")
    return tempo


def asr_words(asr, fp):
    segs, _ = asr.transcribe(str(fp), language="en", beam_size=5, vad_filter=False,
                             condition_on_previous_text=False, word_timestamps=True)
    ws = [w for s in segs for w in (s.words or [])]
    return " ".join(w.word.strip() for w in ws), ws


def timings(text, ws, on, off):
    """Script words with start/end (s). Uses ASR word times when the counts match, else spreads by length."""
    script = text.replace("...", "… ").split()
    if len(ws) == len(script):
        return [dict(w=s, s=round(w.start, 3), e=round(w.end, 3)) for s, w in zip(script, ws)]
    tot = sum(len(s) for s in script); t, out = on, []
    for s in script:
        d = (off - on) * len(s) / tot
        out.append(dict(w=s, s=round(t, 3), e=round(t + d, 3))); t += d
    return out


def finalize():
    import shutil
    asr = vp.asr_model()
    tmpd = Path(tempfile.mkdtemp())
    (OUT / "final").mkdir(parents=True, exist_ok=True); (OUT / "alt").mkdir(exist_ok=True)
    PUB.mkdir(parents=True, exist_ok=True)
    manifest, report = [], {}
    for order, (lid, scene, text, tts, st, split, n) in enumerate(LINES, 1):
        cands = []
        for sd in SEEDS[:n]:
            src = RAW / f"{lid}_{sd}.wav"
            if not src.exists():
                continue
            dst = tmpd / f"{lid}_{sd}.wav"
            tempo = post(lid, src, dst, len(vp.words(text)))
            heard, ws = asr_words(asr, dst)
            w = vp.wer(text, heard)[0]
            secs, speech, on, off = vp.measure(dst)
            wpm = round(60 * len(vp.words(text)) / speech) if speech else 0
            cands.append(dict(tempo=tempo, seed=sd, wer=round(w, 3), speech=speech, wpm=wpm, heard=heard, path=dst, ws=ws, on=on, off=off))
        # rank: WER first; narrator then prefers pace nearest 175 wpm; others the median length (not rushed, not slow)
        if lid[0] == "N":
            key = lambda c: (c["wer"], abs(c["wpm"] - TARGET_WPM))
        else:
            med = sorted(c["speech"] for c in cands)[len(cands) // 2]
            key = lambda c: (c["wer"], abs(c["speech"] - med))
        cands.sort(key=key)
        best = cands[0]
        shutil.copy(best["path"], OUT / "final" / f"{lid}.wav")
        if len(cands) > 1:
            shutil.copy(cands[1]["path"], OUT / "alt" / f"{lid}_b.wav")
        secs, speech, on, off = vp.measure(OUT / "final" / f"{lid}.wav")
        entry = dict(order=order, id=lid, file=f"{lid}.wav", scene=scene, speaker=SPK[lid[0]], text=text,
                     duration=secs, speech=speech, speech_onset=on, speech_offset=off, seed=best["seed"],
                     wer=best["wer"], wpm=best["wpm"], tempo=best["tempo"], settings=st, split=split,
                     words=timings(text, best["ws"], on, off))
        if tts:
            entry["tts_text"] = tts
        manifest.append(entry)
        report[lid] = [{k: c[k] for k in ("seed", "tempo", "wer", "speech", "wpm", "heard")} for c in cands]
        print(f"{lid}: seed {best['seed']} tempo {best['tempo']} WER {best['wer']} {best['speech']} s {best['wpm']} wpm | '{best['heard']}'", flush=True)
    m = dict(episode="002-brown-mms", script="episodes/002-brown-mms/script-v2.md", sample_rate=48000,
             voices={"narrator": "v3 bm_fable ref (Kokoro speed 1.15), whole scene per call, SoX tempo per line (target 190 wpm, 0.85-1.10) + pitch -150 cents",
                     "mr_sure": "am_puck, +5 st (formants +2.5)", "proof": "af_heart, no post"},
             note="words: script words with s/e in seconds from the file start (ASR-aligned when counts match)",
             lines=manifest)
    for d in (OUT / "final", PUB):
        (d / "manifest.json").write_text(json.dumps(m, indent=1))
    for e in manifest:
        shutil.copy(OUT / "final" / e["file"], PUB / e["file"])
    (OUT / "scores.json").write_text(json.dumps(report, indent=1))
    tot = sum(e["speech"] for e in manifest)
    print(f"total speech {tot:.1f} s; narrator {sum(e['speech'] for e in manifest if e['id'][0]=='N'):.1f} s")


if __name__ == "__main__":
    {"jobs": jobs, "finalize": finalize}[sys.argv[1]]()
