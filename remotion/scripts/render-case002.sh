#!/usr/bin/env bash
# Render Case #002 (DRAFT: voices only, no SFX/mix; the sound pass works from src/episodes/E002/cues.json).
# Run through Slurm:
#   scripts/slurm.sh --cpus 32 --mem 64G --time 01:30:00 -- bash scripts/render-case002.sh [cues|frames|stills|video|all]
#   FRAMES="10 200 ..." ... render-case002.sh frames  -> review stills renders/case002/review/fNNNN.png
# cues:   only re-export src/episodes/E002/cues.json from reel/timing.ts (always runs first).
# stills: one still shortly after each beat starts and one mid-beat, into renders/case002/stills/.
# video:  renders/case002/case002-draft.mp4 (h264 + aac, voices at their timeline frames).
set -euo pipefail
cd "$(dirname "$0")/.."
WHAT=${1:-all}
OUT=../renders/case002
mkdir -p "$OUT/stills" "$OUT/review"
bash scripts/export_cues_case002.sh
[[ "$WHAT" == cues ]] && exit 0
BUILD=build-case002
rm -rf "$BUILD"
trap 'rm -rf "$BUILD"' EXIT
npx remotion bundle --out-dir="$BUILD" >/dev/null
if [[ "$WHAT" == frames ]]; then
  for f in $FRAMES; do npx remotion still "$BUILD" Case002 "$OUT/review/f$(printf %04d "$f").png" --frame="$f" --scale="${SCALE:-0.5}" --log=error; done
fi
if [[ "$WHAT" == stills || "$WHAT" == all ]]; then
  rm -f "$OUT"/stills/*.png
  python3 - <<'PY' > "$OUT/stills/frames.txt"
import json
t = json.load(open("src/episodes/E002/cues.json"))
for b in t["beats"]:
    n = b["to"] - b["from"]
    print(b["id"], "a", min(b["to"] - 1, b["from"] + 10))
    print(b["id"], "m", b["from"] + int(n * 0.6))
PY
  while read -r id tag f; do
    npx remotion still "$BUILD" Case002 "$OUT/stills/$id-$tag-f$(printf %04d "$f").png" --frame="$f" --scale="${SCALE:-0.5}" --log=error
  done < "$OUT/stills/frames.txt"
fi
if [[ "$WHAT" == video || "$WHAT" == all ]]; then
  npx remotion render "$BUILD" Case002 "$OUT/case002-draft.mp4" --codec=h264 --crf=20 --audio-codec=aac --audio-bitrate=256k \
    --concurrency="${SLURM_CPUS_PER_TASK:-8}" --log=error
fi
ls -la "$OUT"
