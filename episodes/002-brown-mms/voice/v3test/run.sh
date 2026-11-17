#!/bin/bash
# Narrator A/B test for the v3 voice rules (see v3test.py). Outputs: v3test/out/{A,B,C,D}_<seed>.wav, compare_ABCD.wav, report.json
#SBATCH --job-name=cv-v3test
#SBATCH --account=punim0401
#SBATCH --partition=gpu-a100,gpu-a100-short
#SBATCH --gres=gpu:1
#SBATCH --cpus-per-task=4
#SBATCH --mem=24G
#SBATCH --time=00:40:00
#SBATCH --output=/data/gpfs/projects/punim0406/cartoon_voice/logs/v3test_%j.out
set -euo pipefail
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
T=$REPO/episodes/002-brown-mms/voice/v3test
source $REPO/voice/env.sh
echo "job ${SLURM_JOB_ID:-local} on $(hostname) at $(date -Is)"
$PY $T/v3test.py jobs
# New, faster storytelling reference, kept apart from the production refs.
if [ ! -f $CV/refs_v3test/ref_narrator_bm_fable.wav ]; then
  CV_REFS_DIR=$CV/refs_v3test $PY $REPO/voice/tts.py ref --role narrator --voice bm_fable --speed 1.15 --text \
    "Now, here's a story you won't believe. It started with one tiny rule, buried deep in a stack of paper, and nobody took it seriously. Big mistake. Within a week, the whole thing had spun completely out of control, and everyone was asking the same question: how on earth did that happen?"
fi
$PY $REPO/voice/tts.py jobs $CV/ep002/v3test_raw/jobs_old.jsonl
CV_REFS_DIR=$CV/refs_v3test $PY $REPO/voice/tts.py jobs $CV/ep002/v3test_raw/jobs_new.jsonl
$PY $T/v3test.py post
echo "done at $(date -Is)"
