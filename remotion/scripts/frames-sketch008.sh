#!/usr/bin/env bash
# Low-res frames every N frames -> contact sheet (muted check). Usage via slurm.sh: bash scripts/frames-sketch008.sh [step] [range]
set -euo pipefail
cd "$(dirname "$0")/.."
STEP=${1:-12}; OUT=../renders/sketch008/check; rm -rf "$OUT"; mkdir -p "$OUT"
npx tsc --noEmit && echo "tsc OK"
npx remotion render src/index.ts Sketch008 "$OUT" --sequence --image-format=jpeg --every-nth-frame="$STEP" --scale=0.25 --muted --concurrency="${SLURM_CPUS_PER_TASK:-8}" --log=error ${2:+--frames=$2}
python3 - "$STEP" <<'PY'
import glob,sys
from PIL import Image, ImageDraw
step=int(sys.argv[1]); fs=sorted(glob.glob("../renders/sketch008/check/element-*.jpeg"))
w,h,c=216,384,9; n=36
for p in range(0,len(fs),n):
    b=fs[p:p+n]; s=Image.new("RGB",(c*w,((len(b)+c-1)//c)*h))
    for i,f in enumerate(b):
        im=Image.open(f).convert("RGB").resize((w,h)); ImageDraw.Draw(im).text((6,h-14),f.split("-")[-1][:-5],fill=(255,255,0)); s.paste(im,((i%c)*w,(i//c)*h))
    s.save(f"../renders/sketch008/check/sheet{p//n}.png")
print(len(fs),"frames")
PY
