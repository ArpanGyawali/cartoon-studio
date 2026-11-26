#!/bin/bash
# Sketch #008 voices. GPU: sbatch -p gpu-a100,gpu-a100-short --gres=gpu:1 run_008.sh refs render
#                     CPU: sbatch -p sapphire run_008.sh pick beats finalize
#SBATCH --job-name=cv-ep008
#SBATCH --account=punim0401
#SBATCH --cpus-per-task=8
#SBATCH --mem=24G
#SBATCH --time=01:30:00
#SBATCH --output=/data/gpfs/projects/punim0406/cartoon_voice/logs/ep008_%x_%j.out
set -euo pipefail
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
source $REPO/voice/env.sh
export PYTHONPATH=${PYTHONPATH:-}:$REPO/voice:$REPO/episodes/007-mum-interview/voice
echo "job ${SLURM_JOB_ID:-local} steps $* on $(hostname) at $(date -Is)"
for s in "$@"; do echo "== $s"; $PY $REPO/episodes/008-single-friend/voice/voice_008.py $s; done
