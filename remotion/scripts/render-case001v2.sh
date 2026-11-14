#!/usr/bin/env bash
# Render Case #001 v2. Run through Slurm:
#   scripts/slurm.sh --cpus 32 --mem 64G --time 02:00:00 -- bash scripts/render-case001v2.sh [stills|frames|video|all]
#   FRAMES="10 200 ..." bash scripts/render-case001v2.sh frames   -> review stills renders/case001v2/review/fNNNN.png
# stills: one still at each scene start (+12 frames, so transitions have landed) into renders/case001v2/stills/.
# video: MP4 + LINEAR two-pass loudnorm to -14 LUFS / <= -1 dBTP (same method as v1, scripts/limit_audio.py).
set -euo pipefail
cd "$(dirname "$0")/.."
WHAT=${1:-all}
OUT=../renders/case001v2
mkdir -p "$OUT/stills" "$OUT/review"
bash scripts/export_timing_v2.sh >/dev/null
npx remotion bundle --out-dir=build-v2 >/dev/null
if [[ "$WHAT" == frames ]]; then
  for f in $FRAMES; do npx remotion still build-v2 Case001v2 "$OUT/review/f$(printf %04d "$f").png" --frame="$f" --log=error; done
fi
if [[ "$WHAT" == stills || "$WHAT" == all ]]; then
  python3 - <<'PY' > "$OUT/stills/frames.txt"
import json; t=json.load(open("../renders/case001v2/timing.json"))
for s in t["scenes"]: print(s["n"], min(s["to"]-1, s["from"]+12))
PY
  while read -r n f; do
    npx remotion still build-v2 Case001v2 "$OUT/stills/scene-$(printf %02d "$n")-f$(printf %04d "$f").png" --frame="$f" --log=error
  done < "$OUT/stills/frames.txt"
  for f in ${SAFEFRAMES:-}; do
    npx remotion still build-v2 Case001v2 "$OUT/stills/safezone-f$(printf %04d "$f").png" --frame="$f" --props='{"showSafeZone":true}' --log=error
  done
fi
if [[ "$WHAT" == video || "$WHAT" == all ]]; then
  RAW=$OUT/case001v2-raw.mp4
  npx remotion render build-v2 Case001v2 "$RAW" --codec=h264 --crf=18 --audio-codec=aac --audio-bitrate=320k \
    --concurrency="${SLURM_CPUS_PER_TASK:-8}" --log=error
  measure() { npx remotion ffmpeg -hide_banner -nostats -i "$1" -vn -af "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json" -f null - 2> "$2" || true; }
  field() { python3 -c "import json,sys;t=open(sys.argv[1]).read();j=json.loads(t[t.rindex('{'):t.rindex('}')+1]);print(j[sys.argv[2]])" "$1" "$2"; }
  npx remotion ffmpeg -hide_banner -nostats -y -i "$RAW" -vn -c:a pcm_s16le -ar 48000 "$OUT/mix-raw.wav" 2>/dev/null
  measure "$OUT/mix-raw.wav" "$OUT/loudnorm-pass0-raw.txt"
  I0=$(field "$OUT/loudnorm-pass0-raw.txt" input_i); TP0=$(field "$OUT/loudnorm-pass0-raw.txt" input_tp)
  CEIL=$(python3 -c "print(round(-2.0 - (-14 - $I0), 2))")
  echo "raw mix: I=$I0 LUFS TP=$TP0 dBTP -> first limiter ceiling $CEIL dBTP"
  for it in 1 2 3 4; do
    python3 scripts/limit_audio.py "$OUT/mix-raw.wav" "$OUT/mix-limited.wav" --ceiling "$CEIL"
    measure "$OUT/mix-limited.wav" "$OUT/loudnorm-pass1.txt"
    MI=$(field "$OUT/loudnorm-pass1.txt" input_i); MTP=$(field "$OUT/loudnorm-pass1.txt" input_tp)
    OVER=$(python3 -c "print(round($MTP + (-14 - $MI) - (-1.7), 2))")
    echo "  iteration $it: ceiling $CEIL -> I=$MI TP=$MTP; projected overshoot $OVER dB"
    if python3 -c "import sys; sys.exit(0 if $OVER <= 0 else 1)"; then break; fi
    CEIL=$(python3 -c "print(round($CEIL - $OVER - 0.05, 2))")
  done
  MLRA=$(field "$OUT/loudnorm-pass1.txt" input_lra); MTH=$(field "$OUT/loudnorm-pass1.txt" input_thresh)
  OFF=$(field "$OUT/loudnorm-pass1.txt" target_offset)
  npx remotion ffmpeg -hide_banner -nostats -y -i "$RAW" -i "$OUT/mix-limited.wav" -map 0:v -map 1:a \
    -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$MI:measured_TP=$MTP:measured_LRA=$MLRA:measured_thresh=$MTH:offset=$OFF:linear=true:print_format=json" \
    -c:v copy -c:a aac -b:a 256k -ar 48000 -movflags +faststart "$OUT/case001v2.mp4" 2> "$OUT/loudnorm-pass2.txt"
  echo "pass2 normalization_type: $(field "$OUT/loudnorm-pass2.txt" normalization_type)"
  rm -f "$OUT/mix-raw.wav"
  npx remotion ffmpeg -hide_banner -nostats -i "$OUT/case001v2.mp4" -vn -af "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json" -f null - 2> "$OUT/loudness-final.txt" || true
  grep -E '"input_(i|tp|lra)"' "$OUT/loudness-final.txt"
fi
ls -la "$OUT"
