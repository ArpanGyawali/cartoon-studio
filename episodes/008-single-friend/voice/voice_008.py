"""Sketch #008 "My Single Friend" voices (2026-11-26). Built on the #007 v2 expressive pipeline (voice_007v2.py), reused by
patching its module globals: new mood refs, one acting DIRECTION per line, takes picked on pitch/melody/ending/loudness + ASR,
light Praat shaping, then a timed beat before the punch word. Creator note: desi voices must not sound boring; punches must land.
Steps: refs, render, pick, beats, finalize."""
import sys, json, os, shutil, subprocess
from pathlib import Path
import numpy as np
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "007-mum-interview/voice"))
import voice_007 as B
import voice_007v2 as V

EP = Path(__file__).resolve().parent; REPO = EP.parents[2]; CV = B.CV
WORK = CV / "ep008"; TAKES = WORK / "takes"
VOICE = {"bunty": "hm_psi", "pinky": "hf_beta"}
BASE = {"bunty": 182.0, "pinky": 255.0}   # Bunty high and bouncy; Pinky clearly higher, soft
REFS = {  # role: (text, speed, shift st, melody width)
    "buntyup": ("Hello hello hello! Arre, you know me na? I am the most eligible boy in the whole colony! Look at this hair! Full gel! "
                "No problem, no tension, I have a solution for everything! Yes! Yes! Super idea!", 1.12, 3.0, 2.0),
    "buntylow": ("Hey. Hey, hey. It's okay. You can tell me. I'm here for you, okay? Just breathe. "
                 "Tell me slowly... what is the problem? Hmm? Don't be shy.", 0.92, 2.0, 1.6),
    "pinkyup": ("Oh my god, hi! Aww, that's so sweet of you! Really? For me? Thank you so much! "
                "I just love my teddy, and I love milk, and I love my mummy!", 1.0, 3.5, 1.8),
    # v1.2 (creator): she gets a little more annoyed with every answer -> a flat, unimpressed ref for her later lines
    "pinkyflat": ("Okay. Hmm. No. Seriously? I already said no. Listen to me. It is not happening. Okay? Fine. Bye.", 0.95, 2.0, 1.1),
    "pinkylow": ("Umm... sorry. I don't want to hurt you, okay? You're very nice. Really. But... "
                 "how do I say this... it's just... no. Sorry. Okay? Bye-bye.", 0.92, 3.0, 1.5),
}
UP_HOT, UP, SOFT, TINY, FLAT = (1.1, 0.30, 0.85), (0.85, 0.35, 0.8), (0.55, 0.45, 0.75), (0.4, 0.5, 0.7), (0.3, 0.5, 0.6)
X = V.X
# id: refs, sets, TTS texts, median st from BASE, melody spread st, end glide st, pace, keep last n words of a carrier
DIR = {
    "bunty_01": X("buntyup", [UP_HOT, UP], ["Why won't you be my girlfriend?", "So! Why won't you be my girlfriend?"], 2, 12, 5, 1.05, 6),
    "pinky_01": X("pinkylow pinkyup", [SOFT, TINY], ["Aww... I can't be your girlfriend.", "Sorry... I can't be your girlfriend."], 0.5, 8, -2, 0.95, 5),
    "bunty_02": X("buntyup", [UP, UP_HOT], ["Why? What's lacking... in you?", "Why? What's lacking in you?"], 1.5, 12, 5, 0.98),  # v1.4 (creator): cocky, not caring
    "pinky_02": X("pinkyflat pinkylow", [SOFT, FLAT], ["You... don't even earn.", "Hmm. You don't even earn."], 0, 6, -3, 0.95, 4),  # patience thinning
    "bunty_03": X("buntyup", [UP_HOT, UP], ["So you earn! Get out of the house, get a job!", "Arre, so you earn! Get out of the house, get a job!"], 3, 13, 0, 1.08, 11),
    "pinky_03": X("pinkyflat", [FLAT, SOFT], ["You're... not my standard.", "Okay. You're not my standard."], -1, 5, -3, 0.92, 4),  # annoyed, flat
    "bunty_04": X("buntyup", [UP_HOT, UP], ["So raise your standard!", "So... raise your standard!"], 4, 13, -2, 1.0),
    "bunty_05": X("buntyup", [UP_HOT, UP], ["Hi Pinky! Why won't you be my girlfriend?", "Hiii Pinky! Why won't you be my girlfriend?"], 3, 13, 5, 1.05),
}
LINES = {  # caption text (script v1) and length cap
    "bunty_01": dict(text="Why won't you be my girlfriend?", max_s=2.3),
    "pinky_01": dict(text="I can't be your girlfriend.", max_s=2.2),
    "bunty_02": dict(text="Why? What's lacking in you?", max_s=2.8),
    "pinky_02": dict(text="You don't even earn.", max_s=2.2),
    "bunty_03": dict(text="So you earn! Get out of the house, get a job!", max_s=3.0),
    "pinky_03": dict(text="You're not my standard.", max_s=2.3),
    "bunty_04": dict(text="So raise your standard!", max_s=2.0),
    "bunty_05": dict(text="Hi Pinky! Why won't you be my girlfriend?", max_s=3.0),
}
OKW = {"bunty_05": tuple(f"{h} {n} why wont you be my girlfriend" for h in ("hi", "hey", "hii", "hiii", "high") for n in ("pinky", "pinkie", "pinkey", "pinki")),
       "bunty_02": ("why whats lacking in you", "why what is lacking in you"), "pinky_03": ("youre not my standard", "you are not my standard")}
