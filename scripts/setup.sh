#!/usr/bin/env bash
# Deterministic part of channel setup. Safe to re-run. Changes nothing outside this folder.
set -u
cd "$(dirname "$0")/.."
ok(){ printf "  OK    %s\n" "$1"; }
miss(){ printf "  MISSING  %s\n" "$1"; }

echo "== Node =="
if command -v node >/dev/null 2>&1; then
  v=$(node -v | sed 's/v//'); major=${v%%.*}
  if [ "$major" -ge 22 ]; then ok "node $v"; else miss "node $v found, need 22 or newer (nvm install 22)"; fi
else miss "node (install Node 22+)"; fi

echo "== Git =="
if [ -d .git ]; then ok "git repo already initialised"; else
  git init -q && git add . && git commit -q -m "Starter repo" && ok "git initialised and first commit made"
fi

echo "== .env =="
[ -f .env ] && ok ".env exists" || { cp .env.example .env && ok ".env created from .env.example (fill in keys only if you use them)"; }

echo "== Command-line tools =="
for t in ffmpeg svgo vtracer whisper-cli rhubarb; do
  if command -v "$t" >/dev/null 2>&1; then ok "$t"; else miss "$t (optional until needed; see README)"; fi
done

echo "== Skills in this project =="
for s in setup-channel story-scout fact-check beat-sheet rig-builder scene-composer sound-pass render-qa weekly-report; do
  [ -f ".claude/skills/$s/SKILL.md" ] && ok "$s" || miss "$s"
done
for s in remotion-best-practices remotion-create remotion-markup remotion-render remotion-studio; do
  if [ -d ".claude/skills/$s" ] || [ -d "$HOME/.claude/skills/$s" ]; then ok "$s"; else miss "$s (run: npx skills add remotion-dev/skills)"; fi
done

echo "== Remotion project =="
[ -f remotion/package.json ] && ok "remotion/ project exists" || miss "remotion/ project (the setup-channel skill creates it)"
echo "Done."
