#!/usr/bin/env bash
# Check frames of the Sketch #006 reel (half size) into renders/sketch006/check/, plus a contact sheet. Through Slurm:
#   FRAMES="10 60 ..." scripts/slurm.sh --cpus 8 --mem 16G --time 00:30:00 -- bash scripts/render-sketch006-frames.sh
set -eo pipefail
cd "$(dirname "$0")/.."
OUT=../renders/sketch006/check
mkdir -p "$OUT"
FRAMES=${FRAMES:-"130 160 380 400 456 460 470 485 505 518 526 536 560 590 596 604 610 618 628 640 660 672 680 690 720"}
BUILD=build-sketch006-check
rm -rf "$BUILD"; trap 'rm -rf "$BUILD"' EXIT
npx remotion bundle --out-dir="$BUILD" >/dev/null
for f in $FRAMES; do
  npx remotion still "$BUILD" Sketch006 "$OUT/f$(printf %04d $f).png" --frame=$f --scale=0.5 --log=error &
  while [ "$(jobs -r | wc -l)" -ge "${PAR:-4}" ]; do wait -n; done
done
wait
python3 - "$OUT" $FRAMES <<'PY'
import sys
from PIL import Image, ImageDraw
o, fr = sys.argv[1], sys.argv[2:]
cols, w, h = 6, 270, 480
rows = (len(fr) + cols - 1) // cols
sheet = Image.new("RGB", (cols * w, rows * (h + 24)), (20, 20, 20))
d = ImageDraw.Draw(sheet)
for i, f in enumerate(fr):
    im = Image.open(f"{o}/f{int(f):04d}.png").convert("RGB").resize((w, h), Image.LANCZOS)
    x, y = (i % cols) * w, (i // cols) * (h + 24)
    sheet.paste(im, (x, y + 24))
    d.text((x + 6, y + 4), f"f{f}  {int(f)/30:.2f}s", fill=(255, 220, 120))
sheet.save(f"{o}/contact.png")
print("contact written")
PY
