#!/usr/bin/env bash
# Check stills BEFORE a render: FILM=F01 scripts/film-stills.sh <global frame ...>   (from remotion/, in Slurm, 8+ cpus)
# Bundles once, renders each global frame from its act, makes one contact sheet (cheap to review: one image).
set -e; FILM=${FILM:-F01}; O=${CART:-/data/gpfs/projects/punim0406/std/cart}/${FILM,,}_stills; rm -rf $O; mkdir -p $O/fr
npx remotion bundle --out-dir=$O/build >/dev/null
python3 -I - $FILM $O "$@" <<'P'
import json, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
film, out, fr = sys.argv[1], sys.argv[2], [int(x) for x in sys.argv[3:]]
A = list(json.load(open(f"src/films/{film}/roughcut/timing.json"))["acts"].values())
C = [film + n for n in ("ColdOpen", "Act1", "Act2", "Act3", "Act4", "Payoff")]
def go(x):
    i, f = x; a = next(k for k, v in enumerate(A) if v[0] <= f < v[1])
    subprocess.run(["npx", "remotion", "still", f"{out}/build", C[a], f"{out}/fr/{i:03d}.jpg", f"--frame={f - A[a][0]}", "--image-format=jpeg", "--scale=0.4", "--log=error"], check=True)
with ThreadPoolExecutor(4) as ex: list(ex.map(go, enumerate(fr)))
P
source ../voice/env.sh >/dev/null 2>&1; FF=$($PY -c 'import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())')
$FF -hide_banner -loglevel error -y -framerate 1 -i $O/fr/%03d.jpg -vf "tile=3x$(( ($#+2)/3 )):padding=4" -frames:v 1 $O/sheet.png; echo "sheet: $O/sheet.png"
