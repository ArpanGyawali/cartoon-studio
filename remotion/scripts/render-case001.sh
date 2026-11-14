#!/usr/bin/env bash
# Render Case #001: stills at every beat start (+ review frames), 3 safe-zone stills, the MP4,
# then a two-pass loudnorm to -14 LUFS / true peak <= -1 dBTP with Remotion's bundled ffmpeg.
# Run through Slurm:  scripts/slurm.sh --time 00:50:00 -- bash scripts/render-case001.sh [stills|video|all]
set -euo pipefail
cd "$(dirname "$0")/.."
WHAT=${1:-all}
OUT=../renders/case001
STILLS=$OUT/stills
mkdir -p "$STILLS"
npx remotion bundle --out-dir=build >/dev/null

if [[ "$WHAT" == stills || "$WHAT" == all ]]; then
  # beat starts (timing.ts BEATS) + review frames
  for f in 0 93 159 202 236 332 436 522 604 658 694 726 15 64 96 120 180 252 290 340 400 470 560 596 600 640 672 704 748 772 780 787; do
    npx remotion still build Case001 "$STILLS/f$(printf %03d "$f").png" --frame="$f" --log=error
  done
  for f in 0 340 560; do
    npx remotion still build Case001 "$STILLS/safezone-f$(printf %03d "$f").png" --frame="$f" --props='{"showSafeZone":true}' --log=error
  done
fi

if [[ "$WHAT" == video || "$WHAT" == all ]]; then
  RAW=$OUT/case001-raw.mp4
  npx remotion render build Case001 "$RAW" --codec=h264 --crf=18 --audio-codec=aac --audio-bitrate=320k \
    --concurrency="${SLURM_CPUS_PER_TASK:-4}" --log=error
  # Loudness, LINEAR only (no dynamic compression):
  #  1. measure the raw mix, 2. trim transient peaks with a true-peak limiter (scripts/limit_audio.py,
  #  ffmpeg here has no alimiter) so one linear gain fits under the ceiling, 3. two-pass loudnorm with
  #  linear=true and the measured values, 4. verify normalization_type == linear.
  # (Remotion's ffmpeg has loudnorm/volume/atrim/silencedetect but no EQ, so no EQ on the mix.)
  measure() { npx remotion ffmpeg -hide_banner -nostats -i "$1" -vn -af "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json" -f null - 2> "$2" || true; }
  field() { python3 -c "import json,sys;t=open(sys.argv[1]).read();j=json.loads(t[t.rindex('{'):t.rindex('}')+1]);print(j[sys.argv[2]])" "$1" "$2"; }
  npx remotion ffmpeg -hide_banner -nostats -y -i "$RAW" -vn -c:a pcm_s16le -ar 48000 "$OUT/mix-raw.wav" 2>/dev/null
  measure "$OUT/mix-raw.wav" "$OUT/loudnorm-pass0-raw.txt"
  I0=$(field "$OUT/loudnorm-pass0-raw.txt" input_i); TP0=$(field "$OUT/loudnorm-pass0-raw.txt" input_tp)
  CEIL=$(python3 -c "print(round(-2.0 - (-14 - $I0), 2))")
  echo "raw mix: I=$I0 LUFS TP=$TP0 dBTP -> first limiter ceiling $CEIL dBTP"
  # iterate: limiting lowers the integrated loudness a little, so re-measure and lower the ceiling
  # until the linear gain (-14 - I) keeps the true peak at or below -1.7 dBTP (0.2 dB under loudnorm's -1.5)
  for it in 1 2 3 4; do
    python3 scripts/limit_audio.py "$OUT/mix-raw.wav" "$OUT/mix-limited.wav" --ceiling "$CEIL"
    measure "$OUT/mix-limited.wav" "$OUT/loudnorm-pass1.txt"
    MI=$(field "$OUT/loudnorm-pass1.txt" input_i); MTP=$(field "$OUT/loudnorm-pass1.txt" input_tp)
    OVER=$(python3 -c "print(round($MTP + (-14 - $MI) - (-1.7), 2))")
    echo "  iteration $it: ceiling $CEIL -> I=$MI TP=$MTP; projected TP after gain overshoot $OVER dB"
    if python3 -c "import sys; sys.exit(0 if $OVER <= 0 else 1)"; then break; fi
    CEIL=$(python3 -c "print(round($CEIL - $OVER - 0.05, 2))")
  done
  MLRA=$(field "$OUT/loudnorm-pass1.txt" input_lra); MTH=$(field "$OUT/loudnorm-pass1.txt" input_thresh)
  OFF=$(field "$OUT/loudnorm-pass1.txt" target_offset)
  echo "pass1 (limited): I=$MI TP=$MTP LRA=$MLRA thresh=$MTH offset=$OFF"
  npx remotion ffmpeg -hide_banner -nostats -y -i "$RAW" -i "$OUT/mix-limited.wav" -map 0:v -map 1:a \
    -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$MI:measured_TP=$MTP:measured_LRA=$MLRA:measured_thresh=$MTH:offset=$OFF:linear=true:print_format=json" \
    -c:v copy -c:a aac -b:a 256k -ar 48000 -movflags +faststart "$OUT/case001.mp4" 2> "$OUT/loudnorm-pass2.txt"
  echo "pass2 normalization_type: $(field "$OUT/loudnorm-pass2.txt" normalization_type)"
  rm -f "$OUT/mix-raw.wav"
  # independent measurement of the delivered file (loudnorm analysis pass: integrated LUFS + true peak)
  npx remotion ffmpeg -hide_banner -nostats -i "$OUT/case001.mp4" -vn -af "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json" -f null - 2> "$OUT/loudness-final.txt" || true
  grep -E '"input_(i|tp|lra)"' "$OUT/loudness-final.txt"
  npx remotion ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,sample_rate,channels:format=duration -of compact "$OUT/case001.mp4"
fi
ls -la "$OUT"
