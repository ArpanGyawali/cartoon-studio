#!/usr/bin/env bash
# Render the whole animated film ($FILM, default F01) to ../renders/$FILM-film-$VER.mp4, one act at a time, with fallbacks, unattended.
# Per act: fresh bundle -> safe bundle (made earlier) -> the rough cut's frames for that act. Always Slurm:
#   sbatch via scripts/queue-film.sh  (music and the final master: scripts/film-master.sh)
set -o pipefail
cd "$(dirname "$0")/.."
VER=${VER:-v1}; FILM=${FILM:-F01}; film=${FILM,,}
SCR=/data/gpfs/projects/punim0406/std/cart/${film}_film_$VER
SAFE=/data/gpfs/projects/punim0406/std/cart/${film}_film_safe_bundle
mkdir -p "$SCR"
CONC=${SLURM_CPUS_PER_TASK:-8}
TIMING=src/films/$FILM/roughcut/timing.json
if [ "${PART:-all}" = safe ]; then rm -rf "$SAFE.new"; npx remotion bundle --out-dir="$SAFE.new" >/dev/null && rm -rf "$SAFE" && mv "$SAFE.new" "$SAFE" && echo "safe bundle OK"; exit; fi
FRESH=$SCR/build; rm -rf "$FRESH"
npx remotion bundle --out-dir="$FRESH" >/dev/null && echo "fresh bundle OK" || { echo "fresh bundle FAILED"; FRESH=$SAFE; }
source ../voice/env.sh >/dev/null 2>&1
FF="$($PY -c 'import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())') -hide_banner -nostats -loglevel error"
COMPS=(${FILM}ColdOpen ${FILM}Act1 ${FILM}Act2 ${FILM}Act3 ${FILM}Act4 ${FILM}Payoff)
range() { python3 -I -c "import json,sys;a=list(json.load(open('$TIMING'))['acts'].values())[int(sys.argv[1])];print(a[0],a[1])" "$1"; }
VO="--codec=h264 --crf=18 --image-format=jpeg --jpeg-quality=95 --muted --concurrency=$CONC --log=error"
AO="--codec=wav --concurrency=$CONC --log=error"
: > "$SCR/list.txt"; : > "$SCR/alist.txt"; : > "$SCR/report.txt"
for i in 0 1 2 3 4 5; do
  C=${COMPS[$i]}; read -r A B < <(range $i); SEC=$(python3 -I -c "print(($B-$A)/30)")
  V=$SCR/v$i.mp4; W=$SCR/a$i.wav; SRC=""
  # REUSE=<scratch dir of an earlier run> ONLY="1 3": render only those acts, take the rest from REUSE
  if [ -n "$REUSE" ] && [[ " $ONLY " != *" $i "* ]]; then ln -sf "$REUSE/v$i.mp4" "$V"; ln -sf "$REUSE/a$i.wav" "$W"; SRC="reused $REUSE"; else rm -f "$V" "$W"
  for BUILD in "$FRESH" "$SAFE"; do
    [ -d "$BUILD" ] || continue
    if npx remotion render "$BUILD" $C "$V" $VO && npx remotion render "$BUILD" $C "$W" $AO; then SRC="$BUILD"; break; fi
    echo "$C failed from $BUILD"
  done
  fi
  if [ -z "$SRC" ]; then
    SRC="ROUGH CUT fallback"; B2=$FRESH; [ -d "$B2" ] || B2=$SAFE
    npx remotion render "$B2" ${FILM}RoughCut "$V" --frames=$A-$((B-1)) $VO && npx remotion render "$B2" ${FILM}RoughCut "$W" --frames=$A-$((B-1)) $AO || SRC="FAILED"
  fi
  echo "$C frames $A-$B source: $SRC" | tee -a "$SCR/report.txt"
  $FF -y -i "$W" -ac 2 -ar 48000 -af apad -t "$SEC" -c:a pcm_s24le "$SCR/p$i.wav"
  echo "file '$V'" >> "$SCR/list.txt"; echo "file '$SCR/p$i.wav'" >> "$SCR/alist.txt"
done
$FF -y -f concat -safe 0 -i "$SCR/list.txt" -c copy "$SCR/video.mp4"
$FF -y -f concat -safe 0 -i "$SCR/alist.txt" -c copy "$SCR/mix.wav"
$FF -y -i "$SCR/mix.wav" -af "highpass=f=50,acompressor=threshold=-28dB:ratio=4:attack=3:release=150:knee=6:makeup=4,loudnorm=I=-14:TP=-2.5:LRA=9,alimiter=limit=0.76:level=false" -ar 48000 -c:a pcm_s16le "$SCR/master.wav"
F=../renders/$FILM-film-$VER.mp4
$FF -y -i "$SCR/video.mp4" -i "$SCR/master.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart "$F" && cp "$SCR/report.txt" ../renders/$FILM-film-$VER-report.txt
ls -la "$F"
