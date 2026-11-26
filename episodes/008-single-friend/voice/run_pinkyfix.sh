#!/bin/bash
# 2026-11-27 bunty_05 "Pinky" fix: render takes with hard-P spellings, pick, export 4 candidates for the creator's ear.
#SBATCH --job-name=cv-ep008pf
#SBATCH --account=punim0401
#SBATCH --cpus-per-task=8
#SBATCH --mem=24G
#SBATCH --time=01:00:00
#SBATCH --output=/data/gpfs/projects/punim0406/cartoon_voice/logs/ep008pf_%j.out
set -euo pipefail
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
source $REPO/voice/env.sh
export PYTHONPATH=${PYTHONPATH:-}:$REPO/voice:$REPO/episodes/007-mum-interview/voice PINKYFIX=1
V=$REPO/episodes/008-single-friend/voice/voice_008.py
$PY $V render && $PY $V pick bunty_05 && $PY $V candidates
