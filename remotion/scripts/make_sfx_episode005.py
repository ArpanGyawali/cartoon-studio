#!/usr/bin/env python3
"""Original sound effects for #005 "The Crows Never Forgot", synthesised with numpy/scipy (no third-party audio).

Extends make_sfx_sketch006.py / make_sfx_case002.py / make_sfx_v2.py (imports their helpers). Writes
remotion/public/episodes/005/sfx/*.wav: 48 kHz mono 24-bit, high-passed for phone speakers, trimmed tight, short
fades, peak-normalised to -3 dBFS. Deterministic (each effect has its own seed). Also writes sfx/README.md.

Crow voices are modelled on the American crow's caw: a harsh, nasal, harmonic-rich call (f0 ~ 450-650 Hz with a
rough sub-harmonic flutter), formant peaks near 1.1 / 2.3 / 3.4 kHz, 0.25-0.5 s, a slight rise then fall. Chicks: a
thin, high, begging squawk (f0 ~ 1.3-1.9 kHz). The storm is many caws + wing beats layered (seeded scatter).

Usage (from remotion/, through Slurm):
  scripts/slurm.sh --cpus 2 --mem 4G --time 00:10:00 -- 'python3 scripts/make_sfx_episode005.py'
"""
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

sys.path.insert(0, str(Path(__file__).resolve().parent))
from make_sfx_v2 import SR, bp, env, hp, lp, saw, sine, t  # noqa: E402
from make_sfx_case002 import R, impulse_train, modal, place  # noqa: E402
from make_sfx_sketch004 import trim  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "episodes" / "005" / "sfx"
SCRIPT = "remotion/scripts/make_sfx_episode005.py"


def write(name, x, hpf=150):
    x = hp(x, hpf)
    x = trim(x)
    x = x * env(len(x), a=0.0015, r=0.02)
    x = x / (np.max(np.abs(x)) + 1e-9) * 10 ** (-3 / 20)
    sf.write(str(OUT / f"{name}.wav"), x.astype(np.float32), SR, subtype="PCM_24")
    print(f"{name}.wav {len(x) / SR:.2f} s")
    return x


def norm(x):
    return x / (np.max(np.abs(x)) + 1e-9)


def adsr(n, a, r, shape=1.0):
    e = np.ones(n)
    na, nr = max(1, int(a * SR)), max(1, int(r * SR))
    e[:na] = np.linspace(0, 1, na) ** shape
    e[-nr:] *= np.linspace(1, 0, nr) ** 1.5
    return e


# ---------- voices ----------
def caw(rng, d=0.32, f0=560, rise=1.12, fall=0.78, rough=0.55, bright=1.0):
    """One crow caw: rough pulse through nasal formants, rise-then-fall pitch."""
    n = t(d)
    k = n / d
    curve = f0 * np.interp(k, [0, 0.25, 1], [0.92, rise, fall])
    curve *= 1 + 0.012 * np.sin(2 * np.pi * 23 * n) + 0.01 * rng.standard_normal(len(n)).cumsum() / np.sqrt(len(n))
    src = saw(curve) * 0.7 + np.sign(sine(curve)) * 0.3
    # rough sub-harmonic flutter (the "rasp")
    am = 1 - rough * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * np.cumsum(curve / 2) / SR)))
    src = src * am
    breath = rng.standard_normal(len(n)) * 0.25
    x = src + breath
    y = 1.0 * bp(x, 900, 1400) + 0.55 * bp(x, 2000, 2700) * bright + 0.3 * bp(x, 3100, 3900) * bright + 0.25 * bp(x, 500, 800)
    return norm(y) * adsr(len(n), 0.012, 0.09)


def caw_call(seed, n_caws=1, **kw):
    rng = R(seed)
    out = np.zeros(int((0.45 * n_caws + 0.3) * SR))
    at = 0.0
    for i in range(n_caws):
        c = caw(rng, **{**kw, "f0": kw.get("f0", 560) * (1 - 0.03 * i)})
        place(out, c * (1 - 0.12 * i), at)
        at += len(c) / SR + 0.09 + rng.uniform(0, 0.04)
    return out


