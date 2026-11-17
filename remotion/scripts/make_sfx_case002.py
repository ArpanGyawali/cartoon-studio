#!/usr/bin/env python3
"""Original sound effects for Case #002 (brown M&M's), synthesised with numpy/scipy (no third-party audio).

Extends make_sfx_v2.py (imports its helpers). Writes remotion/public/episodes/002/sfx/*.wav:
48 kHz mono 24-bit, high-passed for phone speakers, short fades, peak-normalised to -3 dBFS.
Deterministic: every effect has its own fixed seed, so adding one never changes the others.
Also writes sfx/README.md (file, cue, duration, peak, source) including the reused kit files.
No melodies: every pitched effect is a single note, a glide or a two-hit sting.

Usage (from remotion/, through Slurm):
  scripts/slurm.sh --cpus 2 --mem 4G --time 00:15:00 -- 'python3 scripts/make_sfx_case002.py'
  add --qc PNG to also draw a spectrogram contact sheet (keep it out of the repo).
  add --only a,b to (re)write just those effects (the README is always rebuilt for the whole kit).
"""
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy.signal import fftconvolve

sys.path.insert(0, str(Path(__file__).resolve().parent))
from make_sfx_v2 import SR, bp, env, hp, lp, saw, sine, t  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent  # remotion/
OUT = ROOT / "public" / "episodes" / "002" / "sfx"
SCRIPT = "remotion/scripts/make_sfx_case002.py"


# ---------- helpers ----------
def R(seed):
    return np.random.default_rng(seed)


def place(out, x, start, gain=1.0):
    i = int(start * SR)
    if i >= len(out):
        return out
    m = min(len(x), len(out) - i)
    out[i:i + m] += gain * x[:m]
    return out


def modal(n, partials):
    """Sum of decaying sines: partials = [(freq, amp, decay_s), ...]."""
    return sum(a * np.sin(2 * np.pi * f * n) * np.exp(-n / d) for f, a, d in partials)


def tv_bp(x, fc, q=2.0):
    """Time-varying band-pass (Chamberlin state-variable filter); fc is a per-sample curve."""
    f = 2 * np.sin(np.pi * np.minimum(fc, SR / 6) / SR)
    damp = 1.0 / q
    low = band = 0.0
    y = np.empty(len(x))
    xs, fs = x.tolist(), f.tolist()
    for i in range(len(xs)):
        low += fs[i] * band
        high = xs[i] - low - damp * band
        band += fs[i] * high
        y[i] = band
    return y


def impulse_train(rate, rng, jitter=0.0, amp_jitter=0.0):
    """One impulse each time the integrated rate passes an integer (stick-slip friction)."""
    r = rate * (1 + jitter * rng.standard_normal(len(rate)))
    ph = np.cumsum(np.maximum(r, 0)) / SR
    hits = np.flatnonzero(np.diff(np.floor(ph), prepend=0) > 0)
    x = np.zeros(len(rate))
    x[hits] = 1 + amp_jitter * rng.standard_normal(len(hits))
    return x


def resonate(x, partials, dur=0.04):
    return fftconvolve(x, modal(t(dur), partials))[: len(x)]


def warp(src, speed, start=0.0):
    """Read src at a varying playback speed (turntable / pitch bend)."""
    pos = start * SR + np.cumsum(speed)
    return np.interp(pos, np.arange(len(src)), src)


def ks_pluck(f0, dur, rng, decay=0.996):
    """Karplus-Strong plucked string."""
    N = int(SR / f0)
    buf = rng.uniform(-1, 1, N).tolist()
    out = np.empty(int(dur * SR))
    for i in range(len(out)):
        j = i % N
        out[i] = buf[j]
        buf[j] = decay * 0.5 * (buf[j] + buf[(j + 1) % N])
    return out


def write(name, x, hpf=150, fade=True):
    x = hp(x, hpf)
    if fade:
        x = x * env(len(x), a=0.0015)
    x = x / (np.max(np.abs(x)) + 1e-9) * 10 ** (-3 / 20)
    sf.write(str(OUT / f"{name}.wav"), x.astype(np.float32), SR, subtype="PCM_24")
    print(f"{name}.wav {len(x) / SR:.2f} s")


