#!/usr/bin/env python3
"""Sketch #007 effects: new ones synthesised with numpy/scipy (no third-party audio); the rest are copies of our own earlier kit."""
import shutil
from pathlib import Path
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR = 48000
ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / "public"; OUT = PUB / "episodes/007/sfx"; OUT.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(7)
tt = lambda d: np.arange(int(d * SR)) / SR
def filt(y, lo, hi): return sosfilt(butter(4, [lo, hi], "band", fs=SR, output="sos"), y)
def save(name, y, peak=-3.0):
    n = int(0.004 * SR); y = y.copy(); y[:n] *= np.linspace(0, 1, n); m = int(0.02 * SR); y[-m:] *= np.linspace(1, 0, m)
    y = y / np.abs(y).max() * 10 ** (peak / 20); sf.write(OUT / name, y.astype(np.float32), SR, subtype="PCM_24"); print(name, round(len(y) / SR, 2))
# pressure-cooker whistle: steam attack, warbling reedy tone with harmonics, steam bed
t = tt(2.4); f = 2050 + 420 * (1 - np.exp(-t * 7)) + 55 * np.sin(2 * np.pi * 23 * t) + 25 * np.sin(2 * np.pi * 5.3 * t)
ph = 2 * np.pi * np.cumsum(f) / SR
tone = np.sin(ph) + 0.35 * np.sin(2 * ph + 0.4) + 0.5 * np.sin(1.5 * ph) * 0.4
steam = filt(rng.standard_normal(len(t)), 2500, 9000)
env = np.minimum(1, t / 0.07) * (0.8 + 0.2 * np.sin(2 * np.pi * 9 * t)) * np.where(t > 2.2, np.exp(-(t - 2.2) * 14), 1)
save("cooker_whistle.wav", (tone * 0.5 + steam * 0.9) * env)
# crash: stacked thumps + clatter
t = tt(0.95); y = np.zeros(len(t))
for at, fr, a in [(0, 70, 1), (0.10, 110, 0.7), (0.21, 90, 0.5)]:
    k = t - at; k = np.where(k < 0, 1e9, k); y += a * np.sin(2 * np.pi * fr * np.minimum(k, 5)) * np.exp(-np.minimum(k, 60) * 14) * (k < 1e8)
for at in [0, .05, .12, .2, .27, .38, .5, .6]:
    i = int(at * SR); n = rng.standard_normal(len(t) - i); d = np.arange(len(n)) / SR
    fr = rng.uniform(500, 2600); y[i:] += 0.45 * np.exp(-d * 30) * (filt(n, 400, 5000) * 0.6 + np.sin(2 * np.pi * fr * d) * 0.5) * (1 - at)
save("crash.wav", y)
# chair roll: castor rumble + rising squeak
t = tt(1.2); r = filt(rng.standard_normal(len(t)), 120, 900) * (0.6 + 0.4 * np.sin(2 * np.pi * 14 * t))
ph = 2 * np.pi * np.cumsum(900 + 500 * t + 120 * np.sin(2 * np.pi * 7 * t)) / SR
save("chair_roll.wav", (r * 0.9 + 0.22 * np.sin(ph) * (np.sin(2 * np.pi * 3.5 * t) > 0)) * np.minimum(1, t / 0.15))
# chair spin: squeaks that slow down
t = tt(2.0); y = np.zeros(len(t)); at = 0.0; gap = 0.16
while at < 1.75:
    i = int(at * SR); d = np.arange(min(int(0.1 * SR), len(t) - i)) / SR
    y[i:i + len(d)] += np.sin(2 * np.pi * np.cumsum(1150 + 700 * np.sin(np.pi * d / 0.1)) / SR) * np.sin(np.pi * d / 0.1) * np.exp(-at * 0.9); at += gap; gap *= 1.25
save("chair_spin.wav", y)
t = tt(0.9); save("thud_low.wav", np.sin(2 * np.pi * np.cumsum(58 + 70 * np.exp(-t * 18)) / SR) * np.exp(-t * 5.5) + 0.25 * filt(rng.standard_normal(len(t)), 150, 1200) * np.exp(-t * 26) + 0.3 * np.sin(2 * np.pi * np.cumsum(150 + 120 * np.exp(-t * 18)) / SR) * np.exp(-t * 8))
t = tt(0.16); save("flip.wav", filt(rng.standard_normal(len(t)), 900, 6000) * np.sin(np.pi * t / 0.16) ** 2 + 0.8 * np.sin(2 * np.pi * 1250 * t) * np.exp(-((t - 0.1) * 70) ** 2))
t = tt(0.36); save("shrink.wav", np.sin(2 * np.pi * np.cumsum(760 * np.exp(-t * 3.2)) / SR) * np.sin(np.pi * t / 0.36))
t = tt(0.3); save("lid_shut.wav", filt(rng.standard_normal(len(t)), 250, 3500) * np.exp(-t * 55) + 0.9 * np.sin(2 * np.pi * 165 * t) * np.exp(-t * 28))
t = tt(0.45); save("slide_in.wav", filt(rng.standard_normal(len(t)), 300, 2200) * np.sin(np.pi * t / 0.45) ** 2)
t = tt(0.3); save("call_pop.wav", np.sin(2 * np.pi * np.where(t < 0.1, 660, 880) * t) * np.exp(-(t % 0.1) * 14) * np.exp(-t * 5))
for src, dst in [("episodes/004/sfx/sip.wav", 0), ("episodes/004/sfx/slurp.wav", 0), ("episodes/004/sfx/notif_big.wav", 0), ("sfx/pen_click.wav", 0), ("sfx/tie_adjust.wav", 0), ("sfx/whoosh.wav", 0), ("sfx/v2_boing.wav", "boing.wav")]:
    shutil.copy2(PUB / src, OUT / (dst or Path(src).name))