def chick(rng, d=0.2, f0=1550):
    n = t(d)
    k = n / d
    curve = f0 * np.interp(k, [0, 0.3, 1], [0.85, 1.15, 0.9]) * (1 + 0.03 * np.sin(2 * np.pi * 31 * n))
    src = saw(curve) * 0.8 + rng.standard_normal(len(n)) * 0.35
    y = bp(src, 2200, 4200) + 0.6 * bp(src, 1200, 2000) + 0.25 * bp(src, 4800, 7000)
    return norm(y) * adsr(len(n), 0.006, 0.05)


def chick_caw():
    """The tiny chick on his mask: one furious squawk, straight down the eyehole."""
    rng = R(5101)
    out = np.zeros(int(0.42 * SR))
    place(out, chick(rng, 0.11, 1450) * 0.6, 0.0)
    place(out, chick(rng, 0.24, 1700), 0.12)
    return out


def chicks_scream():
    """Three chicks screaming together (scene 7)."""
    rng = R(5102)
    out = np.zeros(int(1.0 * SR))
    for j, f0 in enumerate([1400, 1650, 1900]):
        at = 0.02 * j
        for _ in range(3):
            c = chick(rng, rng.uniform(0.16, 0.24), f0 * rng.uniform(0.95, 1.05))
            place(out, c * rng.uniform(0.7, 1.0), at)
            at += len(c) / SR + rng.uniform(0.04, 0.08)
    return out


def flap_beats(rng, n_beats=3, rate=7.5, gain=1.0, decay=0.85):
    out = np.zeros(int((n_beats / rate + 0.2) * SR))
    for i in range(n_beats):
        d = 0.07
        n = t(d)
        burst = bp(rng.standard_normal(len(n)), 250, 2600) * np.exp(-n / 0.018) * np.minimum(1, n / 0.004)
        thump = sine(np.full(len(n), 130.0)) * np.exp(-n / 0.02) * 0.5
        place(out, (burst + thump) * gain * decay ** i, max(0.0, i / rate + rng.uniform(-0.006, 0.006)))
    return out


def flap():
    return flap_beats(R(5201), 4, 8.0)


def flap_land():
    """Wing beats, then a soft settle (a crow lands)."""
    rng = R(5202)
    out = np.zeros(int(0.7 * SR))
    place(out, flap_beats(rng, 3, 9.0), 0.0)
    n = t(0.12)
    place(out, bp(rng.standard_normal(len(n)), 400, 3000) * np.exp(-n / 0.03) * 0.4, 0.36)
    return out


def caw_storm():
    """Every crow at once: ~45 caws scattered over 2.6 s, wing beats under them."""
    rng = R(5301)
    d = 2.8
    out = np.zeros(int(d * SR))
    for _ in range(45):
        at = rng.uniform(0, 2.3) ** 0.85
        c = caw(rng, rng.uniform(0.22, 0.4), rng.uniform(430, 700), rough=rng.uniform(0.4, 0.7), bright=rng.uniform(0.7, 1.1))
        place(out, c * rng.uniform(0.35, 0.9), at)
    for _ in range(10):
        place(out, flap_beats(rng, 3, rng.uniform(7, 10), 0.5), rng.uniform(0, 2.2))
    e = np.minimum(1, t(d) / 0.05) * np.interp(t(d), [0, 2.2, d], [1, 1, 0])
    return out * e


# ---------- foley ----------
def net_whoosh():
    """The landing net swings down: an air swish with a mesh zip, then a soft cloth flump."""
    rng = R(5401)
    d = 0.42
    n = t(d)
    k = n / d
    noise = rng.standard_normal(len(n))
    # swept band (rising then falling centre) via short-block filtering
    y = np.zeros(len(n))
    blk = 960
    for i in range(0, len(n), blk):
        fc = 500 + 1800 * np.sin(np.pi * min(1, (i / len(n)) * 1.2))
        seg = noise[max(0, i - 200): i + blk]
        y[i: i + blk] = bp(seg, fc * 0.6, fc * 1.6)[-len(noise[i: i + blk]):]
    y *= np.sin(np.pi * np.clip(k * 1.15, 0, 1)) ** 1.5
    zip_ = bp(noise, 3000, 7000) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 60 * n))) * np.sin(np.pi * np.clip(k * 1.3, 0, 1)) * 0.25
    out = np.zeros(int(0.7 * SR))
    place(out, y + zip_, 0.0)
    m = t(0.2)
    place(out, (lp(rng.standard_normal(len(m)), 700) * 0.8 + sine(np.full(len(m), 95.0)) * 0.5) * np.exp(-m / 0.05), 0.36)
    return out


