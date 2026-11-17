#!/usr/bin/env bash
# Render Case #003 (script-v2.1.md, v3 rules): voices, SFX and mix are inside the composition.
# Run through Slurm, from remotion/:
#   scripts/slurm.sh --cpus 32 --mem 64G --time 01:30:00 -- bash scripts/render-case003.sh [cues|tsc|storyboard|stills|video|cover|frames|all]
#   FRAMES="10 200 ..." ... render-case003.sh frames  -> review stills renders/case003/review_$VER/fNNNN.png
# cues:       re-export src/episodes/E003/cues.json from reel/timing.ts (always runs first).
# tsc:        type-check the project.
# storyboard: one PNG per scene (renders/case003/storyboard/scene-NN.png) + case003-storyboard-sheet.png.
# stills:     one still 10 frames into each beat (renders/case003/stills_$VER/), safe-zone overlays at
#             SAFEFRAMES, and the contact sheet case003-$VER-sheet.png.
# video:      raw MP4, then the master: true-peak limiter (scripts/limit_audio.py) and LINEAR two-pass loudnorm
#             to -14 LUFS / <= -1 dBTP -> renders/case003/case003-$VER-draft.mp4 (fails if loudnorm goes dynamic),
#             then the punchline-hold silence check.
# cover:      renders/case003/case003-cover.png (+ jpg, 3:4 crop and 270 px checks in renders/case003/cover/).
# all:        tsc, storyboard, stills, video, cover.
# Scripts that load modules must not use `set -u` (Lmod).
set -eo pipefail
cd "$(dirname "$0")/.."
WHAT=${1:-all}
OUT=../renders/case003
VER=${VER:-v1}
ST="$OUT/stills_$VER"
mkdir -p "$OUT"
bash scripts/export_cues_case003.sh
[[ "$WHAT" == cues ]] && exit 0
if [[ "$WHAT" == tsc || "$WHAT" == all ]]; then npx tsc --noEmit && echo "tsc OK"; fi
[[ "$WHAT" == tsc ]] && exit 0
BUILD=build-case003
rm -rf "$BUILD"
trap 'rm -rf "$BUILD"' EXIT
npx remotion bundle --out-dir="$BUILD" >/dev/null
CONC=${SLURM_CPUS_PER_TASK:-8}
if [[ "$WHAT" == frames ]]; then
  mkdir -p "$OUT/review_$VER"
  for f in $FRAMES; do npx remotion still "$BUILD" Case003 "$OUT/review_$VER/f$(printf %04d "$f").png" --frame="$f" --scale="${SCALE:-0.5}" --log=error; done
fi
if [[ "$WHAT" == storyboard || "$WHAT" == all ]]; then
  SB="$OUT/storyboard"
  mkdir -p "$SB"
  python3 -c "import json;[print(s['id'], s['frame']) for s in json.load(open('src/episodes/E003/cues.json'))['storyboard']]" | while read -r id f; do
    npx remotion still "$BUILD" Case003 "$SB/scene-$id.png" --frame="$f" --log=error
  done
  python3 scripts/contact_sheet_case003.py
