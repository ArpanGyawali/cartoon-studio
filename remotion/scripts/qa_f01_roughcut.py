#!/usr/bin/env python3
"""F01 rough-cut audio QA from measurements (run through Slurm after render-f01-roughcut.sh assemble).
Checks: mix duration vs timing.ts, voice-line gaps/overlaps (from timing.json), silent stretches in the final mix,
short-term loudness per minute, and that each voice line is actually present in the mix at its slot (RMS in the
line's speech window vs the noise floor). Usage: python3 scripts/qa_f01_roughcut.py renders/f01/F01-roughcut-v1-mix.wav
"""
import json
import sys

import numpy as np
import soundfile as sf

mix_fp = sys.argv[1]
t = json.load(open("src/films/F01/roughcut/timing.json"))
y, sr = sf.read(mix_fp, dtype="float32")
if y.ndim > 1:
    y = y.mean(1)
dur = len(y) / sr
print(f"mix duration {dur:.2f} s; timeline {t['total'] / 30:.2f} s; diff {dur - t['total'] / 30:+.2f} s")

L = t["lines"]
gaps = [(b["speechOn"] - a["speechOff"]) / 30 for a, b in zip(L, L[1:])]
ov = [(a["id"], b["id"]) for a, b in zip(L, L[1:]) if b["speechOn"] < a["speechOff"]]
print(f"voice lines {len(L)}; overlaps {len(ov)} {ov[:5]}; longest gap between lines {max(gaps):.2f} s; "
      f"gaps > 4 s: {[(L[i + 1]['id'], round(g, 1)) for i, g in enumerate(gaps) if g > 4]}")

hop = sr // 20  # 50 ms
n = len(y) // hop
rms = np.sqrt(np.mean(y[: n * hop].reshape(n, hop) ** 2, axis=1) + 1e-12)
db = 20 * np.log10(rms)
silent = db < -50
runs, cur, start = [], 0, 0
for i, s in enumerate(silent):
    if s:
        if cur == 0:
            start = i
        cur += 1
    else:
        if cur * 0.05 >= 1.5:
            runs.append((start * 0.05, cur * 0.05))
        cur = 0
if cur * 0.05 >= 1.5:
    runs.append((start * 0.05, cur * 0.05))
mm = lambda s: f"{int(s // 60)}:{s % 60:04.1f}"
print("silent stretches >= 1.5 s (< -50 dBFS):", [(mm(a), round(d, 1)) for a, d in runs])

missing = []
for l in L:
    a, b = int(l["speechOn"] / 30 * 20), int(l["speechOff"] / 30 * 20)
    lv = 20 * np.log10(np.sqrt(np.mean(rms[a:b] ** 2)))
    if lv < -40:
        missing.append((l["id"], round(lv, 1)))
print("voice lines quieter than -40 dBFS RMS in their slot (missing?):", missing or "none")

print("per-minute RMS level (dBFS):", [round(float(20 * np.log10(np.sqrt(np.mean(rms[i * 1200:(i + 1) * 1200] ** 2)))), 1)
                                        for i in range(int(np.ceil(n / 1200)))])
pk = 20 * np.log10(np.abs(y).max())
print(f"sample peak {pk:.2f} dBFS")
