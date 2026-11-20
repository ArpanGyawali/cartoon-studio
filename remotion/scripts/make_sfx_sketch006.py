#!/usr/bin/env python3
"""Original sound effects for sketch #006 "I Can't Wait", synthesised with numpy/scipy (no third-party audio),
plus the phone-filtered copies of GIRL 0 / GIRL 1 (heard through his phone in shot 1).

Extends make_sfx_sketch004.py / make_sfx_case002.py / make_sfx_v2.py (imports their helpers). Writes
remotion/public/episodes/006/sfx/*.wav: 48 kHz mono 24-bit, high-passed for phone speakers, trimmed tight, short
fades, peak-normalised to -3 dBFS. Deterministic (each effect has its own seed). Also writes sfx/README.md.
record_scratch.wav in the same folder is NOT made here: it is the Remotion SFX library file (brand/sound-credits.md).

Phone filter: public/episodes/006/mix/girl_00_phone.wav, girl_01_phone.wav, made from the read-only takes in
public/episodes/006/voice/ (band-pass 320-3400 Hz, gentle tanh crunch, a touch of 8 kHz-ish bit grit, level matched
to the clean take's RMS). The voice folder is never written.

Usage (from remotion/, through Slurm):
  scripts/slurm.sh --cpus 2 --mem 4G --time 00:10:00 -- 'python3 scripts/make_sfx_sketch006.py'
"""
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy.signal import butter, resample_poly, sosfilt

sys.path.insert(0, str(Path(__file__).resolve().parent))
from make_sfx_v2 import SR, bp, env, hp, lp, saw, sine, t  # noqa: E402
from make_sfx_case002 import R, impulse_train, modal, place, resonate, tv_bp  # noqa: E402
from make_sfx_sketch004 import bubble, trim  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "episodes" / "006" / "sfx"
MIX = ROOT / "public" / "episodes" / "006" / "mix"
VOICE = ROOT / "public" / "episodes" / "006" / "voice"
SCRIPT = "remotion/scripts/make_sfx_sketch006.py"


def write(name, x, hpf=150):
    x = hp(x, hpf)
    x = trim(x)
    x = x * env(len(x), a=0.0015, r=0.015)
    x = x / (np.max(np.abs(x)) + 1e-9) * 10 ** (-3 / 20)
    sf.write(str(OUT / f"{name}.wav"), x.astype(np.float32), SR, subtype="PCM_24")
    print(f"{name}.wav {len(x) / SR:.2f} s")


def noise(rng, d):
    return rng.standard_normal(len(t(d)))


# ---------- effects ----------
def phone_pickup():
    """Call connects: a soft plastic click and a tiny line-open blip."""
    rng = R(6001)
    out = np.zeros(int(0.25 * SR))
    n = t(0.04)
    place(out, bp(rng.standard_normal(len(n)), 1500, 6000) * np.exp(-n / 0.002) + modal(n, [(2100, 0.5, 0.006)]), 0.0)
    m = t(0.09)
    place(out, sine(np.full(len(m), 1320.0)) * np.minimum(1, m / 0.005) * np.exp(-m / 0.03) * 0.35, 0.06)
    return out


def spritz():
    """Cologne atomiser: two quick pressurised puffs of fine mist."""
    rng = R(6002)
    out = np.zeros(int(0.32 * SR))
    for s, d, a in [(0.0, 0.11, 1.0), (0.15, 0.13, 0.85)]:
        n = t(d)
        puff = bp(rng.standard_normal(len(n)), 4500, 13000) * np.minimum(1, n / 0.004) * np.exp(-n / (d * 0.45))
        place(out, puff, s, a)
    return out


def toss_clunk():
    """The tossed cologne lands somewhere off-screen: a muffled glassy clunk on a cushion."""
    rng = R(6003)
    n = t(0.2)
    return lp(rng.standard_normal(len(n)), 1800) * np.exp(-n / 0.02) + modal(n, [(1650, 0.35, 0.03), (2900, 0.2, 0.02)])


