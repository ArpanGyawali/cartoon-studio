#!/usr/bin/env bash
# Render the kit stills and the KitPreview MP4 into ../renders/kit/. Run it through Slurm:
#   scripts/slurm.sh --time 00:40:00 -- bash scripts/render-kit.sh [stills|video|storystills|story|all]
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=../renders/kit
WHAT=${1:-all}
mkdir -p "$OUT"
npx remotion bundle --out-dir=build >/dev/null
FRAMES=${FRAMES:-"20 40 110 160 215 250 265 300 345"}
if [[ "$WHAT" == stills || "$WHAT" == all ]]; then
  for f in $FRAMES; do
    npx remotion still build KitPreview "$OUT/kit-f$(printf %03d "$f").png" --frame="$f" --log=error
  done
  npx remotion still build KitPreview "$OUT/kit-f110-safezone.png" --frame=110 --props='{"showSafeZone":true,"caseNumber":14,"tease":"The flying cow"}' --log=error
  npx remotion still build Silhouette "$OUT/silhouette.png" --log=error
  npx remotion still build LongTemplate "$OUT/long-template.png" --frame=0 --log=error
fi
if [[ "$WHAT" == story || "$WHAT" == storystills || "$WHAT" == all ]]; then
  SFRAMES=${SFRAMES:-"10 27 50 120 200 300 344 372 430 470 500 530 690"}
  for f in $SFRAMES; do
    npx remotion still build StoryWorldPreview "$OUT/story-f$(printf %03d "$f").png" --frame="$f" --log=error
  done
  npx remotion still build StoryWorldPreview "$OUT/story-f120-safezone.png" --frame=120 --props='{"showSafeZone":true,"caseNumber":1,"tease":"Why no brown?"}' --log=error
  npx remotion still build StoryWorldGallery "$OUT/story-gallery.png" --frame=60 --log=error
fi
if [[ "$WHAT" == story || "$WHAT" == all ]]; then
  npx remotion render build StoryWorldPreview "$OUT/story-world-preview.mp4" --codec=h264 --crf=20 --concurrency="${SLURM_CPUS_PER_TASK:-4}" --log=error
fi
if [[ "$WHAT" == video || "$WHAT" == all ]]; then
  npx remotion render build KitPreview "$OUT/kit-preview.mp4" --codec=h264 --crf=20 --concurrency="${SLURM_CPUS_PER_TASK:-4}" --log=error
fi
ls -la "$OUT"
