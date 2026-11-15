#!/usr/bin/env python3
"""Original sound effects for Case #001 v2, synthesised here with numpy/scipy (no third-party audio).

Writes remotion/public/sfx/v2_*.wav: 48 kHz mono 24-bit, high-passed for phone speakers, short
fades, peak-normalised to -3 dBFS. Deterministic (fixed seeds). Logged in brand/sound-credits.md.
Usage (from remotion/): python3 scripts/make_sfx_v2.py
"""
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt

SR = 48000
OUT = Path(__file__).resolve().parent.parent / "public" / "sfx"
rng = np.random.default_rng(1932)


def t(d):
    return np.arange(int(d * SR)) / SR


def hp(x, f=150):
    return sosfilt(butter(4, f, "highpass", fs=SR, output="sos"), x)


def bp(x, lo, hi):
    return sosfilt(butter(2, [lo, hi], "bandpass", fs=SR, output="sos"), x)


def lp(x, f):
    return sosfilt(butter(2, f, "lowpass", fs=SR, output="sos"), x)


def env(n, a=0.003, r=0.01):
    e = np.ones(n)
    na, nr = int(a * SR), int(r * SR)
    if na:
        e[:na] = np.linspace(0, 1, na)
    if nr:
        e[-nr:] *= np.linspace(1, 0, nr)
    return e


def saw(freq_curve):
    ph = np.cumsum(freq_curve) / SR
    return 2 * (ph % 1) - 1


def sine(freq_curve):
    return np.sin(2 * np.pi * np.cumsum(freq_curve) / SR)


def write(name, x, hpf=150):
    x = hp(x, hpf)
    x = x * env(len(x))
    x = x / (np.max(np.abs(x)) + 1e-9) * 10 ** (-3 / 20)
    sf.write(str(OUT / f"v2_{name}.wav"), x.astype(np.float32), SR, subtype="PCM_24")
    print(f"v2_{name}.wav {len(x) / SR:.2f} s")


def balloon_pop():
    n = t(0.18)
    noise = rng.standard_normal(len(n)) * np.exp(-n / 0.018)
    thump = np.sin(2 * np.pi * 160 * n) * np.exp(-n / 0.04) * 0.8
    return bp(noise, 400, 9000) + thump


def squeak():
    n = t(0.62)
    f = 1500 * (0.35 ** (n / 0.62)) * (1 + 0.06 * np.sin(2 * np.pi * 21 * n))
    x = sine(f) + 0.35 * sine(2 * f) + 0.15 * saw(f)
    return x * np.exp(-n / 0.45) * np.minimum(1, n / 0.01)


def kazoo():
    n = t(1.0)
    f = 330 * (0.55 ** (n / 1.0)) * (1 + 0.025 * np.sin(2 * np.pi * 6 * n))
    x = saw(f) + 0.4 * rng.standard_normal(len(n)) * 0.05
    x = bp(x, 600, 2600) * 2 + lp(x, 900) * 0.4
    return x * np.minimum(1, n / 0.03) * np.exp(-n / 0.8)


def fanfare():
    notes = [(523.3, 0.13), (659.3, 0.13), (784.0, 0.13), (1046.5, 0.6)]
    out = []
    for f0, d in notes:
        n = t(d)
        f = np.full(len(n), f0) * (1 + 0.004 * np.sin(2 * np.pi * 5 * n))
        x = saw(f) + 0.5 * saw(f * 1.5) * (d > 0.3)
        x = lp(x, 3200) * np.minimum(1, n / 0.012) * (np.exp(-n / 0.5) if d > 0.3 else 1)
        out.append(x)
    return np.concatenate(out)


def rifle_bang():
    n = t(0.55)
    crack = bp(rng.standard_normal(len(n)), 800, 7000) * np.exp(-n / 0.02)
    body = np.sin(2 * np.pi * 95 * n * (1 - 0.3 * n)) * np.exp(-n / 0.09) * 0.9
    tail = lp(rng.standard_normal(len(n)), 1200) * np.exp(-n / 0.18) * 0.25
    return crack + body + tail


def rata_clunk():
    out = np.zeros(int(1.3 * SR))
    for k, start in enumerate([0.0, 0.11]):
        n = t(0.09)
        b = bp(rng.standard_normal(len(n)), 700, 6000) * np.exp(-n / 0.015) + np.sin(2 * np.pi * 110 * n) * np.exp(-n / 0.03) * 0.6
        i = int(start * SR)
        out[i:i + len(n)] += b * (1 - 0.15 * k)
    # the jam: a dead metallic CLUNK
    n = t(0.5)
    clunk = (np.sin(2 * np.pi * 180 * n) + 0.6 * np.sin(2 * np.pi * 437 * n) + 0.4 * np.sin(2 * np.pi * 1123 * n)) * np.exp(-n / 0.07)
    clunk += bp(rng.standard_normal(len(n)), 300, 3000) * np.exp(-n / 0.01) * 0.8
    i = int(0.34 * SR)
    out[i:i + len(n)] += clunk
    # sad sputter: a few weak pops and a hiss
    for k, s in enumerate([0.72, 0.84, 1.0]):
        n = t(0.06)
        i = int(s * SR)
        out[i:i + len(n)] += bp(rng.standard_normal(len(n)), 500, 3000) * np.exp(-n / 0.012) * (0.35 - 0.08 * k)
    n = t(0.6)
    i = int(0.62 * SR)
    out[i:i + len(n)] += bp(rng.standard_normal(len(n)), 2000, 8000) * np.exp(-n / 0.25) * 0.12
    return out


