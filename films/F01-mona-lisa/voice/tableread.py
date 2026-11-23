"""Film F01 (Mona Lisa) TTS TABLE READ of script-v1.md (film skill stage 4, "Table read before the creator sees it").

TEMP voices, not final casting (that is stage 6). Every voice is Chatterbox standard voice transfer from a Kokoro ref
rendered by voice/tts.py (sha256 manifest, hard fail, no fallback voice). Narrator = the locked v3 recipe (bm_fable ref,
one call per row paragraph at 0.65/0.50/0.80, SoX tempo per line to ~190 wpm clamped 0.85-1.10, pitch -150 cents).
Mr. Sure = am_puck, smug 0.85/0.30/0.80, +5 st (formants +2.5). Accented characters = Kokoro Italian / French / Spanish
voices (and weighted blends with English male voices) speaking English through the English G2P, as the Hindi voices in
#004/#006; light accents, never the joke (creator, 2026-11-23).

Steps (one Slurm job each, wrappers in run_tr.sh; nothing heavy on the login node):
    refs        CPU  fetch the Kokoro it/fr/es voice files (pinned revision), register every character ref via tts.py ref
    render N    GPU  round N takes via tts.py run_jobs -> $CV/f01/takes   (round 1: every line, seed 101;
                     round 2: lines listed in $CV/f01/redo.json: another seed and/or respelled TTS text)
    score       CPU  post (master + speaker post) -> $CV/f01/post, faster-whisper medium.en ASR, WER, name check,
                     pace, pauses, pitch -> $CV/f01/scores.json, redo.json; picks the best take per line
    assemble    CPU  table-read track (row slots from the script's time column) -> $CV/f01/tableread.wav,
                     films/F01-mona-lisa/voice/tableread.mp3 + labels + timing.json
"""
import difflib, json, os, re, shutil, subprocess, sys
from pathlib import Path

CV = Path(os.environ.get("CV", "/data/gpfs/projects/punim0406/cartoon_voice"))
WORK = CV / "f01"
TAKES, POST = WORK / "takes", WORK / "post"
HERE = Path(__file__).resolve().parent                    # films/F01-mona-lisa/voice
REPO = HERE.parents[2]
sys.path.insert(0, str(REPO / "voice"))
sys.path.insert(0, str(REPO / "episodes/002-brown-mms/voice"))   # read-only reuse of the house helpers
LINES = json.loads((HERE / "lines.json").read_text())
KOKORO_REV = "f3ff3571791e39611d31c381e3a41a3af07b4987"
NEW_VOICES = ["im_nicola", "if_sara", "ff_siwis", "em_alex", "em_santa", "ef_dora"]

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
# role -> (Kokoro voice or blend, ref text, Kokoro speed). Blends mix the style vectors (tts.py parse_voice).
CAST = {
    # Italian (light accent): im_nicola is Kokoro's only Italian male, so the men differ by blend partner and ratio
    "peruggia": ("im_nicola", "earnest", 1.05),
    "geri": ("im_nicola:60,bm_george:40", "formal", 1.0),
    "poggi": ("im_nicola:60,bm_daniel:40", "formal", 1.0),
    "judge": ("im_nicola:50,bm_george:50", "formal", 0.95),
    "prosecutor": ("im_nicola:60,am_adam:40", "formal", 1.0),
    "lawyer": ("im_nicola:60,am_liam:40", "lively", 1.0),
    "clerk": ("if_sara", "lively", 1.05),
    # Paris (light accent): ff_siwis is Kokoro's only French voice (female), so the men are blends with English males.
    # At 40 % siwis the men measured 137-200 Hz (read as women); 25 % (or 20 % + 20 % im_nicola for the brighter
    # partners) keeps them at 109-166 Hz (ref pyin medians, cands run 2026-11-23). The newsboy stays 60/40 (a boy).
    "plumber": ("ff_siwis:25,am_michael:75", "lively", 1.0),
    "guard": ("ff_siwis:20,im_nicola:20,am_eric:60", "lively", 1.0),
    "chief": ("ff_siwis:20,im_nicola:20,am_santa:60", "lively", 1.0),
    "beroud": ("ff_siwis:25,bm_lewis:75", "formal", 1.0),
    "official": ("ff_siwis:20,im_nicola:20,bm_george:60", "formal", 1.0),
    "newsboy": ("ff_siwis:60,am_liam:40", "lively", 1.1),
    "detective": ("ff_siwis:25,am_adam:75", "formal", 1.0),
    "magistrate": ("ff_siwis:25,am_onyx:75", "formal", 0.95),
    "coworker": ("ff_siwis:25,am_echo:75", "lively", 1.05),
    # Spanish (light accent)
    "picasso": ("em_alex", "earnest", 1.0),
}
FIXED_REFS = {"narrator": "ref_narrator_bm_fable.wav", "sure": "ref_sure_am_puck.wav"}


