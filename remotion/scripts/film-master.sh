#!/usr/bin/env bash
# Final film master with music: FILM=F01 scripts/film-master.sh <film scratch dir> <out version>   (from remotion/, in Slurm)
# Voice + SFX are compressed first, the music joins after (so it isn't pumped by the voice), then loudness to -14 LUFS.
# Music wavs (48 kHz) live in $CART/<film>_music/wav; placement is scripts/<film>_score.py.
# -aac_coder fast -b:a 320k is deliberate: the default AAC coder added a +2.8 dB peak on F01.
set -e; FILM=${FILM:-F01}; film=${FILM,,}; V=$1; OUT=../renders/$FILM-film-$2.mp4
[ ! -e "$OUT" ] || { echo "$OUT exists; use a new version" >&2; exit 2; }
source ../voice/env.sh >/dev/null 2>&1; X=$($PY -c 'import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())'); FF="$X -hide_banner -nostats -loglevel error -y"
D=${CART:-/data/gpfs/projects/punim0406/std/cart}/${film}_music
$PY scripts/${film}_score.py $D/wav $D/music_full.wav
$FF -i $V/mix.wav -af "highpass=f=50,acompressor=threshold=-28dB:ratio=4:attack=3:release=150:knee=6:makeup=4" -ar 48000 -c:a pcm_s24le $D/dry_full.wav
$FF -i $D/dry_full.wav -i $D/music_full.wav -filter_complex "[0][1]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-2.5:LRA=9,alimiter=limit=0.76:level=false" -ar 48000 -c:a pcm_s16le $D/master_full.wav
$FF -i $V/video.mp4 -i $D/master_full.wav -map 0:v -map 1:a -c:v copy -c:a aac -aac_coder fast -b:a 320k -movflags +faststart $OUT
ls -la $OUT