# ---------- effects ----------
def candy_pour():
    """Hook, frame 0: hard-shell candies pouring onto a table. Loud from sample 0, thinning out."""
    rng = R(2001)
    out = np.zeros(int(1.5 * SR))
    times = list(rng.uniform(0, 0.012, 8))  # the opening cluster: instant hit
    tc = 0.0
    while tc < 1.42:
        rate = 25 + 300 * np.exp(-tc / 0.38)
        tc += rng.exponential(1 / rate)
        times.append(tc)
    for s in times:
        n = t(0.03)
        f0 = rng.uniform(2200, 5200)
        lvl = rng.uniform(0.35, 1.0) * (0.45 + 0.55 * np.exp(-s / 0.6))
        click = modal(n, [(f0, 1, rng.uniform(0.003, 0.008)), (f0 * 2.31, 0.5, 0.003), (f0 * 0.62, 0.4, 0.006)])
        click += bp(rng.standard_normal(len(n)), 2000, 9000) * np.exp(-n / 0.0015) * 0.8
        place(out, click, s, lvl)
    for s in [0.0, 0.07, 0.16, 0.31, 0.55]:  # bigger bounces knock the table (body for phones)
        n = t(0.06)
        place(out, modal(n, [(330, 1, 0.012), (870, 0.6, 0.008)]) + bp(rng.standard_normal(len(n)), 300, 1500) * np.exp(-n / 0.006), s, 0.5)
    n = t(1.5)  # the pile: a soft rush of mass that follows the density
    out += bp(rng.standard_normal(len(n)), 600, 3000) * np.exp(-n / 0.35) * 0.12
    return out


def tweezers_tink():
    rng = R(2002)
    n = t(0.12)
    x = modal(n, [(6200, 1, 0.006), (9150, 0.6, 0.004), (11800, 0.35, 0.003), (3900, 0.3, 0.008)])
    return x + bp(rng.standard_normal(len(n)), 4000, 12000) * np.exp(-n / 0.001) * 0.7


def tin_ping():
    rng = R(2003)
    out = np.zeros(int(0.6 * SR))
    tin = [(2350, 1, 0.12), (3870, 0.6, 0.08), (5640, 0.4, 0.05), (1190, 0.35, 0.1)]
    for s, a in [(0.0, 1.0), (0.075, 0.35), (0.12, 0.15)]:  # drop, small bounce, settle
        n = t(0.45)
        place(out, modal(n, tin) + bp(rng.standard_normal(len(n)), 3000, 10000) * np.exp(-n / 0.0015), s, a)
    return out


def truck_rumble():
    """Three diesel trucks rolling up, staggered; firing-rate pulses give 100-600 Hz body for phones."""
    rng = R(2004)
    n = t(3.0)
    out = np.zeros(len(n))
    for k, (fire, start) in enumerate([(27, 0.0), (31, 0.35), (23, 0.7)]):
        f = fire * (1 + 0.08 * n / 3.0) * (1 + 0.01 * rng.standard_normal(len(n)))
        ph = np.cumsum(f) / SR
        pulses = np.exp(-((ph % 1) / 0.08)) * (1 + 0.3 * rng.standard_normal(len(n)))
        eng = lp(pulses, 650) * 2.0 + bp(rng.standard_normal(len(n)), 120, 450) * (0.4 + (ph % 1 < 0.3))
        tyres = bp(rng.standard_normal(len(n)), 300, 900) * 0.6 + bp(pulses, 250, 800) * 1.5
        swell = np.clip((n - start) / 0.6, 0, 1)
        out += (eng + tyres) * swell * (1 - 0.15 * k)
    return out * np.clip((3.0 - n) / 0.4, 0, 1)


def air_brake():
    rng = R(2005)
    n = t(0.9)
    squeal = sine(1650 * (1 + 0.012 * np.sin(2 * np.pi * 9 * n))) * np.exp(-n / 0.08) * (n < 0.25) * 0.5
    valve = bp(rng.standard_normal(len(n)), 800, 4000) * np.exp(-(n - 0.12).clip(0) / 0.004) * (n >= 0.12) * 0.8
    hiss = bp(rng.standard_normal(len(n)), 2500, 9000) * (n >= 0.12) * np.exp(-(n - 0.12).clip(0) / 0.28)
    return squeal + valve + hiss


def whump_buckle():
    """Phone-book rider lands on the desk (WHUMP), the desk groans, then the legs buckle (crack, clonk)."""
    rng = R(2006)
    out = np.zeros(int(1.6 * SR))
    n = t(0.4)
    whump = np.sin(2 * np.pi * np.cumsum(140 * (0.45 ** (n / 0.2))) / SR) * np.exp(-n / 0.12)
    whump += bp(rng.standard_normal(len(n)), 200, 600) * np.exp(-n / 0.05) * 0.8
    whump += bp(rng.standard_normal(len(n)), 1000, 5000) * np.exp(-n / 0.012) * 0.6  # paper slap
    place(out, whump, 0.0)
    m = t(0.7)  # wood creak: stick-slip pulses through desk resonances, slowing as it strains
    rate = 45 * (0.35 ** (m / 0.7))
    creak = resonate(impulse_train(rate, rng, 0.15, 0.3), [(420, 1, 0.01), (760, 0.7, 0.008), (1310, 0.5, 0.005)])
    place(out, creak * np.minimum(1, m / 0.2) * 0.9, 0.18)
    n = t(0.5)
    crack = bp(rng.standard_normal(len(n)), 800, 6000) * np.exp(-n / 0.01) + np.sin(2 * np.pi * 180 * n) * np.exp(-n / 0.06) * 0.8
    place(out, crack, 0.88)
    place(out, np.sin(2 * np.pi * 150 * n) * np.exp(-n / 0.07) + bp(rng.standard_normal(len(n)), 300, 2000) * np.exp(-n / 0.02) * 0.5, 0.98, 0.8)
    return out


