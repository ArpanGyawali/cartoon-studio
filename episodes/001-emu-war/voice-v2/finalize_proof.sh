#!/bin/bash
# Case #001 v2 round 3: Proof P01/P02 + pitch-shifted Mr. Sure (S01-S04) and narrator (N03-N26) -> final/ + remotion,
# manifests, ASR verification, Rhubarb on the on-screen speakers (Mr. Sure, Proof).
#SBATCH --job-name=cv-ep001v2-proof-final
#SBATCH --account=punim0401
#SBATCH --partition=sapphire
#SBATCH --cpus-per-task=8
#SBATCH --mem=32G
#SBATCH --time=00:45:00
#SBATCH --output=/data/gpfs/projects/punim0406/cartoon_voice/logs/ep001v2_proof_final_%j.out
set -euo pipefail
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
EPV=$REPO/episodes/001-emu-war/voice-v2
PUB=$REPO/remotion/public/episodes/001v2
source $REPO/voice/env.sh
$PY $EPV/proof_sure.py finalize $EPV/proof_picks.json
mkdir -p $PUB/lipsync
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
  LIPSYNC_IN_JOB=1 bash $REPO/scripts/lipsync.sh $PUB/voice/$L.wav $PUB/lipsync/$L.json $t
done
ls -la $PUB/lipsync/
