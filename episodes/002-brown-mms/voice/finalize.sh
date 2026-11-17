#!/bin/bash
# Case #002: top 2 -> takes/, masters + post shifts -> final/ + manifest, ASR check, pitch report, prune rejects,
# copy to remotion/public/episodes/002/voice/, Rhubarb on the on-screen speakers (Mr. Sure, Proof) only.
#SBATCH --job-name=cv-ep002-final
#SBATCH --account=punim0401
#SBATCH --partition=sapphire
#SBATCH --cpus-per-task=8
#SBATCH --mem=32G
#SBATCH --time=00:45:00
#SBATCH --output=/data/gpfs/projects/punim0406/cartoon_voice/logs/ep002_final_%j.out
set -euo pipefail
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
EPV=$REPO/episodes/002-brown-mms/voice
PUB=$REPO/remotion/public/episodes/002
source $REPO/voice/env.sh
export OMP_NUM_THREADS=${SLURM_CPUS_PER_TASK:-4}
PICKS=""; [ -f $EPV/picks.json ] && PICKS=$EPV/picks.json
$PY $EPV/voice_pipeline.py finalize $PICKS --prune
mkdir -p $PUB/voice $PUB/lipsync
cp $EPV/final/[NSP][0-9][0-9].wav $EPV/final/manifest.json $PUB/voice/
D=$(mktemp -d)
$PY - "$D" "$EPV/final/manifest.json" <<'PY'
import json, sys, pathlib
for l in json.load(open(sys.argv[2]))["lines"]:
    if l["speaker"] in ("mr_sure", "proof"):
        pathlib.Path(sys.argv[1], l["file"][:-4] + ".txt").write_text(l["text"] + "\n")
PY
for t in $D/*.txt; do
  L=$(basename $t .txt)
  echo "== $L: $(cat $t)"
  LIPSYNC_IN_JOB=1 bash $REPO/scripts/lipsync.sh $EPV/final/$L.wav $PUB/lipsync/$L.json $t
done
mkdir -p $EPV/lipsync && cp $PUB/lipsync/*.json $EPV/lipsync/
ls -la $PUB/*/