def page_flip_run():
    """Camera speeding down the pages: flips accelerate over a rising whoosh."""
    rng = R(2007)
    out = np.zeros(int(1.8 * SR))
    s, gap = 0.0, 0.13
    while s < 1.72:
        n = t(0.05)
        flip = bp(rng.standard_normal(len(n)), 1500, 7000) * np.sin(np.pi * n / 0.05) ** 2
        flip[-int(0.004 * SR):] += bp(rng.standard_normal(int(0.004 * SR)), 3000, 10000) * 1.5  # edge flick
        place(out, flip, s, rng.uniform(0.6, 1.0))
        s += gap
        gap = max(0.05, gap * 0.85)
    n = t(1.8)
    out += tv_bp(rng.standard_normal(len(n)), 600 + 1800 * np.clip(n / 1.2, 0, 1), 1.5) * np.clip(n / 0.8, 0, 1) * 0.35
    return out


def record_scratch():
    """SKRRT: a held vowel-ish tone read back with a turntable velocity curve (forward, back, forward)."""
    rng = R(2008)
    src_n = t(2.0)
    src = saw(np.full(len(src_n), 150.0))
    src = bp(src, 600, 800) * 1.0 + bp(src, 1100, 1300) * 0.6 + bp(src, 2400, 2800) * 0.3 + bp(rng.standard_normal(len(src_n)), 500, 4000) * 0.04
    k = t(0.45)
    v = np.interp(k, [0, 0.04, 0.10, 0.13, 0.20, 0.24, 0.38, 0.45], [0.2, 2.8, 2.2, -0.3, -2.6, 0.2, 1.8, 0])
    x = warp(src, v, start=0.6) * np.abs(v).clip(0, 2.5)
    x *= 1 - 0.5 * (k > 0.24) * (np.sin(2 * np.pi * 38 * k) > 0)  # finger stutter on the last stroke
    return x + bp(rng.standard_normal(len(k)), 1500, 7000) * np.abs(v) * 0.05


def slink():
    """Fork slinking out of frame: a sneaky descending slide-whistle glide with wobble."""
    rng = R(2009)
    n = t(0.75)
    f = 1400 * (0.36 ** (n / 0.75)) * (1 + 0.03 * np.sin(2 * np.pi * 7 * n))
    x = sine(f) + 0.2 * sine(2 * f) + tv_bp(rng.standard_normal(len(n)), f, 8) * 0.1
    return x * np.minimum(1, n / 0.03) * np.minimum(1, (0.75 - n) / 0.12)


def hide_squeak():
    n = t(0.18)
    f = 1800 * (1.7 ** (np.minimum(n, 0.1) / 0.1)) * (1 + 0.04 * np.sin(2 * np.pi * 55 * n))
    x = sine(f) + 0.3 * sine(2 * f) + 0.1 * lp(saw(f), 5000)
    return x * np.minimum(1, n / 0.006) * np.exp(-np.maximum(n - 0.09, 0) / 0.03)


def dun_dun():
    """Dramatic sting: two low brass-and-timpani hits, the second a semitone lower and longer."""
    rng = R(2010)
    out = np.zeros(int(1.6 * SR))
    for s, f0, dec in [(0.0, 196.0, 0.25), (0.38, 185.0, 0.6)]:
        n = t(1.2)
        f = np.full(len(n), f0)
        brass = saw(f) + 0.7 * saw(f * 1.498) + 0.6 * saw(f * 2.003) + 0.3 * saw(f * 3.0)
        brass = (lp(brass, 3000) * np.exp(-n / 0.05) + lp(brass, 1400)) * np.minimum(1, n / 0.008) * np.exp(-n / dec)
        timp = np.sin(2 * np.pi * np.cumsum(f0 * 0.75 * (1 + 0.15 * np.exp(-n / 0.03))) / SR) * np.exp(-n / (dec * 1.4))
        thud = bp(rng.standard_normal(len(n)), 150, 1200) * np.exp(-n / 0.02)
        place(out, brass * 0.8 + timp * 0.35 + thud * 0.5, s)
    return out


def plane_whoosh_loop():
    """Paper plane loop-the-loop: an airy whoosh that rises, dips (the loop) and passes, with paper flutter."""
    rng = R(2011)
    n = t(1.5)
    fc = 1300 + 1100 * np.sin(2 * np.pi * n / 1.0) * np.exp(-n / 1.5) + 600 * (n / 1.5)
    amp = 0.3 + 0.7 * np.sin(np.pi * np.clip(n / 1.5, 0, 1)) * (0.7 + 0.3 * np.cos(2 * np.pi * n / 1.0))
    flutter = 1 + 0.25 * np.sin(2 * np.pi * 24 * n)
    return tv_bp(rng.standard_normal(len(n)), fc, 2.5) * amp * flutter


