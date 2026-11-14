#!/bin/bash
# Voice audition renders: Chatterbox (std + Turbo extras) from synthetic Kokoro refs, every row of jobs.jsonl.
#   python voice/audition/make_jobs.py voice/audition/plan.json      # writes $CV/audition/jobs.jsonl
#   sbatch voice/audition/run_audition.sh [jobs.jsonl]
# Resumable: existing outputs are skipped, so a timed-out job can simply be resubmitted.
#SBATCH --job-name=cv-audition
#SBATCH --account=punim0401
#SBATCH --partition=gpu-a100
#SBATCH --gres=gpu:1
#SBATCH --cpus-per-task=4
#SBATCH --mem=24G
#SBATCH --time=00:45:00
#SBATCH --output=/data/gpfs/projects/punim0406/cartoon_voice/logs/audition_%j.out
set -euo pipefail
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
source $REPO/voice/env.sh
JOBS=${1:-$CV/audition/jobs.jsonl}
echo "job ${SLURM_JOB_ID:-local} on $(hostname) at $(date -Is)"
nvidia-smi --query-gpu=name --format=csv,noheader || true
# Safety (belt and braces; tts.py also verifies manifest + sha256): every ref must be one of OUR Kokoro refs.
# There is no fallback voice anywhere in this pipeline; a bad ref stops the job before the GPU is used.
for r in $($PY -c 'import json,sys; print("\n".join(sorted({json.loads(l)["ref"] for l in open(sys.argv[1]) if l.strip()})))' "$JOBS"); do
  case "$r" in "$CV"/refs/ref_sure_*.wav|"$CV"/refs/ref_narrator_*.wav|"$CV"/refs/ref_proof_*.wav) test -f "$r" || { echo "missing ref $r"; exit 2; } ;;
               *) echo "ref outside $CV/refs: $r"; exit 2 ;; esac
  $PY $REPO/voice/tts.py check-ref "$r" >/dev/null
done
start=$(date +%s)
$PY $REPO/voice/tts.py jobs "$JOBS"
echo "wall time: $(( $(date +%s) - start )) s"
