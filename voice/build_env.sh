#!/bin/bash
# Rebuild the local TTS env from voice/requirements.lock as ONE tarball on punim0406 (see voice/SETUP.md).
# CPU job, never on the login node:   sbatch voice/build_env.sh
# Needs outbound internet on the compute node (PyPI + github for the spaCy model). If the node has none, run
# ONLY the download step on the login node first (see SETUP.md, "offline fallback") and resubmit.
#SBATCH --job-name=cv-build-env
#SBATCH --account=punim0401
#SBATCH --partition=sapphire
#SBATCH --cpus-per-task=4
#SBATCH --mem=16G
#SBATCH --time=01:00:00
#SBATCH --output=/data/gpfs/projects/punim0406/cartoon_voice/logs/build_env_%j.out
set -euo pipefail
REPO=/data/gpfs/projects/punim0401/Arpan/cart-std/cartoon-channel
CV=/data/gpfs/projects/punim0406/cartoon_voice
UV="${UV:-$HOME/.local/bin/uv}"
# Build in node-local /tmp at the exact path the jobs unpack to (/tmp/cvenv): venvs are not relocatable.
export UV_CACHE_DIR=${UV_CACHE_DIR:-/tmp/cvenv_uvcache} UV_PYTHON_INSTALL_DIR=/tmp/cvenv/python UV_LINK_MODE=copy
rm -rf /tmp/cvenv && mkdir -p /tmp/cvenv
$UV venv --python 3.11.12 /tmp/cvenv/tts
$UV pip install --python /tmp/cvenv/tts/bin/python -r $REPO/voice/requirements.lock ${UV_OFFLINE:+--offline}
/tmp/cvenv/tts/bin/python -c "import chatterbox.tts, chatterbox.tts_turbo, kokoro, faster_whisper, imageio_ffmpeg, en_core_web_sm; print('imports ok')"
mkdir -p $CV/envs
( cd /tmp && tar -cf $CV/envs/cvenv_tts_py311.tar.new cvenv/tts cvenv/python ) && mv $CV/envs/cvenv_tts_py311.tar.new $CV/envs/cvenv_tts_py311.tar
du -sh /tmp/cvenv $CV/envs/cvenv_tts_py311.tar
