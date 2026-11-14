#!/bin/bash
# Score audition takes (ASR + pacing + pitch), pick finalists, build reels. CPU only.
#   sbatch [--dependency=afterok:<render job>] voice/audition/score.sh [--rescore]
#SBATCH --job-name=cv-score
#SBATCH --account=punim0401
#SBATCH --partition=sapphire
#SBATCH --cpus-per-task=8
#SBATCH --mem=16G
#SBATCH --time=01:00:00
#SBATCH --output=/data/gpfs/projects/punim0406/cartoon_voice/logs/score_%j.out
set -euo pipefail
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
source $REPO/voice/env.sh
echo "job ${SLURM_JOB_ID:-local} on $(hostname) at $(date -Is)"
start=$(date +%s)
$PY $REPO/voice/audition/score.py "$@"
echo "wall time: $(( $(date +%s) - start )) s"
