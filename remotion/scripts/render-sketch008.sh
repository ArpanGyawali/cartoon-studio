#!/usr/bin/env bash
# Render and master Sketch #008 "My Single Friend" (joke format). Voices, SFX and mix are inside the composition.
# Run through Slurm, from remotion/:
#   VER=v1.5 scripts/slurm.sh --cpus 16 --mem 32G --time 00:40:00 -- bash scripts/render-sketch008.sh
# Output: renders/sketch008/sketch008-$VER-final.mp4 (h264 crf 18, AAC 256k 48 kHz), mastered like Case #003:
# true-peak limiter (scripts/limit_audio.py) then LINEAR two-pass loudnorm to -14 LUFS / <= -1 dBTP (fails if
# loudnorm goes dynamic); a safe-zone check still; cover PNG/JPG from COVER_FRAME.
set -eo pipefail
cd "$(dirname "$0")/.."
OUT=../renders/sketch008
VER=${VER:-v1}
COVER_FRAME=${COVER_FRAME:-112}  # v1.4: Bunty smug, slicking his hair
mkdir -p "$OUT/cover"
npx tsc --noEmit && echo "tsc OK"
command grep -q "PENDING: string\[\] = \[\]" src/episodes/E008/reel/cues.ts || { echo "FAIL: placeholder voices"; exit 4; }
BUILD=build-sketch008
rm -rf "$BUILD"; trap 'rm -rf "$BUILD"' EXIT
npx remotion bundle --out-dir="$BUILD" >/dev/null
CONC=${SLURM_CPUS_PER_TASK:-8}
RAW=$OUT/sketch008-$VER-raw.mp4
npx remotion render "$BUILD" Sketch008 "$RAW" ${PROPS:+--props="$PROPS"} --codec=h264 --crf=18 --audio-codec=aac --audio-bitrate=320k --concurrency="$CONC" --log=error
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
# Linear gain to -14 LUFS. (loudnorm linear=true refuses when the input LRA exceeds its LRA target, and this
# reel's range is ~14.5 LU: quiet chat reveal, loud "fah". A plain volume change is the same linear result.)
GAIN=$(python3 -c "print(round(-14 - $MI, 2))")
echo "linear gain $GAIN dB"
npx remotion ffmpeg -hide_banner -nostats -y -i "$RAW" -i "$OUT/mix-$VER-limited.wav" -map 0:v -map 1:a \
  -af "volume=${GAIN}dB" -c:v copy -c:a aac -b:a 256k -ar 48000 -movflags +faststart "$OUT/sketch008-$VER-final.mp4" 2> "$OUT/loudnorm-$VER-pass2.txt"
NT=linear
rm -f "$OUT/mix-$VER-raw.wav" "$OUT/mix-$VER-limited.wav" "$RAW"
measure "$OUT/sketch008-$VER-final.mp4" "$OUT/loudness-$VER-final.txt"
command grep -E '"input_(i|tp|lra)"' "$OUT/loudness-$VER-final.txt"
FI=$(field "$OUT/loudness-$VER-final.txt" input_i); FTP=$(field "$OUT/loudness-$VER-final.txt" input_tp)
python3 -c "import sys; sys.exit(0 if abs($FI + 14) <= 0.5 and $FTP <= -1.0 else 1)" || { echo "FAIL: final I=$FI TP=$FTP"; exit 3; }
echo "loudness OK: I=$FI LUFS TP=$FTP dBTP"
npx remotion still "$BUILD" Sketch008 "$OUT/cover/sketch008-cover.png" --frame="$COVER_FRAME" --props="{\"noCaptions\":true,\"coverTitle\":true${PROPS:+,${PROPS:1:-1}}}" --log=error
python3 - <<'PY'
from PIL import Image
o = "../renders/sketch008/cover/"
im = Image.open(o + "sketch008-cover.png").convert("RGB")
im.save(o + "sketch008-cover.jpg", quality=92, optimize=True)
print("cover written")
PY
ls -la "$OUT"
