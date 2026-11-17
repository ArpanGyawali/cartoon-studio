#!/usr/bin/env python3
"""Original sound effects for Case #003 (the Wadsworth sheep), synthesised with numpy/scipy (no third-party audio).

Extends make_sfx_case002.py / make_sfx_v2.py (imports their helpers). Writes remotion/public/episodes/003/sfx/*.wav:
48 kHz mono 24-bit, high-passed for phone speakers, short fades, peak-normalised to -3 dBFS. Deterministic seeds.
Also writes sfx/README.md (file, cue, duration, peak, source) including the reused kit files: the signature three
(stamp thud, cat chirp, wrong-answer buzz), whoosh and chalk from public/sfx, and the record scratch from Case #002,
are reused unchanged so the brand sounds stay identical across reels. No melodies beyond a two-note sting.

Usage (from remotion/, through Slurm):
  scripts/slurm.sh --cpus 2 --mem 4G --time 00:15:00 -- 'python3 scripts/make_sfx_case003.py'
"""
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

sys.path.insert(0, str(Path(__file__).resolve().parent))
from make_sfx_v2 import SR, bp, env, hp, lp, saw, sine, t  # noqa: E402
from make_sfx_case002 import R, modal, place, tv_bp, warp  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "episodes" / "003" / "sfx"
SCRIPT = "remotion/scripts/make_sfx_case003.py"


def write(name, x, hpf=150, fade=True):
    x = hp(x, hpf)
    if fade:
        x = x * env(len(x), a=0.0015)
    x = x / (np.max(np.abs(x)) + 1e-9) * 10 ** (-3 / 20)
    sf.write(str(OUT / f"{name}.wav"), x.astype(np.float32), SR, subtype="PCM_24")
    print(f"{name}.wav {len(x) / SR:.2f} s")


def noise(rng, n):
    return rng.standard_normal(n)


# ---------- effects ----------
def poster_slap():
    """Frame 0: a paper poster slapped flat onto a wooden pole: loud from sample 0, then a staple-gun clack."""
    rng = R(3001)
    n = t(0.5)
    slap = bp(noise(rng, len(n)), 300, 5000) * np.exp(-n / 0.025)
    body = modal(n, [(180, 1, 0.05), (420, 0.5, 0.03)]) * 0.6
    out = slap + body
    m = t(0.08)
    clack = modal(m, [(2400, 1, 0.006), (3900, 0.5, 0.004)]) + bp(noise(rng, len(m)), 2000, 9000) * np.exp(-m / 0.002)
    return place(out, clack, 0.16, 0.6)


def convoy_pass():
    """Two cars and a van roll past (doppler hum), siren chirps, a drone whine on top; 2.4 s."""
    rng = R(3002)
    n = t(2.4)
    out = np.zeros(len(n))
    for k, s0 in enumerate([0.0, 0.45, 0.9]):
        u = np.clip((n - s0) / 1.3, 0, 1)
        amp = np.exp(-((u - 0.5) / 0.22) ** 2) * (n >= s0)
        f = 90 * (1.12 - 0.24 * u)
        out += (lp(saw(f), 500) * 0.5 + bp(noise(rng, len(n)), 200, 1200) * 0.6) * amp * (1 - 0.2 * k)
    for s0 in [0.15, 0.55]:  # siren chirps ("whoop")
        m = t(0.22)
        place(out, sine(700 + 900 * (m / 0.22)) * np.sin(np.pi * m / 0.22) * 0.5, s0)
    dr = sine(420 + 30 * np.sin(2 * np.pi * 7 * n)) * 0.25 + sine(840) * 0.08
    out += dr * np.exp(-((n - 1.7) / 0.45) ** 2)
    return out


def boop():
    """Small cartoon pop-in 'boop' (rising blip)."""
    n = t(0.14)
    return sine(380 + 700 * (n / 0.14) ** 0.6) * np.exp(-n / 0.05)


def pole_bonk():
    """He hugs the wooden pole: a hollow wooden BONK with a little wobble."""
    rng = R(3004)
    n = t(0.6)
    return modal(n, [(210, 1, 0.12), (520, 0.6, 0.06), (980, 0.3, 0.03)]) * (1 + 0.15 * np.sin(2 * np.pi * 9 * n)) + bp(noise(rng, len(n)), 400, 3000) * np.exp(-n / 0.004)