def bin_clang():
    """Paper plane lands in a metal waste bin: tinny clang with a wobble, and a crumple."""
    rng = R(2012)
    n = t(0.9)
    ring = modal(n, [(612, 1, 0.18), (1031, 0.8, 0.14), (1689, 0.6, 0.1), (2477, 0.45, 0.07), (3403, 0.3, 0.05)])
    ring *= 1 - 0.35 * np.sin(2 * np.pi * 5 * n) ** 2
    hit = bp(rng.standard_normal(len(n)), 1500, 8000) * np.exp(-n / 0.004)
    crumple = bp(rng.standard_normal(len(n)), 2000, 7000) * (rng.random(len(n)) > 0.985) * (n > 0.05) * np.exp(-n / 0.15) * 2
    return ring + hit + crumple


def door_creak_click():
    """Door creaks shut (hinge stick-slip), then a soft latch click."""
    rng = R(2013)
    out = np.zeros(int(1.6 * SR))
    m = t(1.25)
    rate = np.interp(m, [0, 0.4, 0.9, 1.25], [240, 470, 380, 300])
    creak = resonate(impulse_train(rate, rng, 0.08, 0.25), [(900, 1, 0.004), (1700, 0.7, 0.003), (2900, 0.4, 0.002)], 0.02)
    creak *= np.minimum(1, m / 0.15) * (0.7 + 0.3 * np.sin(np.pi * m / 1.25)) * np.minimum(1, (1.25 - m) / 0.1)
    place(out, creak, 0.0)
    for s, a in [(1.36, 0.45), (1.40, 0.6)]:
        n = t(0.05)
        place(out, modal(n, [(2400, 1, 0.005), (3800, 0.6, 0.003)]) + bp(rng.standard_normal(len(n)), 1500, 6000) * np.exp(-n / 0.002), s, a)
    return out


def splat():
    """Lasagna hits the wall: wet slap, thump, and a scatter of bubbly droplets."""
    rng = R(2014)
    out = np.zeros(int(0.5 * SR))
    n = t(0.5)
    out += lp(rng.standard_normal(len(n)), 2500) * np.exp(-n / 0.04) + np.sin(2 * np.pi * 120 * n) * np.exp(-n / 0.05) * 0.8
    for s in np.sort(rng.uniform(0.03, 0.3, 9)):
        k = t(0.03)
        f0 = rng.uniform(400, 900)
        place(out, np.sin(2 * np.pi * np.cumsum(f0 * (1 + 2 * k / 0.03)) / SR) * np.exp(-k / 0.008), s, rng.uniform(0.2, 0.5))
    return out


def slide_squelch():
    """The slow, perfect lasagna slide down the wall: wet drag, descending, with squelches. Trim to fit."""
    rng = R(2015)
    n = t(2.2)
    am = lp(rng.standard_normal(len(n)), 6)
    am = 0.6 + 0.4 * am / (np.max(np.abs(am)) + 1e-9)
    drag = tv_bp(rng.standard_normal(len(n)), 900 * (0.45 ** (n / 2.2)), 3) * am
    out = drag
    for s in np.arange(0.15, 2.0, 0.33) + rng.uniform(-0.05, 0.05, 6):
        k = t(0.06)
        f0 = rng.uniform(350, 650)
        place(out, np.sin(2 * np.pi * np.cumsum(f0 * (1 - 0.5 * k / 0.06)) / SR) * np.sin(np.pi * k / 0.06), s, 0.35)
    return out * np.minimum(1, n / 0.1) * np.minimum(1, (2.2 - n) / 0.5)


def cushion_pop_feathers():
    """A cushion bursts (soft poof and fabric rip), then feathers flutter down."""
    rng = R(2016)
    out = np.zeros(int(1.6 * SR))
    n = t(0.3)
    poof = bp(rng.standard_normal(len(n)), 300, 3000) * np.exp(-n / 0.03) + np.sin(2 * np.pi * 140 * n) * np.exp(-n / 0.05) * 0.7
    poof += bp(rng.standard_normal(len(n)), 2000, 8000) * (rng.random(len(n)) > 0.9) * np.exp(-n / 0.02) * 1.5
    place(out, poof, 0.0)
    tc = 0.08
    while tc < 1.45:
        d = rng.uniform(0.03, 0.07)
        k = t(d)
        place(out, bp(rng.standard_normal(len(k)), 2000, 7000) * np.hanning(len(k)), tc, 0.28 * np.exp(-(tc - 0.08) / 0.8))
        tc += rng.exponential(1 / (40 * np.exp(-tc / 0.7) + 6))
    return out


