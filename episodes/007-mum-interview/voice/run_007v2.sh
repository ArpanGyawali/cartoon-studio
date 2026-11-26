#!/bin/bash
# Case #007 voices, one Slurm job per step (see voice_007.py). Usage:
#   sbatch -p sapphire --cpus-per-task=8 --mem=16G -t 1:00:00 run_007.sh reftest   (CPU; downloads the 4 Hindi voice files)
#   sbatch -p sapphire ... run_007.sh refs                                          (CPU)
#   sbatch -p gpu-a100,gpu-a100-short --gres=gpu:1 --mem=24G -t 1:00:00 run_007.sh render   (GPU)
#   sbatch -p sapphire ... run_007.sh score                                         (CPU)
#   sbatch -p sapphire ... run_007.sh finalize [picks.json]                         (CPU; masters + Rhubarb)
#SBATCH --job-name=cv-ep007
#SBATCH --account=punim0401
#SBATCH --cpus-per-task=8
#SBATCH --mem=16G
#SBATCH --time=01:00:00
#SBATCH --output=/data/gpfs/projects/punim0406/cartoon_voice/logs/ep007_%x_%j.out
set -euo pipefail
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
source $REPO/voice/env.sh
echo "job ${SLURM_JOB_ID:-local} step $1 on $(hostname) at $(date -Is)"
nvidia-smi --query-gpu=name --format=csv,noheader 2>/dev/null || true
export PYTHONPATH=$PYTHONPATH:$REPO/voice:$REPO/episodes/007-mum-interview/voice
start=$(date +%s)
$PY $REPO/episodes/007-mum-interview/voice/voice_007v2.py "$@"
echo "wall time: $(( $(date +%s) - start )) s"