BEATS = {"bunty_02": (1, 0.30), "pinky_02": (1, 0.28), "pinky_03": (1, 0.30), "bunty_04": (2, 0.12)}  # (after word i, pause s)

# patch the #007 v2 pipeline onto this episode
V.WORK, V.TAKES, V.EP, V.VOICE, V.BASE, V.REFS, V.DIR, V.REACT, V.OKW = WORK, TAKES, EP, VOICE, BASE, REFS, DIR, {}, OKW
V.SEEDS = [11, 22, 33, 44, 55, 66]
if os.environ.get("PINKYFIX"):  # 2026-11-27: creator hears "Vicky" in bunty_05 (ASR heard Pinky): force a hard P, creator picks by ear
    DIR = {"bunty_05": X("buntyup", [UP_HOT, UP], ["Hi, Pinky! Why won't you be my girlfriend?", "Hey Pinky! Why won't you be my girlfriend?",
                                                   "Hi Pinkie! Why won't you be my girlfriend?", "Hi, Pink-ee! Why won't you be my girlfriend?"], 3, 13, 5, 1.05)}
    TAKES = WORK / "takes_pinkyfix"; V.DIR, V.TAKES = DIR, TAKES
B.LINES = LINES
V.refp = lambda tok: CV / "refs" / f"ref_{tok}_{VOICE[tok[:5]]}.wav"
V.role = lambda lid: lid.split("_")[0]


def cmd_refs(_):
    for tok, (text, sp, sh, rg) in REFS.items():
        if V.refp(tok).exists(): continue
        subprocess.run([sys.executable, str(REPO / "voice/tts.py"), "ref", "--role", tok, "--voice", VOICE[tok[:5]], "--text", text,
                        "--speed", str(sp), "--lang", "b", "--shift", str(sh), "--range", str(rg)], check=True)


