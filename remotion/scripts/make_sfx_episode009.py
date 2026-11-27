#!/usr/bin/env python3
"""Original sound effects for Case #009 "The Locked Door", synthesised here with numpy/scipy (no third-party audio).

Writes remotion/public/episodes/009/sfx/:
  step_1..3.wav  slow heavy boot steps on stone stairs: a body thud, a heel click, a scuff, and a long stairwell echo
                 (three variations so the steps don't sound looped)
  dread.wav      a low, quiet suspense drone with a slow swell, under the footsteps
48 kHz mono 24-bit, high-passed for phone speakers, peak-normalised to -3 dBFS. Deterministic (fixed seeds).
Logged in brand/sound-credits.md. Usage (from remotion/): python3 scripts/make_sfx_episode009.py
"""
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy.signal import butter, fftconvolve, sosfilt

SR = 48000
OUT = Path(__file__).resolve().parent.parent / "public" / "episodes" / "009" / "sfx"
rng = np.random.default_rng(1911)


def t(d):
    return np.arange(int(d * SR)) / SR


def hp(x, f):
    return sosfilt(butter(4, f, "highpass", fs=SR, output="sos"), x)


def lp(x, f):
    return sosfilt(butter(2, f, "lowpass", fs=SR, output="sos"), x)


def bp(x, lo, hi):
    return sosfilt(butter(2, [lo, hi], "bandpass", fs=SR, output="sos"), x)


def write(name, x, hpf=90):
    x = hp(x, hpf)
    n = int(0.01 * SR)
    x[-n:] *= np.linspace(1, 0, n)
    x = x / (np.max(np.abs(x)) + 1e-9) * 10 ** (-3 / 20)
    OUT.mkdir(parents=True, exist_ok=True)
    sf.write(str(OUT / f"{name}.wav"), x.astype(np.float32), SR, subtype="PCM_24")
    print(f"{name}.wav {len(x) / SR:.2f} s")


def stairwell_ir(dur=1.6):
    """A stone stairwell: a few early reflections, then a dark exponential tail."""
    n = int(dur * SR)
    tail = rng.standard_normal(n) * np.exp(-t(dur) / 0.38)
    tail = lp(tail, 2600)
    ir = 0.5 * tail
    for d, g in ((0.011, 0.6), (0.023, 0.45), (0.037, 0.35), (0.052, 0.28)):
        ir[int(d * SR)] += g
    ir[0] = 1.0
    return ir


def step(seed, pitch=1.0):
    r = np.random.default_rng(seed)
    d = 0.35
    tt = t(d)
    # body: a heavy heel landing (low-mid thud, audible on phones around 150-300 Hz)
    f = 170 * pitch * np.exp(-tt / 0.05) + 95 * pitch
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.06)
    # heel click: a short bright tick on stone
    click = bp(r.standard_normal(len(tt)), 1800, 5200) * np.exp(-tt / 0.008)
    # scuff: grit under the sole, a little after the heel
    sc = bp(r.standard_normal(len(tt)), 700, 3000) * np.exp(-np.maximum(0, tt - 0.05) / 0.05) * (tt > 0.05) * 0.25
    dry = 1.0 * body + 0.55 * click + sc
    wet = fftconvolve(dry, stairwell_ir())[: int(1.9 * SR)]
    out = np.zeros(int(1.9 * SR))
    out[: len(dry)] += dry
    return out + 0.55 * wet / (np.max(np.abs(wet)) + 1e-9) * np.max(np.abs(dry))


def dread(d=4.5):
    tt = t(d)
    swell = np.minimum(1, tt / 1.2) * np.minimum(1, (d - tt) / 0.6)
    # two detuned low tones (heard on phones through their harmonics) + filtered air
    tone = sum(np.sin(2 * np.pi * f * tt + p) * g for f, p, g in ((110, 0, 1), (116.5, 1.3, 0.8), (220, 0.4, 0.35), (233, 2.1, 0.25)))
    air = lp(rng.standard_normal(len(tt)), 900) * 0.6
    return (tone + air) * swell * (0.7 + 0.3 * np.sin(2 * np.pi * 0.6 * tt))


if __name__ == "__main__":
    for i, (seed, p) in enumerate(((11, 1.0), (22, 0.96), (33, 1.03)), 1):
        write(f"step_{i}", step(seed, p))
    write("dread", dread(), hpf=80)
