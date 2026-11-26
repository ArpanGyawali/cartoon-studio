#!/usr/bin/env bash
# Post step of ab-sketch008.sh: frame QA on both halves + side-by-side mp4. Via scripts/slurm.sh.
set -eo pipefail
cd "$(dirname "$0")/.."
OUT=${OUT:-../renders/sketch008/ab}; A=${A:-v1}; B=${B:-v2}
BIN=$(pwd)/node_modules/@remotion/compositor-linux-x64-gnu
export PATH=$BIN:$PATH LD_LIBRARY_PATH=$BIN:${LD_LIBRARY_PATH:-}
for v in $A $B; do python3 scripts/short_qa.py "$OUT/$v-half.mp4" "$OUT/qa-$v" > /dev/null; done
python3 scripts/ab_compose.py "$OUT/$A-half.mp4" "$OUT/$B-half.mp4" ../renders/sketch008/sketch008-v1.4-final.mp4 "$OUT/ab-side-by-side.mp4"
for v in $A $B; do echo "== $v"; sed -n 3,6p "$OUT/qa-$v/report.md"; done
