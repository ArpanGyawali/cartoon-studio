#!/usr/bin/env python3
"""Film F01 music: place cues by row/line anchors (timing.json), duck under every voice line, write one 48 kHz stereo music track.
Re-run after any re-timing (e.g. the creator's narration): nothing here is in absolute seconds. Cue sheet: films/F01-mona-lisa/sound.md.
Usage: f01_score.py <wav dir> <out.wav>"""
import json, sys
import numpy as np, soundfile as sf
SR = 48000
T = json.load(open("src/films/F01/roughcut/timing.json")); FPS = 30
ROW = {r["row"]: r for r in T["rows"]}; LINE = {l["id"]: l for l in T["lines"]}
W = json.load(open("public/films/F01/voice/words.json"))
R0 = lambda r, o=0.0: ROW[r]["from"] / FPS + o
R1 = lambda r, o=0.0: ROW[r]["to"] / FPS + o
ON = lambda i, o=0.0: LINE[i]["speechOn"] / FPS + o
OFF = lambda i, o=0.0: LINE[i]["speechOff"] / FPS + o
MIS, MIN, WAL = "Comic_Game_Loop_-_Mischief", "Managing_Mischief", "A_Waltz_For_Naseem"
# file, start in the track (s), film in, film out, level (RMS dBFS when nobody talks), duck (dB under voice), fade in, fade out
CUES = [
    (MIS, 0.0, R0("1"), R0("2", 0.08), -25, 10, 0.05, 0.03),                       # sneaking; dies on the clink
    (MIS, 0.0, OFF("r008_narrator", 0.25), ON("r009_narrator_b", -0.18), -24, 11, 0.04, 0.03),  # title; cut dead for "Hold that thought."
    (MIN, 0.0, OFF("r016_chief", 0.3), ON("r018_narrator", -0.08), -23, 11, 0.1, 0.03),  # the theft; stops for "Slight problem"
    (MIN, 20.0, R0("19", -0.1), R1("19", -0.1), -25, 11, 0.15, 0.4),               # down the stairs
    (MIS, 9.0, R0("22"), R1("22", -0.05), -24, 11, 0.06, 0.25),                    # home with the Mona Lisa, jaunty
    ("Attic_Secrets", 0.0, R0("27", 0.1), ON("r028_newsboy", -0.1), -26, 12, 0.15, 0.2),  # newsreel panic
    ("Wakka_Wakka", 0.0, R0("36", 0.1), ON("r037_magistrate", -0.15), -26, 12, 0.1, 0.12),  # Picasso and the poet; cut dead for the courtroom
    (WAL, 33.0, OFF("r044_narrator_b", 0.1), R1("44"), -27, 9, 0.4, 0.5),           # "expensive tablecloth": a little sadness
    (WAL, 120.0, ON("r045_narrator_c", -0.2), R1("45", -0.2), -27, 12, 0.5, 0.6),   # two years in a trunk
    (WAL, 33.0, R0("54", -0.35), R0("55", 0.2), -24, 9, 0.6, 0.9),                  # the reveal, sincere
    ("Village_Tarantella", 0.0, R0("59", 0.1), R1("61", -0.2), -27, 12, 0.2, 0.9),  # the Italian tour
    (MIS, 0.0, OFF("r071_sure", 2.8), R1("71", -0.05), -26, 11, 0.05, 1.2),         # end scene: the title theme again, under the bell
]


def main(wavdir, out):
    n = int(T["total"] / FPS * SR); mix = np.zeros((n, 2), np.float32)
    voice = np.zeros(n // 480 + 1, np.float32)          # 100 Hz talk flag
    for l in T["lines"]:
        voice[int((l["speechOn"] / FPS - 0.18) * 100):int((l["speechOff"] / FPS + 0.12) * 100)] = 1
    env = np.zeros_like(voice); x = 0.0
    for i, v in enumerate(voice):                       # 0.15 s down, 0.5 s up
        x += (v - x) * (1 - np.exp(-0.01 / (0.06 if v > x else 0.22))); env[i] = x
    last = 0.0
    for f, st, a, b, lvl, duck, fi, fo in CUES:
        assert a >= last - 0.01 and b > a, (f, a, b, last); last = b
        y, sr = sf.read(f"{wavdir}/{f}.wav", dtype="float32"); assert sr == SR
        N = int((b - a) * SR); y = y[int(st * SR):]
        if f == MIS and len(y) < N:                     # made to loop
            y = np.concatenate([y] + [sf.read(f"{wavdir}/{f}.wav", dtype="float32")[0]] * 2)
        y = y[:N].copy(); assert len(y) >= N - 10, (f, len(y) / SR, b - a)
        y *= 10 ** ((lvl - 20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-9)) / 20)
        t = np.arange(len(y)) / SR; L = len(y) / SR
        g = np.minimum(np.clip(t / fi, 0, 1), np.clip((L - t) / fo, 0, 1))
        s = int(a * SR); e = env[np.minimum((np.arange(len(y)) + s) // 480, len(env) - 1)]
        y *= (g * 10 ** (-duck * e / 20))[:, None]
        mix[s:s + len(y)] += y[: max(0, n - s)]
        print(f"{f:30s} {a:7.2f} - {b:7.2f}  ({b - a:.1f} s)")
    print(f"music on {sum(c[3] - c[2] for c in CUES) / (n / SR) * 100:.1f}% of the film; peak {np.abs(mix).max():.2f}")
    sf.write(out, mix, SR, subtype="PCM_24")


main(*sys.argv[1:3])
