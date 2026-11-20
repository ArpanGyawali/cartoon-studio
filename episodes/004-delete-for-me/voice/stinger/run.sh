#!/bin/bash
#SBATCH --job-name=cv-stinger
#SBATCH --account=punim0401
#SBATCH --partition=gpu-a100,gpu-a100-short
#SBATCH --gres=gpu:1
#SBATCH --cpus-per-task=4
#SBATCH --mem=24G
#SBATCH --time=00:30:00
#SBATCH --output=/data/gpfs/projects/punim0406/cartoon_voice/logs/ep004_stinger_%j.out
set -euo pipefail
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
source $REPO/voice/env.sh
$PY $REPO/voice/tts.py jobs $REPO/episodes/004-delete-for-me/voice/stinger/jobs.jsonl
