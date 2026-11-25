#!/usr/bin/env python3
"""Film F01 rough cut: generate remotion/src/films/F01/roughcut/timing.ts, the single timing source for the
rough cut and, later, the animation.

Inputs (read only):
  films/F01-mona-lisa/voice/lines-final.json   (parse of script-v1.3.md, approved) script rows (act, planned slot, hold) and their line ids, with the
                                               script's in-row pauses ("(beat)" 0.5 s, long beats 1.0 s,
                                               "(squeak)" 0.6 s, 0.3 s between speakers) as pre_pause/pause_after
  remotion/public/films/F01/voice/manifest.json  the final voice files (file, duration, speech, flags)
  remotion/public/films/F01/voice/*.wav          measured speech onset/offset (10 ms RMS, peak-35 dB, like
                                                 voice_pipeline.span) so lines butt up on real speech, not on
                                                 the files' room-tone heads/tails

Row rule: row = PRE (picture before the first line) + its lines, each placed on its measured speech span, with
the script's pauses between them + the script's hold + TAIL of picture (+ EXTRA where the script has a visual gag
after the last word). Visual-only rows keep their planned slot from the script. Everything is in frames (30 fps),
rounded once per boundary, so nothing drifts.

Run: python3 remotion/scripts/f01_roughcut_timing.py   (light: reads 101 short wavs; prints the act table)
"""
import json
import re
from pathlib import Path

import numpy as np
import soundfile as sf

REPO = Path(__file__).resolve().parents[2]
LINES = REPO / "films/F01-mona-lisa/voice/lines-final.json"
PUB = REPO / "remotion/public/films/F01/voice"
OUT = REPO / "remotion/src/films/F01/roughcut/timing.ts"
FPS = 30
PRE = 0.25   # s of picture before a row's first line
TAIL = 0.8   # s of picture after a row's last line (plus the script hold); v3: 1.0 -> 0.8 to fit 10:00
# extra picture after the last line where the script puts a visual gag / sting after the words
TAIL_PLAIN = 0.60  # v1.4: rows of acts 1-4 with no gag after the words (no EXTRA) leave a little sooner (film under 10:00)
PLAIN_OFF = {"7", "8", "9", "44", "54", "67", "69", "70"}  # protected beats keep the full TAIL
EXTRA = {"10": 0.6, "21": 0.4, "23": 0.6, "26": 0.6, "26b": 0.4, "38": 0.4, "42": 0.8, "55": 1.2,
         "56": 0.4, "57": 0.4, "58": 0.5, "59": 0.5, "60": 0.5, "64": 0.8, "66": 2.5, "67": 2.6, "68": 0.8, "68b": 0.4, "69": 0.6, "71": 2.0}
END_BLACK = 0.4  # row 70 "cut to black", then the end scene (row 71; no black at the very end: end screen)
GAP_AFTER = {"r045_narrator_b": 2.0, "r045_sure": 1.1, "r071_sure": 4.3}  # s after this line: the sign (45), the plumber + the bell (71)
MIDROLL_AFTER = {"42": "MID-ROLL 1", "58": "MID-ROLL 2"}

# rows whose picture is one storyboard frame -> SB id (framing per row lives in framing.ts)
KEYWORDS = {  # extra highlight words (lower case, no punctuation) on top of numbers and proper names
    "plumber", "door", "handle", "photographers", "nobody", "noticed", "clumsiest", "hero", "thief", "rich",
    "macaroni", "italian", "glass", "closed", "smocks", "smock", "hi-vis", "hooks", "towers", "closet", "walked",
    "million", "heavier", "locked", "opened", "ditch", "passed", "gone", "worthless", "mind", "checked",
    "leaflets", "rewards", "insane", "lover", "thumbprint", "match", "fingerprint", "theories", "mastermind",
    "monocle", "yacht", "room", "poet", "stone", "heads", "midnight", "never", "four", "subscribe", "cleared", "wall", "flowers",
    "nothing", "mondays", "knocked", "believed", "fortune", "tablecloth", "right", "damp", "false", "bottom",
    "advice", "discount", "madman", "real", "expenses", "fine", "astonished", "divine", "patriot",
    "poor", "property", "perfect", "dinner", "statement", "law", "disagreed", "celebrity", "trial",
    "italy", "france", "big", "smaller", "carry", "false", "seriously", "nobody", "money", "decide",
    "imbecile", "worst", "roommate", "passports", "search", "travel", "friendship", "whopping", "advice",
    "appeal", "seven", "months", "archduke", "bigger", "renamed", "lawyers", "famous", "hotel",
}
SMALL = {"I", "A", "The", "And", "But", "In", "On", "Then", "One", "So", "To", "He", "She", "It", "They", "His",
         "Her", "Its", "That", "This", "Why", "Or", "Where", "What", "Who", "Both", "Either", "Neither", "By",
         "Next", "Meet", "Inside", "Out", "Put", "First", "Ha", "Oi", "Excuse", "Let", "Years", "Two", "Fewer",
         "Meanwhile", "People", "At", "An", "Me", "Duveen's"}


def span(fp):
    y, sr = sf.read(str(fp), dtype="float32")
    if y.ndim > 1:
        y = y.mean(1)
    hop = sr // 100
    n = len(y) // hop
    e = np.sqrt(np.mean(y[: n * hop].reshape(n, hop) ** 2, axis=1))
    thr = max(10 ** (-55 / 20), e.max() * 10 ** (-35 / 20))
    on = np.where(e > thr)[0]
    return on[0] / 100, (on[-1] + 1) / 100, len(y) / sr


def norm(w):
    return re.sub(r"[^a-z0-9'\-]", "", w.lower())


