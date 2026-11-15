#!/usr/bin/env bash
# Case #001 v2 cover: PNG + JPG, a guides version, the 3:4 grid crop (1080x1440) and a 270 px thumbnail.
#   scripts/slurm.sh -- bash scripts/render-cover-v2.sh
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=../renders/case001v2/cover
mkdir -p "$OUT"
npx remotion still src/index.ts Case001v2Cover "$OUT/case001v2-cover.png" --log=error
npx remotion still src/index.ts Case001v2Cover "$OUT/check-guides.png" --props='{"guides":true}' --log=error
python3 - <<'PY'
from PIL import Image
o = "../renders/case001v2/cover/"
im = Image.open(o + "case001v2-cover.png").convert("RGB")
im.save(o + "case001v2-cover.jpg", quality=92, optimize=True)
im.crop((0, 240, 1080, 1680)).save(o + "check-crop-3x4.png")
im.resize((270, 480), Image.Resampling.LANCZOS).save(o + "check-thumb-270.png")
print("cover files written")
PY
ls -la "$OUT"