def siren_whoop():
    """Brown candy turns into a warning light: two short rounded whoops, cartoony not alarming."""
    out = np.zeros(int(1.1 * SR))
    for s in (0.0, 0.52):
        n = t(0.48)
        f = 520 * (2.1 ** np.clip(n / 0.4, 0, 1)) * (1 - 0.25 * (n > 0.4) * (n - 0.4) / 0.08)
        x = sine(f) + 0.25 * sine(2 * f) + 0.1 * sine(3 * f)
        place(out, x * np.minimum(1, n / 0.02) * np.minimum(1, (0.48 - n) / 0.06), s)
    return out


def check_tick(f0):
    """Checklist tick: a small wooden 'tok' with a bright top; three pitches step up for tick, tick, tick."""
    rng = R(int(f0))
    n = t(0.15)
    return modal(n, [(f0, 1, 0.025), (f0 * 2.6, 0.45, 0.008)]) + bp(rng.standard_normal(len(n)), 3000, 9000) * np.exp(-n / 0.0015) * 0.5


def ding():
    """Scales settle level: one small bell ding (higher and shorter than Case #001's clang)."""
    rng = R(2017)
    n = t(0.9)
    return modal(n, [(2350, 1, 0.35), (4730, 0.3, 0.18), (6480, 0.2, 0.09), (1175, 0.15, 0.25)]) + bp(rng.standard_normal(len(n)), 3000, 9000) * np.exp(-n / 0.001) * 0.4


def balloon_wheeze():
    """The GUESS cloud half-deflates: rubbery flapping wheeze and air, then a little 'pft' and it stops halfway."""
    rng = R(2018)
    out = np.zeros(int(1.25 * SR))
    n = t(0.95)
    f = 700 * (0.65 ** (n / 0.95)) * (1 + 0.04 * rng.standard_normal(len(n)).cumsum() / np.sqrt(np.arange(1, len(n) + 1)))
    flap = 0.5 + 0.5 * np.sign(np.sin(2 * np.pi * np.cumsum(38 + 6 * np.sin(2 * np.pi * 3 * n)) / SR))
    rubber = bp(saw(f), 500, 3000) * flap
    air = bp(rng.standard_normal(len(n)), 1000, 6000) * 0.35
    place(out, (rubber + air) * np.minimum(1, n / 0.02) * np.minimum(1, (0.95 - n) / 0.015), 0.0)
    k = t(0.06)
    place(out, bp(rng.standard_normal(len(k)), 600, 4000) * np.exp(-k / 0.012), 1.0, 0.6)
    return out


def tail_swish():
    rng = R(2019)
    n = t(0.4)
    fc = np.interp(n, [0, 0.15, 0.4], [800, 4000, 1500])
    return tv_bp(rng.standard_normal(len(n)), fc, 1.8) * np.sin(np.pi * n / 0.4) ** 1.5


def mug_knock():
    """Air guitar knocks the mug over: ceramic tok on wood, then it rocks and settles."""
    rng = R(2020)
    out = np.zeros(int(0.7 * SR))
    cer = [(1870, 1, 0.03), (3410, 0.7, 0.02), (5230, 0.4, 0.012)]
    for s, a in [(0.0, 1.0), (0.12, 0.7), (0.21, 0.45), (0.275, 0.32), (0.32, 0.22), (0.35, 0.15), (0.37, 0.1)]:
        n = t(0.08)
        hit = modal(n, cer) + np.sin(2 * np.pi * 220 * n) * np.exp(-n / 0.03) * 0.6 + bp(rng.standard_normal(len(n)), 2000, 8000) * np.exp(-n / 0.002) * 0.5
        place(out, hit, s, a)
    return out


def mug_slide():
    """Proof pushes the mug along the desk: ceramic scrape on wood, in two slow paw pushes."""
    rng = R(2021)
    out = np.zeros(int(1.4 * SR))
    for s, d in [(0.0, 0.5), (0.72, 0.6)]:
        n = t(d)
        grains = impulse_train(np.full(len(n), 140.0), rng, 0.4, 0.5)
        scrape = resonate(grains, [(1870, 1, 0.006), (3410, 0.5, 0.004)], 0.02) + bp(rng.standard_normal(len(n)), 700, 3000) * 0.3
        place(out, scrape * np.sin(np.pi * n / d) ** 0.6, s)
    return out


def air_guitar_twang():
    """One tiny plucked note with a comic whammy dive and a little grit. Single note, no riff."""
    rng = R(2022)
    src = ks_pluck(220.0, 1.2, rng, 0.997)
    n = t(0.9)
    speed = np.interp(n, [0, 0.12, 0.3, 0.9], [1.0, 1.06, 1.0, 0.8])
    x = np.tanh(3 * warp(src, speed)) * np.exp(-n / 0.4)
    return lp(x, 4500)


