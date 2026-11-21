#!/usr/bin/env bash
# Review stills for the #005 reel (half scale) into renders/ep005/check/. Usage (Slurm): bash scripts/stills-episode005.sh f1 f2 ...
set -eo pipefail
cd "$(dirname "$0")/.."
OUT=../renders/ep005/check
mkdir -p "$OUT"
BUILD=build-ep005-stills
rm -rf "$BUILD"; trap 'rm -rf "$BUILD"' EXIT
npx remotion bundle --out-dir="$BUILD" >/dev/null
for f in "$@"; do npx remotion still "$BUILD" Episode005 "$OUT/f$(printf %04d $f).png" --frame=$f --scale=0.5 --log=error & 
  while [ "$(jobs -r | wc -l)" -ge 4 ]; do sleep 0.5; done
done
wait
python3 - "$OUT" "$@" <<'PY'
import sys
from PIL import Image
o=sys.argv[1]; fs=sys.argv[2:]
ims=[Image.open(f"{o}/f{int(f):04d}.png").convert("RGB").resize((270,480)) for f in fs]
cols=8; rows=(len(ims)+cols-1)//cols
sheet=Image.new("RGB",(cols*270,rows*480),"white")
for i,im in enumerate(ims): sheet.paste(im,((i%cols)*270,(i//cols)*480))
sheet.save(f"{o}/sheet.png")
PY
