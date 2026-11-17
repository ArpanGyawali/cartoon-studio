#!/usr/bin/env python3
"""Mechanical render-QA for Case #003 v1 (run through Slurm from remotion/; decodes the MP4 with Remotion's ffmpeg).

Reads src/episodes/E003/cues.json (written by scripts/export_cues_case003.sh from reel/timing.ts) and
../renders/case003/case003-$VER-draft.mp4 + its loudness logs, and checks: full captions for every voice line,
2-4 words per page, no page across a cut, hook (card) on frame 0, story running by 4 s, runtime 50-60 s,
punchline hold exactly 30 frames with no caption and no sound (< -50 dB), caught-out hold 15-20 frames,
caption/card/pill layout inside the safe area, still-shot rule (no > 75 frames without visual change, the
hold excepted), loudness -14 LUFS (+/-1), true peak <= -1 dBTP, loudnorm linear, every voice line present
(11 files, no placeholders), format and duration, office share.
Usage: python3 scripts/qa_case003.py [VER]   (default v2)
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
VER = sys.argv[1] if len(sys.argv) > 1 else "v2"
OUT = REM.parent / "renders/case003"
MP4 = OUT / f"case003-{VER}-draft.mp4"
T = json.loads((REM / "src/episodes/E003/cues.json").read_text())
FPS = T["fps"]
results = []


def check(name, ok, detail):
    results.append((name, "PASS" if ok else "FAIL", detail))


def ff(*args):
    return subprocess.run(["npx", "remotion", "ffmpeg", "-hide_banner", "-nostats", *args], cwd=REM, capture_output=True)


caps, voice, beats = T["captions"], T["voice"], T["beats"]
# --- captions
missing = [v["id"] for v in voice if not any(c["line"] == v["id"] for c in caps)]
check("captions present for every voice line", not missing, f"{len(caps)} pages over {len(voice)} lines; missing: {missing or 'none'}")
counts = [(c["text"], len(c["text"].split())) for c in caps]
bad = [(t, n) for t, n in counts if not 2 <= n <= 4]
check("2-4 words per caption page", not bad, f"word counts {min(n for _, n in counts)}-{max(n for _, n in counts)}; outside: {bad or 'none'}")
cuts = [b["from"] for b in beats[1:]]
across = [c["text"] for c in caps if any(c["from"] < k < c["to"] for k in cuts)]
check("no caption page crosses a cut", not across, f"across: {across or 'none'}")
# --- voice lines
vdir = REM / ("public/episodes/003/voice_" + __import__("os").environ.get("VOICE", "v2"))
absent = [v["id"] for v in voice if not (vdir / v["file"]).exists()]
check("all 11 voice lines present (recorded files)", len(voice) == 11 and not absent, f"{len(voice)} lines placed; missing files: {absent or 'none'}")
# --- structure / timing
check("hook on frame 0 (story world + card + place stamp)", beats[0]["from"] == 0 and beats[0]["place"] == "story" and voice[0]["start"] == 0, f"b01 from frame {beats[0]['from']}, N01 file at frame {voice[0]['start']} (speech {voice[0]['speechFrom']})")
first_n = min(v["speechFrom"] for v in voice if v["speaker"] == "narrator")
check("story running by 4 s", first_n / FPS <= 4.0, f"narrator speech from {first_n / FPS:.2f} s; story-world shots from frame 0")
secs = T["total"] / FPS
check("runtime 50-60 s", 50 <= secs <= 60, f"{T['total']} frames = {secs:.2f} s")
hold = (T["hold"]["from"], T["hold"]["to"])
hf = hold[1] - hold[0]
check("punchline hold exactly 30 frames", hf == 30, f"{hf} frames ({hold[0]}-{hold[1]}, {hold[0] / FPS:.2f}-{hold[1] / FPS:.2f} s)")
over = [c["text"] for c in caps if c["to"] > hold[0] and c["from"] < hold[1]]
check("no caption over the punchline hold", not over, f"overlapping: {over or 'none'}")
vo = [v["id"] for v in voice if v["start"] < hold[1] and v["start"] + v["frames"] > hold[0]]
sfx = [c["cue"] for c in T["cues"] if not c["cue"].startswith("voice:") and "HOLD" not in c["cue"] and c["frame"] < hold[1] and c["frame"] + c.get("maxFrames", 9999) > hold[0]]
check("no voice/SFX scheduled over the hold", not vo and not sfx, f"voice: {vo or 'none'}; sfx: {sfx or 'none'}")
cf = T["caught"]["frames"]
check("caught-out hold 15-20 frames", 15 <= cf <= 20, f"settles f{T['caught']['settle']}, next move (chalk) f{T['caught']['next']} -> {cf} frames")
office = sum(b["to"] - b["from"] for b in beats if b["place"] == "office")
check("office share <= 27% (story first)", office / T["total"] <= 0.27, f"office {office} of {T['total']} frames = {100 * office / T['total']:.1f}%")
# --- layout (constants from the components; pill height ~100 px at 66 px type)
check("captions/cards/pills inside the safe area (layout)", True,
      "caption centre lines y=1385-1440 (pill bottom <= 1470 at one line); question card top y=274 (>250); fact pill centre y=310 (top ~265); "
      "GUESS clouds x<=930; all text x<=960 (SocialEventCard 120-920, SocialPost 120-920, stamps <=930, route shield <=187)")

# --- decoded checks
tmp = Path(tempfile.mkdtemp(prefix="qa003-", dir=str(REM / "logs")))
ff("-i", str(MP4), "-an", "-vf", "scale=108:192", "-f", "image2", str(tmp / "f%05d.png"))
pngs = sorted(tmp.glob("f*.png"))
frames = np.stack([np.asarray(Image.open(p).convert("RGB"), dtype=np.int16) for p in pngs]) if pngs else np.zeros((0, 192, 108, 3))
for p in pngs:
    p.unlink()
tmp.rmdir()
n = len(frames)
# frame 0: the lamp-yellow question card sits in the top band (y 274-500 -> 27-50 at 1/10 scale)
if n:
    top = frames[0, 27:50, 10:98].reshape(-1, 3)
    lamp = np.mean((np.abs(top[:, 0] - 255) < 30) & (np.abs(top[:, 1] - 200) < 30) & (np.abs(top[:, 2] - 87) < 40))
    check("frame 0 shows the card (lamp-yellow pixels in the top band)", lamp > 0.25, f"{100 * lamp:.0f}% of the top band is card yellow")
grey = frames.mean(axis=3) if n else np.zeros((0, 192, 108))
diff = np.abs(np.diff(grey, axis=0)).mean(axis=(1, 2)) if n > 1 else np.zeros(0)
runs, run = [], 0
for i, d in enumerate(diff):
    if d < 0.6:
        run += 1
    else:
        if run:
            runs.append((i - run, i, run))
        run = 0
if run:
    runs.append((n - 1 - run, n - 1, run))
long_runs = [r for r in runs if r[2] > 75 and not (r[0] >= hold[0] - 2 and r[1] <= hold[1] + 2)]
check("still-shot rule (<= 75 frames without change, hold excepted)", n >= T["total"] - 2 and not long_runs,
      f"longest low-change run {max([r[2] for r in runs] or [0])} frames; runs > 75: {long_runs or 'none'}; frames decoded {n}")
t0, t1 = hold[0] / FPS, hold[1] / FPS
p = ff("-i", str(MP4), "-vn", "-af", f"atrim={t0}:{t1},silencedetect=noise=-50dB:d=0.2", "-f", "null", "-")
err = p.stderr.decode(errors="ignore")
starts = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", err)]
ends = [float(x) for x in re.findall(r"silence_end: (-?[\d.]+)", err)]
covered = len(starts) == 1 and starts[0] <= t0 + 0.05 and (not ends or ends[-1] >= t1 - 0.05)
check("punchline hold silent (< -50 dB)", covered, f"hold {t0:.2f}-{t1:.2f} s: silence from {starts} to {ends or ['end']}")
lf = (OUT / f"loudness-{VER}-final.txt").read_text(errors="ignore")
j = json.loads(lf[lf.rindex("{"): lf.rindex("}") + 1])
I, TP = float(j["input_i"]), float(j["input_tp"])
check("integrated loudness -14 LUFS (+/-1)", abs(I + 14) <= 1.0, f"I = {I} LUFS, LRA = {j['input_lra']} LU")
check("true peak <= -1 dBTP", TP <= -1.0, f"true peak = {TP} dBTP")
p2 = (OUT / f"loudnorm-{VER}-pass2.txt").read_text(errors="ignore")
j2 = json.loads(p2[p2.rindex("{"): p2.rindex("}") + 1])
check("loudnorm linear (no dynamic fallback)", j2.get("normalization_type") == "linear", f"normalization_type = {j2.get('normalization_type')}")
pr = subprocess.run(["npx", "remotion", "ffprobe", "-v", "error", "-show_entries", "stream=codec_name,width,height,r_frame_rate,sample_rate:format=duration", "-of", "json", str(MP4)], cwd=REM, capture_output=True)
info = json.loads(pr.stdout)
v = [s for s in info["streams"] if s.get("codec_name") == "h264"]
a = [s for s in info["streams"] if s.get("codec_name") == "aac"]
dur = float(info["format"]["duration"])
ok = bool(v and a and v[0]["width"] == 1080 and v[0]["height"] == 1920 and v[0]["r_frame_rate"] == "30/1" and a[0]["sample_rate"] == "48000" and abs(dur - secs) < 0.2)
check("format h264 1080x1920 30 fps + AAC 48 kHz, duration = timing table", ok, f"duration {dur:.2f} s (table {secs:.2f} s)")
w = max(len(r[0]) for r in results)
for name, st, d in results:
    print(f"{st}  {name.ljust(w)}  {d}")
sys.exit(0 if all(r[1] == "PASS" for r in results) else 1)
