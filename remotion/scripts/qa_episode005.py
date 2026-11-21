#!/usr/bin/env python3
"""Mechanical render-QA for #005 "The Crows Never Forgot" (fun fact). Run through Slurm from remotion/:
  python3 scripts/qa_episode005.py [VER]
Checks: format/duration (50-60 s), caption pages <= 4 words, caption pill inside the safe area, every voice take
present (no placeholders) and inside the reel, the scene-8 punchline hold (1.5 s: no caption by construction, the
picture frozen, the audio silent), still-shot rule (no > 75 frames without change outside the hold), loop (hard cut
last -> first), loudness -14 LUFS +/-0.5 and TP <= -1 dBTP, every SFX file present and logged in
brand/sound-credits.md, and the on-screen facts against episodes/005-crow-grudge/sources.md."""
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np

REM = Path(__file__).resolve().parent.parent
VER = sys.argv[1] if len(sys.argv) > 1 else "v1"
OUT = REM.parent / "renders/ep005"
MP4 = OUT / f"ep005-{VER}-final.mp4"
res = []


def check(name, ok, detail):
    res.append((name, "PASS" if ok else "FAIL", detail))


def ff(*a):
    return subprocess.run(["npx", "remotion", "ffmpeg", "-hide_banner", "-nostats", *a], cwd=REM, capture_output=True)


dump = subprocess.run(["npx", "tsx", "-e", 'import { LINES, TOTAL, K, HOLD_FRAMES } from "./src/episodes/E005/reel/timing"; import { WORDS, PENDING, FILES } from "./src/episodes/E005/reel/cues"; import { AVAILABLE } from "./src/episodes/E005/reel/sfx"; console.log(JSON.stringify({ LINES, TOTAL, WORDS, PENDING, FILES, HOLD: K.hold8, HOLD_FRAMES, SFX: AVAILABLE }))'], cwd=REM, capture_output=True, text=True)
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
check("duration 50-60 s (script ~55 s)", 50 <= secs <= 60 and abs(secs - TOTAL / 30) < 0.1, f"{secs:.2f} s (TOTAL {TOTAL} f = {TOTAL / 30:.2f} s)")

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
size, cap_y = 64, 1400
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
size = 56 if len(longest) > 22 else 64  # same rule as the reel (parts.tsx Captions)
width = len(longest) * size * 0.52 + 90
check("caption pill in the safe area", top >= 250 and bottom <= 1920 - 450 and 540 + width / 2 <= 1080 - 120, f"y {top:.0f}-{bottom:.0f}, widest '{longest}' {width:.0f} px -> right edge {540 + width / 2:.0f}")

# voices present and inside the reel
missing = [lid for lid, _, _ in lines if not D["FILES"][lid] or not (REM / "public" / D["FILES"][lid]).exists()]
late = [lid for lid, at, _ in lines if int(at) + WORDS[lid][-1]["end"] * 30 > TOTAL]
check("voice takes present + inside the reel", not missing and not late, f"missing {missing} late {late}" if missing or late else f"{len(lines)} takes")

# still-shot rule + loop, from a 54x96 grey decode
import shutil, tempfile
from PIL import Image
tmp = Path(tempfile.mkdtemp(prefix="qa005-", dir=str(REM / "logs")))
ff("-i", str(MP4), "-an", "-vf", "scale=54:96", "-f", "image2", str(tmp / "f%05d.png"))
fr = np.stack([np.asarray(Image.open(q).convert("L"), dtype=np.int16) for q in sorted(tmp.glob("f*.png"))])
shutil.rmtree(tmp)
d = np.abs(np.diff(fr, axis=0)).mean(axis=(1, 2))
H0, HN = D["HOLD"], D["HOLD_FRAMES"]
hold_motion = float(d[H0 + 1: H0 + HN - 1].max())
check("punchline hold: picture frozen 1.5 s", hold_motion < 0.15, f"frames {H0}-{H0 + HN}: max frame diff {hold_motion:.3f}")
still, run, worst = d < 0.15, 0, 0
still[H0 - 1: H0 + HN] = False  # the hold is deliberate
for s in still:
    run = run + 1 if s else 0
    worst = max(worst, run)
check("still-shot rule (<= 75 frames without change)", worst <= 75, f"longest still run {worst} frames")
loop = np.abs(fr[-1] - fr[0]).mean()
check("loop: last frame cuts to frame 0", loop > 2, f"mean |last - first| = {loop:.1f} (office -> the frozen hook)")

# the hold is silent (the CAW lands before it)
import soundfile as sf
wav = tmp.parent / "qa005-audio.wav"
ff("-y", "-i", str(MP4), "-vn", "-ac", "1", "-ar", "48000", str(wav))
a, sr = sf.read(str(wav))
wav.unlink()
seg = a[int((H0 + 2) / 30 * sr): int((H0 + HN) / 30 * sr)]
rms = 20 * np.log10(np.sqrt(np.mean(seg ** 2)) + 1e-12)
check("punchline hold: silent", rms < -50, f"RMS {rms:.1f} dBFS over frames {H0 + 2}-{H0 + HN}")

# SFX files present + logged
credits = (REM.parent / "brand/sound-credits.md").read_text()
gone = [p for p in D["SFX"] if not (REM / "public" / p).exists()]
unlogged = [p for p in D["SFX"] if f"remotion/public/{p}" not in credits]
check("SFX present and logged in sound-credits.md", not gone and not unlogged, f"missing {gone} unlogged {unlogged}" if gone or unlogged else f"{len(D['SFX'])} files")

# facts on screen vs sources.md (the only numbers on screen: 2.7 YEARS; spoken: "two years", "two point seven years")
src = (REM.parent / "episodes/005-crow-grudge/sources.md").read_text()
ok = "Fact-check verdict: READY" in src and "2.7 years after trapping" in src and not any(l.startswith("|") and "[VERIFY]" in l for l in src.splitlines())
spoken = " ".join(w["text"] for lid in WORDS for w in WORDS[lid]).lower()
bad_words = [w for w in ["17 years", "today", "unharmed", "dive-bomb"] if w in spoken]
check("facts: sources READY, 2.7 years = K7, no banned claims", ok and not bad_words, f"K7 '2.7 years after trapping' in sources; banned words spoken: {bad_words}")

# loudness from the render log
log = (OUT / f"loudness-{VER}-final.txt").read_text()
j = json.loads(log[log.rindex("{"): log.rindex("}") + 1])
I, TP = float(j["input_i"]), float(j["input_tp"])
check("loudness -14 LUFS +/-0.5, TP <= -1 dBTP", abs(I + 14) <= 0.5 and TP <= -1.0, f"I={I} LUFS TP={TP} dBTP LRA={j['input_lra']}")

w = max(len(r[0]) for r in res)
for n, s, dt in res:
    print(f"{s}  {n.ljust(w)}  {dt}")
print("ALL PASS" if all(r[1] == "PASS" for r in res) else "SOME FAIL")