def paper_flap():
    """The poster flaps onto his face: two papery flaps and a soft slap."""
    rng = R(3005)
    out = np.zeros(int(0.45 * SR))
    for s, a in [(0.0, 0.7), (0.09, 0.8), (0.2, 1.0)]:
        m = t(0.08)
        place(out, bp(noise(rng, len(m)), 900, 7000) * np.sin(np.pi * m / 0.08) ** 2, s, a)
    m = t(0.12)
    return place(out, bp(noise(rng, len(m)), 200, 2500) * np.exp(-m / 0.02), 0.26, 0.9)


def paw_tap():
    """Proof's soft paw tap on paper."""
    rng = R(3006)
    n = t(0.12)
    return bp(noise(rng, len(n)), 300, 2500) * np.exp(-n / 0.012) + modal(n, [(300, 0.5, 0.02)])


def munch():
    """Three crunchy munches (flowers, a leaf)."""
    rng = R(3007)
    out = np.zeros(int(0.75 * SR))
    for s in [0.0, 0.24, 0.48]:
        m = t(0.16)
        grains = bp(noise(rng, len(m)), 1500, 7000) * (rng.random(len(m)) < 0.08) * 3
        place(out, (grains + bp(noise(rng, len(m)), 300, 1500) * 0.5) * np.exp(-m / 0.05), s)
    return out


def bleat():
    """A short, smug sheep 'meh-eh': a buzzy glottal tone with vibrato through two formants."""
    rng = R(3008)
    n = t(0.62)
    f0 = 330 * (1 + 0.05 * np.sin(2 * np.pi * 7.5 * n)) * (1 - 0.12 * n)
    src = saw(f0) * (1 + 0.5 * np.sin(2 * np.pi * 24 * n))  # the bleat's flutter
    v = tv_bp(src, 900 - 300 * (n / 0.62), q=3) + tv_bp(src, 2400 - 400 * (n / 0.62), q=4) * 0.5
    a = np.clip(n / 0.03, 0, 1) * np.clip((0.62 - n) / 0.12, 0, 1)
    return v * a + bp(noise(rng, len(n)), 2000, 6000) * 0.02 * a


def page_flip():
    """Calendar pages flipping back: four quick papery flips."""
    rng = R(3009)
    out = np.zeros(int(0.5 * SR))
    for i, s in enumerate([0.0, 0.08, 0.16, 0.26]):
        m = t(0.07)
        place(out, bp(noise(rng, len(m)), 1200, 8000) * np.sin(np.pi * m / 0.07) ** 3, s, 0.6 + 0.13 * i)
    return out


def bowl_clunk():
    """A plastic bowl set down on grass, kibble rattle."""
    rng = R(3010)
    n = t(0.3)
    out = modal(n, [(520, 1, 0.03), (1340, 0.4, 0.015)]) * 0.8
    for s in rng.uniform(0.01, 0.18, 14):
        m = t(0.02)
        place(out, modal(m, [(rng.uniform(2500, 4500), 1, 0.003)]), s, rng.uniform(0.2, 0.5))
    return out


def dust_poof():
    """She bolts: a dusty POOF and a quick zip away, plus the bowl spinning (rattle)."""
    rng = R(3011)
    n = t(0.9)
    poof = lp(noise(rng, len(n)), 1800) * np.exp(-n / 0.12) * 1.4
    zip_ = tv_bp(noise(rng, len(n)), 3000 - 2500 * np.clip(n / 0.35, 0, 1), q=4) * np.exp(-n / 0.15) * 0.7
    spin = modal(n, [(700, 0.3, 0.4)]) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * (14 - 10 * n) * n)))
    return poof + zip_ + spin * (n > 0.1) * 0.4


def drone_buzz():
    """Quadcopter whine: four detuned rotors, rising in, steady, 2.5 s."""
    rng = R(3012)
    n = t(2.5)
    out = sum(saw(f * (1 + 0.004 * np.sin(2 * np.pi * (3 + k) * n))) for k, f in enumerate([196, 201, 207, 213]))
    out = bp(out, 300, 3000) + bp(noise(rng, len(n)), 2000, 6000) * 0.15
    return out * np.clip(n / 0.35, 0, 1) * np.clip((2.5 - n) / 0.3, 0, 1)


