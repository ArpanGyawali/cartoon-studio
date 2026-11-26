#!/usr/bin/env bash
# Quick look-v1/v2 stills of Sketch #008 at FRAMES (default 112,420), straight from src (no bundle). Via scripts/slurm.sh.
set -eo pipefail
cd "$(dirname "$0")/.."
OUT=${OUT:-../renders/sketch008/ab}; A=${A:-v1}; B=${B:-v2}; mkdir -p "$OUT"
for v in $A $B; do for fr in ${FRAMES:-112 420}; do
  npx remotion still src/index.ts Sketch008 "$OUT/$v-f$fr.png" --frame="$fr" --props="{\"look\":\"$v\"}" --log=error
done; done
ls "$OUT"
