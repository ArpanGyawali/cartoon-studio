#!/usr/bin/env bash
# Case #009 cover only (frame COVER_FRAME, no captions, title banner). Through Slurm:
#   scripts/slurm.sh --time 00:10:00 -- bash scripts/cover-episode009.sh
set -euo pipefail
cd "$(dirname "$0")/.."
O=../renders/ep009/cover; mkdir -p $O
npx remotion still src/index.ts Episode009 "$O/ep009-cover.png" --frame="${COVER_FRAME:-60}" --props='{"noCaptions":true,"coverTitle":true}' --log=error
python3 -c "from PIL import Image; Image.open('$O/ep009-cover.png').convert('RGB').save('$O/ep009-cover.jpg', quality=92, optimize=True); print('cover written')"