def match_strike():
    """Match struck on the box: a rasping scrape, the phosphor flare, then a soft burn."""
    rng = R(6004)
    out = np.zeros(int(0.8 * SR))
    n = t(0.12)
    scrape = bp(rng.standard_normal(len(n)), 1800, 9000) * (0.4 + 0.6 * (rng.random(len(n)) > 0.6)) * np.minimum(1, n / 0.01)
    place(out, scrape, 0.0)
    m = t(0.25)
    place(out, bp(rng.standard_normal(len(m)), 600, 7000) * np.exp(-m / 0.06) * 1.3, 0.1)  # the flare (fwoosh)
    b = t(0.45)
    place(out, lp(rng.standard_normal(len(b)), 1500) * 0.15 * np.minimum(1, b / 0.05) * np.exp(-b / 0.25), 0.25)
    return out


def candle_fff():
    """The candle goes out by itself: a small sad breathy 'fff' with a faint wisp."""
    rng = R(6005)
    d = 0.55
    n = t(d)
    shape = np.minimum(1, n / 0.03) * np.exp(-n / 0.16)
    fc = 2600 - 1400 * n / d
    return tv_bp(rng.standard_normal(len(n)), fc, 1.4) * shape


def idea_ting():
    """The idea lands: a bright little bell 'ting' (two close partials, short shimmer)."""
    n = t(0.8)
    x = sine(np.full(len(n), 2093.0)) * np.exp(-n / 0.22) + 0.5 * sine(np.full(len(n), 2093 * 2.76)) * np.exp(-n / 0.08)
    x += 0.25 * sine(np.full(len(n), 2093 * 1.003)) * np.exp(-n / 0.3)
    return x * np.minimum(1, n / 0.001)


def car_stop():
    """Her car pulls up outside (through the window): a short tyre squeal-chirp and a settle."""
    rng = R(6007)
    out = np.zeros(int(0.7 * SR))
    n = t(0.28)
    f = 1100 - 300 * n / 0.28
    squeal = (sine(f) + 0.4 * sine(2.02 * f)) * (1 + 0.3 * np.sin(2 * np.pi * 31 * n)) * np.minimum(1, n / 0.02) * np.minimum(1, (0.28 - n) / 0.08)
    place(out, squeal * 0.5 + bp(rng.standard_normal(len(n)), 1500, 5000) * 0.2, 0.0)
    m = t(0.35)
    place(out, lp(rng.standard_normal(len(m)), 400) * np.exp(-m / 0.08) * 0.8, 0.26)
    return lp(out, 5000)


def door_bang():
    """He bursts out of his front door: a wooden whack."""
    rng = R(6008)
    n = t(0.3)
    return modal(n, [(170, 1, 0.06), (420, 0.6, 0.04), (760, 0.35, 0.025)]) + bp(rng.standard_normal(len(n)), 300, 4000) * np.exp(-n / 0.01)


def pin_ping():
    """The pin pings out of his teeth: a springy metallic ping with a quick pitch flick."""
    n = t(0.45)
    f = 3100 * (1 + 0.08 * np.exp(-n / 0.01))
    x = sine(f) * np.exp(-n / 0.12) + 0.4 * sine(f * 1.51) * np.exp(-n / 0.05) + 0.2 * sine(f * 2.3) * np.exp(-n / 0.03)
    return x * (1 + 0.25 * np.sin(2 * np.pi * 18 * n))