def ref_file(role):
    if role in FIXED_REFS:
        return CV / "refs" / FIXED_REFS[role]
    from tts import parse_voice
    return CV / "refs" / f"ref_{role}_{parse_voice(CAST[role][0])[1]}.wav"


LIVE = (0.65, 0.50, 0.80)        # narrator v3
SMUG = (0.85, 0.30, 0.80)        # Mr. Sure
CHAR = (0.55, 0.50, 0.80)        # characters, normal
LOUD = (0.80, 0.40, 0.80)        # shouted / indignant lines
QUIET = (0.40, 0.50, 0.70)       # small, deflated, V.O. letters
LOUD_IDS = {"r10_coworker", "r14_official", "r23_chief", "r28_newsboy", "r56_clerk", "r63_peruggia", "r65_peruggia",
            "r65_peruggiab", "r66_lawyer"}
QUIET_IDS = {"r04_peruggia", "r26_guard", "r43_peruggia", "r58_peruggia", "r65_peruggia2", "r51_gerib", "r54_geri",
             "r48_peruggia"}
TARGET_WPM, TEMPO_MIN, TEMPO_MAX = 190, 0.85, 1.10

# Names / foreign words to check (script spelling -> spellings ASR may write for a correct-sounding take)
NAMES = {"Peruggia": ["peruggia", "perugia", "perugga", "peruja"], "Louvre": ["louvre"],
         "Apollinaire": ["apollinaire", "apollinair"], "Picasso": ["picasso"], "Béroud": ["beroud", "berou", "beru"],
         "Bertillon": ["bertillon", "bertillion"], "Rue de l'Hôpital Saint-Louis": ["rue de l'hopital saint louis",
         "rue de lhopital saint louis", "rue de l hopital saint louis", "rue de l 'hopital saint louis"], "Uffizi": ["uffizi"], "Geri": ["geri", "gerry", "jerry", "geri's"],
         "Poggi": ["poggi", "poggie", "podgy"], "Gioconda": ["gioconda"], "lire": ["lire", "lira"],
         "Duveen": ["duveen"], "Leonardo": ["leonardo"], "Notre-Dame": ["notre dame", "notre-dame"],
         "Kafka": ["kafka"], "Francis": ["francis"], "Vincenzo": ["vincenzo"], "Guillaume": ["guillaume", "guillame"],
         "Alphonse": ["alphonse", "alfonse"], "Raphael": ["raphael"], "Monsieur": ["monsieur"], "Macaroni": ["macaroni"],
         "da Vinci": ["da vinci"], "Florence": ["florence"]}
# Respelled TTS text for round 2 (voice/SETUP.md rule: respell in tts text only; ASR scores against the real spelling)
RESPELL = {}


def norm(t):
    t = t.lower().replace("’", "'").replace("é", "e").replace("ô", "o").replace("-", " ").replace("'", " ")
    return re.sub(r"[^a-z0-9 ]+", " ", t)


def nwords(t):
    return len(re.findall(r"[A-Za-zÀ-ÿ0-9']+", t))


def line(lid):
    return next(l for l in LINES["lines"] if l["id"] == lid)


def settings(l):
    if l["speaker"] == "narrator":
        return LIVE
    if l["speaker"] == "sure":
        return SMUG
    return LOUD if l["id"] in LOUD_IDS else QUIET if l["id"] in QUIET_IDS else CHAR


