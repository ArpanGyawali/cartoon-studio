#!/usr/bin/env bash
# Case #009 test frames: every Nth frame of the reel as JPEG + a contact sheet. Through Slurm:
#   scripts/slurm.sh --time 00:20:00 -- 'bash scripts/frames-episode009.sh [STEP] [OUTDIR]'
set -euo pipefail
cd "$(dirname "$0")/.."
STEP=${1:-15}
OUT=${2:-../renders/ep009/frames}
mkdir -p "$OUT"; rm -f "$OUT"/*.jpg
TMP=$(mktemp -d "$PWD/logs/e9fr_XXXXXX"); trap 'rm -rf "$TMP"' EXIT

npx remotion render src/index.ts Episode009 "$TMP" --sequence --image-format=jpeg --jpeg-quality=85 --concurrency="${SLURM_CPUS_PER_TASK:-8}" --log=error --muted
python3 - "$TMP" "$OUT" "$STEP" <<'PY'
import sys, glob, os, shutil
from PIL import Image, ImageDraw
tmp, out, step = sys.argv[1], sys.argv[2], int(sys.argv[3])
fs = sorted(glob.glob(tmp + "/*.jpeg") + glob.glob(tmp + "/*.jpg"))
pick = fs[::step]
for p in pick:
    n = int("".join(c for c in os.path.basename(p) if c.isdigit()))
    shutil.copy(p, f"{out}/f{n:04d}.jpg")
cols = 8; w, h = 270, 480
rows = (len(pick) + cols - 1) // cols
sheet = Image.new("RGB", (cols * w, rows * h), (20, 20, 20)); d = ImageDraw.Draw(sheet)
for i, p in enumerate(pick):
    n = int("".join(c for c in os.path.basename(p) if c.isdigit()))
    sheet.paste(Image.open(p).resize((w, h)), ((i % cols) * w, (i // cols) * h))
    d.text(((i % cols) * w + 6, (i // cols) * h + 6), str(n), fill=(255, 255, 0))
sheet.save(f"{out}/contact.jpg", quality=85)
print(len(fs), "frames,", len(pick), "picked")
PY