def foam_whoosh():
    """Extinguisher blast: a hard pressurised hiss with a wet foamy flutter, ~1 s."""
    rng = R(6010)
    d = 1.0
    n = t(d)
    shape = np.minimum(1, n / 0.015) * (0.75 + 0.25 * np.exp(-n / 0.12)) * np.minimum(1, (d - n) / 0.2)
    hiss = bp(rng.standard_normal(len(n)), 1200, 11000) * shape
    flutter = 1 + 0.35 * np.sin(2 * np.pi * 17 * n) * np.sin(2 * np.pi * 3.3 * n)
    body = lp(rng.standard_normal(len(n)), 500) * shape * 0.8
    out = hiss * flutter + body
    ref = np.max(np.abs(hiss))
    for s in np.sort(rng.uniform(0.05, 0.9, 26)):  # foam spatter
        place(out, bubble(rng.uniform(500, 1400), 0.04, rise=1.6, decay=0.008), s, rng.uniform(0.2, 0.45) * ref)
    return out


def door_creak():
    """The neighbour's door opens: a slow hinge creak (stick-slip), no latch."""
    rng = R(6011)
    m = t(0.75)
    rate = np.interp(m, [0, 0.25, 0.6, 0.75], [210, 420, 330, 260])
    creak = resonate(impulse_train(rate, rng, 0.08, 0.25), [(820, 1, 0.004), (1600, 0.7, 0.003), (2700, 0.4, 0.002)], 0.02)
    return creak * np.minimum(1, m / 0.1) * np.minimum(1, (0.75 - m) / 0.1)


def can_pour():
    """The watering can pours while he gets sprayed: a trickling stream on grass/foam, ~1.3 s."""
    rng = R(6012)
    d = 1.3
    n = t(d)
    shape = np.minimum(1, n / 0.08) * np.minimum(1, (d - n) / 0.25)
    stream = tv_bp(rng.standard_normal(len(n)), 1400 + 500 * np.sin(2 * np.pi * 2.1 * n), 2.0) * shape * 0.6
    out = stream
    ref = np.max(np.abs(stream))
    for s in np.sort(rng.uniform(0.02, d - 0.1, 40)):
        place(out, bubble(rng.uniform(600, 1600), 0.04, rise=1.4, decay=0.007), s, rng.uniform(0.3, 0.8) * ref)
    return lp(out, 7000)


def can_dribble():
    """The can still dribbling: three slow drips."""
    rng = R(6013)
    out = np.zeros(int(0.55 * SR))
    for s in [0.0, 0.2, 0.42]:
        place(out, bubble(rng.uniform(700, 1100), 0.06, rise=1.8, decay=0.012), s, rng.uniform(0.7, 1.0))
    return out


def pfft():
    """The extinguisher's last sad 'pfft' onto his shoe: a short weak splutter that dies."""
    rng = R(6014)
    out = np.zeros(int(0.45 * SR))
    for s, d, a in [(0.0, 0.12, 1.0), (0.15, 0.07, 0.5), (0.25, 0.05, 0.25)]:
        n = t(d)
        place(out, bp(rng.standard_normal(len(n)), 700, 6000) * np.minimum(1, n / 0.005) * np.exp(-n / (d * 0.4)), s, a)
    n = t(0.08)
    place(out, bubble(500, 0.08, rise=1.2, decay=0.02), 0.11, 0.4)
    return out


def foam_flick():
    """Proof shakes the foam off her head: a quick wet flick-flick-flick."""
    rng = R(6015)
    out = np.zeros(int(0.32 * SR))
    for i, s in enumerate([0.0, 0.08, 0.16]):
        n = t(0.05)
        place(out, bp(rng.standard_normal(len(n)), 1500, 8000) * np.exp(-n / 0.008), s, 1 - i * 0.2)
        place(out, bubble(rng.uniform(800, 1200), 0.04, rise=2, decay=0.006), s + 0.01, 0.4)
    return out


def car_door():
    """She gets out of her car: a solid car door thunk with a latch."""
    rng = R(6016)
    out = np.zeros(int(0.5 * SR))
    n = t(0.35)
    thunk = lp(rng.standard_normal(len(n)), 600) * np.exp(-n / 0.03) * 1.2 + np.sin(2 * np.pi * 95 * n) * np.exp(-n / 0.06)
    place(out, thunk, 0.0)
    m = t(0.04)
    place(out, modal(m, [(2600, 0.5, 0.006), (4100, 0.3, 0.004)]), 0.02)
    return out


