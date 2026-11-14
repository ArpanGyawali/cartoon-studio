#!/usr/bin/env bash
# Lip-sync a voice line with Rhubarb: WAV in, mouth-cue JSON out (read by remotion/src/lib/lipsync.ts).
# Runs Rhubarb as a Slurm job (never on the login node).
#
# Usage:
#   scripts/lipsync.sh <line.wav> [out.json] [dialog.txt]
#     out.json    default: same path as the wav, with .json
#     dialog.txt  optional transcript; improves accuracy a lot (use the script line)
#
# Output shapes: A-F plus X (rest). Extended shapes G/H are off so the JSON maps 1:1 to Mr. Sure's
# mouths; lipsync.ts would fold G->B and H->C if they ever appear.
#
# Rhubarb 1.14.0 (prebuilt Linux release) lives in /data/gpfs/projects/punim0406/cartoon_tools/rhubarb.
set -euo pipefail
RHUBARB=${RHUBARB:-/data/gpfs/projects/punim0406/cartoon_tools/rhubarb/rhubarb}
WAV=${1:?usage: scripts/lipsync.sh <line.wav> [out.json] [dialog.txt]}
OUT=${2:-${WAV%.*}.json}
DIALOG=${3:-}
[[ -x "$RHUBARB" ]] || { echo "Rhubarb not found at $RHUBARB" >&2; exit 1; }
[[ -f "$WAV" ]] || { echo "No such file: $WAV" >&2; exit 1; }
WAV=$(realpath "$WAV")
OUT=$(realpath -m "$OUT")
ARGS=(-f json --extendedShapes X -o "$OUT")
if [[ -n "$DIALOG" ]]; then ARGS+=(-d "$(realpath "$DIALOG")"); fi

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
mkdir -p "$ROOT/remotion/logs"
LOG="$ROOT/remotion/logs/lipsync-$(date +%Y%m%d-%H%M%S)-$$.log"

CMD=("$RHUBARB" "${ARGS[@]}" "$WAV")
if [[ -n "${SLURM_JOB_ID:-}" && "${LIPSYNC_IN_JOB:-0}" == 1 ]]; then
  # already inside a batch job that was sized for this
  "${CMD[@]}"
else
  # own small job; drop the current allocation's SLURM_* vars so it gets its own resources
  env $(env | awk -F= '/^SLURM_/{print "-u " $1}') \
    sbatch --wait --account=punim0401 --partition=sapphire,interactive --time=00:10:00 \
      --mem=2G --cpus-per-task=2 --job-name=lipsync --output="$LOG" \
      --wrap="$(printf '%q ' "${CMD[@]}")" >/dev/null
  cat "$LOG"
fi
echo "mouth cues -> $OUT"
