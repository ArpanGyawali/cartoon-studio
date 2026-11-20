#!/usr/bin/env bash
# Render the Sketch #006 "I Can't Wait" storyboard: one PNG per still + a contact sheet. Through Slurm:
#   scripts/slurm.sh --time 00:20:00 -- bash scripts/render-sketch006-storyboard.sh [FRAMES]
# FRAMES (optional) = Remotion frame range, e.g. "3-5". Frame N = SKETCH006_STILLS[N]
# (shot1 shot2 shot3 shot4 shot5 shot6a shot6b shot6c shot6d shot6e).
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=../renders/sketch006/storyboard
IDS=(shot1 shot2 shot3 shot4 shot5 shot6a shot6b shot6c shot6d shot6e)
TMP=$(mktemp -d "$PWD/logs/sbtmp_XXXXXX")
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$OUT"
RANGE=${1:-0-$((${#IDS[@]} - 1))}
npx remotion render src/index.ts Sketch006Storyboard "$TMP" --sequence --image-format=png --frames="$RANGE" \
  --concurrency="${SLURM_CPUS_PER_TASK:-4}" --log=error
for f in "$TMP"/*.png; do
  n=$(basename "$f" .png | sed 's/[^0-9]//g'); n=$((10#$n))
  mv "$f" "$OUT/${IDS[$n]}.png"
done
python3 - <<'PY'
from PIL import Image
o = "../renders/sketch006/storyboard/"
ids = ["shot1", "shot2", "shot3", "shot4", "shot5", "shot6a", "shot6b", "shot6c", "shot6d", "shot6e"]
cols, w, h = 5, 360, 640
sheet = Image.new("RGB", (cols * w, 2 * h), (20, 20, 20))
for i, k in enumerate(ids):
    try:
        im = Image.open(o + k + ".png").convert("RGB").resize((w, h), Image.LANCZOS)
    except FileNotFoundError:
        continue
    sheet.paste(im, ((i % cols) * w, (i // cols) * h))
sheet.save(o + "storyboard-contact.png")
print("contact sheet written")
PY
ls -la "$OUT"
