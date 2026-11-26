"""Directed prosody with Praat PSOLA (parselmouth): shift / widen the melody, bend the last word, change the pace. Same synthetic voice, no cloning."""
import numpy as np


def direct(y, sr, shift=0.0, rng=1.0, end=0.0, rate=1.0, fmin=70, fmax=520, tail=0.35):
    """shift, end in semitones (end = extra glide on the last `tail` of the voiced part); rng scales the melody around its median; rate>1 is faster."""
    import parselmouth
    from parselmouth.praat import call
    s = parselmouth.Sound(np.asarray(y, dtype=np.float64), sampling_frequency=sr)
    m = call(s, "To Manipulation", 0.01, fmin, fmax)
    pt = call(m, "Extract pitch tier"); n = int(call(pt, "Get number of points"))
    if n < 4:
        return np.asarray(y, dtype=np.float32)
    t = np.array([call(pt, "Get time from index", i + 1) for i in range(n)]); f = np.array([call(pt, "Get value at index", i + 1) for i in range(n)])
    med = np.median(f); st = np.clip(12 * np.log2(f / med), -11, 11)
    a = t[0] + (t[-1] - t[0]) * (1 - tail)
    ramp = np.clip((t - a) / max(1e-3, t[-1] - a), 0, 1) ** 1.3
    new = np.clip(med * 2 ** ((st * rng + shift + end * ramp) / 12), fmin, fmax)
    call(pt, "Remove points between", s.xmin, s.xmax)
    for ti, fi in zip(t, new):
        call(pt, "Add point", float(ti), float(fi))
    call([m, pt], "Replace pitch tier")
    if abs(rate - 1) > 0.01:
        d = call(m, "Extract duration tier"); call(d, "Add point", 0.0, 1.0 / rate); call([m, d], "Replace duration tier")
    return call(m, "Get resynthesis (overlap-add)").values[0].astype(np.float32)
