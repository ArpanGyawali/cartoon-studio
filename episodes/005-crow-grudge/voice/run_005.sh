#!/bin/bash
# #005 "The Crows Never Forgot" voices, one Slurm job per step (see voice_005.py). Usage:
#   sbatch -p sapphire --cpus-per-task=4 --mem=8G -t 00:30:00 run_005.sh refs                                (CPU)
#   sbatch -p gpu-a100,gpu-a100-short --gres=gpu:1 --mem=24G --cpus-per-task=4 -t 01:30:00 run_005.sh render (GPU)
#   sbatch -p sapphire --cpus-per-task=8 --mem=16G -t 02:00:00 run_005.sh score                              (CPU, SoX)
#   sbatch -p sapphire --cpus-per-task=2 --mem=4G -t 00:10:00 run_005.sh picks [dave_voice]                  (CPU)
#   sbatch -p sapphire --cpus-per-task=8 --mem=16G -t 01:00:00 run_005.sh finalize [picks.json]              (CPU; Rhubarb)
# No `set -u`: module load (Lmod) breaks under it.
#SBATCH --job-name=cv-ep005
#SBATCH --account=punim0401
#SBATCH --cpus-per-task=8
#SBATCH --mem=16G
#SBATCH --time=01:00:00
#SBATCH --output=/data/gpfs/projects/punim0406/cartoon_voice/logs/ep005_%x_%j.out
set -eo pipefail
module load GCCcore/11.3.0 SoX/14.4.2
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
source $REPO/voice/env.sh
export OMP_NUM_THREADS=${SLURM_CPUS_PER_TASK:-8}
echo "job ${SLURM_JOB_ID:-local} step $1 on $(hostname) at $(date -Is)"
nvidia-smi --query-gpu=name --format=csv,noheader 2>/dev/null || true
start=$(date +%s)
$PY $REPO/episodes/005-crow-grudge/voice/voice_005.py "$@"
echo "wall time: $(( $(date +%s) - start )) s"
