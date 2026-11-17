#!/usr/bin/env bash
# Compile E002/reel/timing.ts and write the cue sheet for the sound pass:
#   src/episodes/E002/cues.json (fps, total, beats with frame ranges, cues with kit files and levels,
#   voice placements, caption pages, the punchline hold). v2: voices from public/episodes/002/voice_v2/.
# Run from anywhere inside a Slurm job (render-case002.sh calls it first).
set -euo pipefail
cd "$(dirname "$0")/.."
OUTDIR=logs/tt002
rm -rf "$OUTDIR"
npx tsc src/episodes/E002/reel/timing.ts --outDir "$OUTDIR" --rootDir . --module commonjs --target es2020 --resolveJsonModule --esModuleInterop --skipLibCheck >/dev/null
node -e '
const t = require("./logs/tt002/src/episodes/E002/reel/timing.js");
const out = { case: 2, fps: t.FPS, total: t.TOTAL, seconds: +(t.TOTAL / t.FPS).toFixed(2), version: "v2 (script-v2.md)", note: "frames are global, 30 fps; beats = one full-frame shot each; cues: file = path under public/, level = linear gain before the ~9 dB duck under speech; voice WAVs in public/episodes/002/voice_v2/", hold: t.HOLD, beats: t.BEATS, marks: t.B, voice: t.VOICE, cues: t.CUES, captions: t.CAPTIONS.map((p) => ({ from: p.from, to: p.to, line: p.line, text: p.words.map((w) => w.text).join(" "), keys: p.words.filter((w) => w.key).map((w) => w.text) })) };
require("fs").writeFileSync("src/episodes/E002/cues.json", JSON.stringify(out, null, 1));
console.log("total", t.TOTAL, "frames =", (t.TOTAL / t.FPS).toFixed(2), "s");
for (const b of t.BEATS) console.log(b.id.padEnd(5), "scene", String(b.scene).padStart(2), String(b.from).padStart(5), String(b.to).padStart(5), (b.from / t.FPS).toFixed(2).padStart(6) + " s", b.name);
for (const v of t.VOICE) console.log("voice", v.id, "file", v.start, "speech", v.speechFrom, "-", v.speechTo);
console.log("hold", t.HOLD.from, "-", t.HOLD.to);
'
rm -rf "$OUTDIR"
