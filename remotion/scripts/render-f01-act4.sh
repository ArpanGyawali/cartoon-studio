#!/usr/bin/env bash
# F01 Act 4 (rows 59-68b). Run THROUGH SLURM from remotion/:
#   MODE=draft|final|grab VER=v1 scripts/slurm.sh --cpus 16 --mem 32G --time 00:50:00 -- bash scripts/render-f01-act4.sh
set -eo pipefail
cd "$(dirname "$0")/.."
VER=${VER:-v1}; MODE=${MODE:-final}; CONC=${SLURM_CPUS_PER_TASK:-8}
SCR=/data/gpfs/projects/punim0406/std/cart/f01_anim_act4; OUT=../renders/f01/anim
mkdir -p "$SCR" "$OUT"
FF="npx remotion ffmpeg -hide_banner -nostats -loglevel error"
N=3400
grab() { rm -rf "$2"; mkdir -p "$2"; for n in ${GRABS:-$(seq 5 ${STEP:-15} $((N-1)))}; do echo "$n"; done | xargs -P "$CONC" -I{} bash -c 'n={}; '"$FF"' -y -ss $(python3 -c "print(($n+0.5)/30)") -i '"$1"' -frames:v 1 -vf scale=640:-1 -q:v 3 '"$2"'/f$(printf %04d $n).jpg'; }
case "$MODE" in
check) npx tsc --noEmit | grep -E "Act4|act4" || echo "act4 typecheck clean" ;;
draft) npx remotion render src/films/F01/acts/act4/entry.tsx F01Act4 "$SCR/draft.mp4" --codec=h264 --crf=26 --scale=0.5 --concurrency="$CONC" --log=error ${RANGE:+--frames=$RANGE}; [ -n "$RANGE" ] || grab "$SCR/draft.mp4" "$SCR/draft" ;;
stills) rm -rf "$SCR/stills"; mkdir -p "$SCR/stills"; npx remotion bundle src/films/F01/acts/act4/entry.tsx --out-dir "$SCR/bundle" --log=error >/dev/null
  echo $STILLS | tr ' ' '\n' | xargs -P 6 -I{} npx remotion still "$SCR/bundle" F01Act4 "$SCR/stills/f{}.jpg" --frame={} --image-format=jpeg --scale=0.5 --log=error; rm -rf "$SCR/bundle" ;;
final) F="$OUT/act4-$VER.mp4"; npx remotion render src/films/F01/acts/act4/entry.tsx F01Act4 "$F" --codec=h264 --crf=18 --image-format=jpeg --jpeg-quality=95 --audio-codec=aac --audio-bitrate=192k --concurrency="$CONC" --log=error; ls -la "$F"; grab "$F" "$SCR/qa" ;;
esac