def band_click():
    """A tiny plastic leg band snapping shut."""
    rng = R(5402)
    n = t(0.08)
    x = bp(rng.standard_normal(len(n)), 2500, 9000) * np.exp(-n / 0.0025) + modal(n, [(4600, 0.6, 0.012), (7100, 0.3, 0.006)])
    return x


def shutter():
    """Camera shutter: two mechanical clicks (open, close) and a whisper of wind-on."""
    rng = R(5403)
    out = np.zeros(int(0.35 * SR))
    for at, g in [(0.0, 1.0), (0.055, 0.8)]:
        n = t(0.05)
        c = bp(rng.standard_normal(len(n)), 1800, 9000) * np.exp(-n / 0.004) + modal(n, [(3200, 0.5, 0.01), (5400, 0.3, 0.006)])
        place(out, c * g, at)
    m = t(0.16)
    place(out, bp(rng.standard_normal(len(m)), 900, 3000) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 110 * m))) * np.exp(-m / 0.06) * 0.12, 0.1)
    return out


def fwip():
    """Mask swap: a quick rubbery swish."""
    rng = R(5404)
    d = 0.16
    n = t(d)
    k = n / d
    y = bp(rng.standard_normal(len(n)), 900, 5000) * np.sin(np.pi * k) ** 2
    s = sine(np.interp(k, [0, 1], [380, 900])) * np.sin(np.pi * k) ** 3 * 0.25
    return y + s


def whip():
    """Every head snaps round at once: a short sharp air whip."""
    rng = R(5405)
    d = 0.1
    n = t(d)
    k = n / d
    return bp(rng.standard_normal(len(n)), 2500, 9000) * (k ** 0.5) * np.exp(-((k - 0.7) ** 2) / 0.03)


def scritch():
    """A crow casually scratching its neck: four quick dry scratches."""
    rng = R(5406)
    out = np.zeros(int(0.8 * SR))
    for i in range(4):
        n = t(0.075)
        g = impulse_train(np.full(len(n), 900.0), rng, jitter=0.6, amp_jitter=0.7)
        x = bp(g + rng.standard_normal(len(n)) * 0.3, 2000, 6500) * np.sin(np.pi * n / 0.075)
        place(out, x * (0.8 + 0.2 * (i % 2)), i * 0.16)
    return out


def plip():
    """The fry hits the grass."""
    n = t(0.07)
    return sine(np.interp(n, [0, 0.07], [900, 380])) * np.exp(-n / 0.02)


def bag_rustle():
    """The ENTIRE peanut bag is snatched: crinkly paper/plastic and a nut rattle."""
    rng = R(5407)
    d = 0.7
    n = t(d)
    crack = np.zeros(len(n))
    idx = rng.choice(len(n), 260, replace=False)
    crack[idx] = rng.uniform(-1, 1, 260) * (1 - n[idx] / d) ** 1.2
    crack = bp(crack, 1800, 8000) * 3 + bp(rng.standard_normal(len(n)), 600, 2500) * 0.25 * np.exp(-n / 0.25)
    rattle = np.zeros(len(n))
    for _ in range(14):
        a = int(rng.uniform(0.02, 0.4) * SR)
        m = t(0.03)
        piece = modal(m, [(rng.uniform(1100, 1700), 0.5, 0.01)])
        rattle[a: a + len(m)] += piece[: len(rattle) - a] * rng.uniform(0.2, 0.5)
    return crack * np.minimum(1, n / 0.01) + rattle


def swoop():
    """A crow screams past (doppler-ish air rush, no impact)."""
    rng = R(5408)
    d = 0.5
    n = t(d)
    k = n / d
    y = np.zeros(len(n))
    blk = 960
    noise = rng.standard_normal(len(n))
    for i in range(0, len(n), blk):
        fc = 1800 - 1100 * (i / len(n))
        seg = noise[max(0, i - 200): i + blk]
        y[i: i + blk] = bp(seg, fc * 0.5, fc * 1.5)[-len(noise[i: i + blk]):]
    return y * np.exp(-((k - 0.45) ** 2) / 0.04)