def western_sting():
    """Western whistle sting: two whistled notes (up a fourth, a little glide and vibrato) over a twang."""
    rng = R(3013)
    out = np.zeros(int(1.3 * SR))
    for s, f, d in [(0.0, 1175, 0.28), (0.32, 1568, 0.85)]:
        m = t(d)
        glide = f * (0.94 + 0.06 * np.clip(m / 0.06, 0, 1)) * (1 + 0.012 * np.sin(2 * np.pi * 6 * m) * (m > 0.15))
        w = sine(glide) + bp(noise(rng, len(m)), f * 0.8, f * 1.3) * 0.06
        place(out, w * np.clip(m / 0.02, 0, 1) * np.clip((d - m) / 0.1, 0, 1), s, 0.8)
    m = t(1.0)
    tw = modal(m, [(98, 1, 0.5), (196, 0.6, 0.35), (294, 0.3, 0.2)]) * (1 + 0.02 * np.sin(2 * np.pi * 5 * m))
    return place(out, tw, 0.0, 0.5)


def tag_jingle():
    """A metal name tag swinging: two tiny bright jingles."""
    rng = R(3014)
    out = np.zeros(int(0.5 * SR))
    for s, a in [(0.0, 1.0), (0.11, 0.6), (0.2, 0.35)]:
        m = t(0.3)
        place(out, modal(m, [(4200, 1, 0.08), (6100, 0.6, 0.05), (2900, 0.3, 0.06)]) + bp(noise(rng, len(m)), 5000, 11000) * np.exp(-m / 0.001), s, a)
    return out


def hoofbeats():
    """Galloping hooves on turf, 3-beat gallop, 3 s (loopable feel)."""
    rng = R(3015)
    out = np.zeros(int(3.0 * SR))
    stride = 0.42
    s = 0.0
    while s < 2.9:
        for off, a in [(0.0, 0.8), (0.07, 0.7), (0.14, 1.0)]:
            m = t(0.09)
            hit = modal(m, [(140, 1, 0.02), (260, 0.6, 0.015)]) + bp(noise(rng, len(m)), 300, 2500) * np.exp(-m / 0.006)
            place(out, hit, s + off, a * rng.uniform(0.85, 1.0))
        s += stride
    return out


def lasso_swish():
    """A rope loop whipping round: a whooshing swish (rising band)."""
    rng = R(3016)
    n = t(0.45)
    return tv_bp(noise(rng, len(n)), 600 + 2600 * np.sin(np.pi * n / 0.45), q=3) * np.sin(np.pi * n / 0.45) ** 2


def lasso_snap():
    """The rope lands and goes tight: a swish, then a taut SNAP (rope thwack) with a creak."""
    rng = R(3017)
    n = t(0.6)
    sw = tv_bp(noise(rng, len(n)), 800 + 2500 * np.clip(n / 0.15, 0, 1), q=3) * np.clip(1 - n / 0.15, 0, 1) * 0.6
    m = t(0.4)
    snap = bp(noise(rng, len(m)), 600, 6000) * np.exp(-m / 0.008) * 1.6 + modal(m, [(160, 1, 0.05), (330, 0.5, 0.04)])
    creak = tv_bp(noise(rng, len(m)), 900 + 200 * np.sin(2 * np.pi * 8 * m), q=8) * np.exp(-m / 0.12) * 0.5
    return place(sw, snap + creak, 0.15)


def sparkle():
    """Fairy-light sparkle: a soft run of tiny high pings (no melody, random)."""
    rng = R(3018)
    out = np.zeros(int(0.9 * SR))
    for s in np.sort(rng.uniform(0, 0.6, 8)):
        m = t(0.3)
        place(out, modal(m, [(rng.uniform(3500, 7000), 1, 0.12)]), s, rng.uniform(0.3, 0.7))
    return out


def paper_slide():
    """A photo pushed across a desk: a soft papery slide, then a stop tap."""
    rng = R(3019)
    n = t(0.55)
    sl = bp(noise(rng, len(n)), 1500, 7000) * np.clip(n / 0.05, 0, 1) * np.clip((0.4 - n) / 0.1, 0, 1)
    m = t(0.06)
    return place(sl, bp(noise(rng, len(m)), 300, 3000) * np.exp(-m / 0.01), 0.4, 0.8)


