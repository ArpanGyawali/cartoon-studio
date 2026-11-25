#!/usr/bin/env bash
# Thumbnails: FILM=F01 scripts/film-thumbs.sh A B   (from remotion/, in Slurm). Stills <FILM>Thumb<K> -> ../renders/<FILM>-thumb-<K>.jpg
# plus one sheet with each at full, 360, 168 and 120 px wide (the sizes people see on mobile).
set -e; FILM=${FILM:-F01}; O=${CART:-/data/gpfs/projects/punim0406/std/cart}/${FILM,,}_thumbs; mkdir -p "$O"
npx remotion bundle --out-dir="$O/build" >/dev/null
source ../voice/env.sh >/dev/null 2>&1; FF=$($PY -c 'import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())')
for k in "$@"; do F=../renders/$FILM-thumb-$k.jpg
npx remotion still "$O/build" ${FILM}Thumb$k "$F" --image-format=jpeg --jpeg-quality=92 --scale=2 --overwrite --log=error
$FF -hide_banner -loglevel error -y -i "$F" -filter_complex "split=4[a][b][c][d];[a]scale=1200:-1,pad=1200:940[x];[b]scale=360:-1[y];[c]scale=168:-1[z];[d]scale=120:-1[w];[x][y]overlay=20:700[p];[p][z]overlay=420:700[q];[q][w]overlay=620:700" -frames:v 1 "$O/sheet-$k.png"; done; ls -la "$O"/*.png
