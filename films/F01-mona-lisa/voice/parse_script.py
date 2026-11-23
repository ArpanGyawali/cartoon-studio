"""F01 table read: parse the HEAR column of a film script into lines.json (row order).

    python parse_script.py [script-v1.md]      -> lines.json next to this file

Rules (TABLEREAD brief, 2026-11-23): one entry per spoken piece, in row order. Stage directions in parentheses are
skipped; "(beat)" between quotes = a 0.4 s pause; any other parenthetical between two quotes of the same speaker
(e.g. "(squeak)") = a 0.5 s pause for the sound; "(V.O.)", "(hand on heart)", ", not blinking" are speaker notes;
"(Qn)" tags are dropped. Rows without speech are kept with no lines (visual time). Mid-roll rows ("—") are skipped.
tts = the text sent to Chatterbox (numbers spelled out, a few respellings); text = the script spelling.
"""
import json, re, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SCRIPT = Path(sys.argv[1]) if len(sys.argv) > 1 else HERE.parent / "script-v1.md"

TOKEN = re.compile(r'"(?P<q>[^"]*)"'
                   r'|\((?P<dir>[^)]*)\)'
                   r'|(?P<spk>[A-ZÉ][A-ZÉ.\-]*(?: [A-ZÉ.\-]+)*)(?:\s*\((?P<note>[^)]*)\))?(?:,\s*[a-z][^:"]*)?:')
ACT = re.compile(r"^## (.+?) \(")
SPEAKER_ID = {"MR. SURE": "sure", "CO-WORKER": "coworker", "BÉROUD": "beroud"}

# TTS-only rewrites (the script spelling stays in `text`)
TTS_SUB = [
    (r"\b1911\b", "nineteen eleven"), (r"\b1910\b", "nineteen ten"), (r"\b1914\b", "nineteen fourteen"),
    (r"\b7 a\.m\.", "seven a.m."), (r"\bhi-vis\b", "high-viz"),
]


def secs(t):
    m, s = t.strip("~ ").split(":")
    return int(m) * 60 + int(s)


def cells(line):
    return [c.strip() for c in line.strip().strip("|").split("|")]


def parse_hear(hear):
    """-> list of (speaker, [piece, ...]) where a piece is str or float (pause seconds)."""
    out, spk, note = [], None, None
    for m in TOKEN.finditer(hear):
        if m.group("spk"):
            spk, note = m.group("spk").strip(), (m.group("note") or "")
            out.append([spk, note, []])
        elif m.group("q") is not None:
            if spk is None:
                raise SystemExit(f"quote without speaker: {hear!r}")
            out[-1][2].append(m.group("q").strip())
        else:
            d = m.group("dir").strip().lower()
            if out and out[-1][2] and not re.fullmatch(r"q\d+.*|dramatised|no narration", d):
                out[-1][2].append(0.4 if d == "beat" else 0.5)
    return [(s, n, [p for i, p in enumerate(ps) if not (isinstance(p, float) and i == len(ps) - 1)]) for s, n, ps in out]


def tts_text(t):
    for a, b in TTS_SUB:
        t = re.sub(a, b, t)
    return t


def main():
    rows, act = [], None
    for line in SCRIPT.read_text().splitlines():
        m = ACT.match(line)
        if m:
            act = m.group(1)
            continue
        if not re.match(r"^\| *\d+ *\|", line):
            continue
        c = cells(line)
        num, time, see, hear = int(c[0]), c[1], c[2], c[3]
        rows.append(dict(row=num, act=act, time=secs(time), see=see, hear=hear, sfx=c[4]))
    # planned slot = next row's time - this row's time; the last row runs to the end of its act heading (PAYOFF 9:05)
    end = 9 * 60 + 5
    for r, nxt in zip(rows, rows[1:] + [None]):
        r["slot"] = (nxt["time"] if nxt else end) - r["time"]
        h = re.search(r"[Hh]old (\d+(?:\.\d+)?) s", r["see"] + " " + r["sfx"])
        f = re.search(r"\((\d+) frames\)", r["see"] + " " + r["sfx"])
        r["hold"] = float(h.group(1)) if h else (int(f.group(1)) / 30 if f else 0.0)
    lines = []
    for r in rows:
        r["lines"] = []
        for spk, note, pieces in parse_hear(r["hear"]):
            sid = SPEAKER_ID.get(spk, spk.lower())
            k = 0
            for i, p in enumerate(pieces):
                if isinstance(p, float):
                    lines[-1]["pause_after"] = p
                    continue
                k += 1
                lid = f"r{r['row']:02d}_{sid}{'' if k == 1 else k}"
                while any(l["id"] == lid for l in lines):
                    lid += "b"
                e = dict(id=lid, row=r["row"], speaker=sid, text=p, tts=tts_text(p), pause_after=0.25)
                if note:
                    e["note"] = note
                lines.append(e)
                r["lines"].append(lid)
        # the gap after a row's last line is not a pause (the row slot handles it)
        if r["lines"]:
            next(l for l in lines if l["id"] == r["lines"][-1])["pause_after"] = 0.0
    out = dict(script=str(SCRIPT.relative_to(HERE.parents[2])), note=__doc__.strip().splitlines()[0],
               rows=[{k: r[k] for k in ("row", "act", "time", "slot", "hold", "lines")} for r in rows], lines=lines)
    (HERE / "lines.json").write_text(json.dumps(out, indent=1, ensure_ascii=False))
    spk = {}
    for l in lines:
        spk[l["speaker"]] = spk.get(l["speaker"], 0) + len(l["text"].split())
    print(f"{len(rows)} rows, {len(lines)} lines; words by speaker: {spk}")


if __name__ == "__main__":
    main()
