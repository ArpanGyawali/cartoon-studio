#!/bin/bash
# Case #002 v2 voices: render all takes (GPU), finalize (post + ASR pick + word timings), Rhubarb for Mr. Sure / Proof.
#SBATCH --job-name=cv-ep002-v2
#SBATCH --account=punim0401
#SBATCH --partition=gpu-a100,gpu-a100-short
#SBATCH --gres=gpu:1
#SBATCH --cpus-per-task=8
#SBATCH --mem=32G
#SBATCH --time=01:00:00
#SBATCH --output=/data/gpfs/projects/punim0406/cartoon_voice/logs/ep002_v2_%j.out
set -eo pipefail
module load GCCcore/11.3.0 SoX/14.4.2
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
EPV=$REPO/episodes/002-brown-mms/voice
PUB=$REPO/remotion/public/episodes/002
source $REPO/voice/env.sh
export OMP_NUM_THREADS=${SLURM_CPUS_PER_TASK:-8}
echo "job ${SLURM_JOB_ID:-local} on $(hostname) at $(date -Is)"
$PY $EPV/voice_v2.py jobs
$PY $REPO/voice/tts.py jobs $CV/ep002/v2_raw/jobs.jsonl
$PY $EPV/voice_v2.py finalize
# crew laughs (Turbo [laugh] tags): trim, vary pitch per "student", -6 dBFS peak; keep the take nearest 1.3 s
$PY $REPO/voice/tts.py jobs $CV/ep002/v2_raw/laughs.jsonl
mkdir -p $EPV/v2/laughs
SHIFTS=(0 300 -100 450)
for k in 1 2 3 4; do
  best=""; bd=99
  for f in $CV/ep002/v2_raw/L${k}_*.wav; do
    o=$EPV/v2/laughs/$(basename $f)
    sox $f -r 48000 -b 24 $o silence 1 0.02 -45d reverse silence 1 0.02 -45d reverse pitch ${SHIFTS[$((k-1))]} highpass 120 gain -n -6
    d=$(soxi -D $o); dd=$(python3 -c "print(abs($d-1.3))")
    if python3 -c "import sys; sys.exit(0 if $dd < $bd and 0.4 < $d < 3.0 else 1)"; then best=$o; bd=$dd; fi
  done
  [ -n "$best" ] && cp $best $PUB/sfx/crew_laugh_$k.wav && echo "crew_laugh_$k <- $(basename $best) $(soxi -D $best) s"
done
mkdir -p $PUB/lipsync_v2
D=$(mktemp -d)
$PY - "$D" "$PUB/voice_v2/manifest.json" <<'PY'
import json, sys, pathlib
for l in json.load(open(sys.argv[2]))["lines"]:
    if l["speaker"] in ("mr_sure", "proof"):
        pathlib.Path(sys.argv[1], l["id"] + ".txt").write_text(l["text"] + "\n")
PY
for t in $D/*.txt; do
  L=$(basename $t .txt)
  LIPSYNC_IN_JOB=1 bash $REPO/scripts/lipsync.sh $PUB/voice_v2/$L.wav $PUB/lipsync_v2/$L.json $t
done
ls -la $PUB/voice_v2 $PUB/lipsync_v2
echo "done at $(date -Is)"