def gym_roomtone():
    """Optional: a big empty-ish gym with distant indistinct murmur. Loopable (end crossfades into start)."""
    rng = R(2023)
    L, X = 3.0, 0.4
    n = t(L + X)
    base = bp(rng.standard_normal(len(n)), 150, 1200) * 0.25
    hum = (sine(np.full(len(n), 120.0)) + 0.5 * sine(np.full(len(n), 240.0))) * 0.03
    murmur = np.zeros(len(n))
    vowels = [(700, 1200), (400, 2000), (300, 900), (550, 1700), (350, 2300)]
    for _ in range(10):
        f0 = rng.uniform(100, 220) * (1 + 0.05 * np.sin(2 * np.pi * rng.uniform(0.2, 0.5) * n))
        g = saw(f0)
        v = np.zeros(len(n))
        s = 0.0
        while s < L + X:
            d = rng.uniform(0.08, 0.2)
            a, b = vowels[rng.integers(len(vowels))]
            k = t(d)
            seg = bp(g[int(s * SR):int(s * SR) + len(k)], a * 0.85, a * 1.15) + 0.5 * bp(g[int(s * SR):int(s * SR) + len(k)], b * 0.9, b * 1.1)
            place(v, seg * np.hanning(len(seg)), s)
            s += d
        syll = np.clip(np.sin(2 * np.pi * rng.uniform(3, 5) * n + rng.uniform(0, 6.3)), 0, 1)
        murmur += v * syll * rng.uniform(0.3, 1.0)
    rev = rng.standard_normal(int(0.8 * SR)) * np.exp(-t(0.8) / 0.25)
    murmur = lp(fftconvolve(murmur, rev)[: len(n)], 1500)
    murmur /= np.max(np.abs(murmur)) + 1e-9
    x = base / (np.max(np.abs(base)) + 1e-9) * 0.5 + murmur * 0.6 + hum
    x = hp(x, 120)
    nx = int(X * SR)
    w = np.linspace(0, 1, nx)
    head = x[:nx] * w + x[-nx:] * (1 - w)  # crossfade the tail into the head so it loops
    return np.concatenate([head, x[nx:-nx]])


# ---------- v2.1 additions (2026-11-17): the office ending and the punchline ----------
def candy_plop():
    """One candy into a full mug: a short rising 'bloop' (cavity resonance) and a tiny splash."""
    rng = R(2101)
    n = t(0.35)
    f = 380 + 1100 * (1 - np.exp(-n / 0.025))  # bubble pitch rises as the cavity closes
    blop = sine(f) * np.exp(-n / 0.045)
    hit = bp(rng.standard_normal(len(n)), 800, 5000) * np.exp(-n / 0.004) * 0.6
    out = blop + hit
    for s in rng.uniform(0.03, 0.12, 4):  # a few droplets falling back
        k = t(0.03)
        place(out, sine(np.full(len(k), rng.uniform(1600, 2600))) * np.exp(-k / 0.008), s, rng.uniform(0.15, 0.3))
    return out


def coffee_splash():
    """Coffee jumps out of the mug and splats on his sunglasses: a wet burst, then droplet blips."""
    rng = R(2102)
    out = np.zeros(int(0.6 * SR))
    n = t(0.25)
    place(out, bp(rng.standard_normal(len(n)), 400, 4000) * np.exp(-n / 0.05), 0.0, 0.8)
    place(out, bp(rng.standard_normal(len(n)), 150, 900) * np.exp(-n / 0.03), 0.0, 0.5)
    for s in np.sort(rng.uniform(0.04, 0.45, 9)):
        k = t(0.04)
        f0 = rng.uniform(900, 2400)
        drop = sine(f0 * (1 + 0.6 * (1 - np.exp(-k / 0.01)))) * np.exp(-k / 0.01)
        place(out, drop, s, rng.uniform(0.15, 0.4) * np.exp(-s / 0.3))
    n = t(0.08)  # the wet slap on the lenses
    place(out, bp(rng.standard_normal(len(n)), 1000, 6000) * np.exp(-n / 0.012), 0.16, 0.6)
    return out


def shades_tap():
    """A paw taps the tiny sunglasses off: one plastic tick, then the frames clatter away."""
    rng = R(2103)
    out = np.zeros(int(0.45 * SR))
    plastic = [(2900, 1, 0.01), (4700, 0.6, 0.006), (7300, 0.3, 0.004), (1500, 0.3, 0.012)]
    n = t(0.08)
    place(out, modal(n, plastic) + bp(rng.standard_normal(len(n)), 3000, 10000) * np.exp(-n / 0.0015) * 0.6, 0.0, 1.0)
    for s, a in [(0.14, 0.45), (0.21, 0.3), (0.25, 0.2), (0.29, 0.12)]:  # skitter as they land
        place(out, modal(n, [(f * rng.uniform(0.9, 1.1), g, d) for f, g, d in plastic]), s, a)
    return out


