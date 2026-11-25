#!/usr/bin/env bash
# Render Film F01's cold open (rows 1-9) and payoff (rows 69-70). Run THROUGH SLURM from remotion/:
#   ACT=coldopen MODE=draft scripts/slurm.sh --cpus 16 --mem 32G --time 00:30:00 -- bash scripts/render-f01-coldopen.sh
#   ACT=payoff|coldopen; MODE=tsc | draft (half size, crf 26, scratch only) | final (../renders/f01/anim/$ACT-$VER.mp4) | regrab
# Grabs + contact sheets go to scratch on punim0406. GRABS="frames" (composition frames) overrides every 15th frame.
set -eo pipefail
cd "$(dirname "$0")/.."
ACT=${ACT:-coldopen}; VER=${VER:-v1}; MODE=${MODE:-draft}
CONC=${SLURM_CPUS_PER_TASK:-8}
SCR=/data/gpfs/projects/punim0406/std/cart/f01_anim_$ACT
OUT=../renders/f01/anim
ENTRY=src/films/F01/acts/coldopen/entry.tsx
mkdir -p "$SCR" "$OUT"
case "$ACT" in coldopen) COMP=F01ColdOpen;; payoff) COMP=F01Payoff;; esac
grab() { # grab <video> <dir>
  rm -rf "$2"; mkdir -p "$2"
  for n in ${GRABS:-$(seq 0 ${STEP:-15} 1149)}; do echo "$n"; done | xargs -P "$CONC" -I{} bash -c \
    'n={}; npx remotion ffmpeg -hide_banner -nostats -loglevel error -y -ss "$(python3 -c "print(($n + 0.5) / 30)")" -i "$0" -frames:v 1 -vf scale=960:-1 -q:v 3 "$1/f$(printf %04d "$n").jpg" 2>/dev/null || true' "$1" "$2"
  ls "$2" | wc -l
}
case "$MODE" in
tsc) npx tsc --noEmit ;;
draft)
  npx remotion render "$ENTRY" "$COMP" "$SCR/draft.mp4" --codec=h264 --crf=26 --scale=0.5 --concurrency="$CONC" --log=error ${RANGE:+--frames=$RANGE}
  grab "$SCR/draft.mp4" "$SCR/draft" ;;
regrab) grab "${SRC:-$SCR/draft.mp4}" "$SCR/draft" ;;
final)
  F="$OUT/$ACT-$VER.mp4"
  npx remotion render "$ENTRY" "$COMP" "$F" --codec=h264 --crf=18 --image-format=jpeg --jpeg-quality=95 \
    --audio-codec=aac --audio-bitrate=192k --concurrency="$CONC" --log=error
  ls -la "$F"
  grab "$F" "$SCR/qa" ;;
esac
