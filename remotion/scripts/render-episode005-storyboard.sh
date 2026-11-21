#!/usr/bin/env bash
# Render the Case #005 "The Crows Never Forgot" storyboard: one PNG per still, a contact sheet and the
# guest silhouette test. Through Slurm:
#   scripts/slurm.sh --time 00:20:00 -- bash scripts/render-episode005-storyboard.sh [FRAMES]
# FRAMES (optional) = Remotion frame range, e.g. "3-5". Frame N = EPISODE005_STILLS[N]
# (shot1 shot2 shot3a shot3b shot4 shot5 shot6a shot6b shot7 shot8 shot9a shot9b).
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=../renders/ep005/storyboard
IDS=(shot1 shot2 shot3a shot3b shot4 shot5 shot6a shot6b shot7 shot8 shot9a shot9b)
TMP=$(mktemp -d "$PWD/logs/sbtmp_XXXXXX")
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$OUT"
RANGE=${1:-0-$((${#IDS[@]} - 1))}
npx remotion render src/index.ts Episode005Storyboard "$TMP" --sequence --image-format=png --frames="$RANGE" \
  --concurrency="${SLURM_CPUS_PER_TASK:-4}" --log=error
for f in "$TMP"/*.png; do
  n=$(basename "$f" .png | sed 's/[^0-9]//g'); n=$((10#$n))
  mv "$f" "$OUT/${IDS[$n]}.png"
done
if [[ -z "${1:-}" || "${SILHOUETTE:-0}" == "1" ]]; then
  npx remotion still src/index.ts SilhouetteE005 "$OUT/silhouette.png" --log=error
fi
python3 - <<'PY'
from PIL import Image, ImageDraw
o = "../renders/ep005/storyboard/"
ids = ["shot1", "shot2", "shot3a", "shot3b", "shot4", "shot5", "shot6a", "shot6b", "shot7", "shot8", "shot9a", "shot9b"]
cols, w, h = 6, 360, 640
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
