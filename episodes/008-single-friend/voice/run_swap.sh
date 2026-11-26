#!/bin/bash
#SBATCH --job-name=cv-ep008swap
#SBATCH --account=punim0401
#SBATCH --cpus-per-task=8
#SBATCH --mem=16G
#SBATCH --time=00:20:00
#SBATCH --output=/data/gpfs/projects/punim0406/cartoon_voice/logs/ep008swap_%j.out
set -euo pipefail
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
source $REPO/voice/env.sh
export PYTHONPATH=${PYTHONPATH:-}:$REPO/voice:$REPO/episodes/007-mum-interview/voice
$PY $REPO/episodes/008-single-friend/voice/voice_008.py swap bunty_05 1
