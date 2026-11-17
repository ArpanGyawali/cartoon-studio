#!/bin/bash
# Case #003 v2 voices (N03 + P01 only) (GPU), finalize (post + ASR pick + word timings), Rhubarb for Mr. Sure / Proof.
#SBATCH --job-name=cv-ep003-v2
#SBATCH --account=punim0401
#SBATCH --partition=gpu-a100,gpu-a100-short
#SBATCH --gres=gpu:1
#SBATCH --cpus-per-task=8
#SBATCH --mem=32G
#SBATCH --time=01:00:00
#SBATCH --output=/data/gpfs/projects/punim0406/cartoon_voice/logs/ep003_v2_%j.out
set -eo pipefail
module load GCCcore/11.3.0 SoX/14.4.2
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
EPV=$REPO/episodes/003-wadsworth-sheep/voice
PUB=$REPO/remotion/public/episodes/003
source $REPO/voice/env.sh
export OMP_NUM_THREADS=${SLURM_CPUS_PER_TASK:-8}
echo "job ${SLURM_JOB_ID:-local} on $(hostname) at $(date -Is)"
$PY $EPV/voice_v2.py jobs
$PY $REPO/voice/tts.py jobs $CV/ep003/v2_raw/jobs.jsonl
$PY $EPV/voice_v2.py finalize
mkdir -p $PUB/lipsync_v2
cp $PUB/lipsync_v1/*.json $PUB/lipsync_v2/
D=$(mktemp -d)
$PY - "$D" "$PUB/voice_v2/manifest.json" <<'PY'
import json, sys, pathlib
for l in json.load(open(sys.argv[2]))["lines"]:
    if l["id"] == "P01":
        pathlib.Path(sys.argv[1], l["id"] + ".txt").write_text(l["text"] + "\n")
PY
for t in $D/*.txt; do
  L=$(basename $t .txt)
  LIPSYNC_IN_JOB=1 bash $REPO/scripts/lipsync.sh $PUB/voice_v2/$L.wav $PUB/lipsync_v2/$L.json $t
done
ls -la $PUB/voice_v2 $PUB/lipsync_v2
echo "done at $(date -Is)"