def plop():
    """The foam cap slides off the snowman's head: a soft fat 'plop'."""
    n = t(0.3)
    f = 260 + 520 * (1 - np.exp(-n / 0.03))
    x = sine(f) * np.exp(-n / 0.06) * np.minimum(1, n / 0.003)
    rng = R(6018)
    m = t(0.05)
    return place(x, lp(rng.standard_normal(len(m)), 2500) * np.exp(-m / 0.006) * 0.4, 0.0)


def phone_ring():
    """Hook: a generic phone ring burst (two-tone trill, no melody, not any brand's ringtone), ~0.5 s."""
    n = t(0.5)
    gate = (np.sin(2 * np.pi * 20 * n) > 0).astype(float)
    x = (sine(np.full(len(n), 1180.0)) + 0.8 * sine(np.full(len(n), 1480.0))) * gate
    return lp(x, 6000) * np.minimum(1, n / 0.005) * np.minimum(1, (0.5 - n) / 0.03)


def spring_whoosh():
    """He springs up off the sofa: a fast rising whoosh with a cushion 'fwump' at the start."""
    rng = R(6020)
    d = 0.4
    n = t(d)
    fc = 500 + 3500 * (n / d) ** 1.5
    x = tv_bp(rng.standard_normal(len(n)), fc, 2.5) * np.sin(np.pi * n / d)
    m = t(0.12)
    return place(x, lp(rng.standard_normal(len(m)), 300) * np.exp(-m / 0.03) * 2, 0.0)


def chips_scatter():
    """The chips fly everywhere: a crinkly bag flap and a shower of light crunchy chip landings, ~1.1 s."""
    rng = R(6021)
    out = np.zeros(int(1.2 * SR))
    m = t(0.25)
    place(out, bp(rng.standard_normal(len(m)), 2000, 9000) * (rng.random(len(m)) > 0.7) * np.exp(-m / 0.08) * 1.5, 0.0)
    for s in np.sort(rng.uniform(0.25, 1.05, 22)):
        k = t(0.03)
        place(out, bp(rng.standard_normal(len(k)), 2500, 8000) * np.exp(-k / 0.004), s, rng.uniform(0.25, 0.7))
    return out


EFFECTS = [
    ("phone_ring", phone_ring, 400, "the phone rings (frame 0)", "1"),
    ("spring_whoosh", spring_whoosh, 150, "he springs up off the sofa", "2"),
    ("chips_scatter", chips_scatter, 400, "the chips fly everywhere", "2"),
    ("phone_pickup", phone_pickup, 300, "the call connects (frame 0)", "1"),
    ("spritz", spritz, 600, "cologne spritz, both sides of the neck (x2)", "1"),
    ("toss_clunk", toss_clunk, 200, "the tossed cologne lands off-screen", "1"),
    ("match_strike", match_strike, 200, "match strike + flare, lights the candle", "1"),
    ("candle_fff", candle_fff, 300, "the candle goes out by itself on the last 'wait'", "3"),
    ("idea_ting", idea_ting, 400, "his eyes land on the extinguisher", "4"),
    ("car_stop", car_stop, 200, "her car pulls up outside (through the window)", "5"),
    ("door_bang", door_bang, 120, "he bursts out of his front door", "6a"),
    ("pin_ping", pin_ping, 500, "the pin pings out of his teeth", "6a"),
    ("foam_whoosh", foam_whoosh, 150, "extinguisher blast (x2: house, neighbour)", "6a, 6c"),
    ("door_creak", door_creak, 250, "the neighbour's front door opens", "6b"),
    ("can_pour", can_pour, 250, "the watering can pours while he is sprayed", "6c"),
    ("can_dribble", can_dribble, 250, "the snowman's can still dribbling", "6d"),
    ("pfft", pfft, 200, "the last sad pfft onto his own shoe", "6d"),
    ("foam_flick", foam_flick, 300, "Proof shakes the foam off her head", "6d"),
    ("car_door", car_door, 100, "she gets out of her car", "6e"),
    ("plop", plop, 150, "the foam cap slides off the snowman", "6e"),
]


