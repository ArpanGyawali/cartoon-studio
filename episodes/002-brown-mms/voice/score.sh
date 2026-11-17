#!/bin/bash
# Case #002 scoring (CPU): faster-whisper medium.en + acoustic features -> $CV/ep002/scores.json
#SBATCH --job-name=cv-ep002-score
#SBATCH --account=punim0401
#SBATCH --partition=sapphire
#SBATCH --cpus-per-task=16
#SBATCH --mem=32G
#SBATCH --time=00:45:00
#SBATCH --output=/data/gpfs/projects/punim0406/cartoon_voice/logs/ep002_score_%j.out
set -euo pipefail
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
source $REPO/voice/env.sh
export OMP_NUM_THREADS=${SLURM_CPUS_PER_TASK:-4}
$PY $REPO/episodes/002-brown-mms/voice/voice_pipeline.py score "$@"
