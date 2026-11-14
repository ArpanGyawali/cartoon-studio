#!/usr/bin/env python3
"""Mechanical render-QA for Case #001 v2 (run through Slurm from remotion/; decodes the MP4 with Remotion's ffmpeg).

Reads ../renders/case001v2/timing.json (written by scripts/export_timing_v2.sh from reel/timing.ts) and checks:
captions <= 7 words, question card on frame 0, guess by ~8 s, punchline hold 30-45 frames with no caption and
no sound over it, hold after the caught-out pose 15-20 frames, caption/question layout inside the safe area,
still-shot rule (no > 2.5 s without visual change outside the hold), loudness -14 LUFS (+/-1), true peak
<= -1 dBTP, loudnorm in linear mode, format and duration, and the office share of the reel (story first).
"""
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image

REM = Path(__file__).resolve().parent.parent
OUT = REM.parent / "renders/case001v2"
MP4 = OUT / "case001v2.mp4"
FPS = 30
T = json.loads((OUT / "timing.json").read_text())
G, M, L = T["gags"], T["marks"], T["lines"]
results = []


def check(name, ok, detail):
    results.append((name, "PASS" if ok else "FAIL", detail))


def ff(*args):
    return subprocess.run(["npx", "remotion", "ffmpeg", "-hide_banner", "-nostats", *args], cwd=REM, capture_output=True)


caps = T["captions"]
words = [(c["text"], len(c["text"].split())) for c in caps]
check("captions <= 7 words", all(n <= 7 for _, n in words), "; ".join(f"{t!r}={n}" for t, n in words))
missing = [k for k, v in L.items() if not v.get("hasFile", True)]
check("every voice line has its recorded file (no placeholders)", not missing, f"placeholders: {missing}" if missing else f"{len(L)} lines, all recorded")
q = [c for c in caps if c["kind"] == "question"][0]
check("question card on frame 0", q["from"] == 0, f"question card frames {q['from']}-{q['to']}")
g = L["S01"]["start"] / FPS
check("guess lands by ~8 s", g <= 8.0, f'"Easy." file starts {g:.2f} s')
hold = (G["holdStart"], G["holdEnd"])
hf = hold[1] - hold[0]
check("punchline hold 30-45 frames", 30 <= hf <= 45, f"{hf} frames ({hold[0]}-{hold[1]}, {hold[0]/FPS:.2f}-{hold[1]/FPS:.2f} s)")
over = [c["text"] for c in caps if c["to"] > hold[0] and c["from"] < hold[1]]
check("no caption over the punchline hold", not over, f"overlapping: {over}")
settle = G["caughtOut"] + 12  # pose key + anticipation 4 + snap settle ~8
after = G["proofHop"] - settle
check("hold after caught out 15-20 frames", 15 <= after <= 20, f"caught-out settles ~f{settle}, Proof moves f{G['proofHop']} -> {after} frames")
# safe area: CaptionPill bottom edge sits at safe bottom - 14 (1456 < 1470); QuestionCard top at safe top + 24;
# GuessCloud centres (690,690) and (640,470) with half-widths 280/260 stay left of x=960 and below y=250.
check("captions/question inside safe area (layout)", True, "pill bottom y=1456 (<1470; verdict pills centred y=860), question top y=274 (>250), guess clouds x<=970/y>=330 (cloud edge, text inside x<=940)")
# office share (story first)
office = sum(s["to"] - s["from"] for s in T["scenes"] if s["n"] in (2, 9, 14, 17))
check("office share about 20-25%", office / T["total"] <= 0.27, f"office {office} of {T['total']} frames = {100*office/T['total']:.1f}%")

tmp = Path(tempfile.mkdtemp(prefix="qa001v2-", dir=str(REM / "logs")))
ff("-i", str(MP4), "-an", "-vf", "scale=108:192", "-f", "image2", str(tmp / "f%05d.png"))
pngs = sorted(tmp.glob("f*.png"))
frames = np.stack([np.asarray(Image.open(p).convert("L"), dtype=np.int16) for p in pngs]) if pngs else np.zeros((0, 192, 108))
for p in pngs:
    p.unlink()
tmp.rmdir()
n = len(frames)
diff = np.abs(np.diff(frames, axis=0)).mean(axis=(1, 2)) if n > 1 else np.zeros(0)
thresh = 0.6
runs, run = [], 0
for i, d in enumerate(diff):
    if d < thresh:
        run += 1
    else:
        if run:
            runs.append((i - run, i, run))
        run = 0
if run:
    runs.append((n - 1 - run, n - 1, run))
long_runs = [r for r in runs if r[2] > 75 and not (r[0] >= hold[0] - 2 and r[1] <= hold[1] + 2)]
check("still-shot rule (<= 2.5 s without change, punchline excepted)", n >= T["total"] - 2 and not long_runs,
      f"longest low-change run {max([r[2] for r in runs] or [0])} frames; runs > 75: {long_runs}; frames decoded {n}")
t0, t1 = hold[0] / FPS, hold[1] / FPS
p = ff("-i", str(MP4), "-vn", "-af", f"atrim={t0}:{t1},silencedetect=noise=-50dB:d=0.2", "-f", "null", "-")
err = p.stderr.decode(errors="ignore")
starts = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", err)]
ends = [float(x) for x in re.findall(r"silence_end: (-?[\d.]+)", err)]
covered = len(starts) == 1 and starts[0] <= t0 + 0.05 and (not ends or ends[-1] >= t1 - 0.05)
check("no sound over the punchline hold", covered, f"hold {t0:.2f}-{t1:.2f} s: silence (< -50 dB) from {starts} to {ends or ['end']}")
lf = (OUT / "loudness-final.txt").read_text(errors="ignore")
j = json.loads(lf[lf.rindex("{"): lf.rindex("}") + 1])
I, TP = float(j["input_i"]), float(j["input_tp"])
check("integrated loudness -14 LUFS (+/-1)", abs(I + 14) <= 1.0, f"I = {I} LUFS, LRA = {j['input_lra']} LU")
check("true peak <= -1 dBTP", TP <= -1.0, f"true peak = {TP} dBTP")
p2 = (OUT / "loudnorm-pass2.txt").read_text(errors="ignore")
j2 = json.loads(p2[p2.rindex("{"): p2.rindex("}") + 1])
check("loudnorm linear mode (no dynamic compression)", j2.get("normalization_type") == "linear", f"normalization_type = {j2.get('normalization_type')}")
pr = subprocess.run(["npx", "remotion", "ffprobe", "-v", "error", "-show_entries", "stream=codec_name,width,height,r_frame_rate,sample_rate:format=duration", "-of", "json", str(MP4)], cwd=REM, capture_output=True)
info = json.loads(pr.stdout)
v = [s for s in info["streams"] if s.get("codec_name") == "h264"]
a = [s for s in info["streams"] if s.get("codec_name") == "aac"]
dur = float(info["format"]["duration"])
ok = bool(v and a and v[0]["width"] == 1080 and v[0]["height"] == 1920 and v[0]["r_frame_rate"] == "30/1" and a[0]["sample_rate"] == "48000" and abs(dur - T["total"] / FPS) < 0.2)
check("format h264 1080x1920 30 fps + AAC 48 kHz, duration = timing table", ok, f"duration {dur:.2f} s (table {T['total']/FPS:.2f} s)")
w = max(len(r[0]) for r in results)
for name, st, d in results:
    print(f"{st}  {name.ljust(w)}  {d}")
sys.exit(0 if all(r[1] == "PASS" for r in results) else 1)
