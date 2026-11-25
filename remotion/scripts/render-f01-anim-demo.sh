#!/usr/bin/env bash
# Render the F01 animation-foundations demo (rows 3-6, the cold-open door gag; anim/ActTemplate.tsx).
# Run THROUGH SLURM from remotion/:
#   VER=v1 MODE=final scripts/slurm.sh --cpus 16 --mem 32G --time 00:40:00 -- bash scripts/render-f01-anim-demo.sh
#   MODE=draft (fast, low quality) writes frame grabs only, to scratch on punim0406 (punim0401 is nearly full).
# Final: ../renders/f01/anim/demo-$VER.mp4 (h264 crf 18, AAC) + half-size QA grabs in $SCR/qa (scratch).
set -eo pipefail
cd "$(dirname "$0")/.."
VER=${VER:-v1}
MODE=${MODE:-final}
CONC=${SLURM_CPUS_PER_TASK:-8}
SCR=/data/gpfs/projects/punim0406/std/cart/f01_anim_demo
OUT=../renders/f01/anim
mkdir -p "$SCR" "$OUT"
FF="npx remotion ffmpeg -hide_banner -nostats -loglevel error"
GRABS=${GRABS:-"8 40 70 84 108 118 132 146 166 178 196 204 214 232 250 262 272 282 296"}
grab() { # grab <video> <dir>
  rm -rf "$2"; mkdir -p "$2"
  # (the bundled ffmpeg has no select filter: seek to the frame's mid-time instead)
  for n in $GRABS; do $FF -y -ss "$(python3 -c "print(($n + 0.5) / 30)")" -i "$1" -frames:v 1 -vf scale=1280:-1 -q:v 3 "$2/f$(printf %03d "$n").jpg"; done
  ls "$2" | wc -l
}
case "$MODE" in
regrab)
  grab "$SCR/draft.mp4" "$SCR/draft"
  ;;
draft)
  npx remotion render F01AnimDemo "$SCR/draft.mp4" --codec=h264 --crf=26 --concurrency="$CONC" --log=error
  grab "$SCR/draft.mp4" "$SCR/draft"
  ;;
final)
  F="$OUT/demo-$VER.mp4"
  npx remotion render F01AnimDemo "$F" --codec=h264 --crf=18 --image-format=jpeg --jpeg-quality=95 \
    --audio-codec=aac --audio-bitrate=192k --concurrency="$CONC" --log=error
  ls -la "$F"
  grab "$F" "$SCR/qa"
  ;;
esac
