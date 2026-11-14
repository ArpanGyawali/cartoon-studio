#!/bin/bash
#SBATCH --job-name=cv-ep001-final
#SBATCH --account=punim0401
#SBATCH --partition=sapphire
#SBATCH --cpus-per-task=2
#SBATCH --mem=8G
#SBATCH --time=00:30:00
#SBATCH --output=/data/gpfs/projects/punim0406/cartoon_voice/logs/ep001_final_%j.out
set -euo pipefail
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
EPV=$REPO/episodes/001-emu-war/voice
source $REPO/voice/env.sh
$PY $EPV/voice_pipeline.py finalize $EPV/picks.json --prune
mkdir -p $REPO/remotion/public/episodes/001/voice $REPO/remotion/public/episodes/001/lipsync
cp $EPV/final/L0?.wav $REPO/remotion/public/episodes/001/voice/
D=$(mktemp -d)
$PY - "$D" <<'PY'
import json, sys, pathlib
t = json.load(open("/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel/episodes/001-emu-war/voice/takes.json"))
import re
for k, v in t.items():
    if k.endswith("_a"):
        txt = re.sub(r"\[[a-z ]+\]", "", v["text"]).strip()   # Turbo tag is not a spoken word
        pathlib.Path(sys.argv[1], k[:3] + ".txt").write_text(txt + "\n")
PY
for f in $EPV/final/L0?.wav; do
  L=$(basename $f .wav)
  echo "== $L: $(cat $D/$L.txt)"
  LIPSYNC_IN_JOB=1 bash $REPO/scripts/lipsync.sh $f $REPO/remotion/public/episodes/001/lipsync/$L.json $D/$L.txt
done
ls -la $REPO/remotion/public/episodes/001/*/
