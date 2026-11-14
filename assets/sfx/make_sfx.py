#!/usr/bin/env python3
"""Build the channel's sound-effects kit into assets/sfx/.

Every output is 48 kHz mono 24-bit WAV, high-passed for phone speakers,
trimmed, short-faded and peak-normalised to -3 dBFS. A spectrogram per file
goes to assets/sfx/_qc/ together with qc.csv.

Two kinds of sound:
  * ORIGINAL: synthesised here with numpy/scipy (stamp_thud, wrong_buzz,
    whoosh, cat_chirp_synth). Ours; no third-party audio involved.
  * CC0 SOURCE: Kenney packs and one Freesound CC0 recording, kept unmodified
    in assets/sfx/_src/ and only edited (trim, high-pass, gain) here.
    Provenance and licence proof for each is in brand/sound-credits.md.

Usage:  python3 assets/sfx/make_sfx.py
Needs:  numpy, scipy, soundfile (pip install --user soundfile), matplotlib.
Deterministic: fixed random seeds, so a rerun gives identical files.
"""
from pathlib import Path
import csv

import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt, sosfiltfilt, resample_poly, stft, istft

SR = 48000
PEAK_DBFS = -3.0
HERE = Path(__file__).resolve().parent
SRC = HERE / "_src"
QC = HERE / "_qc"


# ---------------------------------------------------------------- helpers
def t_axis(dur):
    return np.arange(int(round(dur * SR))) / SR


