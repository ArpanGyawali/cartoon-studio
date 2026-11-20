#!/bin/bash
# Sketch #006 voices, one Slurm job per step (see voice_006.py). Usage:
#   sbatch -p sapphire ... run_006.sh refs                                          (CPU)
#   sbatch -p gpu-a100,gpu-a100-short --gres=gpu:1 --mem=24G -t 1:00:00 run_006.sh render   (GPU)
#   sbatch -p sapphire ... run_006.sh score                                         (CPU)
#   sbatch -p sapphire ... run_006.sh finalize [picks.json]                         (CPU; masters + Rhubarb)
#SBATCH --job-name=cv-ep006
#SBATCH --account=punim0401
#SBATCH --cpus-per-task=8
#SBATCH --mem=16G
#SBATCH --time=01:00:00
#SBATCH --output=/data/gpfs/projects/punim0406/cartoon_voice/logs/ep006_%x_%j.out
set -euo pipefail
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
source $REPO/voice/env.sh
echo "job ${SLURM_JOB_ID:-local} step $1 on $(hostname) at $(date -Is)"
nvidia-smi --query-gpu=name --format=csv,noheader 2>/dev/null || true
start=$(date +%s)
$PY $REPO/episodes/006-cant-wait/voice/voice_006.py "$@"
echo "wall time: $(( $(date +%s) - start )) s"