# ------------------------------------------------------------------------------------------------ refs (CPU)
def cmd_refs(_):
    # a pure download of six voice files (huggingface_hub reads HF_HUB_OFFLINE at import, so a child process without it)
    env = {k: v for k, v in os.environ.items() if k not in ("HF_HUB_OFFLINE", "TRANSFORMERS_OFFLINE")}
    subprocess.run([sys.executable, "-c", "import sys; from huggingface_hub import hf_hub_download as d; "
                    f"[print('voice', d('hexgrad/Kokoro-82M', f'voices/{{v}}.pt', revision='{KOKORO_REV}'), flush=True) "
                    f"for v in {NEW_VOICES!r}]"], check=True, env=env)
    env = dict(os.environ)
    for role, (voice, txt, speed) in CAST.items():
        if ref_file(role).exists():
            print("exists", ref_file(role).name, flush=True)
            continue
        subprocess.run([sys.executable, str(REPO / "voice/tts.py"), "ref", "--role", role, "--voice", voice, "--lang", "b",
                        "--text", REF_TEXT[txt], "--speed", str(speed)], check=True, env=env)
    for role in list(CAST) + list(FIXED_REFS):
        print(f"{role:11s} {ref_file(role).name:45s} f0 {f0(ref_file(role)):6.1f} Hz", flush=True)


def f0(fp, max_s=8.0):
    import numpy as np, librosa
    y, _ = librosa.load(str(fp), sr=16000, duration=max_s)
    f, v, _ = librosa.pyin(y, fmin=60, fmax=400, sr=16000, frame_length=1024, hop_length=160)
    f = f[v & ~np.isnan(f)]
    return float(np.median(f)) if len(f) else 0.0


# ------------------------------------------------------------------------------------------------ render (GPU)
def take(lid, var, seed):
    return TAKES / f"{lid}__{var}__s{seed}.wav"


def cmd_render(args):
    import tts
    rnd = int(args[0]) if args else 1
    TAKES.mkdir(parents=True, exist_ok=True)
    jobs = []
    if rnd == 1:
        todo = [(l["id"], "a", 101, l["tts"], None) for l in LINES["lines"]]
    else:   # redo.json rows: {id, var, seed, tts, set: [exaggeration, cfg, temperature] (optional override)}
        todo = [(r["id"], r["var"], r["seed"], r["tts"], r.get("set")) for r in json.loads((HERE / f"redo_r{rnd}.json").read_text())]
    for lid, var, seed, text, st in todo:
        l = line(lid)
        ex, cfg, temp = st or settings(l)
        jobs.append(dict(id=f"{lid}__{var}__s{seed}", text=text, ref=str(ref_file(l["speaker"])), model="std",
                         exaggeration=ex, cfg_weight=cfg, temperature=temp, seed=seed,
                         split=(l["speaker"] == "sure"), gap=0.15, out=str(take(lid, var, seed))))
        if take(lid, var, seed).exists() and rnd > 1:
            die_ = f"take {take(lid, var, seed).name} exists; use a new var name"
            raise SystemExit(die_)
    jf = WORK / f"jobs_r{rnd}.jsonl"
    jf.write_text("".join(json.dumps(j) + "\n" for j in jobs))
    tts.run_jobs(str(jf))


# ------------------------------------------------------------------------------------------------ score (CPU)
def post(l, src, dst):
    """vp.master (trim, 48 kHz, -20 dBFS RMS, room tone), then narrator SoX tempo per line + pitch -150, or Mr. Sure
    +5 st (formants +2.5). Returns (tempo, raw wpm)."""
    import soundfile as sf
    import voice_pipeline as vp
    vp.master(str(src), str(dst))
    tempo = raw = None
    _, speech, _, _ = vp.measure(str(dst))
    raw = round(60 * nwords(l["text"]) / speech) if speech else 0
    if l["speaker"] == "narrator":
        tempo = round(min(TEMPO_MAX, max(TEMPO_MIN, TARGET_WPM / raw)), 3) if raw else 1.0
        tmp = str(dst) + ".tmp.wav"
        subprocess.run(["sox", str(dst), "-b", "24", tmp, "tempo", "-s", str(tempo), "pitch", "-150"], check=True)
        os.replace(tmp, dst)
        vp.master(str(dst), str(dst))
    elif l["speaker"] == "sure":
        y, sr = sf.read(str(dst), dtype="float32")
        sf.write(str(dst), vp.pitch_shift(y, sr, 5.0, 0.5), sr, subtype="PCM_24")
    return tempo, raw


