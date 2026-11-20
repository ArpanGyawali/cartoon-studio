#!/usr/bin/env python3
"""Original sound effects for sketch #004 "Delete for me", synthesised with numpy/scipy (no third-party audio).

Extends make_sfx_case002.py / make_sfx_v2.py (imports their helpers). Writes remotion/public/episodes/004/sfx/*.wav:
48 kHz mono 24-bit, high-passed for phone speakers, trimmed tight (leading/trailing audio below -60 dBFS cut),
short fades, peak-normalised to -3 dBFS. Deterministic: each effect has its own fixed seed.
Also writes sfx/README.md (file, cue, duration, peak, source).
The two notification pings are a generic single-note bell (no melody, no two-tone motif) so they do not
imitate any messaging app's trademark sound.

Usage (from remotion/, through Slurm):
  scripts/slurm.sh --cpus 2 --mem 4G --time 00:10:00 -- 'python3 scripts/make_sfx_sketch004.py'
"""
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

sys.path.insert(0, str(Path(__file__).resolve().parent))
from make_sfx_v2 import SR, bp, env, hp, lp, sine, t  # noqa: E402
from make_sfx_case002 import R, modal, place, tv_bp  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "episodes" / "004" / "sfx"
SCRIPT = "remotion/scripts/make_sfx_sketch004.py"


def trim(x, floor_db=-60.0, pad=0.004):
    """Cut leading/trailing audio quieter than floor_db relative to the peak (keeps a tiny pad)."""
    thr = np.max(np.abs(x)) * 10 ** (floor_db / 20)
    idx = np.flatnonzero(np.abs(x) > thr)
    if not len(idx):
        return x
    p = int(pad * SR)
    return x[max(0, idx[0] - p): min(len(x), idx[-1] + p)]


def write(name, x, hpf=150):
    x = hp(x, hpf)
    x = trim(x)
    x = x * env(len(x), a=0.0015, r=0.015)
    x = x / (np.max(np.abs(x)) + 1e-9) * 10 ** (-3 / 20)
    sf.write(str(OUT / f"{name}.wav"), x.astype(np.float32), SR, subtype="PCM_24")
    print(f"{name}.wav {len(x) / SR:.2f} s")


def bubble(f0, dur, rise=1.8, decay=0.012):
    """Minnaert-style bubble: a sine whose pitch rises as it decays (the 'blip' of liquid)."""
    n = t(dur)
    f = f0 * (1 + rise * n / dur)
    return sine(f) * np.exp(-n / decay) * np.minimum(1, n / 0.0008)


# ---------- effects ----------
def bell(f0, dur, decay, bright=1.0):
    """The channel's generic notification bell: soft mallet on a small bar (inharmonic partials)."""
    n = t(dur)
    f = f0 * (1 + 0.012 * np.exp(-n / 0.01))  # tiny pitch dip on the strike, then steady
    body = (sine(f) * np.exp(-n / decay)
            + 0.45 * bright * sine(f * 2.0) * np.exp(-n / (decay * 0.55))
            + 0.22 * bright * sine(f * 3.01) * np.exp(-n / (decay * 0.3))
            + 0.08 * bright * sine(f * 4.2) * np.exp(-n / (decay * 0.15)))
    return body * np.minimum(1, n / 0.0015)


def notif_ping():
    """Hook: light chat ping. One bright note (B6-ish), quick decay; fires 3 times rapidly."""
    rng = R(4001)
    x = bell(1975, 0.32, 0.075)
    m = t(0.01)
    click = bp(rng.standard_normal(len(m)), 3000, 9000) * np.exp(-m / 0.0015) * 0.25
    return place(x, click, 0.0)


def notif_big():
    """Shot 6: the boss ping. Same bell, an octave-and-a-bit lower, fuller, with a sub thump and ~0.8 s ring-out."""
    rng = R(4002)
    n = t(0.9)
    x = bell(988, 0.9, 0.26, bright=1.2)
    x += 0.35 * bell(988 * 1.004, 0.9, 0.22, bright=0.6)  # slight detune: shimmer / ring
    x += 0.5 * sine(np.full(len(n), 247)) * np.exp(-n / 0.07)  # low body so it lands like a hit
    m = t(0.012)
    x = place(x, bp(rng.standard_normal(len(m)), 2500, 8000) * np.exp(-m / 0.002) * 0.3, 0.0)
    return x


