#!/bin/bash
# Case #001 v2: picks.json -> takes/ + final/ (+ manifest.json), prune rejects, copy to remotion, Rhubarb on Mr. Sure only.
#SBATCH --job-name=cv-ep001v2-final
#SBATCH --account=punim0401
#SBATCH --partition=sapphire
#SBATCH --cpus-per-task=2
#SBATCH --mem=8G
#SBATCH --time=00:30:00
#SBATCH --output=/data/gpfs/projects/punim0406/cartoon_voice/logs/ep001v2_final_%j.out
set -euo pipefail
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
EPV=$REPO/episodes/001-emu-war/voice-v2
PUB=$REPO/remotion/public/episodes/001v2
source $REPO/voice/env.sh
$PY $EPV/voice_pipeline.py finalize $EPV/picks.json --prune
mkdir -p $PUB/voice $PUB/lipsync
cp $EPV/final/[NS][0-9][0-9].wav $EPV/final/manifest.json $PUB/voice/
D=$(mktemp -d)
$PY - "$D" "$EPV/final/manifest.json" <<'PY'
import json, sys, pathlib
for l in json.load(open(sys.argv[2]))["lines"]:
    if l["speaker"] == "mr_sure":
        pathlib.Path(sys.argv[1], l["file"][:-4] + ".txt").write_text(l["text"] + "\n")
PY
for t in $D/S*.txt; do
  L=$(basename $t .txt)
  echo "== $L: $(cat $t)"
  LIPSYNC_IN_JOB=1 bash $REPO/scripts/lipsync.sh $EPV/final/$L.wav $PUB/lipsync/$L.json $t
done
ls -la $PUB/*/
