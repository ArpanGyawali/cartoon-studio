"""Film F01 (Mona Lisa) FINAL voices from the approved script-v1.2.md (film skill stage 6, "Final voices first").

Every voice is Chatterbox standard voice transfer from a Kokoro ref rendered by voice/tts.py (sha256 manifest, hard fail,
no fallback voice). Casting = the table read (VOICE.md, tableread.py CAST) with the fixes listed in VOICE-FINAL.md:
Poggi re-blended away from Geri (measured), new CURATOR and SINGERS refs, narrator buttons on their own call at
0.50/0.50/0.80 and a slower tempo target, characters on a per-line SoX tempo step toward 160-175 wpm.

One file per line: each row's HEAR is split by speaker, and a narrator piece split by "(beat)" or "(squeak)" is its
own file (pauses stay editable; the creator can re-record the narration line for line, see NARRATION-SCRIPT.md).

Steps (one Slurm job each, wrappers in run_final.sh; nothing heavy on the login node):
    parse          (text only)  script-v1.2.md -> lines-final.json
    cast       GPU  new / candidate refs via tts.py ref, test takes of Geri vs the Poggi candidates, curator and
                    singer candidates; pitch, speaker-embedding and MFCC distance -> $CV/f01/final/cast.json
    render N   GPU  round N takes via tts.py run_jobs -> $CV/f01/final/takes  (round 1: every line, 3 seeds, 6 for
                    key lines; round N>1: $CV/f01/final/redo_rN.json written by `score`)
    score      CPU  post (master, tempo, Mr. Sure shift) -> post/, faster-whisper medium.en ASR, WER, names, wpm,
                    clipping, gaps, tail -> scores.json; picks; writes redo_r{N+1}.json for lines still failing
    finalize   CPU  picks -> remotion/public/films/F01/voice/<id>.wav (+ singers layered), Rhubarb JSON for on-screen
                    character lines, words.json (word timestamps), manifest.json
    assemble   CPU  voices-v1.mp3 + labels, narration-guide-v1.mp3 + labels, timing-final.json
    report     any  markdown tables for VOICE-FINAL.md / NARRATION-SCRIPT.md
"""
import difflib, hashlib, json, os, re, shutil, subprocess, sys
from pathlib import Path

CV = Path(os.environ.get("CV", "/data/gpfs/projects/punim0406/std/cart/cartoon_voice"))
WORK = CV / "f01" / "final"
TAKES, POST = WORK / "takes", WORK / "post"
HERE = Path(__file__).resolve().parent                    # films/F01-mona-lisa/voice
REPO = HERE.parents[2]
SCRIPT = HERE.parent / "script-v1.2.md"
PUB = REPO / "remotion/public/films/F01/voice"
LINES_F = HERE / "lines-final.json"
sys.path.insert(0, str(REPO / "voice"))
sys.path.insert(0, str(REPO / "episodes/002-brown-mms/voice"))   # read-only reuse of master / span / measure / wer

REF_TEXT = {
    "earnest": ("Listen to me, please. I am a simple man. I work hard, I paint walls all day, and I go home. "
                "But this is important to me, you understand? It is not about money. Well, maybe a little. "
                "But mostly, it is about pride. And I am proud!"),
    "formal": ("Ladies and gentlemen, a little order, please. I have looked at the evidence very carefully, and I must "
               "say, I am surprised. Truly surprised. Nobody here expected this. And yet, here we are. "
               "So, shall we begin? Thank you."),
    "lively": ("Hey! Excuse me! Over here! Have you heard the news? It's incredible, absolutely incredible! "
               "Everybody's talking about it. Come on, come on, have a look, you won't believe a single word of it. "
               "Ha! Nobody will!"),
}
# role -> (Kokoro voice or blend, ref text, Kokoro speed). Table-read casting, plus the final fixes (see cast.json).
CAST = {
    "peruggia": ("im_nicola", "earnest", 1.05),
    "geri": ("im_nicola:60,bm_george:40", "formal", 1.0),
    "poggi": None,                     # chosen by `cast` (POGGI_CANDS), written to cast.json
    "judge": ("im_nicola:50,bm_george:50", "formal", 0.95),
    "prosecutor": ("im_nicola:60,am_adam:40", "formal", 1.0),
    "lawyer": ("im_nicola:60,am_liam:40", "lively", 1.0),
    "clerk": ("if_sara", "lively", 1.05),
    "plumber": ("ff_siwis:25,am_michael:75", "lively", 1.0),
    "guard": ("ff_siwis:20,im_nicola:20,am_eric:60", "lively", 1.0),
    "chief": ("ff_siwis:20,im_nicola:20,am_santa:60", "lively", 1.0),
    "beroud": ("ff_siwis:25,bm_lewis:75", "formal", 1.0),
    "curator": None,                   # chosen by `cast` (CURATOR_CANDS)
    "official": ("ff_siwis:20,im_nicola:20,bm_george:60", "formal", 1.0),
    "newsboy": ("ff_siwis:60,am_liam:40", "lively", 1.1),
    "detective": ("ff_siwis:25,am_adam:75", "formal", 1.0),
    "magistrate": ("ff_siwis:25,am_onyx:75", "formal", 0.95),
    "coworker": ("ff_siwis:25,am_echo:75", "lively", 1.05),
    "picasso": ("em_alex", "earnest", 1.0),
    "singers": ("ff_siwis", "lively", 1.0),   # lead; backing voices SINGERS_BACK, layered in finalize
}
POGGI_CANDS = ["im_nicola:60,bm_daniel:40", "im_nicola:50,bm_lewis:50", "im_nicola:50,am_michael:50",
               "im_nicola:50,am_eric:50", "im_nicola:50,em_santa:50", "im_nicola:50,am_fenrir:50",
               # round 2 (round 1 had nothing >= 12 % ABOVE Geri; lower would crowd Peruggia, 78 Hz, same scenes)
               "im_nicola:40,am_eric:60", "im_nicola:40,am_fenrir:60", "im_nicola:40,am_liam:60",
               "im_nicola:40,bm_daniel:60", "im_nicola:40,em_santa:30,am_eric:30", "im_nicola:35,am_echo:65"]
CURATOR_CANDS = ["ff_siwis:25,bm_daniel:75", "ff_siwis:20,im_nicola:20,bm_daniel:60"]
SINGERS_BACK = ["ff_siwis:50,af_bella:50", "ff_siwis:50,bf_lily:50"]
FIXED_REFS = {"narrator": "ref_narrator_bm_fable.wav", "sure": "ref_sure_am_puck.wav"}


def cast_json():
    f = WORK / "cast.json"
    return json.loads(f.read_text()) if f.exists() else {}


def voice_of(role):
    if role in FIXED_REFS:
        return FIXED_REFS[role][len(f"ref_{role}_"):-4]
    v = CAST[role]
    if v is None:
        v = tuple(cast_json()["chosen"][role])
    return v[0]


def ref_for(role, voice):
    from tts import parse_voice
    return CV / "refs" / f"ref_{role}_{parse_voice(voice)[1]}.wav"


def ref_file(role, voice=None):
    if role in FIXED_REFS:
        return CV / "refs" / FIXED_REFS[role]
    return ref_for(role, voice or voice_of(role))


# ------------------------------------------------------------------------------------------------ settings
LIVE = (0.65, 0.50, 0.80)        # narrator v3
BUTTON = (0.50, 0.50, 0.80)      # narrator punchline buttons (own call, slower tempo)
SMUG = (0.85, 0.30, 0.80)        # Mr. Sure
CHAR = (0.55, 0.50, 0.80)        # characters, normal
LOUD = (0.80, 0.40, 0.80)        # shouted / indignant
QUIET = (0.40, 0.50, 0.70)       # small, deflated
QUIET_SLOW = (0.40, 0.30, 0.70)  # small and slow (table-read fix for r26 guard)
FORMAL = (0.45, 0.30, 0.70)      # judge, Picasso (table-read round-2 fix: slower)
COMPOSED = (0.45, 0.50, 0.75)    # curator, V.O. statements
WARM_VO = (0.50, 0.45, 0.75)     # letters read in V.O.
CHANT = (0.90, 0.30, 0.85)       # cabaret chorus
PATRIOT = (0.55, 0.30, 0.80)     # r63 Peruggia (table read: the loud take garbled)

NARR_TARGET, BUTTON_TARGET = 187, 172
BUTTON_TEMPO_MIN = 0.80          # buttons may go slower than the locked 0.85 floor (brief: "or slower tempo")
CHAR_LO, CHAR_HI = 160, 175
TEMPO_MIN, TEMPO_MAX = 0.85, 1.10
NORMAL_SEEDS = [101, 202, 303]
KEY_SEEDS = [101, 202, 303, 404, 505, 606]
RESEEDS = [707, 808, 909, 1111, 1212, 1313]

# narrator punchline buttons (brief: rows 7, 18, 21, 46, 58, 60, 68b; r007 a was also rushed in the table read)
BUTTONS = {"r007_narrator_a", "r007_narrator_b", "r018_narrator", "r021_narrator_b", "r046_narrator",
           "r058_narrator_b", "r060_narrator", "r068b_narrator_b"}
# the 15 key lines (punchlines and turns of the story) + buttons get 6 seeds
KEY = BUTTONS | {"r008_guard", "r020_narrator_b", "r026_guard", "r026b_curator", "r037_picasso", "r044_narrator_b",
                 "r049_geri", "r049_poggi", "r051_geri_b", "r064b_peruggia_a", "r064b_peruggia_b", "r065_peruggia_a",
                 "r065_peruggia_b", "r070_narrator", "r009_narrator_b", "r032_sure"}
SET_BY_ID = {
    "r004_peruggia": QUIET, "r010_coworker": LOUD, "r014_official": LOUD, "r023_chief": LOUD, "r026_guard": QUIET_SLOW,
    "r028_newsboy": LOUD, "r043_peruggia": WARM_VO, "r048_peruggia": WARM_VO, "r051_geri_b": QUIET,
    "r054_geri": WARM_VO, "r057b_official": COMPOSED, "r058_peruggia": QUIET, "r063_peruggia": PATRIOT,
    "r065_peruggia_a": LOUD, "r065_peruggia_b": QUIET, "r066_lawyer": LOUD, "r056_clerk": LOUD,
}
SET_BY_SPK = {"judge": FORMAL, "picasso": FORMAL, "curator": COMPOSED, "singers": CHANT}
# extra TTS variants for the lines the table read found rushed (var -> tts text); captions keep the script text
VARIANTS = {"r037_picasso": {"p": "I have never seen... this man."},
            "r026_guard": {"p": "They... don't have her."}}


def settings(l):
    if l["id"] in BUTTONS:
        return BUTTON
    if l["speaker"] == "narrator":
        return LIVE
    if l["speaker"] == "sure":
        return SMUG
    return SET_BY_ID.get(l["id"]) or SET_BY_SPK.get(l["speaker"]) or CHAR


# ------------------------------------------------------------------------------------------------ parse (text only)
TOKEN = re.compile(r'"(?P<q>[^"]*)"'
                   r'|\((?P<dir>[^)]*)\)'
                   r'|(?P<spk>[A-ZÉ][A-ZÉ.\-]*(?: [A-ZÉ.\-]+)*)(?:\s*\((?P<note>[^)]*)\))?(?:,\s*[a-z][^:"]*)?:')