def phone_filter(name):
    """Band-limited 'through his phone' copy of a clean take (the voice folder stays read-only)."""
    x, sr = sf.read(str(VOICE / f"{name}.wav"))
    if x.ndim > 1:
        x = x.mean(axis=1)
    assert sr == SR, sr
    rms0 = np.sqrt(np.mean(x ** 2))
    y = sosfilt(butter(4, [320, 3400], "bandpass", fs=SR, output="sos"), x)
    y = sosfilt(butter(2, [1400, 2600], "bandpass", fs=SR, output="sos"), y) * 0.6 + y  # small presence peak
    g = 2.2 / (np.max(np.abs(y)) + 1e-9)
    y = np.tanh(y * g) / np.tanh(g)  # gentle crunch
    lo = resample_poly(resample_poly(y, 1, 6), 6, 1)[: len(y)]  # 8 kHz-ish grit
    y = 0.75 * y + 0.25 * lo
    y = sosfilt(butter(4, [300, 3600], "bandpass", fs=SR, output="sos"), y)
    y *= rms0 / (np.sqrt(np.mean(y ** 2)) + 1e-12)
    pk = np.max(np.abs(y))
    if pk > 10 ** (-1 / 20):
        y *= 10 ** (-1 / 20) / pk
    sf.write(str(MIX / f"{name}_phone.wav"), y.astype(np.float32), SR, subtype="PCM_24")
    print(f"mix/{name}_phone.wav {len(y) / SR:.2f} s")


def stats(path):
    x, sr = sf.read(str(path))
    return len(x) / sr, 20 * np.log10(np.max(np.abs(x)) + 1e-12)


def readme():
    rows = []
    for name, _, _, cue, shot in EFFECTS:
        d, pk = stats(OUT / f"{name}.wav")
        rows.append(f"| {name}.wav | {shot} | {cue} | {d:.2f} s | {pk:.1f} dBFS | synth: {SCRIPT} `{name}` |")
    d, pk = stats(OUT / "record_scratch.wav") if (OUT / "record_scratch.wav").exists() else (0, 0)
    rows.append(f"| record_scratch.wav | 2-3 | record scratch on \"period\" | {d:.2f} s | {pk:.1f} dBFS | Remotion SFX library `record-scratch`, unedited (see brand/sound-credits.md) |")
    text = f"""# Sketch #006 "I Can't Wait" SFX kit

All files except record_scratch.wav are original, synthesised in-house by `{SCRIPT}` (numpy/scipy, no
third-party audio, deterministic seeds), 48 kHz mono 24-bit WAV, high-passed for phone speakers, trimmed tight,
peak-normalised to -3 dBFS. record_scratch.wav is the Remotion SFX library file (https://remotion.media/record-scratch.wav),
unedited. Every file is logged in `brand/sound-credits.md`. Rebuild from remotion/:
`scripts/slurm.sh --cpus 2 --mem 4G --time 00:10:00 -- 'python3 scripts/make_sfx_sketch006.py'`.

| File | Shot | Cue | Duration | Peak | Source |
| --- | --- | --- | --- | --- | --- |
""" + "\n".join(rows) + "\n"
    (OUT / "README.md").write_text(text)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    MIX.mkdir(parents=True, exist_ok=True)
    for name, fn, hpf, _, _ in EFFECTS:
        write(name, fn(), hpf)
    for v in ["girl_00", "girl_01", "girl_02"]:
        phone_filter(v)
    readme()
    _ = (saw, lp, noise)  # helpers kept for tweaks
