#!/bin/bash
# Case #002 voice renders (GPU): every line x variant x seed in voice_pipeline.LINES -> $CV/ep002/takes. Resumable.
#SBATCH --job-name=cv-ep002-render
#SBATCH --account=punim0401
#SBATCH --partition=gpu-a100,gpu-a100-short
#SBATCH --gres=gpu:1
#SBATCH --cpus-per-task=4
#SBATCH --mem=24G
#SBATCH --time=01:00:00
#SBATCH --output=/data/gpfs/projects/punim0406/cartoon_voice/logs/ep002_render_%j.out
set -euo pipefail
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
source $REPO/voice/env.sh
echo "job ${SLURM_JOB_ID:-local} on $(hostname) at $(date -Is)"; nvidia-smi --query-gpu=name --format=csv,noheader || true
$PY $REPO/episodes/002-brown-mms/voice/voice_pipeline.py render "$@"
