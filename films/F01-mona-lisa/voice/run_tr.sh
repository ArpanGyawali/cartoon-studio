#!/bin/bash
# Film F01 table read, one Slurm job per step (see tableread.py). Clear the SLURM_* vars of the current allocation first:
#   env $(env | awk -F= '/^SLURM_/{print "-u " $1}') sbatch -p sapphire run_tr.sh refs
#   env $(env | awk -F= '/^SLURM_/{print "-u " $1}') sbatch -p gpu-a100,gpu-a100-short --gres=gpu:1 --mem=24G -t 1:00:00 run_tr.sh render 1
#   ... sbatch -p sapphire run_tr.sh score ; ... sbatch -p sapphire run_tr.sh assemble
#SBATCH --job-name=cv-f01tr
#SBATCH --account=punim0401
#SBATCH --cpus-per-task=8
#SBATCH --mem=16G
#SBATCH --time=01:00:00
#SBATCH --output=/data/gpfs/projects/punim0406/cartoon_voice/logs/f01tr_%x_%j.out
set -euo pipefail
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
source $REPO/voice/env.sh
module load GCCcore/11.3.0 SoX/14.4.2 >/dev/null 2>&1 || true
echo "job ${SLURM_JOB_ID:-local} step $* on $(hostname) at $(date -Is)"
nvidia-smi --query-gpu=name --format=csv,noheader 2>/dev/null || true
start=$(date +%s)
$PY $REPO/films/F01-mona-lisa/voice/tableread.py "$@"
echo "wall time: $(( $(date +%s) - start )) s"