def deacc(t):
    import unicodedata
    return "".join(c for c in unicodedata.normalize("NFKD", t) if not unicodedata.combining(c))


def sent_settings():
    m = {}
    for jf in sorted(WORK.glob("jobs_r*.jsonl")):
        for l in open(jf):
            if l.strip():
                j = json.loads(l); m[Path(j["out"]).name] = [j["exaggeration"], j["cfg_weight"], j["temperature"]]
    return m


def sent_text():
    """take file name -> the TTS text actually sent (from every round's job file)."""
    m = {}
    for jf in sorted(WORK.glob("jobs_r*.jsonl")):
        for l in open(jf):
            if l.strip():
                j = json.loads(l); m[Path(j["out"]).name] = j["text"]
    return m


def name_check(text, hyp):
    """For every listed name in the line: ok if an accepted spelling is in the ASR text; else what ASR heard there."""
    out = {}
    nh = " " + " ".join(norm(hyp).split()) + " "
    for name, ok in NAMES.items():
        if norm(name).split()[0] not in norm(text).split():
            continue
        hit = any(" " + " ".join(norm(o).split()) + " " in nh for o in ok)
        heard = ""
        if not hit:
            sw, hw = norm(text).split(), norm(hyp).split()
            first = sw.index(norm(name).split()[0])
            span = range(first, first + len(norm(name).split()))
            got = []
            for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(a=sw, b=hw, autojunk=False).get_opcodes():
                if tag != "equal" and (set(range(i1, i2)) & set(span) or (i1 == i2 and i1 in span)):
                    got += hw[j1:j2]
            heard = " ".join(got) or "(dropped)"
        out[name] = "ok" if hit else heard
    return out


def cmd_score(_):
    import voice_pipeline as vp
    from faster_whisper import WhisperModel
    asr = WhisperModel("medium.en", device="cpu", compute_type="int8", cpu_threads=int(os.environ.get("SLURM_CPUS_PER_TASK", 4)))
    POST.mkdir(parents=True, exist_ok=True)
    old = {r["file"]: r for r in json.loads((WORK / "scores.json").read_text())} if (WORK / "scores.json").exists() else {}
    rows, sent, sets = [], sent_text(), sent_settings()
    for src in sorted(TAKES.glob("*.wav")):
        lid, var, sd = src.stem.split("__")
        if src.name in old and (POST / src.name).exists():
            rows.append(old[src.name]); continue
        l = line(lid)
        dst = POST / src.name
        tempo, raw = post(l, src, dst)
        segs, _ = asr.transcribe(str(dst), language="en", beam_size=5, vad_filter=False,
                                 condition_on_previous_text=False, word_timestamps=True)
        ws = [w for s in segs for w in (s.words or [])]
        hyp = " ".join(w.word.strip() for w in ws)
        secs, speech, on, off = vp.measure(str(dst))
        gaps = [round(b.start - a.end, 2) for a, b in zip(ws, ws[1:])]
        w = min(vp.wer(deacc(l["text"]), deacc(hyp))[0], vp.wer(deacc(l["tts"]), deacc(hyp))[0])
        r = dict(file=src.name, id=lid, var=var, seed=int(sd[1:]), speaker=l["speaker"], text=l["text"],
                 tts=sent.get(src.name, l["tts"]), set=sets.get(src.name),
                 heard=hyp, wer=round(w, 3), names=name_check(l["text"], hyp), secs=secs, speech=speech,
                 wpm=round(60 * nwords(l["text"]) / speech) if speech else 0, raw_wpm=raw, tempo=tempo,
                 max_gap=max(gaps) if gaps else 0.0, f0=round(f0(dst), 1))
        rows.append(r)
        print(f"{src.stem:32s} WER {r['wer']:.2f} {r['speech']:5.2f}s {r['wpm']:3d}wpm tempo {tempo} gap {r['max_gap']} | {hyp}"
              + ("" if all(v == "ok" for v in r["names"].values()) else f"  NAMES {r['names']}"), flush=True)
    (WORK / "scores.json").write_text(json.dumps(rows, indent=1, ensure_ascii=False))
    best = pick(rows)
    bad = [b for b in best.values() if b["wer"] > 0.15 or any(v != "ok" for v in b["names"].values())]
    print(f"\n{len(rows)} takes scored; {len(bad)} lines still flagged:")
    for b in bad:
        print(f"  {b['id']:16s} {b['var']} s{b['seed']} WER {b['wer']} names {b['names']} | {b['heard']}")


