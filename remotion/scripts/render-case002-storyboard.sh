#!/usr/bin/env bash
# Render the Case #002 storyboard: one key-frame PNG per beat + a contact sheet. Run through Slurm:
#   scripts/slurm.sh --time 00:30:00 -- bash scripts/render-case002-storyboard.sh [FRAMES]
# FRAMES (optional) = Remotion frame range, e.g. "4-6" (frame N = the Nth entry of storyboard.json,
# from 0). SAFE=1 also writes safe-zone overlays to renders/case002/storyboard/safezone/.
# Output names follow the scene ids: scene-01.png ... scene-15.png, plus scene-04b / 10b / 12b for
# the scenes that have two sequential beats.
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=../renders/case002/storyboard
TMP=$(mktemp -d "$PWD/logs/sbtmp_XXXXXX")
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$OUT"
mapfile -t IDS < <(python3 -c "import json;[print(s['id']) for s in json.load(open('src/episodes/E002/storyboard.json'))['scenes']]")
RANGE=${1:-0-$((${#IDS[@]} - 1))}
render() { # $1 = output dir, $2... = extra remotion args
  local dest=$1; shift
  npx remotion render src/index.ts Case002Storyboard "$TMP" --sequence --image-format=png --frames="$RANGE" \
    --concurrency="${SLURM_CPUS_PER_TASK:-4}" --log=error "$@"
  for f in "$TMP"/*.png; do
    n=$(basename "$f" .png | sed 's/[^0-9]//g'); n=$((10#$n))
    mv "$f" "$dest/scene-${IDS[$n]}.png"
  done
}
render "$OUT"
if [[ "${SAFE:-0}" == 1 ]]; then
  mkdir -p "$OUT/safezone"
  render "$OUT/safezone" --props='{"showSafeZone":true}'
fi
python3 scripts/contact_sheet_case002.py
ls -la "$OUT"
