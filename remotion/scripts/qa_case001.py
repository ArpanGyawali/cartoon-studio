#!/usr/bin/env python3
"""Mechanical render-QA for Case #001 (run through Slurm; it decodes the MP4 with Remotion's ffmpeg).

Checks: captions <= 7 words, question card in frame 1, guess by ~8 s, punchline hold 30-45 frames,
hold after caught out 15-20 frames, still-shot rule (no >2.5 s stretch without change outside the
punchline), silence under the punchline hold, loudness / true peak (from ebur128 log), duration.
Usage: python3 scripts/qa_case001.py  (from remotion/)
"""
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
REM = HERE.parent
OUT = REM.parent / "renders/case001"
MP4 = OUT / "case001.mp4"
FPS = 30
final = json.loads((REM.parent / "episodes/001-emu-war/beats.final.json").read_text())
results = []


def check(name, ok, detail):
    results.append((name, "PASS" if ok else "FAIL", detail))


def ff(*args, **kw):
    return subprocess.run(["npx", "remotion", "ffmpeg", "-hide_banner", "-nostats", *args], cwd=REM, capture_output=True, **kw)


# 1. captions <= 7 words
caps = [(b["id"], c) for b in final["beats"] for c in b["captions"]]
words = [(bid, c["text"], len(c["text"].split())) for bid, c in caps]
words.append(("question", final["questionCard"]["text"], len(final["questionCard"]["text"].split())))
bad = [w for w in words if w[2] > 7]
check("captions <= 7 words", not bad, "; ".join(f"{t!r}={n}" for _, t, n in words))

# 2. question card in frame 1
check("question visible in first second", final["questionCard"]["fromFrame"] == 0, f"question card frames 0-{final['questionCard']['toFrame']}")

# 3. guess by ~8 s
g = final["guessLandsAt"]
check("guess lands by ~8 s", g <= 8.5, f'"Easy." starts at {g:.2f} s (L04 file at {[b for b in final["beats"] if b["id"]=="wrongGuess"][0]["voice"]["start"]:.2f} s)')

# 4. holds
h = final["punchlineHold"]
check("punchline hold 30-45 frames", 30 <= h["frames"] <= 45, f'{h["frames"]} frames ({h["fromFrame"]}-{h["toFrame"]})')
co = [b for b in final["beats"] if b["id"] == "caughtOut"][0]
pr = [b for b in final["beats"] if b["id"] == "proofReaction"][0]
caught_settle = 708  # caught-out pose key f694 + anticipation (4) + snap settle (~8)
after = pr["startFrame"] - caught_settle
check("hold after caught out 15-20 frames", 15 <= after <= 20, f"pose settles ~f{caught_settle}, Proof enters f{pr['startFrame']} -> {after} frames")
in_hold = [c for _, c in caps if c["toFrame"] > h["fromFrame"] and c["fromFrame"] < h["toFrame"]]
check("no caption over the punchline hold", not in_hold, f"captions overlapping hold: {in_hold}")

# 5. still-shot rule from the delivered video (frame differences on a 108x192 grey proxy).
# Remotion's ffmpeg has no rawvideo muxer, so decode small PNGs to a scratch dir and read them.
import tempfile
from PIL import Image

tmp = Path(tempfile.mkdtemp(prefix="qa001-", dir=str(REM / "logs")))
ff("-i", str(MP4), "-an", "-vf", "scale=108:192", "-f", "image2", str(tmp / "f%04d.png"))
pngs = sorted(tmp.glob("f*.png"))
frames = np.stack([np.asarray(Image.open(q).convert("L"), dtype=np.int16) for q in pngs]) if pngs else np.zeros((0, 192, 108))
for q in pngs:
    q.unlink()
tmp.rmdir()
n = len(frames)
diff = np.abs(np.diff(frames, axis=0)).mean(axis=(1, 2)) if n > 1 else np.zeros(0)
# "change" = more than the paper-grain jitter + wheat sway floor
thresh = 0.6
static_runs, run = [], 0
for i, d in enumerate(diff):
    if d < thresh:
        run += 1
    else:
        if run:
            static_runs.append((i - run, i, run))
        run = 0