def pick(rows):
    """Best take per line: names ok first, then WER, then a redo take (made to fix something) over the round-1 take,
    then (narrator) pace nearest target."""
    best = {}
    for r in rows:
        k = (sum(v != "ok" for v in r["names"].values()), r["wer"], r["var"] == "a",
             abs(r["wpm"] - TARGET_WPM) if r["speaker"] == "narrator" else 0)
        if r["id"] not in best or k < best[r["id"]][0]:
            best[r["id"]] = (k, r)
    picks = json.loads((HERE / "picks.json").read_text()) if (HERE / "picks.json").exists() else {}
    out = {lid: b for lid, (_, b) in best.items()}
    for lid, fname in picks.items():
        out[lid] = next(r for r in rows if r["file"] == fname)
    return out


# ------------------------------------------------------------------------------------------------ assemble (CPU)
def cmd_assemble(_):
    import numpy as np, soundfile as sf
    import voice_pipeline as vp
    SR = 48000
    rows_s = json.loads((WORK / "scores.json").read_text())
    best = pick(rows_s)
    track, labels, timing = [], [], []
    t = 0.0
    sil = lambda s: np.zeros(int(round(s * SR)), dtype=np.float32)
    pure = 0.0
    for r in LINES["rows"]:
        seg, spoken, lines_out = [], 0.0, []
        for lid in r["lines"]:
            b = best[lid]
            y, sr = sf.read(str(POST / b["file"]), dtype="float32")
            assert sr == SR
            a, e, _, _ = vp.span(y, sr)
            y = y[max(0, int((a - 0.03) * sr)):int((e + 0.03) * sr)]
            lab_t = t + sum(len(s) for s in seg) / SR
            labels.append((lab_t, lab_t + len(y) / SR, f"{r['row']} {b['speaker']}: {line(lid)['text'][:60]}"))
            seg.append(y)
            pure += len(y) / SR
            lines_out.append(dict(id=lid, speaker=b["speaker"], start=round(lab_t, 2), dur=round(len(y) / SR, 2),
                                  wer=b["wer"], wpm=b["wpm"], tempo=b["tempo"], take=b["file"]))
            pa = line(lid)["pause_after"]
            if pa:
                seg.append(sil(pa))
        spoken = sum(len(s) for s in seg) / SR
        dur = max(r["slot"], spoken + r["hold"])
        seg.append(sil(dur - spoken))
        track += seg
        timing.append(dict(row=r["row"], act=r["act"], planned_start=r["time"], start=round(t, 2), slot=r["slot"],
                           hold=round(r["hold"], 2), spoken=round(spoken, 2), dur=round(dur, 2),
                           overrun=round(spoken + r["hold"] - r["slot"], 2), lines=lines_out))
        t += dur
    y = np.concatenate(track)
    wav = WORK / "tableread.wav"
    sf.write(str(wav), y, SR, subtype="PCM_16")
    import imageio_ffmpeg
    mp3 = HERE / "tableread-v1.mp3"
    subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-loglevel", "error", "-i", str(wav), "-ac", "1", "-ar", "44100",
                    "-codec:a", "libmp3lame", "-b:a", "64k", str(mp3)], check=True)
    (HERE / "tableread-v1_labels.txt").write_text("".join(f"{a:.3f}\t{b:.3f}\t{s}\n" for a, b, s in labels))
    # back-to-back speech (every line + the script's in-row pauses, no visual time)
    b2b = sum(tm["spoken"] for tm in timing)
    # tight: spoken rows take speech + planned hold only; silent rows keep their planned slot
    tight = sum((tm["spoken"] + tm["hold"]) if tm["lines"] else tm["dur"] for tm in timing)
    spk = {}
    for b in best.values():
        s = spk.setdefault(b["speaker"], dict(lines=0, speech=0.0, f0=[], words=0))
        s["lines"] += 1; s["speech"] += b["speech"]; s["f0"].append(b["f0"]); s["words"] += nwords(b["text"])
    for s in spk.values():
        s["f0"] = round(float(np.median([v for v in s["f0"] if v] or [0])), 1); s["speech"] = round(s["speech"], 1)
    out = dict(total=round(t, 2), pure_speech=round(pure, 2), speech_back_to_back=round(b2b, 2), tight=round(tight, 2),
               speakers=spk, rows=timing,
               best={k: {x: v[x] for x in ("file", "wer", "heard", "names", "wpm", "raw_wpm", "tempo", "max_gap", "speech", "f0")} for k, v in best.items()})
    (HERE / "timing.json").write_text(json.dumps(out, indent=1, ensure_ascii=False))
    print(f"total {t / 60:.0f}:{t % 60:04.1f}  pure speech {pure:.1f} s  back-to-back {b2b:.1f} s  tight {tight:.1f} s  "
          f"mp3 {mp3.stat().st_size / 1e6:.1f} MB")


