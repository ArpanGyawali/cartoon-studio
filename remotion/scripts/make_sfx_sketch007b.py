#!/usr/bin/env python3
"""Sketch #007 v2 comedy effects, all synthesised with numpy/scipy (no third-party audio)."""
from pathlib import Path
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR = 48000; OUT = Path(__file__).resolve().parent.parent / "public/episodes/007/sfx"; rng = np.random.default_rng(11)
tt = lambda d: np.arange(int(d * SR)) / SR
def filt(y, lo, hi): return sosfilt(butter(2, [lo, hi], "band", fs=SR, output="sos"), y)
def save(name, y, peak=-3.0):
    n = int(.004 * SR); y = y.copy(); y[:n] *= np.linspace(0, 1, n); m = int(.03 * SR); y[-m:] *= np.linspace(1, 0, m)
    sf.write(OUT / name, (y / np.abs(y).max() * 10 ** (peak / 20)).astype(np.float32), SR, subtype="PCM_24"); print(name, round(len(y) / SR, 2))
def saw(f, k=14):
    ph = 2 * np.pi * np.cumsum(f) / SR; return sum(np.sin(i * ph) / i for i in range(1, k))
def at(y, i0, s): i = int(i0 * SR); n = min(len(s), len(y) - i); y[i:i + n] += s[:n]
# duck quack: buzzy falling saw through two nasal formants
def quack(d=.17, f0=330):
    t = tt(d); b = saw(f0 * (1 + .25 * np.exp(-t * 30)) - 420 * t, 24)
    return (filt(b, 900, 1500) * 1.2 + filt(b, 2100, 2900) * .8 + b * .06) * np.sin(np.pi * np.minimum(1, t / d)) ** .5
y = np.zeros(int(.62 * SR)); at(y, 0, quack()); at(y, .24, quack(.2, 300)); save("quack.wav", y)
# crickets: two chirp groups
y = np.zeros(int(1.5 * SR))
for g in (0.0, .62, 1.1):
    for k in range(3):
        t = tt(.05); at(y, g + k * .075, np.sin(2 * np.pi * 4300 * t) * np.sin(np.pi * t / .05) * (1 - .4 * (g > 1)))
save("crickets.wav", y, -9)
# one lonely coin: drop, spin, settle
t = tt(1.25); y = np.zeros(len(t)); a, gap, amp = 0.0, .2, 1.0
while a < 1.1:
    d = tt(.22); at(y, a, amp * sum(np.sin(2 * np.pi * f * d) * np.exp(-d * k) * g for f, k, g in ((3150, 22, 1), (5230, 30, .6), (7810, 40, .35)))); a += gap; gap = max(.028, gap * .78); amp *= .86
save("coin.wav", y, -5)
# heavenly choir "aah"
t = tt(1.35); y = np.zeros(len(t))
for f in (261.6, 329.6, 392.0, 523.3):
    for det in (-.004, .003): y += saw(f * (1 + det) * (1 + .006 * np.sin(2 * np.pi * 5.2 * t + f)), 16)
save("choir.wav", (filt(y, 600, 1000) * 1.5 + filt(y, 1050, 1400) + y * .08) * np.minimum(1, t / .18) * np.clip((1.35 - t) / .5, 0, 1), -5)
# rubber squeak (one finger on the chair)
t = tt(.28); save("squeak.wav", np.sin(2 * np.pi * np.cumsum(850 + 900 * np.sin(np.pi * t / .28) ** 2 + 60 * np.sin(2 * np.pi * 38 * t)) / SR) * np.sin(np.pi * t / .28) ** .6, -6)
# game-show flip ding (two notes)
y = np.zeros(int(.6 * SR))
for i, f in enumerate((987.8, 1318.5)): d = tt(.5); at(y, i * .09, (np.sin(2 * np.pi * f * d) + .4 * np.sin(2 * np.pi * 2.76 * f * d) * np.exp(-d * 18)) * np.exp(-d * 7))
save("quiz_ding.wav", y, -6)
# muted-trumpet wah-wah (short, two falling notes)
y = np.zeros(int(1.0 * SR))
for i, (f, d) in enumerate(((311.1, .3), (277.2, .62))):
    t = tt(d); b = saw(f * (1 + .012 * np.sin(2 * np.pi * 6 * t)) * (1 - .05 * (t / d) ** 2 * i), 18); w = 900 + 700 * np.sin(np.pi * t / d); lo = filt(b, 250, 900); hi = filt(b, 900, 2200)
    at(y, i * .34, (lo + hi * (np.sin(np.pi * t / d))) * np.sin(np.pi * np.minimum(1, t / d)) ** .4)
save("wah_wah.wav", y, -5)
# matchmaker sparkle: fast rising bells
y = np.zeros(int(1.1 * SR))
for i, f in enumerate(np.array([1046.5, 1174.7, 1318.5, 1568, 1760, 2093, 2349.3, 2637])): d = tt(.6); at(y, i * .055, np.sin(2 * np.pi * f * d) * np.exp(-d * 8) + .3 * np.sin(2 * np.pi * 3 * f * d) * np.exp(-d * 20))
save("sparkle.wav", y, -6)
# party horn: reedy, rises then flops
t = tt(.75); f = 300 + 130 * np.minimum(1, t / .12) - 190 * np.clip((t - .5) / .25, 0, 1) + 14 * np.sin(2 * np.pi * 31 * t)
save("party_horn.wav", (filt(saw(f, 22), 500, 3200)) * np.clip((.75 - t) / .2, 0, 1) * np.minimum(1, t / .02), -5)
# tiny sad violin: two sliding notes, vibrato
t = tt(1.25); f = np.where(t < .5, 659.3, 622.3 - 30 * np.clip((t - .9) / .35, 0, 1)); k = np.hanning(int(.06 * SR)); f = np.convolve(np.pad(f, len(k) // 2, "edge"), k / k.sum(), "same")[len(k) // 2:][:len(t)]
save("tiny_violin.wav", filt(saw(f * (1 + .009 * np.sin(2 * np.pi * 6 * t) * np.minimum(1, t / .25)), 20), 500, 5200) * np.minimum(1, t / .08) * np.clip((1.25 - t) / .3, 0, 1) * (.85 + .15 * np.sin(2 * np.pi * 6 * t)), -8)