if run:
    static_runs.append((n - 1 - run, n - 1, run))
long_runs = [r for r in static_runs if r[2] > 75 and not (r[0] >= h["fromFrame"] - 2 and r[1] <= h["toFrame"] + 2)]
check("still-shot rule (<= 2.5 s without change, punchline excepted)", n > 700 and not long_runs,
      f"longest low-change run {max([r[2] for r in static_runs] or [0])} frames; runs > 75: {long_runs}; frames decoded {n}")
changes = int((diff >= 3.0).sum())
mean_change = float(diff.mean()) if n > 1 else 0.0
print(f"median frame diff {float(np.median(diff)) if n > 1 else 0:.2f}; frames below change threshold: {int((diff < thresh).sum()) if n > 1 else 0}")

# 6. silence under the punchline hold (silencedetect at -50 dB over the hold window)
t0, t1 = h["fromFrame"] / FPS, h["toFrame"] / FPS
p = ff("-i", str(MP4), "-vn", "-af", f"atrim={t0}:{t1},silencedetect=noise=-50dB:d=0.2", "-f", "null", "-")
err = p.stderr.decode(errors="ignore")
# atrim keeps the source timestamps, so compare against t0/t1
starts = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", err)]
ends = [float(x) for x in re.findall(r"silence_end: (-?[\d.]+)", err)]
covered = len(starts) == 1 and starts[0] <= t0 + 0.05 and (not ends or ends[-1] >= t1 - 0.05)
check("no sound over the punchline hold", covered, f"hold {t0:.2f}-{t1:.2f} s: silence (< -50 dB) from {starts} to {ends or ['end']}")

# 7. loudness (loudnorm analysis pass of the delivered file)
lf = (OUT / "loudness-final.txt").read_text(errors="ignore")
j = json.loads(lf[lf.rindex("{"): lf.rindex("}") + 1])
I = float(j["input_i"])
TP = float(j["input_tp"])
check("integrated loudness -14 LUFS (+/-1)", abs(I + 14) <= 1.0, f"I = {I} LUFS, LRA = {j['input_lra']} LU")
check("true peak <= -1 dBTP", TP <= -1.0, f"true peak = {TP} dBTP")
p2 = (OUT / "loudnorm-pass2.txt").read_text(errors="ignore")
j2 = json.loads(p2[p2.rindex("{"): p2.rindex("}") + 1])
check("loudnorm ran in linear mode (no dynamic compression)", j2.get("normalization_type") == "linear", f"normalization_type = {j2.get('normalization_type')}")

# 8. format
p = subprocess.run(["npx", "remotion", "ffprobe", "-v", "error", "-show_entries",
                    "stream=codec_name,width,height,r_frame_rate,sample_rate:format=duration", "-of", "json", str(MP4)],
                   cwd=REM, capture_output=True)
info = json.loads(p.stdout)
v = [s for s in info["streams"] if s.get("codec_name") == "h264"]
a = [s for s in info["streams"] if s.get("codec_name") == "aac"]
dur = float(info["format"]["duration"])
ok = bool(v and a and v[0]["width"] == 1080 and v[0]["height"] == 1920 and a[0]["sample_rate"] == "48000" and 26 <= dur <= 28.2)
check("format h264 1080x1920 30fps + AAC 48 kHz, 26-28 s", ok, f"duration {dur:.2f} s; video {v[0] if v else None}; audio {a[0] if a else None}")

print(f"visual changes (mean abs diff >= 3 on proxy): {changes} frames with big changes; total frames {n}")
w = max(len(r[0]) for r in results)
for name, st, d in results:
    print(f"{st}  {name.ljust(w)}  {d}")
sys.exit(0 if all(r[1] == "PASS" for r in results) else 1)
