#!/usr/bin/env bash
# Render Case #002 v2 (script-v2.md): voices, SFX and mix are inside the composition.
# Run through Slurm, from remotion/:
#   scripts/slurm.sh --cpus 32 --mem 64G --time 01:30:00 -- bash scripts/render-case002v2.sh [cues|tsc|frames|stills|video|all]
#   FRAMES="10 200 ..." ... render-case002v2.sh frames  -> review stills renders/case002/review_v2/fNNNN.png
# cues:   re-export src/episodes/E002/cues.json from reel/timing.ts (always runs first).
# tsc:    type-check the project.
# stills: one still 10 frames into each beat and one mid-beat (renders/case002/stills_$VER/), safe-zone
#         overlays at SAFEFRAMES, and the contact sheet.
# video:  raw MP4, then the Case #001 master: true-peak limiter (scripts/limit_audio.py) and LINEAR
#         two-pass loudnorm to -14 LUFS / <= -1 dBTP -> renders/case002/case002-$VER-draft.mp4 (VER defaults to v2.2).
set -euo pipefail
cd "$(dirname "$0")/.."
WHAT=${1:-all}
OUT=../renders/case002
VER=${VER:-v2.2}   # output tag: case002-$VER-draft.mp4, stills_$VER/
ST="$OUT/stills_$VER"
mkdir -p "$ST" "$OUT/review_$VER"
bash scripts/export_cues_case002.sh
[[ "$WHAT" == cues ]] && exit 0
if [[ "$WHAT" == tsc ]]; then npx tsc --noEmit && echo "tsc OK"; exit 0; fi
BUILD=build-case002v2
rm -rf "$BUILD"
trap 'rm -rf "$BUILD"' EXIT
npx remotion bundle --out-dir="$BUILD" >/dev/null
if [[ "$WHAT" == frames ]]; then
  for f in $FRAMES; do npx remotion still "$BUILD" Case002 "$OUT/review_$VER/f$(printf %04d "$f").png" --frame="$f" --scale="${SCALE:-0.5}" --log=error; done
fi
if [[ "$WHAT" == stills || "$WHAT" == all ]]; then
  rm -f "$ST"/*.png
  python3 - <<'PY' > "$ST/frames.txt"
import json
t = json.load(open("src/episodes/E002/cues.json"))
for b in t["beats"]:
    n = b["to"] - b["from"]
    print(b["id"], "a", min(b["to"] - 1, b["from"] + 10))
    print(b["id"], "m", b["from"] + int(n * 0.6))
PY
  while read -r id tag f; do
    npx remotion still "$BUILD" Case002 "$ST/$id-$tag-f$(printf %04d "$f").png" --frame="$f" --scale="${SCALE:-0.5}" --log=error
  done < "$ST/frames.txt"
  for f in ${SAFEFRAMES:-}; do
    npx remotion still "$BUILD" Case002 "$ST/safezone-f$(printf %04d "$f").png" --frame="$f" --scale=0.5 --props='{"showSafeZone":true}' --log=error
  done
  python3 scripts/contact_sheet_case002.py --reel "stills_$VER"
fi
if [[ "$WHAT" == video || "$WHAT" == all ]]; then
  RAW=$OUT/case002-$VER-raw.mp4
  npx remotion render "$BUILD" Case002 "$RAW" --codec=h264 --crf=18 --audio-codec=aac --audio-bitrate=320k \
    --concurrency="${SLURM_CPUS_PER_TASK:-8}" --log=error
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
    -c:v copy -c:a aac -b:a 256k -ar 48000 -movflags +faststart "$OUT/case002-$VER-draft.mp4" 2> "$OUT/loudnorm-$VER-pass2.txt"
  echo "pass2 normalization_type: $(field "$OUT/loudnorm-$VER-pass2.txt" normalization_type)"
  rm -f "$OUT/mix-$VER-raw.wav" "$OUT/mix-$VER-limited.wav"
  npx remotion ffmpeg -hide_banner -nostats -i "$OUT/case002-$VER-draft.mp4" -vn -af "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json" -f null - 2> "$OUT/loudness-$VER-final.txt" || true
  grep -E '"input_(i|tp|lra)"' "$OUT/loudness-$VER-final.txt"
  # the punchline hold must be silent (< -50 dB): measure it on the master
  read -r HA HB < <(python3 -c "import json;t=json.load(open('src/episodes/E002/cues.json'));print(t['hold']['from']/t['fps']+0.05, (t['hold']['to']-t['hold']['from'])/t['fps']-0.1)")
  npx remotion ffmpeg -hide_banner -nostats -y -ss "$HA" -t "$HB" -i "$OUT/case002-$VER-draft.mp4" -vn -ac 1 -ar 48000 -c:a pcm_s16le "$OUT/hold.wav" >/dev/null 2>&1
  python3 -c "import numpy as np;from scipy.io import wavfile;sr,x=wavfile.read('$OUT/hold.wav');x=x/32768.0;print('punchline hold peak dBFS',round(20*np.log10(np.abs(x).max()+1e-9),1))"
  rm -f "$OUT/hold.wav"
fi
ls -la "$OUT"
