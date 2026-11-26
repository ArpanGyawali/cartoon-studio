#!/usr/bin/env python3
"""Sketch #008 in-house SFX (synthesised here, CC0 by us): call-ended beeps, rooftop wind, lightbulb pop, phone tap.
The rest of public/episodes/008/sfx is copied from #007 (licences already in brand/sound-credits.md)."""
import numpy as np, soundfile as sf, pathlib
SR = 48000; OUT = pathlib.Path(__file__).resolve().parent.parent / "public/episodes/008/sfx"
t = lambda d: np.arange(int(d * SR)) / SR
def env(y, a=0.005, r=0.02):
    n, m = int(a * SR), int(r * SR); y = y.copy(); y[:n] *= np.linspace(0, 1, n); y[-m:] *= np.linspace(1, 0, m); return y
def save(name, y, peak=-6):
    y = y / (np.abs(y).max() + 1e-9) * 10 ** (peak / 20); sf.write(OUT / name, y.astype(np.float32), SR, subtype="PCM_24"); print(name, round(len(y) / SR, 2))
rng = np.random.default_rng(8)
# call ended: three short busy tones (425 Hz), slightly band-limited like a phone
b = env(np.sin(2 * np.pi * 425 * t(0.16)) + 0.25 * np.sin(2 * np.pi * 850 * t(0.16)))
save("call_end.wav", np.concatenate([b, np.zeros(int(.1 * SR)), b, np.zeros(int(.1 * SR)), b]), -8)
# wind: filtered noise with slow swells
n = rng.standard_normal(int(3.0 * SR)); k = np.hanning(400); k /= k.sum(); w = np.convolve(n, k, "same")
w *= 0.55 + 0.45 * np.sin(2 * np.pi * 0.45 * t(3.0)) ** 2; save("wind.wav", env(w, 0.4, 0.6), -14)
# lightbulb: a glassy click then a bright ping
c = rng.standard_normal(int(.012 * SR)) * np.linspace(1, 0, int(.012 * SR))
p = env(np.sin(2 * np.pi * 1760 * t(0.5)) * np.exp(-t(0.5) * 9) + 0.4 * np.sin(2 * np.pi * 2640 * t(0.5)) * np.exp(-t(0.5) * 12), 0.002, 0.05)
save("bulb.wav", np.concatenate([c, np.zeros(int(.03 * SR)), p]), -6)
# screen tap
save("tap.wav", env(rng.standard_normal(int(.03 * SR)) * np.exp(-t(.03) * 120), 0.001, 0.01), -10)
# dial: one soft ring-back burst (400+450 Hz)
r = t(0.6); save("ring.wav", env((np.sin(2 * np.pi * 400 * r) + np.sin(2 * np.pi * 450 * r)) * 0.5, 0.02, 0.05), -14)
