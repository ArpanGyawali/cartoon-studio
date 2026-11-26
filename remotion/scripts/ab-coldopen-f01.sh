#!/usr/bin/env bash
# F01 cold open A/B (look v1 = v7 vs v2.1 = v8), 2026-11-27. Via Slurm, from remotion/:
#   scripts/slurm.sh --cpus 32 --mem 64G --time 01:30:00 -- bash scripts/ab-coldopen-f01.sh
# Out (renders/F01/ab8/): coldopen-v8.mp4 (full res + audio, the real v8 act), ab-coldopen.mp4 (half-res BEFORE|AFTER),
# qa-v1/ qa-v2.1/ short_qa reports, and the render time per act (to plan the full v8 render).
set -eo pipefail
cd "$(dirname "$0")/.."
OUT=${OUT:-../renders/F01/ab8}; mkdir -p "$OUT"
BIN=$(pwd)/node_modules/@remotion/compositor-linux-x64-gnu
export PATH=$BIN:$PATH LD_LIBRARY_PATH=$BIN:${LD_LIBRARY_PATH:-}
npx tsc --noEmit && echo "tsc OK"
BUILD=build-abco; rm -rf "$BUILD"; trap 'rm -rf "$BUILD"' EXIT
npx remotion bundle --out-dir="$BUILD" >/dev/null
CONC=${SLURM_CPUS_PER_TASK:-16}
t0=$(date +%s)
npx remotion render "$BUILD" F01ColdOpen "$OUT/coldopen-v8.mp4" --props='{"look":"v2.1"}' --codec=h264 --crf=18 --concurrency="$CONC" --log=error
echo "v8 cold open full-res render: $(( $(date +%s) - t0 )) s for 1150 frames"
for v in v1 v2.1; do
  npx remotion render "$BUILD" F01ColdOpen "$OUT/co-$v-half.mp4" --props="{\"look\":\"$v\"}" --scale=0.5 --muted --codec=h264 --crf=18 --concurrency="$CONC" --log=error
  python3 scripts/short_qa.py "$OUT/co-$v-half.mp4" "$OUT/qa-$v" > /dev/null || true
done
python3 scripts/ab_compose.py "$OUT/co-v1-half.mp4" "$OUT/co-v2.1-half.mp4" "$OUT/coldopen-v8.mp4" "$OUT/ab-coldopen.mp4"
for v in v1 v2.1; do echo "== $v"; sed -n 3,6p "$OUT/qa-$v/report.md" 2>/dev/null; done
rm -f "$OUT"/co-*-half.mp4
