#!/bin/bash
# Case #004 voices, one Slurm job per step (see voice_004.py). Usage:
#   sbatch -p sapphire --cpus-per-task=8 --mem=16G -t 1:00:00 run_004.sh reftest   (CPU; downloads the 4 Hindi voice files)
#   sbatch -p sapphire ... run_004.sh refs                                          (CPU)
#   sbatch -p gpu-a100,gpu-a100-short --gres=gpu:1 --mem=24G -t 1:00:00 run_004.sh render   (GPU)
#   sbatch -p sapphire ... run_004.sh score                                         (CPU)
#   sbatch -p sapphire ... run_004.sh finalize [picks.json]                         (CPU; masters + Rhubarb)
#SBATCH --job-name=cv-ep004
#SBATCH --account=punim0401
#SBATCH --cpus-per-task=8
#SBATCH --mem=16G
#SBATCH --time=01:00:00
#SBATCH --output=/data/gpfs/projects/punim0406/cartoon_voice/logs/ep004_%x_%j.out
set -euo pipefail
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
source $REPO/voice/env.sh
# reftest is the only step that touches the network (4 small voice files from hexgrad/Kokoro-82M at the pinned revision)
if [ "$1" = reftest ]; then unset HF_HUB_OFFLINE TRANSFORMERS_OFFLINE; fi
echo "job ${SLURM_JOB_ID:-local} step $1 on $(hostname) at $(date -Is)"
nvidia-smi --query-gpu=name --format=csv,noheader 2>/dev/null || true
start=$(date +%s)
$PY $REPO/episodes/004-delete-for-me/voice/voice_004.py "$@"
echo "wall time: $(( $(date +%s) - start )) s"