def glass_tap(rng):
    n = t(0.05)
    tick = bp(rng.standard_normal(len(n)), 1800, 7000) * np.exp(-n / 0.0012)
    ring = modal(n, [(rng.uniform(3000, 3400), 0.35, 0.006), (rng.uniform(5200, 5800), 0.2, 0.004)])
    thud = np.sin(2 * np.pi * rng.uniform(170, 230) * n) * np.exp(-n / 0.012) * 0.6  # thumb pad
    return tick + ring + thud


def tap_tap():
    """Shot 1: frantic thumb taps on the phone glass, 6 uneven taps in ~0.6 s."""
    rng = R(4003)
    out = np.zeros(int(0.7 * SR))
    times = [0.0, 0.095, 0.205, 0.29, 0.40, 0.52]
    for s, a in zip(times, [1.0, 0.8, 0.95, 0.75, 1.0, 0.85]):
        place(out, glass_tap(rng), s + rng.uniform(-0.008, 0.008) * (s > 0), a)
    return out


def msg_pop():
    """Shot 5: a soft bubble pop per chat message (rounded, not clicky)."""
    rng = R(4004)
    n = t(0.11)
    f = 420 + 700 * (1 - np.exp(-n / 0.018))
    x = sine(f) * np.exp(-n / 0.03) * np.minimum(1, n / 0.002)
    x += 0.3 * sine(2 * f) * np.exp(-n / 0.015)
    m = t(0.02)
    return place(x, lp(rng.standard_normal(len(m)), 3000) * np.exp(-m / 0.003) * 0.15, 0.0)


def suck_air(rng, n, center, q=4.0, wobble=0.0):
    """Air drawn across the lip of a hot drink: band-limited noise through a moving narrow resonance."""
    fc = center * (1 + wobble * np.sin(2 * np.pi * 3.1 * n) + 0.5 * wobble * np.sin(2 * np.pi * 7.3 * n + 1))
    turb = 1 + 0.6 * lp(rng.standard_normal(len(n)), 25) * 4  # slow turbulent flutter
    return tv_bp(rng.standard_normal(len(n)), fc, q=q) * np.clip(turb, 0.2, 2.0)


def sip():
    """Shot 4: Mum's long slow chai sip, ~1.1 s. Air drawn in, a few small liquid blips, a soft swallow-free tail."""
    rng = R(4005)
    d = 1.12
    n = t(d)
    shape = np.clip(n / 0.12, 0, 1) * np.clip((d - n) / 0.25, 0, 1) * (0.75 + 0.25 * np.sin(np.pi * n / d))
    air = suck_air(rng, n, 1900, q=3.0, wobble=0.12) * shape
    hiss = bp(rng.standard_normal(len(n)), 4000, 9000) * shape * 0.25
    out = air + hiss
    for s in np.sort(rng.uniform(0.15, 0.85, 9)):  # the liquid: sparse small blips
        place(out, bubble(rng.uniform(700, 1500), 0.05, rise=1.5, decay=0.008), s, rng.uniform(0.25, 0.55) * np.max(np.abs(air)))
    return lp(out, 7000)


def slurp():
    """Shot 6 off-screen: exaggerated long slurp, ~1.2 s. Gurgling, pitch-swept resonance, dense bubbles, ends on a pop."""
    rng = R(4006)
    d = 1.22
    n = t(d)
    shape = np.clip(n / 0.06, 0, 1) * np.clip((d - n) / 0.12, 0, 1) * (0.7 + 0.3 * np.sin(2 * np.pi * 2.3 * n) ** 2)
    sweep = 900 + 1400 * (n / d) + 250 * np.sin(2 * np.pi * 5.5 * n)  # the 'sluuurp' vowel rising
    air = tv_bp(rng.standard_normal(len(n)), sweep, q=5.0)
    gate = np.clip(0.55 + 0.45 * np.sign(np.sin(2 * np.pi * 11 * n + rng.uniform(0, 1))) * np.abs(lp(rng.standard_normal(len(n)), 40)) * 6, 0.15, 1.0)
    air = air * shape * lp(gate, 60)
    out = air + bp(rng.standard_normal(len(n)), 3500, 8000) * shape * 0.18
    ref = np.max(np.abs(air))
    for s in np.sort(rng.uniform(0.05, 1.05, 34)):  # dense gurgle
        place(out, bubble(rng.uniform(450, 1300), 0.06, rise=2.2, decay=rng.uniform(0.008, 0.016)), s, rng.uniform(0.35, 0.8) * ref)
    place(out, bubble(600, 0.08, rise=2.5, decay=0.02), d - 0.1, 0.9 * ref)  # last lip pop
    return lp(out, 7500)


