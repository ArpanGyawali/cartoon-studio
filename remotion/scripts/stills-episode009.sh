#!/usr/bin/env bash
# Case #009 check stills: given frames of the reel as PNG + a contact sheet. Through Slurm:
#   scripts/slurm.sh --time 00:20:00 -- 'bash scripts/stills-episode009.sh "430 445 480" [OUTDIR]'
set -euo pipefail
cd "$(dirname "$0")/.."
FR=${1:?frames}; OUT=${2:-../renders/ep009/stills}
mkdir -p "$OUT"; rm -f "$OUT"/*.png
for n in $FR; do
  npx remotion still src/index.ts Episode009 "$OUT/f$(printf %04d "$n").png" --frame="$n" --log=error --scale=0.5
done
python3 - "$OUT" <<'PY'
import sys, glob, os
from PIL import Image, ImageDraw
o = sys.argv[1]; fs = sorted(glob.glob(o + "/f*.png"))
cols, w, h = 6, 270, 480; rows = (len(fs) + cols - 1) // cols
sheet = Image.new("RGB", (cols * w, rows * h), (20, 20, 20)); d = ImageDraw.Draw(sheet)
for i, p in enumerate(fs):
    sheet.paste(Image.open(p).convert("RGB").resize((w, h)), ((i % cols) * w, (i // cols) * h))
    d.text(((i % cols) * w + 6, (i // cols) * h + 6), os.path.basename(p), fill=(255, 255, 0))
sheet.save(o + "/contact.png"); print(len(fs), "stills")
PY