ACT = re.compile(r"^## (.+?) \((\d+:\d+)-(\d+:\d+)\)")
SPEAKER_ID = {"MR. SURE": "sure", "CO-WORKER": "coworker", "BÉROUD": "beroud"}
TTS_SUB = [(r"\b1910\b", "nineteen ten"), (r"\b1911\b", "nineteen eleven"), (r"\b1912\b", "nineteen twelve"),
           (r"\b1913\b", "nineteen thirteen"), (r"\b1914\b", "nineteen fourteen"), (r"\bhi-vis\b", "high-viz"),
           (r"\blire\b", "lee-reh"), (r"\bYacht\b", "Yot"), (r"\*", "")]
# pause lengths (s) for directions between two pieces
BEAT, SOUND, SPK_GAP, ROW_GAP = 0.5, 0.6, 0.3, 1.25
LONG_BEATS = {"beat: picasso": 1.0, "beat: geri": 1.0}


def secs(t):
    m, s = t.strip("~ ").split(":")
    return int(m) * 60 + int(s)


def tts_text(t):
    for a, b in TTS_SUB:
        t = re.sub(a, b, t)
    t = re.sub(r"^\s*(\.\.\.|…)\s*", "", t)                     # leading "..." voiced as a syllable
    t = re.sub(r"\b([A-Z]{2,}(?:'[A-Z]+)?)\b", lambda m: m.group(1).lower() if m.group(1) not in ("J", "P") else m.group(1), t)
    return t


def parse_hear(hear):
    """-> [(speaker, note, [piece | ("pause", s)]), ...]; a direction before the first speaker becomes a pre-pause."""
    out, pre = [], 0.0
    for m in TOKEN.finditer(hear):
        if m.group("spk"):
            out.append([m.group("spk").strip(), m.group("note") or "", [], pre])
            pre = 0.0
        elif m.group("q") is not None:
            if not out:
                raise SystemExit(f"quote without speaker: {hear!r}")
            out[-1][2].append(m.group("q").strip())
        else:
            d = m.group("dir").strip().lower()
            if re.fullmatch(r"q\d+.*|dramatised|no narration", d):
                continue
            p = next((v for k, v in LONG_BEATS.items() if d.startswith(k)), None) or (BEAT if d.startswith("beat") else SOUND)
            if out and out[-1][2]:
                out[-1][2].append(("pause", p))
            else:
                pre = p
    return out


def cmd_parse(_):
    rows, act, act_end = [], None, {}
    for ln in SCRIPT.read_text().splitlines():
        m = ACT.match(ln)
        if m:
            act = m.group(1); act_end[act] = secs(m.group(3)); continue
        if not re.match(r"^\| *\d+[a-z]? *\|", ln):
            continue
        c = [x.strip() for x in ln.strip().strip("|").split("|")]
        rid = c[0]
        rows.append(dict(row=rid, num=int(re.match(r"\d+", rid).group()), act=act, time=secs(c[1]), see=c[2], hear=c[3],
                         sfx=c[4]))
    for r, nxt in zip(rows, rows[1:] + [None]):
        r["slot"] = (nxt["time"] if nxt else act_end[r["act"]]) - r["time"]
        h = re.search(r"[Hh]old (\d+(?:\.\d+)?) s", r["see"] + " " + r["sfx"])
        f = re.search(r"\((\d+) frames\)", r["see"] + " " + r["sfx"])
        sec = re.search(r"\((\d+) s\)", r["see"])
        r["hold"] = float(h.group(1)) if h else (int(f.group(1)) / 30 if f else 0.0)
        if sec:
            r["slot"] = max(r["slot"], int(sec.group(1)))
    lines = []
    for r in rows:
        r["lines"] = []
        parsed = parse_hear(r["hear"])
        n_by_spk = {}
        for spk, _, ps, _ in parsed:
            n_by_spk[spk] = n_by_spk.get(spk, 0) + sum(isinstance(p, str) for p in ps)
        k_by_spk = {}
        for spk, note, ps, pre in parsed:
            sid = SPEAKER_ID.get(spk, spk.lower())
            first = True
            for p in ps:
                if isinstance(p, tuple):
                    lines[-1]["pause_after"] = p[1]
                    continue
                k_by_spk[spk] = k_by_spk.get(spk, 0) + 1
                suf = "" if n_by_spk[spk] == 1 else "_" + "abcdefg"[k_by_spk[spk] - 1]
                lid = f"r{r['num']:03d}{r['row'][len(str(r['num'])):]}_{sid}{suf}"
                vo = "V.O." in note
                e = dict(id=lid, row=r["row"], speaker=sid, text=p, tts=tts_text(p), note=note,
                         pre_pause=pre if first else 0.0, pause_after=SPK_GAP,
                         vo=vo, onscreen=(sid != "narrator" and not vo))
                if lines and lines[-1]["row"] == r["row"] and lines[-1]["pause_after"] == SPK_GAP and pre and first:
                    lines[-1]["pause_after"] = pre
                    e["pre_pause"] = 0.0
                first = False
                lines.append(e)
                r["lines"].append(lid)
        if r["lines"]:
            next(l for l in lines if l["id"] == r["lines"][-1])["pause_after"] = 0.0
    for l in lines:
        l["key"] = l["id"] in KEY
        l["button"] = l["id"] in BUTTONS
    missing = (KEY | set(SET_BY_ID) | set(VARIANTS)) - {l["id"] for l in lines}
    if missing:
        raise SystemExit(f"ids not in the script: {sorted(missing)}")
    out = dict(script=str(SCRIPT.relative_to(REPO)), rows=[{k: r[k] for k in ("row", "num", "act", "time", "slot", "hold",
                                                                                 "lines")} for r in rows], lines=lines)
    LINES_F.write_text(json.dumps(out, indent=1, ensure_ascii=False))
    spk = {}
    for l in lines:
        s = spk.setdefault(l["speaker"], [0, 0]); s[0] += 1; s[1] += nwords(l["text"])
    print(f"{len(rows)} rows, {len(lines)} lines; speakers (lines, words): {spk}")
    for l in lines:
        print(f"{l['id']:22s} pre {l['pre_pause']:.1f} after {l['pause_after']:.2f} {'K' if l['key'] else ' '}"
              f"{'B' if l['button'] else ' '}{'V' if l['vo'] else ' '} | {l['text']}" + ("" if l["tts"] == l["text"] else f"  || TTS: {l['tts']}"))


def load():
    return json.loads(LINES_F.read_text())


def line(lid):
    return next(l for l in load()["lines"] if l["id"] == lid)


# ------------------------------------------------------------------------------------------------ helpers
NAMES = {"Peruggia": ["peruggia", "perugia", "perugga", "peruja"], "Louvre": ["louvre"],
         "Apollinaire": ["apollinaire", "apollinair"], "Picasso": ["picasso"], "Bertillon": ["bertillon", "bertillion"],
         "Rue de l'Hôpital Saint-Louis": ["rue de l'hopital saint louis", "rue de lhopital saint louis",
                                          "rue de l hopital saint louis", "rue de l 'hopital saint louis"],
         "Uffizi": ["uffizi", "ufizi"], "Geri": ["geri", "gerry", "jerry", "geri's"], "Poggi": ["poggi", "poggie", "podgy"],
         "lire": ["lire", "lira", "lee reh", "leere"], "Duveen": ["duveen", "du veen"], "Leonardo": ["leonardo"],
         "Notre-Dame": ["notre dame"], "Kafka": ["kafka"], "Francis": ["francis"], "Vincenzo": ["vincenzo"],
         "Guillaume": ["guillaume", "guillame"], "Alphonse": ["alphonse", "alfonse"], "Raphael": ["raphael", "rafael"],
         "Monsieur": ["monsieur"], "Macaroni": ["macaroni"], "da Vinci": ["da vinci"], "Florence": ["florence"],
         "Sarajevo": ["sarajevo"], "Morgan": ["morgan"], "Rome": ["rome"], "Mondays": ["mondays", "monday"],
         "Yacht": ["yacht", "yot", "yacht."], "Brazil": ["brazil"], "Duveen's": ["duveen's", "duveens"]}


def norm(t):
    t = deacc(t).lower().replace("’", "'").replace("-", " ").replace("'", " ")
    return re.sub(r"[^a-z0-9 ]+", " ", t)


def deacc(t):
    import unicodedata
    return "".join(c for c in unicodedata.normalize("NFKD", t) if not unicodedata.combining(c))


def nwords(t):
    return len(re.findall(r"[A-Za-zÀ-ÿ0-9']+", t))


ORD = {"1st": "first", "4th": "fourth", "21st": "twenty first", "22nd": "twenty second", "I": None}
HYP_SAME = [(r"(\d) ?,(\d)", r"\1\2"), (r"(\d) ?%", r"\1 percent"), (r"\b5 ?'3\"?", "five foot three"),
            (r"\b(\d+)(st|nd|rd|th)\b", lambda m: ORD.get(m.group(0), m.group(1))), (r"\bPerugia\b", "Peruggia"),
            (r"\bJerry\b", "Geri"), (r"\bstoneheads\b", "stone heads"), (r"\bFrancis I\b", "Francis the First"),
            (r"\bmarvelously\b", "marvellously"), (r"\bhigh -vis\b", "hi-vis"), (r"\bSaint -Louis\b", "Saint-Louis"),
            (r"\bl '", "l'"), (r"\b1911\b", "nineteen eleven"), (r"\b1913\b", "nineteen thirteen"),
            (r"\b1914\b", "nineteen fourteen"), (r"\b1910\b", "nineteen ten")]


def hyp_norm(h):
    """ASR spellings of the same words (digits, ordinals, Whisper's 'Perugia' / 'Jerry'): WER only, not the names check."""
    for a, b in HYP_SAME:
        h = re.sub(a, b, h)
    return h


def ref_norm(t):
    for a, b in HYP_SAME[-4:]:
        t = re.sub(a, b, t)
    return t


def name_check(text, hyp):
    out = {}
    nh = " " + " ".join(norm(hyp).split()) + " "
    for name, ok in NAMES.items():
        nn = norm(name).split()
        tw = norm(text).split()
        if not any(tw[i:i + len(nn)] == nn for i in range(len(tw))):
            continue
        hit = any(" " + " ".join(norm(o).split()) + " " in nh for o in ok)
        out[name] = "ok" if hit else "MISS"
    return out


def f0(fp, max_s=12.0):
    import numpy as np, librosa
    y, _ = librosa.load(str(fp), sr=16000, duration=max_s)
    f, v, _ = librosa.pyin(y, fmin=60, fmax=400, sr=16000, frame_length=1024, hop_length=160)
    f = f[v & ~np.isnan(f)]
    return float(np.median(f)) if len(f) >= 5 else 0.0


_VE = []


def embed(fp):
    """Chatterbox's own speaker encoder (ve.safetensors, offline cache): unit 256-d embedding (as voice_006.py)."""
    import numpy as np, librosa, torch
    if not _VE:
        from chatterbox.models.voice_encoder import VoiceEncoder
        from safetensors.torch import load_file
        from huggingface_hub import hf_hub_download
        ve = VoiceEncoder()
        ve.load_state_dict(load_file(hf_hub_download("ResembleAI/chatterbox", "ve.safetensors",
                                                     revision="5bb1f6ee58e50c3b8d408bc82a6d3740c2db6e18")))
        ve.eval(); _VE.append(ve)
    y, _ = librosa.load(str(fp), sr=16000)
    with torch.inference_mode():
        e = _VE[0].embeds_from_wavs([y], sample_rate=16000)
    e = np.asarray(e).reshape(-1)
    return e / (np.linalg.norm(e) + 1e-9)


def mfcc_mean(fp):
    import numpy as np, librosa
    y, sr = librosa.load(str(fp), sr=16000)
    return librosa.feature.mfcc(y=y, sr=sr, n_mfcc=20)[1:].mean(1)


