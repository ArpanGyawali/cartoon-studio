#!/usr/bin/env bash
# Start a new film's code from the F01 engine (camera, performers, lip sync, captions, bubbles, timing, score).
#   scripts/film-scaffold.sh F02 F02-mincemeat          (from remotion/; text only, fine on a login node)
# Copies the ENGINE only; rows, sets, cast members, gags and SFX are new per film. Never overwrites an existing film.
# ROOT=<repo> writes to another checkout (tests).
set -euo pipefail
NEW=$1 SLUG=$2; new=${NEW,,}; ROOT=${ROOT:-$(cd "$(dirname "$0")/../.." && pwd)}; R=$ROOT/remotion
[[ $NEW =~ ^F[0-9]{2}$ && $NEW != F01 ]] || { echo "film id like F02" >&2; exit 2; }
S=$R/src/films/F01; D=$R/src/films/$NEW
[ ! -e "$D" ] && [ ! -e "$R/scripts/${new}_roughcut_timing.py" ] || { echo "$NEW already exists" >&2; exit 2; }
mkdir -p "$D"/{anim,roughcut,acts,cast} "$R/public/films/$NEW/voice"
swap() { sed -e "s/F01-mona-lisa/$SLUG/g" -e "s/F01/$NEW/g" -e "s/f01_/${new}_/g" -e "s/f01anim/${new}anim/g" "$1"; }
for f in clock.tsx face.ts ik.ts Performer.tsx Shot.tsx; do swap "$S/anim/$f" > "$D/anim/$f"; done
for f in anchors.ts Captions.tsx Bubbles.tsx; do swap "$S/roughcut/$f" > "$D/roughcut/$f"; done
# people: F01's Person, costumes and hats are shared (import, never edit); this film's cast goes in cast/cast.tsx
echo 'export * from "../../F01/cast/Person";' > "$D/cast/Person.tsx"
cat > "$D/roughcut/sfx.ts" <<T
// $NEW SFX cues (see films/F01/roughcut/sfx.ts for the pattern): licensed files logged in brand/sound-credits.md only.
import type { Anchor } from "./anchors";
export type Cue = { row: string; at?: Anchor; file: string; gain: number; note: string };
export const CUES: Cue[] = [];
T
for f in roughcut_timing anim_mouths score; do swap "$R/scripts/f01_$f.py" > "$R/scripts/${new}_$f.py"; done
python3 - "$R/scripts/${new}_roughcut_timing.py" "$R/scripts/${new}_score.py" <<'P'
import re, sys
t, s = sys.argv[1:]
x = open(t).read()   # F01's row-specific timing is blanked; general pacing (PRE, TAIL, TAIL_PLAIN) is kept
for pat, new in [(r"PLAIN_OFF = \{[^}]*\}", "PLAIN_OFF = set()"), (r"EXTRA = \{[^}]*\}", "EXTRA = {}"),
                 (r"GAP_AFTER = \{[^}]*\}", "GAP_AFTER = {}"), (r"MIDROLL_AFTER = \{[^}]*\}", "MIDROLL_AFTER = {}"),
                 (r"KEYWORDS = \{[^}]*\}", "KEYWORDS = set()"), (r'r\["row"\] == "70"', 'r["row"] == BLACK_AFTER_ROW'),
                 (r"(?m)^END_BLACK = ", 'BLACK_AFTER_ROW = ""  # row before the end scene\nEND_BLACK = ')]:
    x, n = re.subn(pat, new, x, count=1); assert n == 1, pat
open(t, "w").write(x)
y = open(s).read()
y, n = re.subn(r"(?s)CUES = \[.*?\n\]", "CUES = [\n]", y, count=1); assert n == 1
y = y.replace("if f == MIS and len(y) < N:                     # made to loop", "if f in LOOPS and len(y) < N:")
y, n = re.subn(r"(?m)^MIS, MIN, WAL = .*$", "LOOPS = set()  # tracks made to loop", y, count=1); assert n == 1
open(s, "w").write(y)
P
echo "$NEW scaffolded. Next: voices in public/films/$NEW/voice, then scripts/${new}_roughcut_timing.py and ${new}_anim_mouths.py,"
echo "bubble colours per speaker in roughcut/Bubbles.tsx, cast/cast.tsx, sets, acts/ (Film pattern: F01/acts/Act1.tsx), Root.tsx."
