#!/usr/bin/env bash
# Compile reel/timing.ts with tsc and dump the computed table to ../renders/case001v2/timing.json
# (used by qa_case001v2.py and the report). Run from remotion/ (inside a Slurm job).
set -euo pipefail
cd "$(dirname "$0")/.."
OUTDIR=logs/tt
rm -rf "$OUTDIR"
npx tsc src/episodes/E001v2/reel/timing.ts --outDir "$OUTDIR" --module commonjs --target es2020 --resolveJsonModule --esModuleInterop --skipLibCheck >/dev/null
mkdir -p ../renders/case001v2
node -e '
const t = require("./logs/tt/src/episodes/E001v2/reel/timing.js");
const out = { fps: t.FPS, total: t.TOTAL, marks: t.M, lines: t.L, scenes: t.SCENES, gags: t.G, captions: t.CAPTIONS, pushes: t.PUSHES, pulls: t.PULLS, cuts: t.CUTS };
require("fs").writeFileSync("../renders/case001v2/timing.json", JSON.stringify(out, null, 1));
console.log("total", t.TOTAL, "frames =", (t.TOTAL / 30).toFixed(2), "s");
for (const s of t.SCENES) console.log("scene", s.n, s.from, s.to, (s.from/30).toFixed(2));
'
