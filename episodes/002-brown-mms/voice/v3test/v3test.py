"""Narrator A/B test for the v3 voice rules (2026-11-17). Same passage, four treatments:
  A  v2 settings: one sentence per call, dry 0.35/0.50/0.70, 0.3 s gaps, current bm_fable ref
  B  one call per scene paragraph, livelier 0.65/0.50/0.80, current bm_fable ref
  C  B sped up 1.12x (pitch-preserving time stretch)
  D  like B, but a NEW, faster and livelier Kokoro bm_fable reference (speed 1.15, storytelling text), in refs_v3test/
All get the usual narrator post (-1.5 st, formants -0.75). Usage: v3test.py jobs | post
"""
import json, os, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
CV = Path(os.environ.get("CV", "/data/gpfs/projects/punim0406/cartoon_voice"))
RAW = CV / "ep002" / "v3test_raw"
OUT = HERE / "out"
OLD_REF = str(CV / "refs" / "ref_narrator_bm_fable.wav")
NEW_REF = str(CV / "refs_v3test" / "ref_narrator_bm_fable.wav")

SCRIPT = ("A rock band's contract had one very strange rule. It ran over forty pages: power, rigging, weight limits. "
          "And there, on page forty, under 'Munchies'... M&M's. Warning: absolutely no brown ones.")
SCENES = ["A rock band's contract had one very strange rule. It ran over forty pages: power, rigging, weight limits.",
          "And there, on page forty, under Munchies... M and M's. Warning: absolutely no brown ones."]
SEEDS = [101, 202]
DRY = dict(exaggeration=0.35, cfg_weight=0.50, temperature=0.70)
LIVE = dict(exaggeration=0.65, cfg_weight=0.50, temperature=0.80)


def jobs():
    old, new = [], []
    for sd in SEEDS:
        for i, sc in enumerate(SCENES):
            old.append(dict(id=f"A_{sd}_{i}", text=sc, ref=OLD_REF, seed=sd + i, gap=0.3, split=True,
                            out=str(RAW / f"A_{sd}_{i}.wav"), **DRY))
            old.append(dict(id=f"B_{sd}_{i}", text=sc, ref=OLD_REF, seed=sd + i, split=False,
                            out=str(RAW / f"B_{sd}_{i}.wav"), **LIVE))
            new.append(dict(id=f"D_{sd}_{i}", text=sc, ref=NEW_REF, seed=sd + i, split=False,
                            out=str(RAW / f"D_{sd}_{i}.wav"), **LIVE))
    RAW.mkdir(parents=True, exist_ok=True)
    (RAW / "jobs_old.jsonl").write_text("".join(json.dumps(j) + "\n" for j in old))
    (RAW / "jobs_new.jsonl").write_text("".join(json.dumps(j) + "\n" for j in new))


def post():
    import numpy as np, soundfile as sf, librosa
    import voice_pipeline as vp
    OUT.mkdir(exist_ok=True)
    asr = vp.asr_model()
    rows, compare = [], []
    sr_out = 48000
    for var in "ABCD":
        for sd in SEEDS:
            src = "B" if var == "C" else var
            parts = []
            for i in range(len(SCENES)):
                y, sr = sf.read(RAW / f"{src}_{sd}_{i}.wav", dtype="float32")
                if parts:
                    parts.append(np.zeros(int((0.3 if var == "A" else 0.15) * sr), np.float32))
                parts.append(y)
            y = np.concatenate(parts)
            if var == "C":
                y = librosa.effects.time_stretch(y, rate=1.12)
            y = vp.pitch_shift(y, sr, -1.5, 0.5)
            y = librosa.resample(y, orig_sr=sr, target_sr=sr_out)
            fp = OUT / f"{var}_{sd}.wav"
            sf.write(fp, y, sr_out, subtype="PCM_24")
            text, on, off = vp.transcribe(asr, str(fp))
            w, _ = vp.wer(SCRIPT, text)
            span = (off - on) if on is not None else 0
            nw = len(vp.words(SCRIPT))
            rows.append(dict(file=fp.name, wer=round(w, 3), speech_s=round(span, 2), wpm=round(60 * nw / span) if span else None,
                             heard=text))
            compare.append((var, sd, y))
    # One file to listen to: A, B, C, D (first seed of each), 1 s apart.
    gap = np.zeros(sr_out, np.float32)
    seq = [y for var, sd, y in compare if sd == SEEDS[0]]
    sf.write(OUT / "compare_ABCD.wav", np.concatenate([x for y in seq for x in (y, gap)]), sr_out, subtype="PCM_24")
    (OUT / "report.json").write_text(json.dumps(rows, indent=1))
    for r in rows:
        print(r)


if __name__ == "__main__":
    {"jobs": jobs, "post": post}[sys.argv[1]]()
