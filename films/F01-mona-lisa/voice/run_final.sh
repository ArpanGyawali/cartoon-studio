#!/bin/bash
# Film F01 final voices, one Slurm job per step (see final.py). Clear the SLURM_* vars of the current allocation first:
#   U="env $(env | awk -F= '/^SLURM_/{print "-u " $1}')"
#   $U sbatch -p gpu-a100,gpu-a100-short --gres=gpu:1 --mem=24G -t 1:00:00 run_final.sh cast
#   $U sbatch -p gpu-a100,gpu-a100-short --gres=gpu:1 --mem=24G -t 2:00:00 run_final.sh render 1
#   $U sbatch -p sapphire -c 32 --mem=48G -t 3:00:00 run_final.sh score
#   $U sbatch -p sapphire -c 16 --mem=32G -t 1:00:00 run_final.sh finalize ; ... run_final.sh assemble
#SBATCH --job-name=cv-f01final
#SBATCH --account=punim0401
#SBATCH --cpus-per-task=8
#SBATCH --mem=16G
#SBATCH --time=01:00:00
#SBATCH --output=/data/gpfs/projects/punim0406/std/cart/cartoon_voice/logs/f01final_%x_%j.out
set -euo pipefail
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
source $REPO/voice/env.sh
# punim0406 folders moved to std/cart/ on 2026-11-23 (the old paths are symlinks); use the new paths here
export CV=/data/gpfs/projects/punim0406/std/cart/cartoon_voice CV_REFS_DIR=/data/gpfs/projects/punim0406/std/cart/cartoon_voice/refs
module load GCCcore/11.3.0 SoX/14.4.2 >/dev/null 2>&1 || true
echo "job ${SLURM_JOB_ID:-local} step $* on $(hostname) at $(date -Is)"
nvidia-smi --query-gpu=name --format=csv,noheader 2>/dev/null || true
start=$(date +%s)
$PY $REPO/films/F01-mona-lisa/voice/final.py "$@"
echo "wall time: $(( $(date +%s) - start )) s"
