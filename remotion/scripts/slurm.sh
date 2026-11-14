#!/usr/bin/env bash
# Run a command inside remotion/ as its own Slurm batch job and wait for it.
# Heavy work (npm install, tsc, lint, renders, studio smoke tests) goes through here,
# never on the login node.
#
# Usage: scripts/slurm.sh [--cpus N] [--mem 16G] [--time 00:30:00] [--partition P] -- '<command>'
# Example: scripts/slurm.sh -- 'npx remotion still KitPreview ../renders/kit/f030.png --frame=30'
#
# Works from a login node and from inside an interactive job (the SLURM_* variables of the
# current allocation are dropped so the new job gets its own resources).
set -euo pipefail
CPUS=8; MEM=16G; TIME=00:30:00; PART=${SLURM_RENDER_PARTITION:-sapphire,interactive}
while [[ $# -gt 0 && "$1" != "--" ]]; do
  case "$1" in
    --cpus) CPUS=$2; shift 2;;
    --mem) MEM=$2; shift 2;;
    --time) TIME=$2; shift 2;;
    --partition) PART=$2; shift 2;;
    *) echo "unknown flag $1" >&2; exit 2;;
  esac
done
shift || true
HERE="$(cd "$(dirname "$0")/.." && pwd)"
NODE_BIN=/data/gpfs/projects/punim0401/Arpan/tools/node-v22.23.5-linux-x64/bin
mkdir -p "$HERE/logs"
LOG="$HERE/logs/job-$(date +%Y%m%d-%H%M%S)-$$.log"
JOB="$(mktemp "$HERE/logs/.job-XXXXXX.sh")"
cat > "$JOB" <<EOF
#!/usr/bin/env bash
export PATH=$NODE_BIN:\$PATH
export npm_config_cache=/data/gpfs/projects/punim0406/npm_cache
# the shared profile sets OMP_NUM_THREADS=1, which makes nproc (and Remotion) see 1 core
export OMP_NUM_THREADS=\${SLURM_CPUS_PER_TASK:-1}
cd "$HERE"
echo "[job] \$(hostname) cpus=\$SLURM_CPUS_PER_TASK"
$*
EOF
echo "[slurm.sh] partition=$PART cpus=$CPUS mem=$MEM time=$TIME log=$LOG"
set +e
env $(env | awk -F= '/^SLURM_/{print "-u " $1}') \
  sbatch --wait --account=punim0401 --partition="$PART" --time="$TIME" --mem="$MEM" \
  --cpus-per-task="$CPUS" --ntasks=1 --job-name=remotion --output="$LOG" "$JOB" >/dev/null
RC=$?
set -e
rm -f "$JOB"
cat "$LOG"
exit $RC
