#!/bin/bash
# D + 1.1x, processed four ways, to find the source of the "noisy/disturbed" sound (2026-11-17).
#   R   raw Chatterbox D take, no processing (is the noise in the voice itself?)
#   E1  current chain: librosa phase-vocoder stretch 1.1x + phase-vocoder pitch -1.5 st (what C/D used)
#   E2  SoX WSOLA: tempo -s 1.1, pitch -150 cents
#   E3  FFmpeg rubberband: tempo 1.1, pitch -1.5 st, formants preserved
#   E4  SoX tempo -s 1.1 only, no pitch shift
# Out: v3test/out/E/{R,E1,E2,E3,E4}_<seed>.wav and compare_R_E1_E2_E3_E4.wav (seed 101), all 48 kHz, peak -3 dBFS.
#SBATCH --job-name=cv-v3test-e
#SBATCH --account=punim0401
#SBATCH --partition=sapphire
#SBATCH --cpus-per-task=4
#SBATCH --mem=8G
#SBATCH --time=00:20:00
#SBATCH --output=/data/gpfs/projects/punim0406/cartoon_voice/logs/v3test_e_%j.out
set -eo pipefail  # no -u: Lmod scripts reference unset variables
module load GCCcore/11.3.0 SoX/14.4.2
ffx() { ( module load GCCcore/13.3.0 FFmpeg/7.1.1 && ffmpeg "$@" ); }
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
T=$REPO/episodes/002-brown-mms/voice/v3test
RAW=/data/gpfs/projects/punim0406/cartoon_voice/ep002/v3test_raw
O=$T/out/E; mkdir -p $O; W=$(mktemp -d)
ffx -hide_banner -filters 2>/dev/null | grep -q rubberband && RB=1 || RB=0
echo "rubberband filter available: $RB"
for sd in 101 202; do
  sox $RAW/D_${sd}_0.wav -p pad 0 0.15 | sox - $RAW/D_${sd}_1.wav $W/raw_$sd.wav
  sox $W/raw_$sd.wav -r 48000 -b 24 $O/R_$sd.wav gain -n -3
  sox $W/raw_$sd.wav -r 48000 -b 24 $O/E2_$sd.wav tempo -s 1.1 pitch -150 gain -n -3
  sox $W/raw_$sd.wav -r 48000 -b 24 $O/E4_$sd.wav tempo -s 1.1 gain -n -3
  if [ $RB = 1 ]; then
    ffx -hide_banner -loglevel error -y -i $W/raw_$sd.wav \
      -af "rubberband=tempo=1.1:pitch=0.917:formant=preserved:transients=smooth:window=standard" \
      -ar 48000 -c:a pcm_s24le $W/e3_$sd.wav && sox $W/e3_$sd.wav $O/E3_$sd.wav gain -n -3
  fi
done
source $REPO/voice/env.sh
$PY - <<PY
import sys, numpy as np, soundfile as sf, librosa
sys.path.insert(0, "$T/.."); import voice_pipeline as vp
for sd in (101, 202):
    y, sr = sf.read("$W/raw_%d.wav" % sd, dtype="float32")
    y = vp.pitch_shift(librosa.effects.time_stretch(y, rate=1.1), sr, -1.5, 0.5)
    y = librosa.resample(y, orig_sr=sr, target_sr=48000); y = 0.708 * y / np.abs(y).max()
    sf.write("$O/E1_%d.wav" % sd, y, 48000, subtype="PCM_24")
PY
L=""; for v in R E1 E2 E3 E4; do [ -f $O/${v}_101.wav ] && L="$L $O/${v}_101.wav $W/gap.wav"; done
sox -n -r 48000 -b 24 -c 1 $W/gap.wav trim 0 1
sox $L $O/compare_R_E1_E2_E3_E4.wav
for f in $O/*_101.wav; do printf "%s %s s\n" $(basename $f) $(soxi -D $f); done
rm -rf $W; echo done
