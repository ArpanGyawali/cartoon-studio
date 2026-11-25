#!/usr/bin/env bash
# Render F01 Act 2 (THE HUNT). Run THROUGH SLURM from remotion/:
#   scripts/slurm.sh --cpus 32 --mem 64G --time 00:40:00 -- 'VER=v1 bash scripts/render-f01-act2.sh'
# Variables go inside the job command. Scratch on punim0406; final: ../renders/f01/anim/act2-$VER.mp4 (h264 crf 18, AAC).
set -eo pipefail
cd "$(dirname "$0")/.."
VER=${VER:-v1}
SCR=/data/gpfs/projects/punim0406/std/cart/f01_anim_act2
OUT=../renders/f01/anim
mkdir -p "$SCR" "$OUT"
[ "$(df --output=avail -B1G "$OUT" | tail -1 | tr -d ' ')" -ge 1 ] || { echo "no space on the project volume"; exit 1; }
F="$SCR/act2-$VER.mp4"
npx remotion render src/films/F01/acts/act2/entry.tsx F01Act2 "$F" --codec=h264 --crf="${CRF:-18}" --image-format=jpeg --jpeg-quality=95 \
  --audio-codec=aac --audio-bitrate=192k --concurrency="${SLURM_CPUS_PER_TASK:-8}" --log=error ${EXTRA:-}
if [ -z "${DRAFT:-}" ]; then cp "$F" "$OUT/act2-$VER.mp4" && rm -f "$F" && F="$OUT/act2-$VER.mp4"; fi
ls -la "$F"
npx remotion ffprobe -v error -show_entries stream=codec_name,width,height,nb_frames,duration -of compact "$F"
