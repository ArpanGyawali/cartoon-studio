"""Case #003 v2 voices (creator notes 2026-11-18): re-record only N03 (decoys "as bait") and P01 (new Proof line).
Every other line is reused unchanged from v1. Same settings and post as voice_v1.py.
  jobs      tts.py jobs for N03 + P01 only
  finalize  pick/master the two new lines, then merge them into the v1 manifest -> v2/final + public voice_v2
"""
import json, shutil, sys
from pathlib import Path
EP = Path(__file__).resolve().parent
sys.path.insert(0, str(EP))
import voice_v1 as v1  # noqa: E402

NEW = {
    "N03": "They tried food. She bolted. They brought another sheep and a goat... as bait. Nothing. Even the sheriff's attempt was a 'no-go'.",
    "P01": "But it took forty-five days... and a teenager.",
}
V1_PUB = v1.PUB
v1.RAW = v1.CV / "ep003" / "v2_raw"
v1.OUT = EP / "v2"
v1.PUB = V1_PUB.parent / "voice_v2"
v1.LINES = [(l[0], l[1], NEW[l[0]], None, *l[4:]) for l in v1.LINES if l[0] in NEW]


def finalize():
    v1.finalize()  # writes a 2-line manifest + the two wavs into v2/final and voice_v2
    new = {e["id"]: e for e in json.loads((v1.PUB / "manifest.json").read_text())["lines"]}
    m = json.loads((V1_PUB / "manifest.json").read_text())
    for i, e in enumerate(m["lines"]):
        if e["id"] in new:
            new[e["id"]]["order"] = e["order"]
            m["lines"][i] = new[e["id"]]
        else:
            shutil.copy(V1_PUB / e["file"], v1.PUB / e["file"])
    m["script"] = "episodes/003-wadsworth-sheep/script-v2.2.md"
    m["note"] += "; v2: N03 and P01 re-recorded, all other lines are the v1 takes"
    for d in (v1.OUT / "final", v1.PUB):
        (d / "manifest.json").write_text(json.dumps(m, indent=1))
    print("merged:", [e["id"] for e in m["lines"]])


if __name__ == "__main__":
    {"jobs": v1.jobs, "finalize": finalize}[sys.argv[1]]()
