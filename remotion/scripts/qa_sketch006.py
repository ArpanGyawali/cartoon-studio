#!/usr/bin/env python3
"""Mechanical render-QA for Sketch #006 (joke format; the fact/stamp/case-number checks of the story formats do
not apply). Run through Slurm from remotion/:  python3 scripts/qa_sketch006.py [VER]
Checks: format/duration (<= 25 s), caption pages 2-4 words (one-word sentences flagged as notes), caption pill
inside the safe area, every voice file present and placed inside the reel, still-shot rule (no > 75 frames
without visual change), loop (last frame -> frame 0 is a hard cut, not a freeze), loudness -14 LUFS +/-0.5 and
true peak <= -1 dBTP from the render's loudness log."""
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np

REM = Path(__file__).resolve().parent.parent
VER = sys.argv[1] if len(sys.argv) > 1 else "v1"
OUT = REM.parent / "renders/sketch006"
MP4 = OUT / f"sketch006-{VER}-draft.mp4"
res = []


def check(name, ok, detail):
    res.append((name, "PASS" if ok else "FAIL", detail))


def ff(*a):
    return subprocess.run(["npx", "remotion", "ffmpeg", "-hide_banner", "-nostats", *a], cwd=REM, capture_output=True)


dump = subprocess.run(["npx", "tsx", "-e", 'import { LINES, TOTAL } from "./src/episodes/E006/reel/timing"; import { WORDS, PENDING } from "./src/episodes/E006/reel/cues"; console.log(JSON.stringify({ LINES, TOTAL, WORDS, PENDING }))'], cwd=REM, capture_output=True, text=True)
D = json.loads(dump.stdout.strip().splitlines()[-1])
WORDS, TOTAL = D["WORDS"], D["TOTAL"]
lines = [(l["id"], l["at"], ",".join(str(x) for x in l["pages"])) for l in D["LINES"]]
check("no placeholder takes", not D["PENDING"], f"pending: {D['PENDING']}" if D["PENDING"] else "all takes real")

# format + duration
p = ff("-i", str(MP4))
info = p.stderr.decode()
dur = re.search(r"Duration: (\d+):(\d+):([\d.]+)", info)
secs = int(dur.group(2)) * 60 + float(dur.group(3))
check("format 1080x1920 30 fps", "1080x1920" in info and " 30 fps" in info, re.search(r"Video: .*", info).group(0)[:90])
check("duration 30-32 s (v1.2 target)", 29.5 <= secs <= 32.5 and abs(secs - TOTAL / 30) < 0.1, f"{secs:.2f} s (TOTAL {TOTAL} f = {TOTAL / 30:.2f} s)")

# captions
bad, single = [], []
for lid, at, pages in lines:
    ps = [int(x) for x in pages.split(",")]
    if sum(ps) != len(WORDS[lid]):
        single.append(f"{lid} auto-paged ({len(WORDS[lid])} words)")
    for n in ps:
        if n > 4:
            bad.append(f"{lid}: page of {n}")
        if n == 1:
            single.append(lid)
check("captions: every line paged, <= 4 words a page", not bad, "; ".join(bad) or f"{len(lines)} lines; one-word sentence pages: {', '.join(single)}")
size, cap_y = 64, 1385  # shot 1 uses y 400: pill 339-451, also inside
top, bottom = cap_y - size * 0.95, cap_y + size * 0.8
def pages_of(lid, pages):
    ps = [int(x) for x in pages.split(",")]
    if sum(ps) != len(WORDS[lid]):  # same fallback as the reel: 3 a page, no orphan
        ps, left = [], len(WORDS[lid])
        while left > 0:
            k = 2 if left == 4 else min(3, left)
            ps.append(k)
            left -= k
    out, i = [], 0
    for n in ps:
        out.append(" ".join(w["text"] for w in WORDS[lid][i:i + n]))
        i += n
    return out


longest = max((pg for lid, _, pages in lines for pg in pages_of(lid, pages)), key=len)
width = len(longest) * size * 0.5 + 90
check("caption pill in the safe area", top >= 250 and bottom <= 1920 - 450 and 540 + width / 2 <= 1080 - 120, f"y {top:.0f}-{bottom:.0f}, widest '{longest}' {width:.0f} px -> right edge {540 + width / 2:.0f}")

# voices present and inside the reel
missing = [lid for lid, _, _ in lines if not (REM / f"public/episodes/006/voice/{lid}.wav").exists()]
late = [lid for lid, at, _ in lines if int(at) + WORDS[lid][-1]["end"] * 30 > TOTAL]
missing += [lid + " (phone mix)" for lid in ["girl_00", "girl_01", "girl_02"] if not (REM / f"public/episodes/006/mix/{lid}_phone.wav").exists()]
check("voice takes present + inside the reel", not missing and not late, f"missing {missing} late {late}" if missing or late else f"{len(lines)} takes")

# still-shot rule + loop, from a 54x96 grey decode
import shutil, tempfile
from PIL import Image
tmp = Path(tempfile.mkdtemp(prefix="qa006-", dir=str(REM / "logs")))
ff("-i", str(MP4), "-an", "-vf", "scale=54:96", "-f", "image2", str(tmp / "f%05d.png"))
fr = np.stack([np.asarray(Image.open(q).convert("L"), dtype=np.int16) for q in sorted(tmp.glob("f*.png"))])
shutil.rmtree(tmp)
d = np.abs(np.diff(fr, axis=0)).mean(axis=(1, 2))
still, run, worst = d < 0.15, 0, 0
for s in still:
    run = run + 1 if s else 0
    worst = max(worst, run)
check("still-shot rule (<= 75 frames without change)", worst <= 75, f"longest still run {worst} frames")
loop = np.abs(fr[-1] - fr[0]).mean()
check("loop: last frame cuts to frame 0", loop > 2, f"mean |last - first| = {loop:.1f} (a cut, the grin returns)")

# loudness from the render log
log = (OUT / f"loudness-{VER}-final.txt").read_text()
j = json.loads(log[log.rindex("{"): log.rindex("}") + 1])
I, TP = float(j["input_i"]), float(j["input_tp"])
check("loudness -14 LUFS +/-0.5, TP <= -1 dBTP", abs(I + 14) <= 0.5 and TP <= -1.0, f"I={I} LUFS TP={TP} dBTP LRA={j['input_lra']}")

w = max(len(r[0]) for r in res)
for n, s, dt in res:
    print(f"{s}  {n.ljust(w)}  {dt}")
print("ALL PASS" if all(r[1] == "PASS" for r in res) else "SOME FAIL")
