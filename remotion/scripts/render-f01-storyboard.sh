#!/usr/bin/env bash
# Render the Film F01 (Mona Lisa) storyboard: one 1920x1080 PNG per still (SB01-SB49, T1, T2) into
# renders/f01/storyboard/, then the annotated contact sheets. Run it THROUGH SLURM, never on a login node:
#   scripts/slurm.sh --cpus 8 --mem 24G --time 00:40:00 -- bash scripts/render-f01-storyboard.sh [RANGE]
# RANGE (optional) = Remotion frame range, e.g. "0-4" or "23"; frame N = storyboard.json frames[N].
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=../renders/f01/storyboard
mkdir -p "$OUT" logs
TMP=$(mktemp -d "$PWD/logs/f01sb_XXXXXX")
trap 'rm -rf "$TMP"' EXIT
IDS=($(python3 -c "import json;print(' '.join(f['id'] for f in json.load(open('src/films/F01/storyboard.json'))['frames']))"))
RANGE=${1:-0-$((${#IDS[@]} - 1))}
npx remotion render src/index.ts F01Storyboard "$TMP" --sequence --image-format=png --frames="$RANGE" \
  --concurrency="${SLURM_CPUS_PER_TASK:-4}" --log=error
for f in "$TMP"/*.png; do
  n=$(basename "$f" .png | sed 's/[^0-9]//g'); n=$((10#$n))
  mv "$f" "$OUT/${IDS[$n]}.png"
done
python3 scripts/contact_sheet_f01.py
ls "$OUT" | wc -l