def hot_words(words):
    hot = []
    for i, w in enumerate(words):
        t = w["text"]
        bare = re.sub(r"[^\w'\-]", "", t)
        sentence_start = i == 0 or re.search(r"[.?!:…]$", words[i - 1]["text"])
        if re.search(r"\d", t) or norm(t) in KEYWORDS:
            hot.append(i)
        elif bare[:1].isupper() and not sentence_start and bare not in SMALL:
            hot.append(i)
    return hot


def fr(s):
    return int(round(s * FPS))


def main():
    data = json.loads(LINES.read_text())
    lines = {l["id"]: l for l in data["lines"]}
    man = {m["id"]: m for m in json.loads((PUB / "manifest.json").read_text())["lines"]}
    words = json.loads((PUB / "words.json").read_text())
    rows_out, lines_out, acts = [], [], {}
    t = 0.0
    for r in data["rows"]:
        start = t
        if not r["lines"]:
            t += r["slot"]
        else:
            t += PRE
            for lid in r["lines"]:
                l, m = lines[lid], man[lid]
                t += l["pre_pause"]
                on, off, dur = span(PUB / m["file"])
                at = t - on                       # file start so its speech onset lands on t
                lines_out.append(dict(
                    id=lid, row=r["row"], speaker=m["speaker"], text=m["text"], file=f"films/F01/voice/{m['file']}",
                    vo=m["vo"], onscreen=m["onscreen"], at=fr(at), speechOn=fr(t), speechOff=fr(at + off),
                    fileFrames=int(np.ceil(dur * FPS)), hot=hot_words(words[lid]["words"])))
                t = at + off + l["pause_after"] + GAP_AFTER.get(lid, 0.0)
            plain = r["act"].startswith("ACT") and r["row"] not in EXTRA and r["row"] not in PLAIN_OFF
            t += r["hold"] + (TAIL_PLAIN if plain else TAIL) + EXTRA.get(r["row"], 0.0)
        if r["row"] == "70":
            t += END_BLACK
        # snap the row boundary to a whole frame once, so the next row starts exactly there
        t = fr(t) / FPS
        rows_out.append(dict(row=r["row"], act=r["act"], from_=fr(start), to=fr(t), hold=r["hold"],
                             planned=r["slot"], lines=r["lines"], visualOnly=not r["lines"]))
        a = acts.setdefault(r["act"], [fr(start), fr(t)])
        a[1] = fr(t)
    total = fr(t)
    mid = [dict(label=lab, at=next(x["to"] for x in rows_out if x["row"] == row)) for row, lab in MIDROLL_AFTER.items()]

    # sanity: lines never overlap
    for a, b in zip(lines_out, lines_out[1:]):
        assert b["speechOn"] >= a["speechOff"], (a["id"], b["id"])

    def js(o):
        return json.dumps(o, ensure_ascii=False)
    out = ["// GENERATED by remotion/scripts/f01_roughcut_timing.py from films/F01-mona-lisa/voice/lines-final.json,",
           "// remotion/public/films/F01/voice/manifest.json and the measured speech spans of the final voice files.",
           "// Do not edit by hand: change the generator (PRE/TAIL/EXTRA) and re-run it. Single timing source for the",
           "// F01 rough cut and, later, the animation. All values are global frames at 30 fps.",
           f"// Rule: row = {PRE} s picture + lines on their speech spans with the script's pauses + hold + {TAIL} s",
           "// picture (+ EXTRA for visual gags after the words); visual-only rows keep their planned slot.",
           "",
           "export const FPS = 30;",
           f"export const TOTAL_FRAMES = {total};",
           "export type RowT = { row: string; act: string; from: number; to: number; hold: number; planned: number; lines: string[]; visualOnly: boolean };",
           "/** at = file start; speechOn/speechOff = measured speech span; hot = indices into words.json[id].words to highlight. */",
           "export type LineT = { id: string; row: string; speaker: string; text: string; file: string; vo: boolean; onscreen: boolean; at: number; speechOn: number; speechOff: number; fileFrames: number; hot: number[] };",
           "export const ROWS: RowT[] = ["]
    for r in rows_out:
        d = dict(r); d["from"] = d.pop("from_")
        d = {k: d[k] for k in ("row", "act", "from", "to", "hold", "planned", "lines", "visualOnly")}
        out.append(f"  {js(d)},")
    out.append("];")
    out.append("export const LINES: LineT[] = [")
    for l in lines_out:
        out.append(f"  {js(l)},")
    out.append("];")
    out.append("export const ACTS: { name: string; from: number; to: number }[] = " +
               js([dict(name=k, **{"from": v[0], "to": v[1]}) for k, v in acts.items()]) + ";")
    out.append(f"export const MIDROLLS: {{ label: string; at: number }}[] = {js(mid)};")
    out.append("export const ROW = Object.fromEntries(ROWS.map((r) => [r.row, r])) as Record<string, RowT>;")
    out.append("export const LINE = Object.fromEntries(LINES.map((l) => [l.id, l])) as Record<string, LineT>;")
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text("\n".join(out) + "\n")

    mmss = lambda f: f"{int(f / FPS // 60)}:{f / FPS % 60:04.1f}"
    print(f"total {mmss(total)} ({total} frames)")
    for k, (a, b) in acts.items():
        print(f"  {k:34s} {mmss(a)} - {mmss(b)}  ({mmss(b - a)})")
    for m in mid:
        print(f"  {m['label']} at {mmss(m['at'])}")
    json.dump(dict(total=total, rows=[{**{k: v for k, v in r.items() if k != 'from_'}, 'from': r['from_']} for r in rows_out],
                   lines=lines_out, acts=acts, midrolls=mid),
              open(REPO / "remotion/src/films/F01/roughcut/timing.json", "w"), indent=0, ensure_ascii=False)


if __name__ == "__main__":
    main()