fi
if [[ "$WHAT" == stills || "$WHAT" == all ]]; then
  mkdir -p "$ST"
  rm -f "$ST"/*.png
  python3 -c "
import json
t = json.load(open('src/episodes/E003/cues.json'))
for b in t['beats']:
    print(b['id'], 'a', min(b['to'] - 1, b['from'] + 10))
" > "$ST/frames.txt"
  while read -r id tag f; do
    npx remotion still "$BUILD" Case003 "$ST/$id-$tag-f$(printf %04d "$f").png" --frame="$f" --scale="${SCALE:-0.5}" --log=error
  done < "$ST/frames.txt"
  for f in ${SAFEFRAMES:-}; do
    npx remotion still "$BUILD" Case003 "$ST/safezone-f$(printf %04d "$f").png" --frame="$f" --scale=0.5 --props='{"showSafeZone":true}' --log=error
  done
  python3 scripts/contact_sheet_case003.py --reel "stills_$VER" "case003-$VER-sheet.png"
fi
if [[ "$WHAT" == video || "$WHAT" == all ]]; then
  RAW=$OUT/case003-$VER-raw.mp4
  npx remotion render "$BUILD" Case003 "$RAW" --codec=h264 --crf=18 --audio-codec=aac --audio-bitrate=320k --concurrency="$CONC" --log=error
  measure() { npx remotion ffmpeg -hide_banner -nostats -i "$1" -vn -af "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json" -f null - 2> "$2" || true; }
  field() { python3 -c "import json,sys;t=open(sys.argv[1]).read();j=json.loads(t[t.rindex('{'):t.rindex('}')+1]);print(j[sys.argv[2]])" "$1" "$2"; }
  npx remotion ffmpeg -hide_banner -nostats -y -i "$RAW" -vn -c:a pcm_s16le -ar 48000 "$OUT/mix-$VER-raw.wav" 2>/dev/null
  measure "$OUT/mix-$VER-raw.wav" "$OUT/loudnorm-$VER-pass0-raw.txt"
  I0=$(field "$OUT/loudnorm-$VER-pass0-raw.txt" input_i); TP0=$(field "$OUT/loudnorm-$VER-pass0-raw.txt" input_tp)
  CEIL=$(python3 -c "print(round(-2.0 - (-14 - $I0), 2))")
  echo "raw mix: I=$I0 LUFS TP=$TP0 dBTP -> first limiter ceiling $CEIL dBTP"
  for it in 1 2 3 4; do
    python3 scripts/limit_audio.py "$OUT/mix-$VER-raw.wav" "$OUT/mix-$VER-limited.wav" --ceiling "$CEIL"
    measure "$OUT/mix-$VER-limited.wav" "$OUT/loudnorm-$VER-pass1.txt"
    MI=$(field "$OUT/loudnorm-$VER-pass1.txt" input_i); MTP=$(field "$OUT/loudnorm-$VER-pass1.txt" input_tp)
    OVER=$(python3 -c "print(round($MTP + (-14 - $MI) - (-1.7), 2))")
    echo "  iteration $it: ceiling $CEIL -> I=$MI TP=$MTP; projected overshoot $OVER dB"
    if python3 -c "import sys; sys.exit(0 if $OVER <= 0 else 1)"; then break; fi
    CEIL=$(python3 -c "print(round($CEIL - $OVER - 0.05, 2))")
  done
  MLRA=$(field "$OUT/loudnorm-$VER-pass1.txt" input_lra); MTH=$(field "$OUT/loudnorm-$VER-pass1.txt" input_thresh)
  OFF=$(field "$OUT/loudnorm-$VER-pass1.txt" target_offset)
  npx remotion ffmpeg -hide_banner -nostats -y -i "$RAW" -i "$OUT/mix-$VER-limited.wav" -map 0:v -map 1:a \
    -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$MI:measured_TP=$MTP:measured_LRA=$MLRA:measured_thresh=$MTH:offset=$OFF:linear=true:print_format=json" \
    -c:v copy -c:a aac -b:a 256k -ar 48000 -movflags +faststart "$OUT/case003-$VER-draft.mp4" 2> "$OUT/loudnorm-$VER-pass2.txt"
  NT=$(field "$OUT/loudnorm-$VER-pass2.txt" normalization_type)
  echo "pass2 normalization_type: $NT"
  rm -f "$OUT/mix-$VER-raw.wav" "$OUT/mix-$VER-limited.wav" "$RAW"
  npx remotion ffmpeg -hide_banner -nostats -i "$OUT/case003-$VER-draft.mp4" -vn -af "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json" -f null - 2> "$OUT/loudness-$VER-final.txt" || true
  command grep -E '"input_(i|tp|lra)"' "$OUT/loudness-$VER-final.txt"
  read -r HA HB < <(python3 -c "import json;t=json.load(open('src/episodes/E003/cues.json'));print(t['hold']['from']/t['fps']+0.05, (t['hold']['to']-t['hold']['from'])/t['fps']-0.1)")
  npx remotion ffmpeg -hide_banner -nostats -y -ss "$HA" -t "$HB" -i "$OUT/case003-$VER-draft.mp4" -vn -ac 1 -ar 48000 -c:a pcm_s16le "$OUT/hold.wav" >/dev/null 2>&1
  python3 -c "import numpy as np;from scipy.io import wavfile;sr,x=wavfile.read('$OUT/hold.wav');x=x/32768.0;print('punchline hold peak dBFS',round(20*np.log10(np.abs(x).max()+1e-9),1))"
  rm -f "$OUT/hold.wav"
  if [[ "$NT" != linear ]]; then echo "FAIL: loudnorm fell back to $NT"; exit 3; fi
fi
if [[ "$WHAT" == cover || "$WHAT" == all ]]; then
  mkdir -p "$OUT/cover"
  npx remotion still "$BUILD" Case003Cover "$OUT/case003-cover.png" --log=error
  npx remotion still "$BUILD" Case003Cover "$OUT/cover/check-guides.png" --props='{"guides":true}' --log=error
  python3 - <<'PY'
from PIL import Image
o = "../renders/case003/"
im = Image.open(o + "case003-cover.png").convert("RGB")
im.save(o + "cover/case003-cover.jpg", quality=92, optimize=True)
im.crop((0, 240, 1080, 1680)).save(o + "cover/check-crop-3x4.png")
im.resize((270, 480), Image.Resampling.LANCZOS).save(o + "cover/check-thumb-270.png")
print("cover files written")
PY
fi
ls -la "$OUT"
