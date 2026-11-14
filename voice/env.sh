# Source me: sets up the local TTS env (see voice/SETUP.md).
# punim0406 is at its FILE-COUNT quota, so the venv lives on GPFS as ONE tarball and is unpacked to node-local
# /tmp/cvenv on first use (about 1 min). The venv was built at that exact path, so it works in place.
CV=/data/gpfs/projects/punim0406/cartoon_voice
CV_ENV_TAR=$CV/envs/cvenv_tts_py311.tar
# The marker holds the tarball's mtime, so a rebuilt tarball is re-unpacked on nodes that kept an old copy.
CV_ENV_STAMP=$(stat -c %Y "$CV_ENV_TAR")
if [ "$(cat /tmp/cvenv/.ok 2>/dev/null)" != "$CV_ENV_STAMP" ]; then
  rm -rf /tmp/cvenv && tar -xf "$CV_ENV_TAR" -C /tmp && echo "$CV_ENV_STAMP" > /tmp/cvenv/.ok || { echo "env unpack failed"; return 2 2>/dev/null || exit 2; }
fi
export CV PY=/tmp/cvenv/tts/bin/python
export HF_HOME=$CV/hf_cache HF_HUB_OFFLINE=1 HF_HUB_DISABLE_TELEMETRY=1 TRANSFORMERS_OFFLINE=1
export PYTHONNOUSERSITE=1 PYTHONUNBUFFERED=1 TQDM_DISABLE=1 PYTHONWARNINGS=ignore::FutureWarning,ignore::UserWarning
export CV_REFS_DIR=$CV/refs