def load(path, start=None, end=None):
    """Load a source file as mono float at 48 kHz, optionally cut [start, end) s."""
    x, sr = sf.read(str(path), always_2d=True)
    x = x.mean(axis=1)
    if start is not None or end is not None:
        a = int((start or 0) * sr)
        b = int(end * sr) if end is not None else len(x)
        x = x[a:b]
    if sr != SR:
        g = np.gcd(SR, sr)
        x = resample_poly(x, SR // g, sr // g)
    return x


def highpass(x, fc, order=4):
    return sosfiltfilt(butter(order, fc, "highpass", fs=SR, output="sos"), x)


def lowpass(x, fc, order=4):
    return sosfiltfilt(butter(order, fc, "lowpass", fs=SR, output="sos"), x)


def bandpass(x, lo, hi, order=2):
    return sosfilt(butter(order, [lo, hi], "bandpass", fs=SR, output="sos"), x)


def trim(x, thresh_db=-50.0, pre_ms=2.0, post_ms=10.0):
    """Cut leading/trailing audio quieter than thresh_db relative to the peak."""
    env = np.abs(x)
    thr = env.max() * 10 ** (thresh_db / 20)
    idx = np.flatnonzero(env > thr)
    a = max(idx[0] - int(pre_ms * SR / 1000), 0)
    b = min(idx[-1] + int(post_ms * SR / 1000), len(x))
    return x[a:b]


def fade(x, fade_in_ms=1.0, fade_out_ms=10.0):
    x = x.copy()
    ni, no = int(fade_in_ms * SR / 1000), int(fade_out_ms * SR / 1000)
    if ni:
        x[:ni] *= np.linspace(0, 1, ni)
    if no:
        x[-no:] *= np.linspace(1, 0, no) ** 2
    return x


def limit(x, reduce_db=6.0, release_ms=40.0):
    """Simple peak limiter: pulls the loudest transients down by up to
    reduce_db so quiet detail (paper, cloth) reads louder after normalising."""
    from scipy.ndimage import maximum_filter1d
    env = maximum_filter1d(np.abs(x), size=int(0.003 * SR))
    a = np.exp(-1.0 / (release_ms * SR / 1000))
    sm = np.empty_like(env)
    acc = 0.0
    for i, e in enumerate(env):                        # instant attack, smooth release
        acc = e if e > acc else a * acc + (1 - a) * e
        sm[i] = acc
    thr = np.abs(x).max() * 10 ** (-reduce_db / 20)
    return x * np.minimum(1.0, thr / np.maximum(sm, 1e-12))


def normalise(x, peak_db=PEAK_DBFS):
    return x * (10 ** (peak_db / 20) / np.abs(x).max())


def finish(x, hp=120.0, thresh_db=-50.0, fade_in_ms=1.0, fade_out_ms=10.0, limit_db=0.0):
    x = x - x.mean()
    if hp:
        x = highpass(x, hp)
    x = trim(x, thresh_db)
    if limit_db:
        x = limit(x, limit_db)
    x = fade(x, fade_in_ms, fade_out_ms)
    return normalise(x)


def osc(freq, kind="square", max_hz=9000.0):
    """Band-limited additive oscillator; freq is an array (Hz) per sample."""
    phase = 2 * np.pi * np.cumsum(freq) / SR
    out = np.zeros_like(phase)
    fmax = float(np.max(freq))
    k = 1
    while k * fmax < max_hz:
        if kind == "square" and k % 2 == 1:
            out += np.sin(k * phase) / k
        elif kind == "saw":
            out += ((-1) ** (k + 1)) * np.sin(k * phase) / k
        k += 1
    return out


def moving_filter_noise(dur, centre_hz, width_oct, seed):
    """White noise through a band-pass whose centre follows centre_hz(t)."""
    rng = np.random.default_rng(seed)
    n = int(dur * SR)
    noise = rng.standard_normal(n + 2048)
    f, tt, Z = stft(noise, SR, nperseg=1024, noverlap=896)
    fc = centre_hz(np.clip(tt, 0, dur))
    with np.errstate(divide="ignore"):
        octs = np.log2(np.maximum(f[:, None], 1.0) / fc[None, :])
    Z *= np.exp(-0.5 * (octs / width_oct) ** 2)
    _, y = istft(Z, SR, nperseg=1024, noverlap=896)
    return y[:n]


# ---------------------------------------------------------- originals
def stamp_thud():
    """Rubber stamp on a desk: 150-250 Hz body + desk knock + click transient."""
    rng = np.random.default_rng(14)
    t = t_axis(0.26)
    f_body = 150 + 95 * np.exp(-t / 0.018)              # 245 Hz -> 150 Hz drop
    ph = 2 * np.pi * np.cumsum(f_body) / SR
    body = (np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.2 * np.sin(3 * ph)) * np.exp(-t / 0.065)
    knock = bandpass(rng.standard_normal(len(t)), 500, 1600) * np.exp(-t / 0.018)
    click = highpass(rng.standard_normal(len(t)), 2500) * np.exp(-t / 0.0025)
    x = 1.0 * body + 0.8 * knock / np.abs(knock).max() + 0.7 * click / np.abs(click).max()
    x = np.tanh(1.8 * x) / np.tanh(1.8)                 # a little weight/grit
    return finish(x, hp=110, thresh_db=-45, fade_out_ms=25)


def wrong_buzz():
    """Comic game-show 'wrong' buzzer: two dissonant buzzing tones, 0.5 s,
    with a small droop at the end. Fundamentals 165/233 Hz so the energy that
    phones reproduce comes from the dense harmonic stack, not the bass."""
    dur = 0.5
    t = t_axis(dur)
    droop = 1 - 0.07 * np.clip((t - 0.36) / 0.14, 0, 1) ** 2
    vib = 1 + 0.004 * np.sin(2 * np.pi * 7 * t)
    a = osc(165 * droop * vib, "square")
    b = osc(233 * droop * vib, "saw")
    c = osc(167.5 * droop, "square")                     # slow beating = rattle
    x = a + 0.7 * b + 0.6 * c
    x *= 1 + 0.25 * np.sign(np.sin(2 * np.pi * 30 * t))  # electro-mechanical rasp
    x = np.tanh(2.5 * x / np.abs(x).max())
    x = bandpass(x, 160, 6000, order=2)
    env = np.minimum(t / 0.006, 1) * np.clip((dur - t) / 0.045, 0, 1)
    return finish(x * env, hp=150, thresh_db=-40, fade_out_ms=8)


def whoosh():
    """Whip-pan whoosh: band-passed noise sweeping up then down, asymmetric
    swell peaking at ~60 % of its 0.38 s length."""
    dur = 0.38

    def centre(tt):
        u = tt / dur
        return 350 + 2600 * np.sin(np.pi * np.clip(u, 0, 1) ** 0.8) ** 2

    x = moving_filter_noise(dur, centre, width_oct=0.55, seed=7)
    t = t_axis(dur)
    u = t / dur
    env = (u / 0.6) ** 2.2 * (u <= 0.6) + np.exp(-((u - 0.6) / 0.17) ** 2) * (u > 0.6)
    return finish(x * env, hp=200, thresh_db=-45, fade_in_ms=5, fade_out_ms=40)


def cat_chirp_synth():
    """Stylised cartoon trill (fallback if the recorded chirp is not wanted).
    Rising-falling 520-780 Hz contour, harmonic stack, 26 Hz trill AM, light
    breath noise, nasal formants around 1.1 and 2.6 kHz."""
    rng = np.random.default_rng(3)
    dur = 0.42
    t = t_axis(dur)
    u = t / dur
    f0 = 520 + 260 * np.sin(np.pi * np.clip(u * 1.15, 0, 1)) ** 1.5 - 60 * u
    ph = 2 * np.pi * np.cumsum(f0) / SR
    voice = sum((0.85 ** k) * np.sin(k * ph) for k in range(1, 10))
    trill = 0.35 + 0.65 * (0.5 + 0.5 * np.sin(2 * np.pi * 26 * t - np.pi / 2)) ** 1.5
    breath = highpass(rng.standard_normal(len(t)), 2000) * 0.04
    x = (voice + breath * np.abs(voice).max()) * trill
    x = 0.6 * x + bandpass(x, 900, 1400) * 1.4 + bandpass(x, 2200, 3100) * 0.9
    env = np.minimum(t / 0.025, 1) * np.clip((dur - t) / 0.09, 0, 1) ** 1.3
    return finish(x * env, hp=300, thresh_db=-45, fade_out_ms=20)


# ---------------------------------------------------------- CC0 edits
K = SRC / "kenney"
F = SRC / "freesound"


def cat_chirp():
    # Freesound #200336 "Cat trilling" by jsbarrett (CC0); the trill at 6.07-6.70 s
    # of the public HQ preview (the original needs a login, see sound-credits.md).
    x = load(F / "200336_3159560-hq.mp3", 6.07, 6.70)
    x = lowpass(x, 9000)
    return finish(x, hp=250, thresh_db=-34, fade_in_ms=4, fade_out_ms=40)


def tie_adjust():
    # Kenney RPG Audio cloth1.ogg: two quick cloth tugs.
    return finish(load(K / "cloth1.ogg"), hp=180, thresh_db=-45, fade_out_ms=30, limit_db=8)


def paper_shuffle():
    # Kenney RPG Audio bookFlip2.ogg: quick riffle of pages.
    return finish(load(K / "bookFlip2.ogg"), hp=200, thresh_db=-45, fade_out_ms=25, limit_db=10)


def pen_click():
    # Kenney RPG Audio metalClick.ogg: press + release click pair.
    return finish(load(K / "metalClick.ogg"), hp=300, thresh_db=-42, fade_out_ms=15, limit_db=4)


def pop():
    # Kenney Interface Sounds drop_001.ogg: short rising 'bwip' for caption pop-in.
    return finish(load(K / "drop_001.ogg"), hp=200, thresh_db=-45, fade_out_ms=10)


def tick_soft():
    # Kenney Interface Sounds tick_004.ogg, rolled off above 7 kHz to soften it.
    x = lowpass(load(K / "tick_004.ogg"), 7000, order=2)
    return finish(x, hp=300, thresh_db=-45, fade_out_ms=8)


SOUNDS = {
    "stamp_thud": stamp_thud,
    "wrong_buzz": wrong_buzz,
    "cat_chirp": cat_chirp,
    "cat_chirp_synth": cat_chirp_synth,
    "tie_adjust": tie_adjust,
    "paper_shuffle": paper_shuffle,
    "pen_click": pen_click,
    "whoosh": whoosh,
    "pop": pop,
    "tick_soft": tick_soft,
}


# ---------------------------------------------------------------- QC
def qc_png(name, x):
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    from scipy.signal import spectrogram

    fig, (a, b) = plt.subplots(2, 1, figsize=(5, 3.2), sharex=True,
                               gridspec_kw={"height_ratios": [1, 2.4]})
    tt = np.arange(len(x)) / SR
    a.plot(tt, x, lw=0.4, color="k")
    a.axhline(10 ** (PEAK_DBFS / 20), color="r", lw=0.4, ls=":")
    a.set_ylim(-1, 1)
    a.set_title(f"{name}  {len(x) / SR * 1000:.0f} ms", fontsize=8)
    nper = 512 if len(x) > 4096 else 256
    f, t, S = spectrogram(x, SR, nperseg=nper, noverlap=nper * 3 // 4)
    b.pcolormesh(t, f, 10 * np.log10(S + 1e-14), vmin=-120, vmax=-40, shading="auto")
    b.axhline(150, color="w", lw=0.6, ls="--")
    b.set_yscale("symlog", linthresh=500)
    b.set_ylim(40, 16000)
    b.set_xlabel("s", fontsize=7)
    b.set_ylabel("Hz (dashed = 150)", fontsize=7)
    for ax in (a, b):
        ax.tick_params(labelsize=6)
    fig.tight_layout()
    fig.savefig(QC / f"{name}.png", dpi=90)
    plt.close(fig)


def stats(x):
    X = np.abs(np.fft.rfft(x)) ** 2
    f = np.fft.rfftfreq(len(x), 1 / SR)
    return {
        "duration_s": round(len(x) / SR, 3),
        "peak_dbfs": round(20 * np.log10(np.abs(x).max()), 2),
        "rms_dbfs": round(10 * np.log10(np.mean(x ** 2)), 1),
        "energy_below_150Hz_pct": round(100 * X[f < 150].sum() / X.sum(), 2),
        "centroid_hz": int((f * X).sum() / X.sum()),
    }


def main():
    QC.mkdir(exist_ok=True)
    rows = []
    for name, fn in SOUNDS.items():
        x = fn().astype(np.float64)
        sf.write(str(HERE / f"{name}.wav"), x, SR, subtype="PCM_24")
        y, sr = sf.read(str(HERE / f"{name}.wav"))      # verify what was written
        assert sr == SR and y.ndim == 1
        s = {"file": f"{name}.wav", **stats(y)}
        rows.append(s)
        qc_png(name, y)
        print("{file:22s} {duration_s:6.3f} s  peak {peak_dbfs:6.2f} dBFS  "
              "rms {rms_dbfs:6.1f}  <150Hz {energy_below_150Hz_pct:5.2f}%  "
              "centroid {centroid_hz} Hz".format(**s))
    with open(QC / "qc.csv", "w", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=list(rows[0]))
        w.writeheader()
        w.writerows(rows)


if __name__ == "__main__":
    main()