def cmd_beats(_):
    """Comic timing: a short beat before the punch word (cut at the quietest 10 ms between the two words)."""
    import soundfile as sf
    p = json.load(open(WORK / "picks.json")); asr = B.asr_model()
    for lid, (i, pause) in BEATS.items():
        for g in p[lid][:3]:
            src = g["file"].replace("__beat.wav", ".wav"); y, sr = sf.read(src, dtype="float32"); h = sr // 100
            ws = B.word_times(asr, src, LINES[lid]["text"])["words"]
            if len(ws) <= i: continue
            lo, hi = int((ws[i - 1]["end"] - .10) * sr), int((ws[i]["start"] + .08) * sr); lo, hi = min(lo, hi - 4 * h), max(hi, lo + 4 * h)
            k = min((float(np.sqrt(np.mean(y[j:j + h] ** 2))), j) for j in range(max(0, lo), min(hi, len(y) - h), h // 2))[1] + h // 2
            a, b = y[:k].copy(), y[k:].copy(); n = int(.012 * sr); a[-n:] *= np.linspace(1, 0, n); b[:n] *= np.linspace(0, 1, n)
            dst = src.replace(".wav", "__beat.wav"); sf.write(dst, np.concatenate([a, np.zeros(int(pause * sr), np.float32), b]), sr, subtype="PCM_16")
            g["file"] = dst; g["shape"] = dict(g["shape"], pause=pause)
        print("beat", lid, pause, flush=True)
    json.dump(p, open(WORK / "picks.json", "w"), indent=1)


def cmd_finalize(_):
    picks = json.load(open(WORK / "picks.json")); ch = json.load(open(EP / "choices.json")) if (EP / "choices.json").exists() else {}
    man = dict(script="episodes/008-single-friend/script-v1.md", lines=[]); wj = {}; asr = B.asr_model(); dia = WORK / "dialog"; dia.mkdir(exist_ok=True)
    pub = REPO / "remotion/public/episodes/008/voice"; pub.mkdir(parents=True, exist_ok=True)
    for lid in DIR:
        g = picks[lid][ch.get(lid, 0)]; out = EP / f"{lid}.wav"; tot = B.master(g["file"], out)
        t = dia / f"{lid}.txt"; t.write_text(LINES[lid]["text"] + "\n")
        subprocess.run(["bash", str(REPO / "scripts/lipsync.sh"), str(out), str(out.with_suffix(".json")), str(t)], check=True, env=dict(os.environ, LIPSYNC_IN_JOB="1"))
        wj[lid] = B.word_times(asr, out, LINES[lid]["text"]); hyp = B.transcribe(asr, out)
        man["lines"].append(dict(line=lid, speaker=V.role(lid), text=LINES[lid]["text"], tts_text=g["text"], voice=VOICE[V.role(lid)], model="chatterbox std 0.1.7",
                                 seconds=tot, asr_master=hyp, **{k: g[k] for k in ("ref", "set", "seed", "shape", "med", "spread", "end", "sim")}))
        for f in (out, out.with_suffix(".json")): shutil.copy2(f, pub / f.name)
        print(lid, tot, hyp, flush=True)
    json.dump(man, open(EP / "manifest.json", "w"), indent=1); json.dump(wj, open(EP / "words.json", "w"), indent=1)


def cmd_candidates(_):
    """Master the best bunty_05 take per TTS spelling into renders/sketch008/pinky-takes/ for the creator to judge by ear."""
    picks = json.load(open(WORK / "picks.json"))["bunty_05"]; out = REPO / "renders/sketch008/pinky-takes"; out.mkdir(parents=True, exist_ok=True)
    seen, k = set(), 0
    for i, g in enumerate(picks):
        if g["text"] in seen and len(picks) - i > 4 - k: continue
        seen.add(g["text"]); fp = out / f"take_{'ABCD'[k]}.wav"; B.master(g["file"], fp)
        print(fp.name, "pick index", i, "|", g["text"], "| asr:", g["asr"], flush=True); k += 1
        if k == 4: break


def cmd_swap(args):
    """Replace ONE line's master with picks[line][index] (e.g. `swap bunty_05 1`), keeping every other line untouched."""
    lid, k = args[0], int(args[1]); g = json.load(open(WORK / "picks.json"))[lid][k]
    out = EP / f"{lid}.wav"; tot = B.master(g["file"], out); asr = B.asr_model()
    t = WORK / "dialog" / f"{lid}.txt"; t.parent.mkdir(exist_ok=True); t.write_text(LINES[lid]["text"] + "\n")
    subprocess.run(["bash", str(REPO / "scripts/lipsync.sh"), str(out), str(out.with_suffix(".json")), str(t)], check=True, env=dict(os.environ, LIPSYNC_IN_JOB="1"))
    wj = json.load(open(EP / "words.json")); wj[lid] = B.word_times(asr, out, LINES[lid]["text"]); json.dump(wj, open(EP / "words.json", "w"), indent=1)
    man = json.load(open(EP / "manifest.json")); hyp = B.transcribe(asr, out)
    man["lines"] = [m if m["line"] != lid else dict(m, tts_text=g["text"], seconds=tot, asr_master=hyp, seed=g["seed"], set=g["set"], shape=g["shape"],
                    note="2026-11-27 re-voiced: creator heard 'Vicky'; picked take B by ear") for m in man["lines"]]
    json.dump(man, open(EP / "manifest.json", "w"), indent=1)
    pub = REPO / "remotion/public/episodes/008/voice"
    for f in (out, out.with_suffix(".json")): shutil.copy2(f, pub / f.name)
    ch = json.load(open(EP / "choices.json")) if (EP / "choices.json").exists() else {}; ch[lid] = k; json.dump(ch, open(EP / "choices.json", "w"), indent=1)
    print(lid, "->", g["text"], tot, "s | asr:", hyp, flush=True)


if __name__ == "__main__":
    dict(refs=cmd_refs, render=V.cmd_render, pick=V.cmd_pick, beats=cmd_beats, finalize=cmd_finalize, candidates=cmd_candidates, swap=cmd_swap)[sys.argv[1]](sys.argv[2:])
