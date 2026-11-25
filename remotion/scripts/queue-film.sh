#!/usr/bin/env bash
# Submit (without waiting) a render-film.sh job: [FILM=F02] [REUSE=<old scratch dir> ONLY="3 4"] queue-film.sh <PART> <VER> <begin> <cpus> <mem> <time>
set -euo pipefail
HERE="$(cd "$(dirname "$0")/.." && pwd)"; PART=$1 VER=$2 BEGIN=$3 CPUS=$4 MEM=$5 TIME=$6
env $(env | awk -F= '/^SLURM_/{print "-u " $1}') sbatch --parsable --account=punim0401 --partition=sapphire --begin="$BEGIN" \
  --time="$TIME" --mem="$MEM" --cpus-per-task="$CPUS" --ntasks=1 --job-name=${FILM:-F01}film --output="$HERE/logs/film-%j.log" <<J
#!/usr/bin/env bash
export PATH=/data/gpfs/projects/punim0401/Arpan/tools/node-v22.23.5-linux-x64/bin:\$PATH
export npm_config_cache=/data/gpfs/projects/punim0406/npm_cache OMP_NUM_THREADS=$CPUS PART=$PART VER=$VER FILM=${FILM:-F01}
cd $HERE && bash scripts/render-film.sh
J
