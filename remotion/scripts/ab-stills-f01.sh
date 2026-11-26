#!/usr/bin/env bash
# F01 look v1 (v7) vs v2.1 (v8) stills, side by side, before any render (2026-11-27). Via Slurm, from remotion/:
#   scripts/slurm.sh --cpus 16 --mem 32G --time 00:40:00 -- bash scripts/ab-stills-f01.sh [global frames ...]
# Output in renders/F01/ab8/: v1-f*.png, v2.1-f*.png, ab-f*.jpg (BEFORE | AFTER) and sheet.jpg (all pairs, half size).
set -eo pipefail
cd "$(dirname "$0")/.."
OUT=${OUT:-../renders/F01/ab8}; mkdir -p "$OUT"
FR=${*:-60 250 450 700 950 2000 3500 6000 8500 10500 12500 15000 18000}
BIN=$(pwd)/node_modules/@remotion/compositor-linux-x64-gnu
export PATH=$BIN:$PATH LD_LIBRARY_PATH=$BIN:${LD_LIBRARY_PATH:-}
npx tsc --noEmit && echo "tsc OK"
BUILD=build-abf01; rm -rf "$BUILD"; trap 'rm -rf "$BUILD"' EXIT
npx remotion bundle --out-dir="$BUILD" >/dev/null
python3 -I - "$BUILD" "$OUT" $FR <<'PY'
import json, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
build, out, fr = sys.argv[1], sys.argv[2], [int(x) for x in sys.argv[3:]]
A = list(json.load(open("src/films/F01/roughcut/timing.json"))["acts"].values())
C = ["F01" + n for n in ("ColdOpen", "Act1", "Act2", "Act3", "Act4", "Payoff")]
def go(job):
    v, f = job; a = next(k for k, r in enumerate(A) if r[0] <= f < r[1])
    subprocess.run(["npx", "remotion", "still", build, C[a], f"{out}/{v}-f{f}.png", f"--frame={f - A[a][0]}", f'--props={{"look":"{v}"}}', "--log=error"], check=True)
with ThreadPoolExecutor(6) as ex: list(ex.map(go, [(v, f) for f in fr for v in ("v1", "v2.1")]))
from PIL import Image, ImageDraw
pairs = []
for f in fr:
    a, b = Image.open(f"{out}/v1-f{f}.png").convert("RGB"), Image.open(f"{out}/v2.1-f{f}.png").convert("RGB")
    s = Image.new("RGB", (a.width * 2 + 20, a.height), "white"); s.paste(a, (0, 0)); s.paste(b, (a.width + 20, 0))
    d = ImageDraw.Draw(s)
    for x, t in ((0, f"BEFORE v7  f{f}"), (a.width + 20, "AFTER v8 (look v2.1)")):
        d.rectangle([x, 0, x + 300, 40], fill="black"); d.text((x + 10, 12), t, fill="yellow")
    s.save(f"{out}/ab-f{f}.jpg", quality=90); pairs.append(s.resize((s.width // 3, s.height // 3)))
W, H = pairs[0].size; cols = 2; rows = (len(pairs) + 1) // 2
sh = Image.new("RGB", (W * cols + 10, H * rows + 5 * rows), "white")
for i, p in enumerate(pairs): sh.paste(p, ((i % cols) * (W + 10), (i // cols) * (H + 5)))
sh.save(f"{out}/sheet.jpg", quality=88); print("sheet:", f"{out}/sheet.jpg")
PY
