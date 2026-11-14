#!/usr/bin/env bash
# Render the Case #001 v2 storyboard: 17 key-frame PNGs + a contact sheet. Run through Slurm:
#   scripts/slurm.sh --time 00:30:00 -- bash scripts/render-case001v2-storyboard.sh [FRAMES]
# FRAMES (optional) = Remotion frame range, e.g. "4-6" (frame N = scene N+1). SAFE=1 also writes
# safe-zone overlays to renders/case001v2/storyboard/safezone/.
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=../renders/case001v2/storyboard
TMP=$(mktemp -d "$PWD/logs/sbtmp_XXXXXX")
mkdir -p "$OUT"
RANGE=${1:-0-16}
npx remotion render src/index.ts Case001v2Storyboard "$TMP" --sequence --image-format=png --frames="$RANGE" \
  --concurrency="${SLURM_CPUS_PER_TASK:-4}" --log=error
for f in "$TMP"/*.png; do
  n=$(basename "$f" .png | sed 's/[^0-9]//g'); n=$((10#$n))
  mv "$f" "$OUT/scene-$(printf %02d $((n + 1))).png"
done
if [[ "${SAFE:-0}" == 1 ]]; then
  mkdir -p "$OUT/safezone"
  npx remotion render src/index.ts Case001v2Storyboard "$TMP" --sequence --image-format=png --frames="$RANGE" \
    --props='{"showSafeZone":true}' --concurrency="${SLURM_CPUS_PER_TASK:-4}" --log=error
  for f in "$TMP"/*.png; do
    n=$(basename "$f" .png | sed 's/[^0-9]//g'); n=$((10#$n))
    mv "$f" "$OUT/safezone/scene-$(printf %02d $((n + 1))).png"
  done
fi
rmdir "$TMP" 2>/dev/null || true
python3 scripts/contact_sheet_case001v2.py
ls -la "$OUT"