def sha(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for b in iter(lambda: f.read(1 << 20), b""):
            h.update(b)
    return h.hexdigest()


def run_ref(role, voice, txt, speed):
    out = ref_for(role, voice)
    if not out.exists():
        subprocess.run([sys.executable, str(REPO / "voice/tts.py"), "ref", "--role", role, "--voice", voice, "--lang", "b",
                        "--text", REF_TEXT[txt], "--speed", str(speed)], check=True)
    return out


# ------------------------------------------------------------------------------------------------ cast (GPU)
CAST_TEST = {"geri": ["It's either a madman...", "That's fine. That's not too high.",
                      "And may I say: what a patriot."],
             "poggi": ["...or the Mona Lisa.", "The light in here is very poor. Let's take her to the Uffizi, to compare."],
             "curator": ["Why anyone would steal it is a mystery to me. In private hands, the picture is worthless."]}


def cmd_cast(_):
    """Refs for the new / candidate voices, two seeds of test lines each, and the distinctness numbers."""
    import numpy as np, tts
    WORK.mkdir(parents=True, exist_ok=True)
    ctest = WORK / "cast"; ctest.mkdir(exist_ok=True)
    specs = [("geri", CAST["geri"][0], "formal", 1.0)] + [("poggi", v, "formal", 1.0) for v in POGGI_CANDS] + \
            [("curator", v, "formal", 1.0) for v in CURATOR_CANDS] + [("singers", CAST["singers"][0], "lively", 1.0)] + \
            [("singers", v, "lively", 1.0) for v in SINGERS_BACK]
    for role, v, txt, sp in specs:
        run_ref(role, v, txt, sp)
    others = {r: ref_file(r) for r in ("official", "detective", "guard", "chief", "judge", "prosecutor", "peruggia")}
    jobs = []
    for role, v, _, _ in specs:
        if role == "singers":
            continue
        test = CAST_TEST["geri" if role == "geri" else "poggi" if role == "poggi" else "curator"]
        test = [t.lstrip(".") for t in test]
        for i, t in enumerate(test):
            for sd in (101, 202):
                out = ctest / f"{role}__{ref_for(role, v).stem}__{i}__s{sd}.wav"
                jobs.append(dict(id=out.stem, text=t, ref=str(ref_for(role, v)), model="std", exaggeration=CHAR[0],
                                 cfg_weight=CHAR[1], temperature=CHAR[2], seed=sd, split=False, gap=0.15, out=str(out)))
    # reference takes for the Paris men the curator must not sound like
    for r in ("official", "detective", "peruggia"):
        for sd in (101, 202):
            out = ctest / f"{r}__{ref_file(r).stem}__0__s{sd}.wav"
            jobs.append(dict(id=out.stem, text=CAST_TEST["curator" if r != "peruggia" else "poggi"][-1], ref=str(ref_file(r)), model="std",
                             exaggeration=CHAR[0], cfg_weight=CHAR[1], temperature=CHAR[2], seed=sd, split=False,
                             gap=0.15, out=str(out)))
    jf = WORK / "jobs_cast.jsonl"
    jf.write_text("".join(json.dumps(j) + "\n" for j in jobs))
    tts.run_jobs(str(jf))
    # measure
    groups = {}
    for fp in sorted(ctest.glob("*.wav")):
        role, stem, _, _ = fp.stem.split("__")
        groups.setdefault((role, stem), []).append(fp)
    stats = {}
    for (role, stem), fs in groups.items():
        e = np.mean([embed(f) for f in fs], 0); e /= np.linalg.norm(e)
        stats[stem] = dict(role=role, f0=round(float(np.median([f0(f) for f in fs])), 1), emb=e,
                           mfcc=np.mean([mfcc_mean(f) for f in fs], 0), ref_f0=round(f0(CV / "refs" / f"{stem}.wav"), 1))
    def dist(a, b):
        A, B = stats[a], stats[b]
        return dict(cos=round(float(A["emb"] @ B["emb"]), 3), mfcc=round(float(np.linalg.norm(A["mfcc"] - B["mfcc"])), 1),
                    df0_pct=round(100 * (A["f0"] - B["f0"]) / B["f0"], 1) if B["f0"] else None)
    geri = ref_for("geri", CAST["geri"][0]).stem
    peru = ref_file("peruggia").stem
    res = dict(stats={k: dict(role=v["role"], f0=v["f0"], ref_f0=v["ref_f0"]) for k, v in stats.items()},
               poggi_vs_geri={}, poggi_vs_peruggia={}, curator_vs={})
    for k, v in stats.items():
        if v["role"] == "poggi":
            res["poggi_vs_geri"][k] = dist(k, geri)
            res["poggi_vs_peruggia"][k] = dist(k, peru)
        if v["role"] == "curator":
            res["curator_vs"][k] = {o: dist(k, s) for o in ("official", "detective")
                                    for s in stats if stats[s]["role"] == o}
    # Poggi: the candidate least like Geri (speaker-embedding cosine), needing >= 12 % pitch difference
    # Poggi: >= 12 % ABOVE Geri (Peruggia, the lowest voice, shares his scenes), then least like Geri or Peruggia
    # (speaker-embedding cosine)
    ok = {k: d for k, d in res["poggi_vs_geri"].items() if d["df0_pct"] is not None and d["df0_pct"] >= 12}
    pool = ok or res["poggi_vs_geri"]
    pk = min(pool, key=lambda k: max(pool[k]["cos"], res["poggi_vs_peruggia"][k]["cos"]) - 0.002 * (pool[k]["df0_pct"] or 0))
    ck = min(res["curator_vs"], key=lambda k: max(d["cos"] for d in res["curator_vs"][k].values()))
    spec = lambda stem: json.loads((CV / "refs/refs_manifest.json").read_text())[stem + ".wav"]["voice"]
    res["chosen"] = {"poggi": [spec(pk), "formal", 1.0], "curator": [spec(ck), "formal", 1.0]}
    (WORK / "cast.json").write_text(json.dumps(res, indent=1))
    print(json.dumps(res, indent=1))


# ------------------------------------------------------------------------------------------------ render (GPU)
def take(lid, var, seed):
    return TAKES / f"{lid}__{var}__s{seed}.wav"


def job_for(l, var, seed, text, st=None, role_voice=None):
    ex, cfg, temp = st or settings(l)
    ref = ref_file(l["speaker"], role_voice)
    tag = var if role_voice is None else var
    return dict(id=f"{l['id']}__{tag}__s{seed}", text=text, ref=str(ref), model="std", exaggeration=ex, cfg_weight=cfg,
                temperature=temp, seed=seed, split=(l["speaker"] == "sure"), gap=0.15, out=str(take(l["id"], tag, seed)))


def cmd_render(args):
    import tts
    rnd = int(args[0]) if args else 1
    only = args[2] if len(args) > 2 and args[1] == "--only" else None       # render 1 --only poggi
    skip = args[2] if len(args) > 2 and args[1] == "--skip" else None       # render 1 --skip poggi
    TAKES.mkdir(parents=True, exist_ok=True)
    L = [l for l in load()["lines"] if (only is None or l["speaker"] == only) and l["speaker"] != skip]
    jobs = []
    if rnd == 1:
        for l in L:
            seeds = KEY_SEEDS if l["key"] else NORMAL_SEEDS
            for sd in seeds:
                jobs.append(job_for(l, "a", sd, l["tts"]))
            for var, t in VARIANTS.get(l["id"], {}).items():
                for sd in KEY_SEEDS:
                    jobs.append(job_for(l, var, sd, t))
            if l["speaker"] == "singers":        # backing voices: var b1 / b2, same text, their own refs
                for i, v in enumerate(SINGERS_BACK, 1):
                    for sd in KEY_SEEDS:
                        j = job_for(l, f"b{i}", sd, l["tts"], role_voice=v)
                        jobs.append(j)
    else:
        for r in json.loads((WORK / f"redo_r{rnd}.json").read_text()):
            l = line(r["id"])
            jobs.append(job_for(l, r["var"], r["seed"], r["tts"], r.get("set")))
    jf = WORK / f"jobs_r{rnd}{'.' + only if only else ''}.jsonl"
    jf.write_text("".join(json.dumps(j) + "\n" for j in jobs))
    tts.run_jobs(str(jf))


# ------------------------------------------------------------------------------------------------ score (CPU)
def target_wpm(l):
    if l.get("cls") in ("story", "button", "big"):
        return {"story": V3_STORY, "button": V3_BUTTON, "big": 158}[l["cls"]]
    if l["speaker"] == "narrator":
        return BUTTON_TARGET if l["button"] else NARR_TARGET
    return None


def char_tempo(raw, nw):
    if nw < 3 or not raw:
        return 1.0
    if raw > CHAR_HI:
        return round(max(TEMPO_MIN, CHAR_HI / raw), 3)
    if raw < 140:
        return round(min(TEMPO_MAX, 150 / raw), 3)
    return 1.0


def post(l, src, dst, var="a"):
    """vp.master (trim, 48 kHz, -20 dBFS RMS, room tone), then: narrator SoX tempo to target + pitch -150 (locked v3);
    characters SoX tempo toward 160-175 wpm (no pitch); Mr. Sure +5 st (formants +2.5). Returns (tempo, raw wpm)."""
    import soundfile as sf
    import voice_pipeline as vp
    vp.master(str(src), str(dst))
    _, speech, _, _ = vp.measure(str(dst))
    nw = nwords(l["text"])
    raw = round(60 * nw / speech) if speech else 0
    tempo, sox = 1.0, []
    if l["speaker"] == "narrator":
        lo = BUTTON_TEMPO_MIN if l["button"] else TEMPO_MIN
        tempo = round(min(TEMPO_MAX, max(lo, target_wpm(l) / raw)), 3) if raw else 1.0
        sox = ["tempo", "-s", str(tempo), "pitch", "-150"]
    elif l["speaker"] == "sure":
        y, sr = sf.read(str(dst), dtype="float32")
        sf.write(str(dst), vp.pitch_shift(y, sr, 5.0, 0.5), sr, subtype="PCM_24")
    elif l["speaker"] != "singers" or var == "a":
        tempo = char_tempo(raw, nw)
        if tempo != 1.0:
            sox = ["tempo", "-s", str(tempo)]
    if sox:
        tmp = str(dst) + ".tmp.wav"
        subprocess.run(["sox", str(dst), "-b", "24", tmp] + sox, check=True)
        os.replace(tmp, dst)
        vp.master(str(dst), str(dst))
    return tempo, raw


def sent_jobs():
    m = {}
    for jf in sorted(WORK.glob("jobs_r*.jsonl")):
        for x in open(jf):
            if x.strip():
                j = json.loads(x); m[Path(j["out"]).name] = j
    return m


_ASR = []


def asr():
    if not _ASR:
        from faster_whisper import WhisperModel
        _ASR.append(WhisperModel("medium.en", device="cpu", compute_type="int8",
                                 cpu_threads=int(os.environ.get("SLURM_CPUS_PER_TASK", 8))))
    return _ASR[0]


def transcribe(fp, prompt=None):
    segs, _ = asr().transcribe(str(fp), language="en", beam_size=5, vad_filter=False, condition_on_previous_text=False,
                               word_timestamps=True, initial_prompt=prompt)
    return [w for s in segs for w in (s.words or [])]


def score_take(src):
    import numpy as np, soundfile as sf
    import voice_pipeline as vp
    lid, var, sd = src.stem.split("__")
    l = line(lid)
    j = sent_jobs().get(src.name, {})
    raw_y, _ = sf.read(str(src), dtype="float32")
    clip = float(np.mean(np.abs(raw_y) > 0.99))
    dst = POST / src.name
    tempo, raw = post(l, src, dst, var)
    ws = transcribe(dst)
    hyp = " ".join(w.word.strip() for w in ws)
    secs_, speech, on, off = vp.measure(str(dst))
    gaps = [round(b.start - a.end, 2) for a, b in zip(ws, ws[1:])]
    tail = round(off - ws[-1].end, 2) if ws else 9.9
    head = round(ws[0].start - on, 2) if ws else 9.9
    hn = deacc(hyp_norm(hyp))
    w = min(vp.wer(deacc(ref_norm(l["text"])), hn)[0], vp.wer(deacc(ref_norm(j.get("text", l["tts"]))), hn)[0])
    nw = nwords(l["text"])
    wpm = round(60 * nw / speech) if speech else 0
    names = name_check(l["text"], hyp)
    allowed_gap = 0.9 if ("..." in j.get("text", l["tts"]) or "…" in l["text"]) else 0.6
    maxgap = max(gaps) if gaps else 0.0
    tw = target_wpm(l)
    pen = (3.0 * sum(v != "ok" for v in names.values()) + 4.0 * w + (2.0 if clip > 0.001 else 0.0)
           + 1.5 * max(0.0, maxgap - allowed_gap) + (1.0 if tail > 0.6 else 0.0) + (0.5 if head > 0.6 else 0.0))
    if tw and nw >= 4:
        pen += abs(wpm - tw) / 60
    elif l["speaker"] not in ("narrator", "sure", "singers") and nw >= 4:
        pen += max(0, wpm - CHAR_HI) / 80 + max(0, CHAR_LO - 20 - wpm) / 120
    return dict(file=src.name, id=lid, var=var, seed=int(sd[1:]), speaker=l["speaker"], text=l["text"],
                tts=j.get("text", l["tts"]), set=[j.get("exaggeration"), j.get("cfg_weight"), j.get("temperature")],
                heard=hyp, wer=round(w, 3), names=names, secs=secs_, speech=speech, wpm=wpm, raw_wpm=raw, tempo=tempo,
                max_gap=maxgap, tail=tail, head=head, clip=round(clip, 5), f0=round(f0(dst), 1), pen=round(pen, 3))


def failed(r):
    return r["wer"] > 0.15 or any(v != "ok" for v in r["names"].values()) or r["clip"] > 0.001 or r["tail"] > 0.6


def f0_pen(rows):
    """Keep each voice consistent: a take whose median pitch sits more than 2.5 semitones from its speaker's median
    (over all takes) costs 0.25 per extra semitone (quiet takes of Geri dropped into Peruggia's range otherwise)."""
    import numpy as np
    med = {}
    for r in rows:
        if r["f0"] and not r["var"].startswith("b"):
            med.setdefault(r["speaker"], []).append(r["f0"])
    med = {k: float(np.median(v)) for k, v in med.items()}
    out = {}
    for r in rows:
        if r["f0"] and r["speaker"] in med:
            dev = abs(12 * np.log2(r["f0"] / med[r["speaker"]]))
            out[r["file"]] = round(max(0.0, dev - 2.5) * 0.25, 3)
        else:
            out[r["file"]] = 0.0
    return out, med


def pick(rows):
    best = {}
    fp, _ = f0_pen(rows)
    for r in rows:
        r["pen_total"] = round(r["pen"] + fp[r["file"]], 3)
    for r in rows:
        if r["var"].startswith("b"):          # singers' backing voices are layered, not picked
            continue
        if r["id"] not in best or r["pen_total"] < best[r["id"]]["pen_total"]:
            best[r["id"]] = r
    forced = json.loads((HERE / "picks-final.json").read_text()) if (HERE / "picks-final.json").exists() else {}
    for lid, fname in forced.items():
        best[lid] = next(r for r in rows if r["file"] == fname)
    return best


def cmd_score(args):
    POST.mkdir(parents=True, exist_ok=True)
    old = {r["file"]: r for r in json.loads((WORK / "scores.json").read_text())} if (WORK / "scores.json").exists() else {}
    rows = []
    for src in sorted(TAKES.glob("*.wav")):
        if src.name in old and (POST / src.name).exists():
            rows.append(old[src.name]); continue
        r = score_take(src)
        rows.append(r)
        print(f"{src.stem:36s} pen {r['pen']:5.2f} WER {r['wer']:.2f} {r['speech']:5.2f}s {r['wpm']:3d}wpm (raw {r['raw_wpm']}) "
              f"t {r['tempo']} gap {r['max_gap']} tail {r['tail']} | {r['heard']}"
              + ("" if all(v == "ok" for v in r["names"].values()) else f"  NAMES {r['names']}"), flush=True)
        if len(rows) % 25 == 0:
            (WORK / "scores.json").write_text(json.dumps(rows + [v for k, v in old.items() if k not in {x['file'] for x in rows}], indent=1, ensure_ascii=False))
    (WORK / "scores.json").write_text(json.dumps(rows, indent=1, ensure_ascii=False))
    best = pick(rows)
    bad = [b for b in best.values() if failed(b)]
    print(f"\n{len(rows)} takes scored; {len(best)} lines; {len(bad)} lines still flagged:")
    for b in bad:
        print(f"  {b['id']:22s} {b['var']} s{b['seed']} pen {b['pen']} WER {b['wer']} names {b['names']} tail {b['tail']} | {b['heard']}")
    # next round: lines still failing get 4 fresh seeds with their best take's text and settings
    rnd = max(int(re.match(r"jobs_r(\d+)", p.stem).group(1)) for p in WORK.glob("jobs_r*.jsonl")) + 1
    used = {(r["id"], r["seed"]) for r in rows}
    redo = []
    for b in bad:
        seeds = [s for s in RESEEDS if (b["id"], s) not in used][:4]
        redo += [dict(id=b["id"], var=b["var"] if b["var"] != "a" else "a", seed=s, tts=b["tts"], set=b["set"]) for s in seeds]
    (WORK / f"redo_r{rnd}.json").write_text(json.dumps(redo, indent=1, ensure_ascii=False))
    print(f"redo_r{rnd}.json: {len(redo)} takes")


# ------------------------------------------------------------------------------------------------ finalize (CPU)
def layer_singers(lead_fp, back_fps, out_fp):
    """Chorus feel: the backing takes are time-aligned word by word to the lead (SoX tempo per word chunk, Whisper word
    timings), then mixed in at -5 / -7 dB with 25 / 45 ms offsets; the sum is re-mastered."""
    import numpy as np, soundfile as sf
    import voice_pipeline as vp
    y, sr = sf.read(str(lead_fp), dtype="float32")
    lw = transcribe(lead_fp)
    mix = y.copy()
    used = []
    for k, (bf, gain_db, off) in enumerate(zip(back_fps, (-5.0, -7.0), (0.025, 0.045))):
        bw = transcribe(bf)
        b, _ = sf.read(str(bf), dtype="float32")
        if len(bw) != len(lw):
            print(f"singers: {bf.name} has {len(bw)} words vs {len(lw)}; skipped", flush=True)
            continue
        bounds_l = [0.0] + [(lw[i].end + lw[i + 1].start) / 2 for i in range(len(lw) - 1)] + [len(y) / sr]
        bounds_b = [0.0] + [(bw[i].end + bw[i + 1].start) / 2 for i in range(len(bw) - 1)] + [len(b) / sr]
        parts = []
        for i in range(len(bounds_l) - 1):
            seg = b[int(bounds_b[i] * sr):int(bounds_b[i + 1] * sr)]
            want = bounds_l[i + 1] - bounds_l[i]
            if len(seg) < sr * 0.03 or want < 0.03:
                parts.append(np.zeros(int(want * sr), np.float32)); continue
            ratio = (len(seg) / sr) / want
            tmp_in, tmp_out = str(out_fp) + f".{k}{i}.in.wav", str(out_fp) + f".{k}{i}.out.wav"
            sf.write(tmp_in, seg, sr, subtype="FLOAT")
            subprocess.run(["sox", tmp_in, tmp_out, "tempo", "-s", f"{min(2.0, max(0.5, ratio)):.4f}"], check=True)
            z, _ = sf.read(tmp_out, dtype="float32")
            os.remove(tmp_in); os.remove(tmp_out)
            n = int(round(want * sr))
            z = np.pad(z, (0, max(0, n - len(z))))[:n]
            parts.append(z)
        z = np.concatenate(parts)
        z = np.pad(z, (int(off * sr), 0))[:len(mix)]
        z = np.pad(z, (0, len(mix) - len(z)))
        mix += z * 10 ** (gain_db / 20)
        used.append(bf.name)
    tmp = str(out_fp) + ".mix.wav"
    sf.write(tmp, mix / max(1.0, np.abs(mix).max()), sr, subtype="FLOAT")
    vp.master(tmp, str(out_fp))
    os.remove(tmp)
    return used


def word_times(fp, text):
    """Caption word timings: Whisper word timestamps (initial_prompt = the script line), then
    (1) words starting after the measured end of speech are dropped (with the prompt, Whisper invents tails such as
        "Thanks for watching" in the room tone), and
    (2) the SCRIPT words are aligned to Whisper's words (difflib on normalised tokens, digits spelled out): matched
        words take Whisper's times; where Whisper merged or split words ("150" vs "a hundred and fifty") the block's
        time span is shared evenly over the script words. Every entry carries the script spelling."""
    import soundfile as sf
    import voice_pipeline as vp
    info = sf.info(str(fp))
    _, _, on, off = vp.measure(str(fp))
    ws = [w for w in transcribe(fp, prompt=text) if w.start < off - 0.02]
    script = text.split()
    key = lambda t: " ".join(vp.words(deacc(hyp_norm(t)))) or t.lower()
    sk, hk = [key(t) for t in script], [key(w.word.strip()) for w in ws]
    out, notes = [None] * len(script), []
    for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(a=sk, b=hk, autojunk=False).get_opcodes():
        if tag == "equal" or (tag == "replace" and i2 - i1 == j2 - j1):
            for k in range(i2 - i1):
                out[i1 + k] = (ws[j1 + k].start, ws[j1 + k].end)
        elif i2 > i1:
            if j2 > j1:
                a0, b0 = ws[j1].start, ws[j2 - 1].end
            else:   # script words Whisper skipped: squeeze them between the neighbours
                a0 = ws[j1 - 1].end if j1 > 0 else on
                b0 = ws[j1].start if j1 < len(ws) else off
            step = max(0.0, b0 - a0) / (i2 - i1)
            for k in range(i2 - i1):
                out[i1 + k] = (a0 + k * step, a0 + (k + 1) * step)
            notes.append(f"{' '.join(script[i1:i2])} <- {' '.join(w.word.strip() for w in ws[j1:j2]) or '(none)'}")
    d = dict(duration=round(info.frames / info.samplerate, 3),
             words=[dict(text=t, start=round(se[0], 3), end=round(se[1], 3)) for t, se in zip(script, out)])
    if notes:
        d["note"] = "spread evenly: " + "; ".join(notes)
    return d


def cmd_words(_):
    """Re-make words.json (and each manifest line's asr_final, without a prompt) from the final files."""
    man = json.loads((PUB / "manifest.json").read_text())
    words = {}
    for m in man["lines"]:
        fp = PUB / m["file"]
        words[m["id"]] = word_times(fp, m["text"])
        m["asr_final"] = " ".join(w.word.strip() for w in transcribe(fp))
        print(m["id"], words[m["id"]].get("note", "ok"), "|", m["asr_final"], flush=True)
    (PUB / "words.json").write_text(json.dumps(words, indent=1, ensure_ascii=False))
    (PUB / "manifest.json").write_text(json.dumps(man, indent=1, ensure_ascii=False))


def cmd_finalize(_):
    import numpy as np, soundfile as sf
    import voice_pipeline as vp
    rows = json.loads((WORK / "scores.json").read_text())
    best = pick(rows)
    data = load()
    PUB.mkdir(parents=True, exist_ok=True)
    dialog = WORK / "dialog"; dialog.mkdir(exist_ok=True)
    refman = json.loads((CV / "refs/refs_manifest.json").read_text())
    man, words = [], {}
    for l in data["lines"]:
        b = best[l["id"]]
        out = PUB / f"{l['id']}.wav"
        extra = {}
        if l["speaker"] == "singers":
            backs = []
            for v in ("b1", "b2"):
                cand = sorted((r for r in rows if r["id"] == l["id"] and r["var"] == v), key=lambda r: r["pen"])
                if cand:
                    backs.append(POST / cand[0]["file"])
            extra["layered_with"] = layer_singers(POST / b["file"], backs, out)
        else:
            shutil.copy2(POST / b["file"], out)
        y, sr = sf.read(str(out), dtype="float32")
        assert sr == 48000
        secs_, speech, on, off = vp.measure(str(out))
        wt = word_times(out, l["text"])
        words[l["id"]] = wt
        hyp = " ".join(w.word.strip() for w in transcribe(out))
        ref = Path(sent_jobs()[b["file"]]["ref"]) if b["file"] in sent_jobs() else ref_file(l["speaker"])
        lip = None
        if l["onscreen"]:
            d = dialog / f"{l['id']}.txt"; d.write_text(re.sub(r"\s+", " ", l["text"].replace("…", " ")).strip() + "\n")
            subprocess.run(["bash", str(REPO / "scripts/lipsync.sh"), str(out), str(out.with_suffix(".json")), str(d)],
                           check=True, env=dict(os.environ, LIPSYNC_IN_JOB="1"), stdout=subprocess.DEVNULL)
            lip = out.with_suffix(".json").name
        ex, cfg, temp = b["set"]
        man.append(dict(id=l["id"], row=l["row"], speaker=l["speaker"], note=l["note"], vo=l["vo"], onscreen=l["onscreen"],
                        key=l["key"], button=l["button"], text=l["text"], tts_text=b["tts"], file=out.name,
                        duration=secs_, speech=speech, pre_pause=l["pre_pause"], pause_after=l["pause_after"],
                        voice=refman[ref.name]["voice"], ref=ref.name, ref_sha256=refman[ref.name]["sha256"],
                        model="chatterbox std 0.1.7", exaggeration=ex, cfg_weight=cfg, temperature=temp,
                        split=(l["speaker"] == "sure"), seed=b["seed"], var=b["var"], take=b["file"],
                        post=("SoX tempo %s + pitch -150" % b["tempo"] if l["speaker"] == "narrator" else
                              "+5 st, formants +2.5" if l["speaker"] == "sure" else
                              ("SoX tempo %s" % b["tempo"] if b["tempo"] and b["tempo"] != 1.0 else "master only")),
                        tempo=b["tempo"], raw_wpm=b["raw_wpm"], wpm=b["wpm"], asr_take=b["heard"], wer=b["wer"],
                        names=b["names"], asr_final=hyp, f0=b["f0"], pen=b["pen"], lipsync=lip, **extra))
        print(f"{l['id']:22s} {secs_:5.2f}s s{b['seed']}{b['var']} WER {b['wer']} {b['wpm']}wpm lip {lip} | {hyp}", flush=True)
    meta = dict(film="F01 Mona Lisa", script=data["script"], made="2026-11-23", sample_rate=48000, bit_depth=24,
                master="episodes/002-brown-mms/voice/voice_pipeline.py master(): -20 dBFS RMS, -3 dBFS peak cap, room tone",
                note="One file per line. Narrator files can be swapped 1:1 for creator recordings (NARRATION-SCRIPT.md).")
    (PUB / "manifest.json").write_text(json.dumps(dict(meta, lines=man), indent=1, ensure_ascii=False))
    (PUB / "words.json").write_text(json.dumps(words, indent=1, ensure_ascii=False))
    print(f"{len(man)} lines -> {PUB}")


# ------------------------------------------------------------------------------------------------ assemble (CPU)
def cmd_assemble(_):
    import numpy as np, soundfile as sf, imageio_ffmpeg
    import voice_pipeline as vp
    SR = 48000
    data = load()
    M = {m["id"]: m for m in json.loads((PUB / "manifest.json").read_text())["lines"]}
    sil = lambda s: np.zeros(int(round(s * SR)), dtype=np.float32)
    def clip(fp):
        y, sr = sf.read(str(fp), dtype="float32")
        assert sr == SR
        if y.ndim > 1:
            y = y.mean(1)
        a, e, _, _ = vp.span(y, sr)
        return y[max(0, int((a - 0.03) * sr)):int((e + 0.03) * sr)]
    # full voice assembly: lines in script order, in-row pauses, holds, a 1.25 s picture gap between spoken rows,
    # visual-only rows as their planned slot
    track, labels, timing, t = [], [], [], 0.0
    for r in data["rows"]:
        start = t
        if not r["lines"]:
            track.append(sil(r["slot"])); t += r["slot"]
            labels.append((start, t, f"{r['row']} (visual only, {r['slot']} s)"))
            timing.append(dict(row=r["row"], act=r["act"], start=round(start, 2), dur=r["slot"], spoken=0.0, lines=[]))
            continue
        lo = []
        for lid in r["lines"]:
            l = line(lid) if False else next(x for x in data["lines"] if x["id"] == lid)
            if l["pre_pause"]:
                track.append(sil(l["pre_pause"])); t += l["pre_pause"]
            y = clip(PUB / M[lid]["file"])
            labels.append((t, t + len(y) / SR, f"{r['row']} {l['speaker']} [{lid}]: {l['text'][:70]}"))
            lo.append(dict(id=lid, start=round(t, 2), dur=round(len(y) / SR, 2)))
            track.append(y); t += len(y) / SR
            if l["pause_after"]:
                track.append(sil(l["pause_after"])); t += l["pause_after"]
        spoken = t - start
        tail = r["hold"] + ROW_GAP
        track.append(sil(tail)); t += tail
        timing.append(dict(row=r["row"], act=r["act"], start=round(start, 2), dur=round(t - start, 2),
                           spoken=round(spoken, 2), hold=r["hold"], planned_slot=r["slot"], lines=lo))
    y = np.concatenate(track)
    ff = imageio_ffmpeg.get_ffmpeg_exe()
    def mp3(y, name, kbps):
        wav = WORK / (name + ".wav")
        sf.write(str(wav), y, SR, subtype="PCM_16")
        subprocess.run([ff, "-y", "-loglevel", "error", "-i", str(wav), "-ac", "1", "-ar", "44100", "-codec:a",
                        "libmp3lame", "-b:a", f"{kbps}k", str(HERE / (name + ".mp3"))], check=True)
        return (HERE / (name + ".mp3")).stat().st_size / 1e6
    V = os.environ.get("F01_VER", "v1")
    s1 = mp3(y, f"voices-{V}", 80)
    (HERE / f"voices-{V}_labels.txt").write_text("".join(f"{a:.3f}\t{b:.3f}\t{s}\n" for a, b, s in labels))
    # narrator-only guide: every narrator line in order, 1 s apart
    g, glab, t2 = [], [], 0.0
    for l in data["lines"]:
        if l["speaker"] != "narrator":
            continue
        z = clip(PUB / M[l["id"]]["file"])
        glab.append((t2, t2 + len(z) / SR, f"{l['id']}: {l['text'][:70]}"))
        g += [z, sil(1.0)]; t2 += len(z) / SR + 1.0
    s2 = mp3(np.concatenate(g), f"narration-guide-{V}", 80)
    (HERE / f"narration-guide-{V}_labels.txt").write_text("".join(f"{a:.3f}\t{b:.3f}\t{s}\n" for a, b, s in glab))
    for n in (f"voices-{V}.wav", f"narration-guide-{V}.wav"):
        (WORK / n).unlink()
    acts = {}
    for tm in timing:
        a = acts.setdefault(tm["act"], dict(dur=0.0, spoken=0.0, speech=0.0))
        a["dur"] += tm["dur"]; a["spoken"] += tm["spoken"]; a["speech"] += sum(x["dur"] for x in tm["lines"])
    spk = {}
    for m in M.values():
        s = spk.setdefault(m["speaker"], dict(lines=0, words=0, speech=0.0, f0=[]))
        s["lines"] += 1; s["words"] += nwords(m["text"]); s["speech"] += m["speech"]; s["f0"].append(m["f0"])
    for s in spk.values():
        s["speech"] = round(s["speech"], 1); s["wpm"] = round(60 * s["words"] / s["speech"]) if s["speech"] else 0
        s["f0"] = round(float(np.median([v for v in s["f0"] if v] or [0])), 1)
    pure = sum(x["dur"] for tm in timing for x in tm["lines"])
    out = dict(total=round(t, 2), pure_speech=round(pure, 2), guide=round(t2, 2),
               acts={k: {x: round(v, 2) for x, v in a.items()} for k, a in acts.items()}, speakers=spk, rows=timing)
    (HERE / ("timing-final.json" if V == "v1" else f"timing-final-{V}.json")).write_text(json.dumps(out, indent=1, ensure_ascii=False))
    print(f"voices-{V}: {int(t // 60)}:{t % 60:04.1f} ({s1:.1f} MB); pure speech {pure:.1f} s; guide {t2:.1f} s ({s2:.1f} MB)")
    for k, a in acts.items():
        print(f"  {k:36s} assembly {a['dur']:6.1f} s  speech {a['speech']:6.1f} s")


# ------------------------------------------------------------------------------------------------ retempo (CPU), v2
SLOW_ROWS = {"7", "26", "44", "54", "67", "70"}          # the big moments: every narrator line in these rows
V2_TARGET, V2_SLOW, V2_STEP_MIN = 170, 155, 0.85
V2_KEEP = {"r009_narrator_b"}                            # "Hold that thought.": more air before it, not a slower read
V2_AIR = {"r009_narrator_a": 0.25}                       # extra pause after this line (s)


def cmd_retempo(_):
    """Narrator v2 (creator, 2026-11-24: a more relaxed film pace). Same chosen takes, same post chain (master, SoX
    tempo, pitch -150, master); only the tempo step changes: v1 tempo x a step toward 170 wpm (big moments and buttons
    155), step clamped 0.85-1.0 relative to the v1 file, never faster. Done in ONE SoX pass from the raw take, so it is
    exactly "the v1 file slowed by step" without stacking two tempo passes. v1 files backed up to narrator_v1/."""
    import soundfile as sf
    import voice_pipeline as vp
    bk = WORK / "narrator_v1"; bk.mkdir(exist_ok=True)
    man = json.loads((PUB / "manifest.json").read_text())
    words = json.loads((PUB / "words.json").read_text())
    for f in ("manifest.json", "words.json"):
        if not (bk / f).exists():
            shutil.copy2(PUB / f, bk / f)
    data = load()
    for lid, extra in V2_AIR.items():
        l = next(x for x in data["lines"] if x["id"] == lid)
        l["pause_after"] = round(l.get("pause_after_v1", l["pause_after"]) + extra, 2)
        l.setdefault("pause_after_v1", round(l["pause_after"] - extra, 2))
    LINES_F.write_text(json.dumps(data, indent=1, ensure_ascii=False))
    pa = {l["id"]: l["pause_after"] for l in data["lines"]}
    for m in man["lines"]:
        m["pause_after"] = pa[m["id"]]
        if m["speaker"] != "narrator":
            continue
        out = PUB / m["file"]
        if not (bk / m["file"]).exists():
            shutil.copy2(out, bk / m["file"])
        v1 = m.get("v1") or dict(tempo=m["tempo"], wpm=m["wpm"], speech=m["speech"], duration=m["duration"])
        m["v1"] = v1
        slow = m["row"] in SLOW_ROWS or m["button"]
        tgt = V2_SLOW if slow else V2_TARGET
        step = 1.0 if m["id"] in V2_KEEP or not v1["wpm"] else round(min(1.0, max(V2_STEP_MIN, tgt / v1["wpm"])), 3)
        tempo = round(v1["tempo"] * step, 4)
        src = TAKES / m["take"]
        tmp = WORK / f"v2_{m['id']}.wav"
        vp.master(str(src), str(tmp))
        t2 = str(tmp) + ".t.wav"
        subprocess.run(["sox", str(tmp), "-b", "24", t2, "tempo", "-s", str(tempo), "pitch", "-150"], check=True)
        vp.master(t2, str(out))
        os.remove(t2); os.remove(tmp)
        secs_, speech, _, _ = vp.measure(str(out))
        wpm = round(60 * nwords(m["text"]) / speech) if speech else 0
        hyp = " ".join(w.word.strip() for w in transcribe(out))
        w = vp.wer(deacc(ref_norm(m["text"])), deacc(hyp_norm(hyp)))[0]
        m.update(duration=secs_, speech=speech, wpm=wpm, tempo=tempo, v2_step=step, v2_target=tgt,
                 post=f"SoX tempo {tempo} (v1 {v1['tempo']} x v2 step {step}) + pitch -150", asr_final=hyp,
                 wer_final=round(w, 3), floor=(step == V2_STEP_MIN))
        words[m["id"]] = word_times(out, m["text"])
        print(f"{m['id']:20s} v1 {v1['wpm']}wpm -> {wpm}wpm step {step} tempo {tempo}{' FLOOR' if step == V2_STEP_MIN else ''}"
              f" WER {w:.2f} | {hyp}", flush=True)
    man["narrator_v2"] = ("2026-11-24: narrator re-tempo toward 170 wpm (big moments / buttons 155), step 0.85-1.0 on the "
                          "v1 files; v1 backup in cartoon_voice/f01/final/narrator_v1/")
    (PUB / "manifest.json").write_text(json.dumps(man, indent=1, ensure_ascii=False))
    (PUB / "words.json").write_text(json.dumps(words, indent=1, ensure_ascii=False))


# ------------------------------------------------------------------------------------------------ docs (text only)
def mmss(t):
    return f"{int(t // 60)}:{t % 60:04.1f}"


DELIVERY = {  # line id -> delivery note for the creator (narrator lines only)
    "r007_narrator_a": "the reveal: plain and certain, let it sink in", "r007_narrator_b": "PUNCHLINE: dry, slower, a small smile",
    "r008_narrator": "light; tiny pause at the dots", "r009_narrator_a": "set up the big question; three quick options",
    "r009_narrator_b": "button: casual, like closing a drawer", "r013_narrator": "a brisk list; one beat per gag",
    "r018_narrator": "PUNCHLINE: slower, deadpan on the number", "r020_narrator_a": "short and tense",
    "r020_narrator_b": "button: knowing, slower", "r021_narrator_b": "PUNCHLINE: deadpan, two words, take your time",
    "r024_narrator": "flat, a shrug", "r026_narrator": "serious, the music drops: slower, lower",
    "r027_narrator": "fast newsreel energy; build", "r033_narrator": "quiet, intimate (the reveal of where she is)",
    "r035_narrator": "a pause before 'Pablo Picasso' (the record scratch lands there)",
    "r036_narrator": "storyteller; pause at the dots", "r042_narrator": "played straight: quiet relief",
    "r044_narrator_a": "the realisation; build through the three 'couldn'ts'",
    "r044_narrator_b": "PUNCHLINE (midpoint button): warm, slower, then stop",
    "r046_narrator": "PUNCHLINE: dry", "r048_narrator_b": "pause at the dots; land 'discount'",
    "r057b_narrator": "hedged ('the story goes'); hand over to the statement",
    "r058_narrator_a": "matter of fact", "r058_narrator_b": "PUNCHLINE: dry, slower (cuffs click on 'disagreed')",
    "r059_narrator": "triumphant; trail off at the dots (the next line continues it)",
    "r060_narrator": "PUNCHLINE: continue from the last line; land the number",
    "r067_narrator_a": "played straight: weigh both sides", "r067_narrator_b": "straight, clear",
    "r067_narrator_c": "hand it to the viewer: two words, slow", "r068b_narrator_a": "flat, no joke on the event itself",
    "r068b_narrator_b": "PUNCHLINE: dry understatement, then move on",
    "r069_narrator": "pause at the dots before 'after her'", "r070_narrator": "the last line: warm, unhurried, land 'didn't want him'",
}


V3_NOTES = {"r044_narrator_b": "stretch 'veeery'", "r059_narrator_a": "playful over-the-top Italian on 'La Gioconda'",
            "r059_narrator_b": "playful over-the-top French on 'La Joconde'", "r059_narrator_c": "'the Mona Lisa' flat, then the button",
            "r058_narrator_a": "the thought bubble: quick and light, your own voice (no Peruggia impression)",
            "r013_narrator": "a brisk list; one beat per gag; lean on 'whopping'", "r007_narrator_a": "the reveal: plain and certain",
            "r007_narrator_b": "dry, a small smile", "r026_narrator": "serious: slower, lower", "r070_narrator": "the last line: warm, unhurried",
            "r067_narrator_c": "hand it to the viewer: two words, slow", "r009_narrator_b": "casual, like closing a drawer"}


def cmd_docs(_):
    data = load()
    M = {m["id"]: m for m in json.loads((PUB / "manifest.json").read_text())["lines"]}
    T = json.loads((HERE / ("timing-final-%s.json" % os.environ.get("F01_VER", "v3"))).read_text())
    acts = {}
    for r in data["rows"]:
        acts.setdefault(r["act"], []).append(r)
    out = []
    w = out.append
    w("# F01 Mona Lisa: narration recording script (v3, script v1.3, 2026-11-24)\n")
    w("Every narrator line of the film, in order. The synthetic narrator in `remotion/public/films/F01/voice/` is the "
      "current placeholder; if your recording sounds good, it replaces those files one for one. Script: "
      "`films/F01-mona-lisa/script-v1.3.md` (approved). Timing guide: `narration-guide-v3.mp3` (all narrator lines, "
      "1 s apart); full film voices: `voices-v3.mp3`.\n")
    w("## How to record (simple)")
    w("- A quiet room with soft things around (a bedroom with curtains and a bed beats a bare kitchen). Fans, AC and "
      "fridge off if you can.")
    w("- Phone (voice-memo app) or a USB mic, about 30 cm (one forearm) from your mouth, a little to the side so the "
      "'p' and 'b' sounds don't pop. Same place and distance for the whole session.")
    w("- WAV if the app allows it (48 kHz or 44.1 kHz). If it only does m4a/mp3, that is fine too: send the highest quality.")
    w("- Either **one file per line**, named exactly as the line id below (e.g. `r007_narrator_a.wav`), or **one long "
      "take**: say the line id quietly, wait a second, read the line, then leave **2 seconds of silence** before the "
      "next one. We cut it up.")
    w("- Read each line two or three times if you like; we keep the best. Don't worry about mistakes: just pause and "
      "start the line again.")
    w("- Pace: **quick and natural, never one speed.** Story lines brisk, about 180 words a minute, like telling a "
      "friend. Lines marked **(button)** are the dry asides: take a tiny breath before them (a quarter to half a "
      "second) and say them slower and flatter, about 155, as if it's obvious. Never laugh, never push. The big "
      "moments (rows 7, 26, 44, 54, 67, 70) are the slowest: let them land. 'veeery' in row 44 is stretched; "
      "La Gioconda / La Joconde in row 59 get a playful over-the-top accent, then 'the Mona Lisa' flat. The target "
      "time per line is below. Your natural voice is the point: no need for a British accent or a 'narrator voice'.")
    w("- Record 10 seconds of the room in silence at the start (we use it to clean the background).\n")
    w("## How the swap works")
    w("1. Your files go in `films/F01-mona-lisa/voice/creator/` with the same names as the lines below.")
    w("2. We master them like the synthetic ones (trim, 48 kHz, same loudness, light room tone) and copy them over the "
      "files with the same names in `remotion/public/films/F01/voice/`; the synthetic ones are kept as a backup.")
    w("3. New word timings and captions are made from your audio, and the rough cut is re-timed to your lengths "
      "(a line can be a bit longer or shorter than the target; the cut follows you).")
    w("4. If only some lines work, we can mix: swap those, keep the rest. All or nothing is better for consistency, "
      "but not required.\n")
    w(f"Total narration: {sum(1 for l in data['lines'] if l['speaker'] == 'narrator')} lines, "
      f"{sum(M[l['id']]['speech'] for l in data['lines'] if l['speaker'] == 'narrator'):.0f} s of speech in the synthetic take.\n")
    for act, rows in acts.items():
        nl = [l for r in rows for l in data["lines"] if l["row"] == r["row"] and l["speaker"] == "narrator"]
        if not nl:
            continue
        w(f"## {act.title()}\n")
        w("| line id (file name) | row | text | target s | notes |")
        w("|---|---|---|---|---|")
        for l in nl:
            m = M[l["id"]]
            note = DELIVERY.get(l["id"], "")
            if l["pause_after"] >= 0.5 and l["speaker"] == "narrator":
                nxt = data["lines"][data["lines"].index(l) + 1]
                if nxt["speaker"] == "narrator" and nxt["row"] == l["row"]:
                    note = (note + "; " if note else "") + f"then a beat ({l['pause_after']:.1f} s) before the next line"
            cls = l.get("cls")
            pace = {"story": "story pace (~180)", "button": "(button): small pause before, slower and flat (~155)",
                    "big": "big moment: slow, let it land", "keep": "casual, quick"}.get(cls, "")
            note = "; ".join(x for x in (pace, V3_NOTES.get(l["id"], DELIVERY.get(l["id"], "") if cls != "story" else V3_NOTES.get(l["id"], ""))) if x)
            mark = " **(button)**" if l.get("aside") else ""
            w(f"| `{l['id']}` | {l['row']} | {l['text']}{mark} | {m['speech']:.1f} | {note} |")
        w("")
    w("Words that matter: Peruggia (peh-ROOD-jah), Vincenzo (vin-CHEN-tso), Geri (JEH-ree), Poggi (POD-jee), Uffizi "
      "(oo-FEET-see), Apollinaire (a-pol-ee-NAIR), Guillaume (gee-YOHM), Bertillon (ber-tee-YON), Rue de l'Hôpital "
      "Saint-Louis (roo duh loh-pee-TAHL san loo-EE), Duveen (dew-VEEN), Sarajevo (sa-ra-YAY-vo), Raphael (RAFF-ay-el).")
    (HERE / "NARRATION-SCRIPT.md").write_text("\n".join(out) + "\n")
    print("NARRATION-SCRIPT.md written")
    # tables for VOICE-FINAL.md
    print("\n| line | speaker | s | wpm | tempo | seed/var | set | WER | ASR (final file) |\n|---|---|---|---|---|---|---|---|---|")
    for l in data["lines"]:
        m = M[l["id"]]
        st = f"{m['exaggeration']}/{m['cfg_weight']}/{m['temperature']}"
        print(f"| {l['id']} | {m['speaker']} | {m['speech']:.2f} | {m['wpm']} | {m['tempo']} | {m['seed']}{'' if m['var'] == 'a' else ' ' + m['var']} | {st} | {m['wer']} | {m['asr_take']} |")
    print("\n| act | voice assembly | speech only |\n|---|---|---|")
    for k, a in T["acts"].items():
        print(f"| {k} | {mmss(a['dur'])} | {mmss(a['speech'])} |")
    print(f"\ntotal assembly {mmss(T['total'])}; pure speech {mmss(T['pure_speech'])}; guide {mmss(T['guide'])}")
    print("\n| speaker | lines | words | speech s | wpm | median f0 |\n|---|---|---|---|---|---|")
    for k, v in sorted(T["speakers"].items(), key=lambda kv: -kv[1]["speech"]):
        print(f"| {k} | {v['lines']} | {v['words']} | {v['speech']} | {v['wpm']} | {v['f0']} |")



# ================================================================================================ v3 (script v1.3)
# Creator 2026-11-24: "quick and natural", varied pace (.claude/skills/film/sound.md "Narrator pace"). Story lines ~180
# wpm (172-188); "(button)" asides and short punch lines ~155, flat, 0.35 s before them; the protected big moments
# (rows 7, 26, 44, 54, 67, 70) at the v2 pace. Tempo floor 0.85 of the RAW take (one SoX pass); lines that can't get
# there from their takes get fresh, naturally slower takes. Character lines unchanged.
SCRIPT3 = HERE.parent / "script-v1.3.md"
V3_STORY, V3_BUTTON = 180, 155
V3_BAND = (172, 188)
BIG_ROWS = {"7", "26", "44", "54", "67", "70"}
PUNCH = {"r021_narrator_b", "r068b_narrator_b"}           # short punch lines after a beat (not marked "(button)")
V3_KEEP = {"r009_narrator_b"}                            # keep the v2 file (more air before it, not slower)
BIG_FRESH = {"r007_narrator_a", "r007_narrator_b", "r026_narrator", "r044_narrator_a", "r067_narrator_a",
             "r070_narrator"}                            # v2 total tempo < 0.8: fresh, naturally slower takes
FAST_FRESH = {"r008_narrator", "r021_narrator_a", "r036_narrator", "r043_narrator", "r048_narrator_a",
              "r068b_narrator_b"}                        # unchanged, but no take reaches the band at the 0.85 floor
SLOWSET = (0.50, 0.30, 0.80)
V3_RESPELL = {"r044_narrator_b": {"v": "The perfect crime had become a vairy expensive tablecloth.",
                                  "w": "The perfect crime had become a veeeery expensive tablecloth."},
              "r059_narrator_a": {"r": "Italy gave her back. But first, she went on tour, as La Jo-conda."},
              "r059_narrator_b": {"r": "Sorry: La Zho-cond."}}
NAMES.update({"Gioconda": ["gioconda", "joconda", "jaconda", "giaconda", "jo conda"],
              "Joconde": ["joconde", "joconda", "jocond", "jaconde", "zhocond", "jo conde", "giaconde", "gioconde"],
              "veeery": ["very", "veeery", "vairy", "veery", "vary"]})


def cmd_parse3(_):
    """script-v1.3 -> lines-final.json. Ids: a line whose (row, speaker, text) matches the v1.2 table keeps its old id;
    other lines get the usual scheme (suffix by order within the row), uniquified against kept ids."""
    old = json.loads(LINES_F.read_text())
    bk = WORK / "lines-final.v2.json"
    if not bk.exists():
        shutil.copy2(LINES_F, bk)
        old = json.loads(bk.read_text())
    else:
        old = json.loads(bk.read_text())
    oldl = old["lines"]
    rows, act, act_end = [], None, {}
    for ln in SCRIPT3.read_text().splitlines():
        m = ACT.match(ln)
        if m:
            act = m.group(1); act_end[act] = secs(m.group(3)); continue
        if not re.match(r"^\| *\d+[a-z]? *\|", ln):
            continue
        c = [x.strip() for x in ln.strip().strip("|").split("|")]
        rows.append(dict(row=c[0], num=int(re.match(r"\d+", c[0]).group()), act=act, time=secs(c[1]), see=c[2],
                         hear=c[3].replace("(button)", "(xbutton)"), sfx=c[4]))
    for r, nxt in zip(rows, rows[1:] + [None]):
        r["slot"] = (nxt["time"] if nxt else act_end[r["act"]]) - r["time"]
        h = re.search(r"[Hh]old (\d+(?:\.\d+)?) s", r["see"] + " " + r["sfx"])
        f = re.search(r"\((\d+) frames\)", r["see"] + " " + r["sfx"])
        sec = re.search(r"\((\d+) s\)", r["see"])
        r["hold"] = float(h.group(1)) if h else (int(f.group(1)) / 30 if f else 0.0)
        if sec:
            r["slot"] = max(r["slot"], int(sec.group(1)))
    lines = []
    for r in rows:
        r["lines"] = []
        toks = []
        for m in TOKEN.finditer(r["hear"]):
            if m.group("dir") is not None and m.group("dir").strip() == "xbutton":
                toks.append(("button",))
            else:
                toks.append(m)
        # reuse parse_hear on the text without the button marks, then re-attach the marks by quote order
        marks, qi = set(), 0
        for t in toks:
            if isinstance(t, tuple):
                marks.add(qi - 1)
            elif t.group("q") is not None:
                qi += 1
        parsed = parse_hear(r["hear"].replace("(xbutton)", ""))
        n_by_spk, k_by_spk, qn = {}, {}, 0
        for spk, _, ps, _ in parsed:
            n_by_spk[spk] = n_by_spk.get(spk, 0) + sum(isinstance(p, str) for p in ps)
        for spk, note, ps, pre in parsed:
            sid = SPEAKER_ID.get(spk, spk.lower())
            first = True
            for p in ps:
                if isinstance(p, tuple):
                    lines[-1]["pause_after"] = p[1]
                    continue
                k_by_spk[spk] = k_by_spk.get(spk, 0) + 1
                suf = "" if n_by_spk[spk] == 1 else "_" + "abcdefg"[k_by_spk[spk] - 1]
                lid = f"r{r['num']:03d}{r['row'][len(str(r['num'])):]}_{sid}{suf}"
                vo = "V.O." in note
                e = dict(id=lid, row=r["row"], speaker=sid, text=p, tts=tts_text(p), note=note,
                         pre_pause=pre if first else 0.0, pause_after=SPK_GAP, vo=vo,
                         onscreen=(sid != "narrator" and not vo), aside=(qn in marks))
                if lines and lines[-1]["row"] == r["row"] and lines[-1]["pause_after"] == SPK_GAP and pre and first:
                    lines[-1]["pause_after"] = pre
                    e["pre_pause"] = 0.0
                first = False
                qn += 1
                lines.append(e)
                r["lines"].append(lid)
        if r["lines"]:
            next(l for l in lines if l["id"] == r["lines"][-1])["pause_after"] = 0.0
    # stable ids
    oldkey = {(l["row"], l["speaker"], l["text"]): l["id"] for l in oldl}
    oldtext = {l["id"]: l["text"] for l in oldl}
    keep = {}
    for l in lines:
        k = (l["row"], l["speaker"], l["text"])
        if k in oldkey and oldkey[k] not in keep.values():
            keep[id(l)] = oldkey[k]
    used = set(keep.values())
    for r in rows:
        for i, lid in enumerate(r["lines"]):
            l = next(x for x in lines if x["id"] == lid and x["row"] == r["row"] and not x.get("_done"))
            new = keep.get(id(l))
            if new is None:
                new = lid
                while new in used:
                    new += "x"
            used.add(new)
            l["id"] = new; l["_done"] = True
            r["lines"][i] = new
    for l in lines:
        l.pop("_done", None)
        l["changed"] = oldtext.get(l["id"]) != l["text"]
        l["key"] = l["id"] in KEY
        # pace class
        if l["speaker"] != "narrator":
            l["cls"] = "char"
        elif l["id"] in V3_KEEP:
            l["cls"] = "keep"
        elif l["row"] in BIG_ROWS:
            l["cls"] = "big"
        elif l["aside"] or l["id"] in PUNCH or l["id"] == "r059_narrator_b":
            l["cls"] = "button"
        else:
            l["cls"] = "story"
        l["button"] = l["cls"] == "button"
    # a small pause before each aside / punch line, unless the script already has a beat there
    for i, l in enumerate(lines):
        if l["cls"] == "button" and i and lines[i - 1]["row"] == l["row"] and lines[i - 1]["pause_after"] < 0.5:
            lines[i - 1]["pause_after"] = 0.35
    for lid, extra in V2_AIR.items():
        l = next(x for x in lines if x["id"] == lid)
        l["pause_after"] = round(l["pause_after"] + extra, 2)
    out = dict(script=str(SCRIPT3.relative_to(REPO)), rows=[{k: r[k] for k in ("row", "num", "act", "time", "slot",
                                                                                 "hold", "lines")} for r in rows],
               lines=lines)
    LINES_F.write_text(json.dumps(out, indent=1, ensure_ascii=False))
    gone = sorted(set(oldtext) - {l["id"] for l in lines})
    print(f"{len(rows)} rows, {len(lines)} lines; dropped ids: {gone}")
    for l in lines:
        if l["speaker"] == "narrator" or l["changed"]:
            print(f"{l['id']:20s} {l['cls']:6s} {'CHANGED' if l['changed'] else '       '} pre {l['pre_pause']} after "
                  f"{l['pause_after']} | {l['text']}" + ("" if l["tts"] == l["text"] else f"  || {l['tts']}"))


def v3_target(l, man_old=None):
    if l["cls"] == "story":
        return V3_STORY
    if l["cls"] == "button":
        return V3_BUTTON
    if l["cls"] == "big":
        v2 = (man_old or {}).get(l["id"])
        return v2["wpm"] if v2 and not l["changed"] else 158
    return None


def cmd_render3(_):
    import tts
    L = load()["lines"]
    jobs = []
    for l in L:
        if l["speaker"] != "narrator" or l["cls"] == "keep":
            continue
        todo = []
        if l["changed"]:
            st = BUTTON if l["cls"] == "button" else LIVE
            todo += [("n", sd, l["tts"], st) for sd in KEY_SEEDS]
            if l["cls"] in ("story", "big") and nwords(l["text"]) >= 6:
                todo += [("m", sd, l["tts"], (0.65, 0.35, 0.80)) for sd in (101, 202, 303)]
            if l["cls"] == "big":
                todo += [("s", sd, l["tts"], SLOWSET) for sd in (101, 202, 303, 404)]
            if l["id"] in ("r059_narrator_a", "r059_narrator_b"):   # playful accent on the names
                todo += [("x", sd, l["tts"], (0.85, 0.40, 0.85)) for sd in (101, 202, 303)]
            for var, t in V3_RESPELL.get(l["id"], {}).items():
                todo += [(var, sd, t, st) for sd in (101, 202, 303, 404)]
                if l["id"].startswith("r059"):
                    todo += [(var + "x", sd, t, (0.85, 0.40, 0.85)) for sd in (101, 202, 303)]
        elif l["id"] in BIG_FRESH:
            todo += [("s", sd, l["tts"], SLOWSET) for sd in (2121, 2222, 2323, 2424, 2525, 2626)]
            todo += [("t", sd, l["tts"], (0.45, 0.30, 0.70)) for sd in (2121, 2222)]
        elif l["id"] in FAST_FRESH:
            todo += [("s", sd, l["tts"], (0.60, 0.30, 0.80)) for sd in (2121, 2222, 2323, 2424)]
        for var, sd, t, st in todo:
            j = job_for(l, var, sd, t, st)
            if not Path(j["out"]).exists():
                jobs.append(j)
    jf = WORK / "jobs_r5.jsonl"
    jf.write_text("".join(json.dumps(j) + "\n" for j in jobs))
    print(len(jobs), "jobs", flush=True)
    tts.run_jobs(str(jf))


def v3_pen0(r):
    allowed = 0.9 if "..." in r["tts"] else 0.6
    return (4.0 * r["wer"] + 3.0 * sum(v != "ok" for v in r["names"].values()) + (2.0 if r["clip"] > 0.001 else 0.0)
            + 1.5 * max(0.0, r["max_gap"] - allowed) + (1.0 if r["tail"] > 0.6 else 0.0) + (0.5 if r["head"] > 0.6 else 0.0))


def v3_choose(rows, man_old):
    """Per narrator line: among scored takes of the CURRENT text, the lowest pen0 + pace miss (at the tempo the 0.85
    floor allows) + pitch distance; the v2 pick of an unchanged line gets a small bonus (stay put unless pace needs it)."""
    fp, _ = f0_pen(rows)
    out = {}
    for l in load()["lines"]:
        if l["speaker"] != "narrator" or l["cls"] == "keep":
            continue
        tgt = v3_target(l, man_old)
        best = None
        for r in rows:
            if r["id"] != l["id"] or r["text"] != l["text"] or not r["raw_wpm"]:
                continue
            nw = nwords(l["text"])
            tempo = min(TEMPO_MAX, max(TEMPO_MIN, tgt / r["raw_wpm"])) if nw >= 3 else 1.0
            pred = r["raw_wpm"] * tempo
            miss = abs(pred - tgt) / 25 if nw >= 4 else abs(pred - tgt) / 60
            p = v3_pen0(r) + miss + fp[r["file"]]
            if not l["changed"] and man_old.get(l["id"], {}).get("take") == r["file"]:
                p -= 0.15
            if best is None or p < best[0]:
                best = (p, r, round(tempo, 4), pred)
        if l["id"] in V3_FORCE:
            r = next(r for r in rows if r["file"] == V3_FORCE[l["id"]])
            tempo = min(TEMPO_MAX, max(TEMPO_MIN, tgt / r["raw_wpm"])) if nwords(l["text"]) >= 3 else 1.0
            best = (0.0, r, round(tempo, 4), r["raw_wpm"] * tempo)
        out[l["id"]] = best
    return out


# round 6: the v3 pass left the big moments 10-30 wpm fast at the 0.85 floor, and a few story lines above the band.
# Fresh takes at lower cfg / exaggeration (Chatterbox reads slower), plus TTS-only pauses on r007a.
R6 = {"r007_narrator_a": [("u", (0.35, 0.20, 0.70), None), ("v", (0.40, 0.25, 0.75), "That man... had just stolen the Mona Lisa.")],
      "r007_narrator_b": [("u", (0.35, 0.20, 0.70), None)],
      "r044_narrator_a": [("u", (0.35, 0.20, 0.70), None), ("w", (0.30, 0.15, 0.70), None)],
      "r067_narrator_a": [("u", (0.35, 0.20, 0.70), None)],
      "r070_narrator": [("u", (0.35, 0.20, 0.70), None), ("w", (0.30, 0.15, 0.70), None)],
      "r045_narrator_c": [("u", (0.50, 0.25, 0.80), None)], "r021_narrator_a": [("u", (0.50, 0.25, 0.80), None)],
      "r008_narrator": [("u", (0.50, 0.25, 0.80), None)], "r036_narrator": [("u", (0.50, 0.25, 0.80), None)],
      "r040_narrator": [("u", (0.50, 0.25, 0.80), None)],
      "r014_narrator_b": [("u", (0.45, 0.25, 0.75), None)], "r010_narrator_b": [("u", (0.45, 0.25, 0.75), None)],
      "r059_narrator_b": [("u", (0.85, 0.40, 0.85), None), ("y", (0.85, 0.40, 0.85), "Sorry: La Jo-konde."),
                          ("z", (0.70, 0.40, 0.80), "Sorry: La Joconde!")]}
R6_SEEDS = (3131, 3232, 3333, 3434, 3535, 3636)
V3_FORCE = {"r059_narrator_b": "r059_narrator_b__u__s3636.wav",   # the n s606 pick lost "Joconde" after tempo (ASR "Le Jocon")
            "r014_narrator_b": "r014_narrator_b__u__s3434.wav",   # 175 -> ~155 wpm
            "r064b_narrator": "r064b_narrator__n__s606.wav"}      # the 84-wpm read dragged (2 s for three words)


def cmd_render6(_):
    import tts
    L = {l["id"]: l for l in load()["lines"]}
    jobs = []
    for lid, specs in R6.items():
        l = L[lid]
        for var, st, t in specs:
            for sd in R6_SEEDS:
                j = job_for(l, var, sd, t or l["tts"], st)
                if not Path(j["out"]).exists():
                    jobs.append(j)
    jf = WORK / "jobs_r6.jsonl"
    jf.write_text("".join(json.dumps(j) + "\n" for j in jobs))
    print(len(jobs), "jobs", flush=True)
    tts.run_jobs(str(jf))


def cmd_finalize3(_):
    import soundfile as sf
    import voice_pipeline as vp
    rows = json.loads((WORK / "scores.json").read_text())
    man = json.loads((PUB / "manifest.json").read_text())
    words = json.loads((PUB / "words.json").read_text())
    old = {m["id"]: m for m in man["lines"]}
    bk = WORK / "narrator_v2"; bk.mkdir(exist_ok=True)
    for f in ("manifest.json", "words.json"):
        if not (bk / f).exists():
            shutil.copy2(PUB / f, bk / f)
    for m in man["lines"]:
        if m["speaker"] == "narrator" and not (bk / m["file"]).exists():
            shutil.copy2(PUB / m["file"], bk / m["file"])
    if not (bk / "v2_manifest_lines.json").exists():
        (bk / "v2_manifest_lines.json").write_text(json.dumps(man["lines"], indent=1, ensure_ascii=False))
    v2 = {m["id"]: m for m in json.loads((bk / "v2_manifest_lines.json").read_text())}
    picks = v3_choose(rows, v2)
    refman = json.loads((CV / "refs/refs_manifest.json").read_text())
    newman, newwords = [], {}
    for l in load()["lines"]:
        if l["speaker"] != "narrator":
            m = old[l["id"]]
            m.update(pre_pause=l["pre_pause"], pause_after=l["pause_after"], row=l["row"])
            newman.append(m); newwords[l["id"]] = words[l["id"]]
            continue
        out = PUB / f"{l['id']}.wav"
        if l["cls"] == "keep":
            m = dict(v2[l["id"]]); m.update(pre_pause=l["pre_pause"], pause_after=l["pause_after"], cls="keep")
            shutil.copy2(bk / m["file"], out)
            newman.append(m); newwords[l["id"]] = words[l["id"]]
            continue
        p, r, tempo, pred = picks[l["id"]]
        tmp = WORK / f"v3_{l['id']}.wav"
        vp.master(str(TAKES / r["file"]), str(tmp))
        t2 = str(tmp) + ".t.wav"
        subprocess.run(["sox", str(tmp), "-b", "24", t2, "tempo", "-s", str(tempo), "pitch", "-150"], check=True)
        vp.master(t2, str(out))
        os.remove(t2); os.remove(tmp)
        secs_, speech, _, _ = vp.measure(str(out))
        wpm = round(60 * nwords(l["text"]) / speech) if speech else 0
        hyp = " ".join(w.word.strip() for w in transcribe(out))
        w = vp.wer(deacc(ref_norm(l["text"])), deacc(hyp_norm(hyp)))[0]
        j = sent_jobs().get(r["file"], {})
        ref = Path(j.get("ref", ref_file("narrator")))
        ex, cfg, temp = r["set"]
        m = dict(id=l["id"], row=l["row"], speaker="narrator", note="", vo=False, onscreen=False, key=l["key"],
                 button=l["button"], aside=l["aside"], cls=l["cls"], changed=l["changed"], text=l["text"],
                 tts_text=r["tts"], file=out.name, duration=secs_, speech=speech, pre_pause=l["pre_pause"],
                 pause_after=l["pause_after"], voice=refman[ref.name]["voice"], ref=ref.name,
                 ref_sha256=refman[ref.name]["sha256"], model="chatterbox std 0.1.7", exaggeration=ex, cfg_weight=cfg,
                 temperature=temp, split=False, seed=r["seed"], var=r["var"], take=r["file"],
                 post=f"SoX tempo {tempo} + pitch -150 (v3)", tempo=tempo, raw_wpm=r["raw_wpm"], wpm=wpm,
                 target_wpm=v3_target(l, v2), asr_take=r["heard"], wer=r["wer"], names=name_check(l["text"], hyp),
                 asr_final=hyp, wer_final=round(w, 3), f0=r["f0"], pen=round(p, 3), lipsync=None,
                 floor=(tempo <= TEMPO_MIN + 1e-6), reused=(not l["changed"] and v2.get(l["id"], {}).get("take") == r["file"]))
        newman.append(m)
        newwords[l["id"]] = word_times(out, l["text"])
        print(f"{l['id']:20s} {l['cls']:6s} {r['var']} s{r['seed']} raw {r['raw_wpm']} t {tempo} -> {wpm} wpm "
              f"(target {m['target_wpm']}){' FLOOR' if m['floor'] else ''} WER {w:.2f} names {m['names']} | {hyp}", flush=True)
    keep_ids = {m["id"] for m in newman}
    for m in man["lines"]:
        if m["id"] not in keep_ids:
            for f in (PUB / m["file"], (PUB / m["file"]).with_suffix(".json")):
                if f.exists():
                    f.unlink()
            print("removed stale", m["file"], flush=True)
    man["lines"] = newman
    man["script"] = str(SCRIPT3.relative_to(REPO))
    man["narrator_v3"] = ("2026-11-24: script v1.3; narrator varied pace: story ~180 wpm, asides/punch ~155 with 0.35 s "
                          "before, big moments at the v2 pace; tempo floor 0.85 of the raw take, one SoX pass; v2 backup "
                          "in cartoon_voice/f01/final/narrator_v2/")
    man.pop("narrator_v2", None)
    (PUB / "manifest.json").write_text(json.dumps(man, indent=1, ensure_ascii=False))
    (PUB / "words.json").write_text(json.dumps(newwords, indent=1, ensure_ascii=False))
    print(len(newman), "lines in manifest")


_main3 = {"parse3": cmd_parse3, "render3": cmd_render3, "finalize3": cmd_finalize3, "render6": cmd_render6}
if __name__ == "__main__" and sys.argv[1] in _main3:
    _main3[sys.argv[1]](sys.argv[2:])


if __name__ == "__main__" and sys.argv[1] not in ("parse3", "render3", "finalize3", "render6"):
    {"parse": cmd_parse, "cast": cmd_cast, "render": cmd_render, "score": cmd_score, "finalize": cmd_finalize,
     "assemble": cmd_assemble, "docs": cmd_docs, "words": cmd_words,
     "retempo": cmd_retempo}[sys.argv[1]](sys.argv[2:])
