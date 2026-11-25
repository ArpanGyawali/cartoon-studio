#!/usr/bin/env bash
# Render the Film F01 rough cut (animatic) to renders/F01-roughcut-$VER.mp4: 1920x1080 30 fps, low quality / fast.
# Run THROUGH SLURM from remotion/ (never on a login node). Parts, so the acts can render as parallel jobs:
#   PART=bundle   VER=v1 scripts/slurm.sh --cpus 4  --mem 8G  --time 00:20:00 -- bash scripts/render-f01-roughcut.sh
#   PART=video ACT=0..5  (one job per act; needs the bundle)   --cpus 32 --mem 64G --time 02:00:00
#   PART=audio    (audio-only render of the whole mix, wav)     --cpus 8  --mem 16G --time 00:40:00
#   PART=assemble (concat acts, compressor + two-pass loudnorm to -14 LUFS / -2 dBTP, mux, QA grabs)
#   PART=cleanup  (delete the scratch once the cut is checked)
# Scratch (bundle, act chunks, raw mix) lives on punim0406 (punim0401 is nearly full); PART=cleanup deletes it.
set -eo pipefail
cd "$(dirname "$0")/.."
VER=${VER:-v1}
OUT=../renders
SCR=/data/gpfs/projects/punim0406/std/cart/f01_roughcut_$VER
BUILD=$SCR/build
mkdir -p "$SCR" "$OUT"
CONC=${SLURM_CPUS_PER_TASK:-8}
TIMING=src/films/F01/roughcut/timing.json
act_range() { python3 -c "import json,sys;d=json.load(open('$TIMING'));a=list(d['acts'].values())[int(sys.argv[1])];print(f'{a[0]}-{a[1]-1}')" "$1"; }
n_acts() { python3 -c "import json;print(len(json.load(open('$TIMING'))['acts']))"; }

case "${PART:?PART=bundle|video|audio|assemble}" in
bundle)
  npx tsc --noEmit && echo "tsc OK"
  rm -rf "$BUILD"
  npx remotion bundle --out-dir="$BUILD" >/dev/null
  echo "bundle OK: $BUILD"
  ;;
video)
  R=$(act_range "${ACT:?ACT=index}")
  echo "act $ACT frames $R"
  npx remotion render "$BUILD" F01RoughCut "$SCR/act$ACT.mp4" --frames="$R" --codec=h264 --crf=28 \
    --image-format=jpeg --jpeg-quality=70 --muted --concurrency="$CONC" --log=error
  ls -la "$SCR/act$ACT.mp4"
  ;;
audio)
  npx remotion render "$BUILD" F01RoughCut "$SCR/mix-raw.wav" --codec=wav --concurrency="$CONC" --log=error
  ls -la "$SCR/mix-raw.wav"
  ;;
assemble)
  # Full ffmpeg (Remotion's bundled one has no mjpeg encoder or compressor): the voice env's imageio-ffmpeg.
  source ../voice/env.sh >/dev/null
  FFX=$($PY -c "import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())")
  FF="$FFX -hide_banner -nostats"
  N=$(n_acts)
  : > "$SCR/list.txt"
  for i in $(seq 0 $((N - 1))); do echo "file '$SCR/act$i.mp4'" >> "$SCR/list.txt"; done
  [ -f "$SCR/video.mp4" ] || $FF -y -f concat -safe 0 -i "$SCR/list.txt" -c copy "$SCR/video.mp4" 2>/dev/null
  field() { python3 -c "import json,sys;t=open(sys.argv[1]).read();j=json.loads(t[t.rindex('{'):t.rindex('}')+1]);print(j[sys.argv[2]])" "$1" "$2"; }
  # Master: the raw mix is speech with ~23 dB crest (voices mastered to -20 dBFS RMS / -3 peak), so a linear gain
  # to -14 LUFS needs ~14 dB of peak limiting. Instead: a gentle speech compressor (4:1 above -28 dB, 3 ms attack, stereo dual-mono as delivered,
  # release), then two-pass loudnorm to -14 LUFS with a -2 dBTP ceiling (AAC adds ~0.5-1 dB of overshoot).
  COMP="highpass=f=50,acompressor=threshold=-28dB:ratio=4:attack=3:release=150:knee=6:makeup=4"
  $FF -y -i "$SCR/mix-raw.wav" -ac 2 -af "$COMP" -c:a pcm_s24le -ar 48000 "$SCR/mix-comp.wav" 2>/dev/null
  $FF -i "$SCR/mix-comp.wav" -af "loudnorm=I=-14:TP=-2:LRA=9:print_format=json" -f null - 2> "$SCR/ln1.txt" || true
  MI=$(field "$SCR/ln1.txt" input_i); MTP=$(field "$SCR/ln1.txt" input_tp); MLRA=$(field "$SCR/ln1.txt" input_lra)
  MTH=$(field "$SCR/ln1.txt" input_thresh); OFF=$(field "$SCR/ln1.txt" target_offset)
  echo "after compressor: I=$MI LUFS TP=$MTP dBTP LRA=$MLRA"
  $FF -y -i "$SCR/mix-comp.wav" -af "loudnorm=I=-14:TP=-2:LRA=9:measured_I=$MI:measured_TP=$MTP:measured_LRA=$MLRA:measured_thresh=$MTH:offset=$OFF:linear=true:print_format=json" \
    -ar 48000 -c:a pcm_s16le "$SCR/mix-master.wav" 2> "$SCR/ln2.txt"
  echo "loudnorm pass 2 mode: $(field "$SCR/ln2.txt" normalization_type)"
  FINAL=$OUT/F01-roughcut-$VER.mp4
  $FF -y -i "$SCR/video.mp4" -i "$SCR/mix-master.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -ar 48000 \
    -shortest -movflags +faststart "$FINAL" 2>/dev/null
  $FF -i "$FINAL" -vn -af "loudnorm=I=-14:TP=-1:LRA=11:print_format=json" -f null - 2> "$OUT/F01-roughcut-$VER-loudness.txt" || true
  echo "final: I=$(field "$OUT/F01-roughcut-$VER-loudness.txt" input_i) LUFS TP=$(field "$OUT/F01-roughcut-$VER-loudness.txt" input_tp) dBTP LRA=$(field "$OUT/F01-roughcut-$VER-loudness.txt" input_lra)"
  cp "$SCR/mix-master.wav" "$OUT/f01/F01-roughcut-$VER-mix.wav"
  # QA frame grabs: one every 5 s + each shot start (+8 frames), half size
  QA=$OUT/f01/roughcut-$VER-qa
  rm -rf "$QA"; mkdir -p "$QA"
  $FF -y -i "$FINAL" -vf "fps=1/5,scale=960:-1" -q:v 4 "$QA/t%03d.jpg" 2>/dev/null
  SEL=$(python3 -c "import json;d=json.load(open('$TIMING'));print('+'.join('eq(n,%d)' % (r['from'] + 8) for r in d['rows']))")
  $FF -y -i "$FINAL" -vf "select='$SEL',scale=960:-1" -vsync 0 -q:v 4 "$QA/row%03d.jpg" 2>/dev/null
  ls "$QA" | wc -l
  ls -la "$FINAL"
  ;;
cleanup)
  rm -rf "$SCR"; echo "scratch removed"
  ;;
esac
