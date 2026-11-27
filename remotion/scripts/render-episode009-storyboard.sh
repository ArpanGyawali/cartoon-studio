#!/usr/bin/env bash
# Render the Case #009 "The Locked Door" storyboard: one PNG per still, a contact sheet.
#   scripts/slurm.sh --time 00:20:00 -- bash scripts/render-episode009-storyboard.sh [FRAMES]
# FRAMES (optional) = Remotion frame range, e.g. "3-5". Frame N = E009_STILL_IDS[N]
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=../renders/ep009/storyboard
IDS=(s1 s2a s2b s2c s3 s4 s5 s6 s7)
TMP=$(mktemp -d "$PWD/logs/sbtmp_XXXXXX")
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$OUT"
RANGE=${1:-0-$((${#IDS[@]} - 1))}
npx remotion render src/index.ts Episode009Storyboard "$TMP" --sequence --image-format=png --frames="$RANGE" \
  --concurrency="${SLURM_CPUS_PER_TASK:-4}" --log=error
for f in "$TMP"/*.png; do
  n=$(basename "$f" .png | sed 's/[^0-9]//g'); n=$((10#$n))
  mv "$f" "$OUT/${IDS[$n]}.png"
done
python3 - <<'PY'
from PIL import Image, ImageDraw
o = "../renders/ep009/storyboard/"
ids = ["s1", "s2a", "s2b", "s2c", "s3", "s4", "s5", "s6", "s7"]
cols, w, h = 5, 360, 640
sheet = Image.new("RGB", (cols * w, 2 * h), (20, 20, 20))
for i, k in enumerate(ids):
    try:
        im = Image.open(o + k + ".png").convert("RGB").resize((w, h), Image.LANCZOS)
    except FileNotFoundError:
        continue
    sheet.paste(im, ((i % cols) * w, (i // cols) * h))
sheet.save(o + "contact.png")
print("contact sheet written")
PY
ls -la "$OUT"