def case_latches():
    """Road-case butterfly latches: two metal snap-clacks (left, right) with a low case thunk."""
    rng = R(2104)
    out = np.zeros(int(0.4 * SR))
    metal = [(1650, 1, 0.03), (3350, 0.7, 0.02), (5100, 0.45, 0.012), (780, 0.4, 0.025)]
    for s, a, k in [(0.0, 1.0, 1.0), (0.11, 0.85, 1.06)]:
        n = t(0.18)
        snap = modal(n, [(f * k, g, d) for f, g, d in metal]) + bp(rng.standard_normal(len(n)), 2500, 12000) * np.exp(-n / 0.0012) * 0.9
        thunk = modal(n, [(170 * k, 1, 0.03), (310, 0.5, 0.02)]) * 0.6
        place(out, snap + thunk, s, a)
    return out


EFFECTS = [
    # (file, function, hpf, cue, scene)
    ("candy_pour", candy_pour, 200, "candy-pour rattle, frame-0 hook (loud from sample 0)", 1),
    ("tweezers_tink", tweezers_tink, 1500, "tweezers tink (picking a brown candy)", 1),
    ("tin_ping", tin_ping, 600, "candy into tin ping (drop, bounce, settle)", 1),
    ("air_guitar_twang", air_guitar_twang, 150, "tiny air-guitar twang, one note with whammy dive", 2),
    ("mug_knock", mug_knock, 150, "mug knocked over: ceramic tok, rocks, settles", 2),
    ("truck_rumble", truck_rumble, 90, "truck convoy rumble (3 trucks, staggered; trim)", 3),
    ("air_brake", air_brake, 400, "air-brake squeal + hiss", 3),
    ("whump_buckle", whump_buckle, 80, "WHUMP rider onto desk, wood creak, legs buckle (crack 0.88 s, clonk 0.98 s)", 3),
    ("page_flip_run", page_flip_run, 300, "paper page-flip run, accelerating over a whoosh (trim to the scratch)", 4),
    ("slink", slink, 300, "cartoon slink, descending slide whistle (fork slinks away)", 4),
    ("hide_squeak", hide_squeak, 600, "little hide-squeak (half banana)", 4),
    ("record_scratch", record_scratch, 200, "record-scratch SKRRT (stop at page 40)", 4),
    ("mug_slide", mug_slide, 400, "mug slide on desk, two slow paw pushes", 5),
    ("plane_whoosh_loop", plane_whoosh_loop, 300, "paper-plane whoosh with loop-the-loop", 7),
    ("bin_clang", bin_clang, 300, "metal bin clang + crumple (plane lands)", 7),
    ("dun_dun", dun_dun, 80, "dun-dun dramatic sting, two hits (second at 0.38 s)", 8),
    ("splat", splat, 120, "lasagna splat on wall", 9),
    ("slide_squelch", slide_squelch, 150, "slow lasagna slide squelch (trim to the slide)", 9),
    ("cushion_pop_feathers", cushion_pop_feathers, 150, "cushion pop + feathers flutter", 9),
    ("door_creak_click", door_creak_click, 300, "door creak + soft latch click (click at 1.36-1.40 s)", 9),
    ("siren_whoop", siren_whoop, 300, "warning siren WHOOP x2, short and cartoony", 12),
    ("check_tick_1", lambda: check_tick(1600), 600, "checklist tick 1 (power)", 12),
    ("check_tick_2", lambda: check_tick(1800), 600, "checklist tick 2 (rigging), a step higher", 12),
    ("check_tick_3", lambda: check_tick(2020), 600, "checklist tick 3 (weight), a step higher", 12),
    ("ding", ding, 600, "tiny ding, scales settle level", 14),
    ("balloon_wheeze", balloon_wheeze, 300, "balloon wheeze, GUESS cloud half-deflates (stops at 0.95 s, pft at 1.0 s)", 15),
    ("tail_swish", tail_swish, 500, "tail swish (Proof wipes the half point)", 15),
    ("gym_roomtone", gym_roomtone, 120, "optional: gym room tone with distant murmur, loopable", 7),
    ("candy_plop", candy_plop, 200, "v2.1: candy plops into his mug (rising bloop + droplets)", 13),
    ("coffee_splash", coffee_splash, 150, "v2.1: coffee splash onto his sunglasses (wet burst, slap at 0.16 s, droplets)", 13),
    ("shades_tap", shades_tap, 600, "v2.1: paw taps the sunglasses off (plastic tick, clatter)", 2),
    ("case_latches", case_latches, 120, "v2.1: road-case latches, two snaps (second at 0.11 s)", 12),
]

# Made elsewhere but kept in this folder (README rows only; this script does not write them).
EXTERNAL = [
    (f"crew_laugh_{i}", f"v2.1: student crew laugh {i} of 4", 7,
     "Chatterbox Turbo [laugh]-tag render from the channel's synthetic Kokoro refs (no real voice), SoX trim/pitch variety; episodes/002-brown-mms/voice/run_v2.sh")
    for i in range(1, 5)
]

