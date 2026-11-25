#!/usr/bin/env bash
# Film QA: FILM=F01 scripts/film-qa.sh <version> [global frame ...]   (from remotion/, in Slurm)
# Prints length, streams, freezes >= 2 s, black >= 0.3 s, silences >= 1.5 s, loudness, peak. Frames -> one contact sheet.
FILM=${FILM:-F01}; F=../renders/$FILM-film-$1.mp4; shift; [ -e "$F" ] || { echo "no $F" >&2; exit 2; }
source ../voice/env.sh >/dev/null 2>&1; FF=$($PY -c 'import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())')
$FF -hide_banner -i $F 2>&1 | command grep -E 'Duration|Video:|Audio:'
$FF -hide_banner -nostats -i $F -vf "scale=480:-1,freezedetect=n=0.0005:d=2,blackdetect=d=0.3" -af "silencedetect=n=-45dB:d=1.5,ebur128=peak=true" -f null - 2>&1 | command grep -E 'freeze_start|black_start|silence_end|I:  |Peak:' | tail -40
[ $# -gt 0 ] || exit 0
O=${CART:-/data/gpfs/projects/punim0406/std/cart}/${FILM,,}_qa; rm -rf $O/fr; mkdir -p $O/fr; i=0
for n in "$@"; do $FF -hide_banner -loglevel error -y -ss $(python3 -I -c "print($n/30+0.01)") -i $F -frames:v 1 -vf scale=640:-1 $O/fr/$(printf %03d $i).png; i=$((i+1)); done
$FF -hide_banner -loglevel error -y -framerate 1 -i $O/fr/%03d.png -vf "tile=3x$(( (i+2)/3 )):padding=4" -frames:v 1 $O/sheet.png && echo "sheet: $O/sheet.png"