def hum():
    """Dave hums (scene 4): a tuneless little 'hm-hm-hmm' under the stroll, kazoo-soft (no words, not a voice clone)."""
    rng = R(5409)
    notes = [(220, 0.18), (247, 0.18), (196, 0.34)]
    out = np.zeros(int(0.9 * SR))
    at = 0.0
    for f, d in notes:
        n = t(d)
        c = f * (1 + 0.01 * np.sin(2 * np.pi * 5 * n))
        x = saw(c) * 0.5 + sine(c) * 0.5
        x = lp(x, 900) + 0.15 * bp(rng.standard_normal(len(n)), 200, 600)
        place(out, x * adsr(len(n), 0.03, 0.06), at)
        at += d + 0.03
    return out


def villain_dun():
    """v1.1 mask-on sting: a low cinematic hit ("dun") with a sub thump and a dark tail."""
    rng = R(5501)
    d = 1.1
    n = t(d)
    f0 = 55 * np.interp(n, [0, 0.05, d], [1.25, 1.0, 0.94])
    body = sine(f0) * 0.9 + saw(f0 * 2) * 0.25 + sine(f0 * 3) * 0.15
    body = lp(body, 900) * np.exp(-n / 0.32) * np.minimum(1, n / 0.004)
    hit = lp(rng.standard_normal(len(n)), 1800) * np.exp(-n / 0.025) * 0.8
    return body + hit


def rubber_stretch():
    """v1.1: the caveman mask stretched down over his head: a rising rubbery squeak-creak (stick-slip)."""
    rng = R(5502)
    d = 0.42
    n = t(d)
    rate = np.interp(n, [0, d], [90, 260])
    g = impulse_train(rate, rng, jitter=0.25, amp_jitter=0.3)
    x = bp(g, 500, 3200) * 3 + sine(rate * 3.1) * 0.15
    return x * np.sin(np.pi * np.clip(n / d, 0, 1)) ** 0.7


def rubber_snap():
    """v1.1: the mask snaps onto his face: a rubbery slap with a short wobble."""
    rng = R(5503)
    n = t(0.22)
    slap = bp(rng.standard_normal(len(n)), 300, 4000) * np.exp(-n / 0.012)
    wob = sine(np.interp(n, [0, 0.22], [180, 120])) * np.exp(-n / 0.06) * (1 + 0.6 * np.sin(2 * np.pi * 28 * n)) * 0.5
    return slap + wob


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    made = {
        "caw_1": caw_call(5001, 1, f0=560),
        "caw_2": caw_call(5002, 2, f0=520),
        "caw_3": caw_call(5003, 1, f0=620, d=0.28),
        "caw_big": caw_call(5004, 1, f0=480, d=0.5, rough=0.7),
        "caw_storm": caw_storm(),
        "chick_caw": chick_caw(),
        "chicks_scream": chicks_scream(),
        "flap": flap(),
        "flap_land": flap_land(),
        "net_whoosh": net_whoosh(),
        "band_click": band_click(),
        "shutter": shutter(),
        "fwip": fwip(),
        "whip": whip(),
        "scritch": scritch(),
        "plip": plip(),
        "bag_rustle": bag_rustle(),
        "swoop": swoop(),
        "hum": hum(),
        "villain_dun": villain_dun(),
        "rubber_stretch": rubber_stretch(),
        "rubber_snap": rubber_snap(),
    }
    lens = {}
    for k, v in made.items():
        x = write(k, v, hpf=40 if k == "villain_dun" else 180 if k in ("caw_storm", "net_whoosh", "bag_rustle") else 150)
        lens[k] = len(x) / SR
    rows = "\n".join(f"| {k}.wav | {lens[k]:.2f} s | `{k}` |" for k in made)
    (OUT / "README.md").write_text(
        f"# #005 SFX kit\nAll original, synthesised by `{SCRIPT}` (numpy/scipy, no third-party audio, seeded).\n"
        "48 kHz mono 24-bit, peak -3 dBFS, high-passed. Logged in brand/sound-credits.md.\n\n"
        "| File | Length | Function |\n| --- | --- | --- |\n" + rows + "\n"
    )
