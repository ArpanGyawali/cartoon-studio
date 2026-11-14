#!/usr/bin/env python3
"""Write episodes/001-emu-war/beats.final.json from remotion/src/episodes/E001/timing.ts.

beats.json (the approved draft) is read for captions/stamps/facts/visual text and left untouched;
timing comes from timing.ts so the file always matches the rendered composition.
Usage: python3 scripts/write_beats_final.py
"""
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
TIMING = (HERE.parent / "src/episodes/E001/timing.ts").read_text()
DRAFT = json.loads((ROOT / "episodes/001-emu-war/beats.json").read_text())
FPS = 30


def obj_block(name):
    m = re.search(rf"export const {name}[^=]*=\s*(\{{.*?\n\}}|\[.*?\n\])", TIMING, re.S)
    return m.group(1)


lines = {k: int(v) for k, v in re.findall(r"(L0\d): (\d+)", obj_block("LINES"))}
F = {k: int(v) for k, v in re.findall(r"(\w+): (\d+),", obj_block("F"))}
beats = [
    {"id": i, "from": int(a), "to": int(b), "note": n}
    for i, a, b, n in re.findall(r'\{ id: "(\w+)", from: (\d+), to: (\d+), note: "([^"]*)" \}', obj_block("BEATS"))
]
caps = [
    {"beat": bt, "from": int(a), "to": int(b), "text": t.replace("\\'", "'")}
    for bt, a, b, t in re.findall(r'\{ beat: "(\w+)", from: (\d+), to: (\d+), text: "([^"]*)" \}', obj_block("CAPTIONS"))
]
total = int(re.search(r"export const TOTAL = (\d+)", TIMING).group(1))
VOICE_LEN = {"L01": 3.22, "L02": 2.30, "L03": 1.68, "L04": 2.95, "L05": 2.47, "L06": 2.64, "L07": 2.02, "L08": 0.83}
LINE_BEAT = {"L01": "question", "L02": "setup1", "L03": "setup2", "L04": "wrongGuess", "L05": "reveal1",
             "L06": "doubleDown", "L07": "reveal2", "L08": "caughtOut"}

draft = {b["id"]: b for b in DRAFT["beats"]}
out_beats = []
for b in beats:
    d = draft.get(b["id"], {})
    e = {
        "id": b["id"],
        "start": round(b["from"] / FPS, 3),
        "end": round(b["to"] / FPS, 3),
        "startFrame": b["from"],
        "endFrame": b["to"],
        "staging": b["note"],
    }
    for k in ("type", "holdFrames", "holdAfterFrames", "stamps", "facts", "reaction", "reactionName", "imagined", "speaker"):
        if k in d:
            e[k] = d[k]
    e["captions"] = [{"text": c["text"], "fromFrame": c["from"], "toFrame": c["to"],
                      "from": round(c["from"] / FPS, 3), "to": round(c["to"] / FPS, 3)} for c in caps if c["beat"] == b["id"]]
    v = [k for k, beat in LINE_BEAT.items() if beat == b["id"]]
    if v:
        k = v[0]
        e["voice"] = {"line": k, "file": f"remotion/public/episodes/001/voice/{k}.wav", "startFrame": lines[k],
                      "start": round(lines[k] / FPS, 3), "end": round(lines[k] / FPS + VOICE_LEN[k], 3)}
    out_beats.append(e)

out = {
    "case": 1,
    "fps": FPS,
    "derivedFrom": "beats.json (approved draft), retimed to the real voice files; source: remotion/src/episodes/E001/timing.ts",
    "totalFrames": total,
    "totalSeconds": round(total / FPS, 3),
    "questionCard": {"text": "Machine guns vs. emus. Who won?", "fromFrame": 0, "toFrame": F["questionCardEnd"]},
    "guessLandsAt": round((lines["L04"] + 3) / FPS, 3),
    "punchlineHold": {"fromFrame": F["holdStart"], "toFrame": F["holdEnd"], "frames": F["holdEnd"] - F["holdStart"]},
    "stampsAt": {"WITHDRAWN_1": F["withdrawn1"], "REPORTED": F["reported"], "WITHDRAWN_2": F["withdrawn2"]},
    "buzzAt": F["buzz"],
    "chirpSyncAt": F["chirpSync"],
    "nextCaseTease": DRAFT.get("nextCaseTease"),
    "beats": out_beats,
}
dest = ROOT / "episodes/001-emu-war/beats.final.json"
dest.write_text(json.dumps(out, indent=1, ensure_ascii=False) + "\n")
print(f"wrote {dest} ({len(out_beats)} beats, {total} frames)")
