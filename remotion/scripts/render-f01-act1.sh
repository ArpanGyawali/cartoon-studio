#!/usr/bin/env bash
# F01 Act 1 (rows 10-26b). Run THROUGH SLURM from remotion/ (variables inside the job command):
#   scripts/slurm.sh --cpus 16 --mem 32G --time 00:40:00 -- 'MODE=stills FRAMES="0 100" bash scripts/render-f01-act1.sh'
# MODE=tsc | stills (FRAMES = composition frames; half-size jpgs to $SCR/stills) | draft (crf 26 + grabs) | final (crf 18 + grabs)
set -eo pipefail
cd "$(dirname "$0")/.."
VER=${VER:-v1}
MODE=${MODE:-stills}
CONC=${SLURM_CPUS_PER_TASK:-8}
SCR=/data/gpfs/projects/punim0406/std/cart/f01_anim_act1
OUT=../renders/f01/anim
mkdir -p "$SCR" "$OUT"
FF="npx remotion ffmpeg -hide_banner -nostats -loglevel error"
export TMPDIR=${TMPDIR:-/tmp}
grab() { # grab <video> <dir>: GRABS frames, or every STEP frames
  rm -rf "$2"; mkdir -p "$2"
  local list=${GRABS:-$(seq 0 "${STEP:-20}" 3800)}
  echo "$list" | tr ' ' '\n' | xargs -P 8 -I{} bash -c "$FF -y -ss \$(python3 -c 'print(({} + 0.5) / 30)') -i '$1' -frames:v 1 -vf scale=640:-1 -q:v 3 '$2'/f\$(printf %04d {}).jpg"
  ls "$2" | wc -l
}
case "$MODE" in
tsc) npx tsc --noEmit ;;
bundle) rm -rf "$SCR/bundle"; npx remotion bundle src/index.ts --out-dir="$SCR/bundle" --log=error ;;
stills)
  rm -rf "$SCR/seq"; mkdir -p "$SCR/stills"
  npx remotion bundle src/index.ts --out-dir="$SCR/bundle" --log=error
  echo "$FRAMES" | tr ' ' '\n' | xargs -P 6 -I{} npx remotion still "$SCR/bundle" F01Act1 "$SCR/stills/f{}.jpg" --frame={} --scale=0.5 --image-format=jpeg --log=error ;;
draft)
  npx remotion render src/index.ts F01Act1 "$SCR/draft.mp4" --codec=h264 --crf=26 --scale=0.5 --concurrency="$CONC" --log=error
  grab "$SCR/draft.mp4" "$SCR/draft" ;;
regrab) grab "$SCR/draft.mp4" "$SCR/draft" ;;
final)
  F="$OUT/act1-$VER.mp4"
  npx remotion render src/index.ts F01Act1 "$F" --codec=h264 --crf=18 --image-format=jpeg --jpeg-quality=95 --audio-codec=aac --audio-bitrate=192k --concurrency="$CONC" --log=error
  ls -la "$F"; npx remotion ffprobe -v error -show_entries format=duration "$F"
  grab "$F" "$SCR/qa" ;;
esac