def cup_rattle():
    out = np.zeros(int(1.4 * SR))
    times = np.cumsum(rng.uniform(0.05, 0.13, 16))
    for k, s in enumerate(times[times < 1.3]):
        n = t(0.08)
        f0 = rng.uniform(2600, 3600)
        c = (np.sin(2 * np.pi * f0 * n) + 0.5 * np.sin(2 * np.pi * f0 * 2.76 * n)) * np.exp(-n / 0.012)
        i = int(s * SR)
        out[i:i + len(n)] += c * (0.5 + 0.5 * k / 16)
    return out


def wind():
    n = t(2.2)
    x = rng.standard_normal(len(n))
    f = 700 + 500 * np.sin(2 * np.pi * 0.35 * n)
    y = np.zeros_like(x)
    # slow resonant sweep: crossfade between bands
    for lo in (500, 800, 1100):
        band = bp(x, lo, lo * 1.25)
        w = np.exp(-((f - lo * 1.12) ** 2) / (2 * 180 ** 2))
        y += band * w
    return y * np.sin(np.pi * n / 2.2) ** 2


def boing():
    n = t(0.7)
    f = 180 * (1 + 0.5 * np.exp(-n / 0.15) * np.sin(2 * np.pi * 14 * n))
    return (sine(f) + 0.3 * sine(2 * f)) * np.exp(-n / 0.3) * np.minimum(1, n / 0.005)


def engine():
    n = t(2.0)
    pulses = (np.sin(2 * np.pi * 11 * n) > 0.6).astype(float)
    x = lp(rng.standard_normal(len(n)), 500) * (0.3 + pulses) + saw(np.full(len(n), 55)) * 0.3 * (0.5 + pulses)
    return lp(x, 900)


def slap():
    n = t(0.16)
    return bp(rng.standard_normal(len(n)), 900, 5000) * np.exp(-n / 0.02) + np.sin(2 * np.pi * 210 * n) * np.exp(-n / 0.03) * 0.5


def chalk():
    n = t(0.38)
    stroke = np.sin(np.pi * np.clip(n / 0.16, 0, 1)) * (n < 0.16) + 0.8 * np.sin(np.pi * np.clip((n - 0.18) / 0.2, 0, 1)) * (n >= 0.18)
    grit = bp(rng.standard_normal(len(n)), 2500, 9000) * (1 + 0.6 * (rng.random(len(n)) > 0.97))
    return grit * stroke


def clang():
    n = t(0.8)
    return sum(a * np.sin(2 * np.pi * f * n) * np.exp(-n / d) for f, a, d in [(523, 1, 0.25), (1381, 0.6, 0.15), (2741, 0.35, 0.08), (3920, 0.2, 0.05)])


def gun_cock():
    """Lewis bolt pulled back: a metallic two-stage clack (pull, then catch), body 1-3 kHz for phones."""
    out = np.zeros(int(0.25 * SR))
    for start, amp, f0 in [(0.0, 0.8, 1450), (0.09, 1.0, 2250)]:
        n = t(0.12)
        ring = sum(a * np.sin(2 * np.pi * f * n) * np.exp(-n / d) for f, a, d in [(f0, 1, 0.022), (f0 * 1.63, 0.6, 0.015), (f0 * 2.71, 0.35, 0.008)])
        click = bp(rng.standard_normal(len(n)), 1000, 3200) * np.exp(-n / 0.006) * 1.4
        thunk = np.sin(2 * np.pi * 260 * n) * np.exp(-n / 0.018) * 0.4
        i = int(start * SR)
        out[i:i + len(n)] += amp * (ring + click + thunk)
    return out


def plink():
    """A tiny pitched pluck with a sagging bend: the wheat stalk plugging the muzzle and drooping."""
    n = t(0.35)
    f = 1700 * (0.72 ** (n / 0.35))
    x = (sine(f) + 0.4 * sine(2.01 * f)) * np.exp(-n / 0.07) * np.minimum(1, n / 0.002)
    return x


def flutter():
    n = t(0.9)
    am = 0.5 + 0.5 * np.sin(2 * np.pi * 16 * n)
    return bp(rng.standard_normal(len(n)), 1500, 6000) * am * np.sin(np.pi * n / 0.9) * 0.6


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    write("balloon_pop", balloon_pop())
    write("squeak", squeak(), 300)
    write("kazoo", kazoo())
    write("fanfare", fanfare())
    write("rifle_bang", rifle_bang(), 90)
    write("rata_clunk", rata_clunk(), 100)
    write("cup_rattle", cup_rattle(), 1000)
    write("wind", wind(), 300)
    write("boing", boing(), 120)
    write("engine", engine(), 60)
    write("slap", slap())
    write("chalk", chalk(), 1500)
    write("clang", clang(), 300)
    write("flutter", flutter(), 800)
    write("gun_cock", gun_cock(), 400)
    write("plink", plink(), 600)
