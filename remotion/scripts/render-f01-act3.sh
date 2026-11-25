#!/usr/bin/env bash
# Render Film F01 Act 3 (STUCK). Run THROUGH SLURM from remotion/:
#   MODE=tsc   scripts/slurm.sh --cpus 4 --time 00:10:00 -- bash scripts/render-f01-act3.sh
#   MODE=draft scripts/slurm.sh --cpus 32 --mem 64G --time 01:00:00 -- bash scripts/render-f01-act3.sh   (half size, scratch)
#   MODE=final VER=v1 scripts/slurm.sh --cpus 32 --mem 64G --time 01:30:00 -- bash scripts/render-f01-act3.sh
# GRABS = global film frames to grab (default: the act's review list).
set -eo pipefail
cd "$(dirname "$0")/.."
VER=${VER:-v1}
MODE=${MODE:-draft}
CONC=${SLURM_CPUS_PER_TASK:-8}
SCR=/data/gpfs/projects/punim0406/std/cart/f01_anim_act3
OUT=../renders/f01/anim
FROM=9538
mkdir -p "$SCR" "$OUT"
FF="npx remotion ffmpeg -hide_banner -nostats -loglevel error"
grab() { # grab <video> <dir>: GRABS are global frames
  rm -rf "$2"; mkdir -p "$2"
  for n in $GRABS; do $FF -y -ss "$(python3 -c "print(($n - $FROM + 0.5) / 30)")" -i "$1" -frames:v 1 -vf scale=640:-1 -q:v 3 "$2/g$n.jpg" < /dev/null; done
  ls "$2" | wc -l
}
case "$MODE" in
tsc) npx tsc --noEmit ;;
draft)
  npx remotion render F01Act3 "$SCR/draft.mp4" --codec=h264 --crf=26 --scale=0.5 --concurrency="$CONC" --log=error ${FRAMES:+--frames=$FRAMES}
  ls -la "$SCR/draft.mp4" ;;
grab) grab "${SRC:-$SCR/draft.mp4}" "$SCR/${DIR:-grabs}" ;;
final)
  F="$OUT/act3-$VER.mp4"
  npx remotion render F01Act3 "$F" --codec=h264 --crf=18 --image-format=jpeg --jpeg-quality=95 --audio-codec=aac --audio-bitrate=192k --concurrency="$CONC" --log=error
  ls -la "$F" ;;
esac
