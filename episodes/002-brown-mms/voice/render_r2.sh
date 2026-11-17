#!/bin/bash
# Case #002 round 2 (GPU): lower-pitched Mr. Sure takes for voice separation (S02, S03 smug, S01 alternates).
#SBATCH --job-name=cv-ep002-r2
#SBATCH --account=punim0401
#SBATCH --partition=gpu-a100,gpu-a100-short
#SBATCH --gres=gpu:1
#SBATCH --cpus-per-task=4
#SBATCH --mem=24G
#SBATCH --time=00:30:00
#SBATCH --output=/data/gpfs/projects/punim0406/cartoon_voice/logs/ep002_r2_%j.out
set -euo pipefail
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
P=$REPO/episodes/002-brown-mms/voice/voice_pipeline.py
source $REPO/voice/env.sh
$PY $P render --lines S02 --seeds 404,1010,1111,1212,1313,1414,1515,1616
$PY $P render --lines S03 --cls smug --seeds 101,1111,1212,1313,1414
$PY $P render --lines S01 --seeds 202,505
