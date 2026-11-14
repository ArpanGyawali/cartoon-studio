#!/usr/bin/env python3
"""True-peak lookahead peak limiter (Remotion's bundled ffmpeg has no alimiter).

Why: loudnorm only stays in *linear* mode (no dynamic compression) if the gain needed to reach the
target loudness keeps the true peak under the ceiling. Our raw mix needs about +3 dB, which would
push peaks over 0 dBTP, so loudnorm silently fell back to dynamic mode. This trims only the short
transient peaks (stamp thuds, plosives) so the whole mix can then take one linear gain.

Usage: python3 limit_audio.py in.wav out.wav --ceiling -5.1
  --ceiling  true-peak ceiling in dBTP (estimated with 4x oversampling)
Prints the true peak before/after and how many samples were touched.
"""
import argparse

import numpy as np
from scipy.io import wavfile
from scipy.ndimage import minimum_filter1d, uniform_filter1d
from scipy.signal import resample_poly

ap = argparse.ArgumentParser()
ap.add_argument("inp")
ap.add_argument("out")
ap.add_argument("--ceiling", type=float, required=True)
ap.add_argument("--lookahead-ms", type=float, default=5.0)
ap.add_argument("--release-ms", type=float, default=80.0)
a = ap.parse_args()

sr, x = wavfile.read(a.inp)
scale = 32768.0 if x.dtype == np.int16 else 1.0
x = x.astype(np.float64) / scale
if x.ndim == 1:
    x = x[:, None]
n = len(x)


def true_peak_env(sig):
    """Per-sample true-peak estimate: max |x| over 4x-oversampled points, across channels."""
    up = np.abs(resample_poly(sig, 4, 1, axis=0))
    up = up[: n * 4].reshape(n, 4, -1).max(axis=(1, 2))
    return up


tp = true_peak_env(x)
ceil = 10 ** (a.ceiling / 20)
req = np.minimum(1.0, ceil / np.maximum(tp, 1e-9))
L = max(1, int(sr * a.lookahead_ms / 1000))
g = minimum_filter1d(req, size=2 * L + 1, mode="nearest")  # lookahead + hold
g = uniform_filter1d(g, size=L, mode="nearest")  # smooth attack (stays <= requirement at peaks)
# release: gain may only rise slowly; never above the smoothed requirement
rel = np.exp(-1.0 / (sr * a.release_ms / 1000))
out_g = np.empty_like(g)
cur = 1.0
for i in range(n):
    gi = g[i]
    cur = gi if gi < cur else cur * rel + (1 - rel) * gi
    out_g[i] = min(cur, gi)
y = x * out_g[:, None]
# safety pass for any residual overshoot from smoothing
tp2 = true_peak_env(y)
if tp2.max() > ceil:
    y *= ceil / tp2.max()
    tp2 = true_peak_env(y)
touched = float((out_g < 0.999).mean() * 100)
print(
    f"limit_audio: true peak {20*np.log10(tp.max()):.2f} -> {20*np.log10(tp2.max()):.2f} dBTP "
    f"(ceiling {a.ceiling:.2f}); max gain reduction {-20*np.log10(out_g.min()):.2f} dB; "
    f"samples touched {touched:.2f}%"
)
wavfile.write(a.out, sr, np.clip(y * 32767, -32768, 32767).astype(np.int16))
