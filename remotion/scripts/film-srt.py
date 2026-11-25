#!/usr/bin/env python3
"""English subtitles from a film's word times, and a check that the word times are sane (F01 v6 shipped one bad line).
Run from remotion/: python3 scripts/film-srt.py F01 ../films/F01-mona-lisa/captions-en.srt   (light, no Slurm needed)"""
import json, re, sys
film, out = sys.argv[1:3]
T = json.load(open(f"src/films/{film}/roughcut/timing.json")); W = json.load(open(f"public/films/{film}/voice/words.json"))
n = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
bad, cues = [], []
for l in T["lines"]:
    ws, base, i = W[l["id"]]["words"], l["at"] / 30, 0
    if sum(w["end"] - w["start"] < 0.03 for w in ws) > 1 or any(b["start"] < a["start"] for a, b in zip(ws, ws[1:])) or n(l["text"]) != n("".join(w["text"] for w in ws)):
        bad.append(l["id"])
    while i < len(ws):
        j = min(i + 9, len(ws))
        if len(ws) - j in (1, 2): j = len(ws)
        for k in range(i + 1, j):
            if ws[k]["text"][-1:] in ".?!…" and k - i >= 2: j = k + 1; break
        cues.append([base + ws[i]["start"], base + ws[j - 1]["end"], " ".join(w["text"] for w in ws[i:j])]); i = j
if bad: sys.exit(f"bad word times: {bad} (re-time them: films/F01-mona-lisa/voice/v18.py)")
for a, b in zip(cues, cues[1:]): a[1] = min(a[1] + 0.35, b[0] - 0.02)
C = []
for c in cues:
    if C and C[-1][1] - C[-1][0] < 0.35: p = C.pop(); c = [p[0], c[1], p[2] + " " + c[2]]
    C.append(c)
assert all(a[1] < b[0] for a, b in zip(C, C[1:]))
f = lambda t: "%02d:%02d:%06.3f" % (t // 3600, t % 3600 // 60, t % 60)
open(out, "w").write("\n".join(f"{k}\n{f(a)} --> {f(b)}\n{t}\n".replace(f"{f(a)} --> {f(b)}", f"{f(a)} --> {f(b)}".replace(".", ",")) for k, (a, b, t) in enumerate(C, 1)))
print(f"{len(C)} cues, word times OK -> {out}")