EFFECTS = [
    ("poster_slap", poster_slap, 150, "frame 0: WANTED poster slapped onto the pole + staple clack", 1),
    ("convoy_pass", convoy_pass, 90, "the search convoy rolls past: cars hum, siren chirps, drone whine", 1),
    ("boop", boop, 300, "cartoon pop-in blip (GUESS cloud, labels, avatars, peeks)", "1-11"),
    ("pole_bonk", pole_bonk, 120, "Mr. Sure hugs the pole: hollow wooden bonk", 2),
    ("paper_flap", paper_flap, 300, "the poster flaps onto his face", 2),
    ("paw_tap", paw_tap, 200, "Proof's paw taps the poster", 2),
    ("munch", munch, 400, "munching (flowers, the leaf)", "3, 10"),
    ("bleat", bleat, 200, "short smug sheep bleat", "3, 5, 6"),
    ("page_flip", page_flip, 400, "calendar flips back to SEPTEMBER", 3),
    ("bowl_clunk", bowl_clunk, 200, "food bowl set down, kibble rattle", 5),
    ("dust_poof", dust_poof, 120, "she bolts: dust poof, zip, the bowl spins", 5),
    ("drone_buzz", drone_buzz, 250, "quadcopter whine (chase)", 6),
    ("western_sting", western_sting, 80, "western whistle sting (two notes) over a low twang", 7),
    ("tag_jingle", tag_jingle, 1500, "name tag / nameplate jingle", "7, 10"),
    ("hoofbeats", hoofbeats, 80, "galloping hooves on turf", 8),
    ("lasso_swish", lasso_swish, 300, "rope loop swish (MISS!, the spin, the tail flick)", "8, 11"),
    ("lasso_snap", lasso_snap, 100, "the rope lands and goes tight (snap + creak)", "8, 11"),
    ("sparkle", sparkle, 2000, "fairy-light sparkle (random pings)", 10),
    ("paper_slide", paper_slide, 400, "Proof slides the photo across the desk", 11),
]

REUSED = [
    ("../../../sfx/stamp_thud.wav", "stamp thud (signature): FOOD/BACKUP FAILED, NO-GO, REPORTED, CASE #003", "5, 6, 11", "assets/sfx/make_sfx.py `stamp_thud()` (in-house)"),
    ("../../../sfx/wrong_buzz.wav", "wrong-answer buzz (signature): the pole hug, the lasso", "2, 11", "assets/sfx/make_sfx.py `wrong_buzz()` (in-house)"),
    ("../../../sfx/cat_chirp.wav", "cat chirp (signature): Proof's paw tap, the end", "2, 11", "Freesound #200336 by jsbarrett, CC0, https://freesound.org/people/jsbarrett/sounds/200336/"),
    ("../../../sfx/whoosh.wav", "whoosh: pop-ins, the lunge, the sun whip", "2-11", "assets/sfx/make_sfx.py (in-house)"),
    ("../../../sfx/v2_chalk.wav", "chalk scratch: PROOF 3", "11", "remotion/scripts/make_sfx_v2.py `chalk()` (in-house)"),
    ("../../002/sfx/record_scratch.wav", "record scratch: GOAT? -> SHEEP!, the hard cut after S02", "3, 5", "remotion/scripts/make_sfx_case002.py `record_scratch` (in-house)"),
]


def stats(path):
    x, sr = sf.read(str(path))
    pk = 20 * np.log10(np.max(np.abs(x)) + 1e-12)
    return len(x) / sr, pk


def readme():
    rows = []
    for name, _, _, cue, scene in EFFECTS:
        d, pk = stats(OUT / f"{name}.wav")
        rows.append(f"| {name}.wav | {scene} | {cue} | {d:.2f} s | {pk:.1f} dBFS | synth: {SCRIPT} `{name}` |")
    for rel, cue, scene, src in REUSED:
        d, pk = stats((OUT / rel).resolve())
        rows.append(f"| {rel} (reused) | {scene} | {cue} | {d:.2f} s | {pk:.1f} dBFS | {src} |")
    text = f"""# Case #003 SFX kit

All new files are original, synthesised in-house by `{SCRIPT}` (numpy/scipy, no third-party audio,
deterministic seeds), 48 kHz mono 24-bit WAV, high-passed for phone speakers, peak-normalised to -3 dBFS.
Reused files are referenced in place (not copied); the signature three stay identical to Cases #001-#002.
Every file is logged in `brand/sound-credits.md`. No music bed. Rebuild from remotion/:
`scripts/slurm.sh --cpus 2 --mem 4G -- 'python3 scripts/make_sfx_case003.py'`.

| File | Scene | Cue | Duration | Peak | Source |
| --- | --- | --- | --- | --- | --- |
""" + "\n".join(rows) + "\n"
    (OUT / "README.md").write_text(text)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for name, fn, hpf, _, _ in EFFECTS:
        write(name, fn(), hpf)
    readme()