# ------------------------------------------------------------------------------------------------ report (light, any node)
def mmss(t):
    return f"{int(t // 60)}:{t % 60:04.1f}"


def cmd_report(_):
    """Markdown tables from timing.json for TABLEREAD.md (pure JSON -> text)."""
    T = json.loads((HERE / "timing.json").read_text())
    print("| row | act | planned start | slot s | spoken s | hold s | +/- vs slot | table-read start | lines (speaker: s, wpm) | flag |")
    print("|---|---|---|---|---|---|---|---|---|---|")
    for r in T["rows"]:
        flag = ""
        if r["lines"] and r["overrun"] > 1.0:
            flag = f"OVERRUN +{r['overrun']:.1f} s"
        elif r["lines"] and r["slot"] - r["spoken"] - r["hold"] >= 4.0:
            flag = f"{r['slot'] - r['spoken'] - r['hold']:.1f} s silent after speech"
        ls = "; ".join(f"{l['speaker']} {l['dur']:.1f}/{l['wpm']}" for l in r["lines"]) or "(visual)"
        print(f"| {r['row']} | {r['act'].split(':')[0].title()} | {mmss(r['planned_start'])} | {r['slot']} | {r['spoken']:.1f} | "
              f"{r['hold']:.1f} | {r['spoken'] + r['hold'] - r['slot']:+.1f} | {mmss(r['start'])} | {ls} | {flag} |")
    acts = {}
    for r in T["rows"]:
        a = acts.setdefault(r["act"], dict(planned=0, dur=0.0, spoken=0.0))
        a["planned"] += r["slot"]; a["dur"] += r["dur"]; a["spoken"] += r["spoken"]
    print("\n| act | planned (time column) | table read (with visual time) | speech only |\n|---|---|---|---|")
    for k, a in acts.items():
        print(f"| {k} | {mmss(a['planned'])} | {mmss(a['dur'])} | {mmss(a['spoken'])} |")
    print(f"\ntotal {mmss(T['total'])}; pure speech {mmss(T['pure_speech'])}; back-to-back {mmss(T['speech_back_to_back'])}; tight {mmss(T['tight'])}")
    print("\n| speaker | lines | words | speech s | median f0 Hz |\n|---|---|---|---|---|")
    for k, v in sorted(T["speakers"].items(), key=lambda kv: -kv[1]["speech"]):
        print(f"| {k} | {v['lines']} | {v['words']} | {v['speech']} | {v['f0']} |")


if __name__ == "__main__":
    {"refs": cmd_refs, "render": cmd_render, "score": cmd_score, "assemble": cmd_assemble, "report": cmd_report}[sys.argv[1]](sys.argv[2:])