def phone_whoosh():
    """Shot 5: Mum turns the phone to camera, a short airy whoosh, ~0.35 s."""
    rng = R(4007)
    d = 0.36
    n = t(d)
    shape = np.sin(np.pi * np.clip(n / d, 0, 1)) ** 1.5 * np.exp(-n / 0.4)
    fc = 700 + 2600 * np.sin(np.pi * n / d) ** 2
    return lp(tv_bp(rng.standard_normal(len(n)), fc, q=2.2), 4500) * shape  # lp: keep it airy, not hissy


def mug_clink():
    """Mug set down on a counter: a soft ceramic tok with a tiny settle tap."""
    rng = R(4008)
    out = np.zeros(int(0.35 * SR))
    cer = [(2140, 1, 0.025), (3870, 0.55, 0.016), (5650, 0.3, 0.009)]
    for s, a in [(0.0, 1.0), (0.045, 0.28)]:
        n = t(0.12)
        hit = (modal(n, cer) * 0.7
               + np.sin(2 * np.pi * 190 * n) * np.exp(-n / 0.025) * 0.8  # counter body
               + bp(rng.standard_normal(len(n)), 1500, 6000) * np.exp(-n / 0.0015) * 0.4)
        place(out, hit, s, a)
    return lp(out, 6500)  # 'soft': roll off the sharp top


EFFECTS = [
    ("notif_ping", notif_ping, 300, "light chat ping (x3, rapid) in the hook", 1),
    ("notif_big", notif_big, 150, "the boss notification: bigger, lower ping with ring-out", 6),
    ("tap_tap", tap_tap, 150, "frantic thumb taps on glass (6 taps, 0.6 s)", 1),
    ("msg_pop", msg_pop, 250, "soft pop per chat message (x4)", 5),
    ("sip", sip, 250, "Mum's long slow chai sip (the sip beat)", 4),
    ("slurp", slurp, 200, "off-screen exaggerated chai slurp (last beat)", 6),
    ("phone_whoosh", phone_whoosh, 250, "Mum turns the phone to camera", 5),
    ("mug_clink", mug_clink, 150, "chai mug set down on the counter (soft)", "4"),
]


def stats(path):
    x, sr = sf.read(str(path))
    return len(x) / sr, 20 * np.log10(np.max(np.abs(x)) + 1e-12)


def readme():
    rows = []
    for name, _, _, cue, shot in EFFECTS:
        d, pk = stats(OUT / f"{name}.wav")
        rows.append(f"| {name}.wav | {shot} | {cue} | {d:.2f} s | {pk:.1f} dBFS | synth: {SCRIPT} `{name}` |")
    text = f"""# Sketch #004 "Delete for me" SFX kit

All files are original, synthesised in-house by `{SCRIPT}` (numpy/scipy, no third-party audio,
deterministic seeds), 48 kHz mono 24-bit WAV, high-passed for phone speakers, trimmed tight, peak-normalised
to -3 dBFS. Every file is logged in `brand/sound-credits.md`. Rebuild from remotion/:
`scripts/slurm.sh --cpus 2 --mem 4G --time 00:10:00 -- 'python3 scripts/make_sfx_sketch004.py'`.

| File | Shot | Cue | Duration | Peak | Source |
| --- | --- | --- | --- | --- | --- |
""" + "\n".join(rows) + "\n"
    (OUT / "README.md").write_text(text)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    only = None
    if "--only" in sys.argv:
        only = set(sys.argv[sys.argv.index("--only") + 1].split(","))
    for name, fn, hpf, _, _ in EFFECTS:
        if only is None or name in only:
            write(name, fn(), hpf)
    readme()