REUSED = [
    ("../../../sfx/stamp_thud.wav", "stamp thud (signature): ALLEGED s10, REPORTED s7/s10, BANNED s11", "10, 11", "assets/sfx/make_sfx.py `stamp_thud()` (in-house)"),
    ("../../../sfx/wrong_buzz.wav", "wrong-answer buzz (signature), if a moment needs it", "2/10", "assets/sfx/make_sfx.py `wrong_buzz()` (in-house)"),
    ("../../../sfx/cat_chirp.wav", "cat chirp (signature), Proof's reaction", "2, 15", "Freesound #200336 by jsbarrett, CC0, https://freesound.org/people/jsbarrett/sounds/200336/"),
    ("../../../sfx/v2_chalk.wav", "chalk scratch (Proof chalks half a tick)", "15", "remotion/scripts/make_sfx_v2.py `chalk()` (in-house)"),
]


def stats(path):
    x, sr = sf.read(str(path))
    pk = 20 * np.log10(np.max(np.abs(x)) + 1e-12)
    thr = np.max(np.abs(x)) * 10 ** (-30 / 20)
    onset = np.argmax(np.abs(x) > thr) / sr * 1000
    spec = np.abs(np.fft.rfft(x)) ** 2
    fr = np.fft.rfftfreq(len(x), 1 / sr)
    above = spec[fr >= 300].sum() / (spec.sum() + 1e-12) * 100
    return len(x) / sr, pk, onset, above


def readme():
    rows = []
    for name, _, _, cue, scene in EFFECTS:
        d, pk, on, ab = stats(OUT / f"{name}.wav")
        rows.append(f"| {name}.wav | {scene} | {cue} | {d:.2f} s | {pk:.1f} dBFS | synth: {SCRIPT} `{name}` |")
        print(f"QC {name:22s} dur {d:5.2f}  peak {pk:5.1f}  onset {on:6.1f} ms  energy>300Hz {ab:5.1f}%")
    for name, cue, scene, src in EXTERNAL:
        if not (OUT / f"{name}.wav").exists():
            print(f"QC {name} missing (not listed)")
            continue
        d, pk, on, ab = stats(OUT / f"{name}.wav")
        rows.append(f"| {name}.wav | {scene} | {cue} | {d:.2f} s | {pk:.1f} dBFS | {src} |")
    for rel, cue, scene, src in REUSED:
        p = (OUT / rel).resolve()
        d, pk, on, ab = stats(p)
        rows.append(f"| {rel} (reused, public/sfx) | {scene} | {cue} | {d:.2f} s | {pk:.1f} dBFS | {src} |")
        print(f"QC {Path(rel).name:22s} dur {d:5.2f}  peak {pk:5.1f}  onset {on:6.1f} ms  energy>300Hz {ab:5.1f}%")
    text = f"""# Case #002 SFX kit

Phase 1 of the sound pass: the effects only, not yet placed or mixed. All new files are original,
synthesised in-house by `{SCRIPT}` (numpy/scipy, no third-party audio, deterministic seeds), 48 kHz
mono 24-bit WAV, high-passed for phone speakers, peak-normalised to -3 dBFS. Reused files are
referenced from `remotion/public/sfx/` (not copied); the signature three stay identical to Case #001.
Every file is logged in `brand/sound-credits.md`. No music bed; no melodies (single notes, glides,
a two-hit sting only). Rebuild: `scripts/slurm.sh -- 'python3 scripts/make_sfx_case002.py'` from remotion/.

| File | Scene | Cue | Duration | Peak | Source |
| --- | --- | --- | --- | --- | --- |
""" + "\n".join(rows) + "\n"
    (OUT / "README.md").write_text(text)


def qc_sheet(png):
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    names = [e[0] for e in EFFECTS]
    cols = 4
    fig, axs = plt.subplots((len(names) + cols - 1) // cols, cols, figsize=(16, 2.2 * ((len(names) + cols - 1) // cols)))
    for ax, name in zip(axs.flat, names):
        x, sr = sf.read(str(OUT / f"{name}.wav"))
        ax.specgram(x, NFFT=1024, Fs=sr, noverlap=768, cmap="magma", vmin=-120)
        ax.set_ylim(0, 12000)
        ax.set_title(name, fontsize=8)
        ax.tick_params(labelsize=6)
    for ax in list(axs.flat)[len(names):]:
        ax.axis("off")
    fig.tight_layout()
    fig.savefig(png, dpi=60)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    only = set(sys.argv[sys.argv.index("--only") + 1].split(",")) if "--only" in sys.argv else None
    for name, fn, hpf, _, _ in EFFECTS:
        if only and name not in only:
            continue
        write(name, fn(), hpf, fade=(name != "gym_roomtone"))
    readme()
    if "--qc" in sys.argv:
        qc_sheet(sys.argv[sys.argv.index("--qc") + 1])
