"""Sketch #007 v2 "more expression" (2026-11-26). Same three Kokoro voices; new mood refs (up/low), one DIRECTION per line, takes picked for
expression, light Praat shaping to hit the direction (limits below). Steps: refs, render, pick, finalize, react (reactions via Chatterbox turbo + AST)."""
import sys, json, os, re, shutil, subprocess
from pathlib import Path
import numpy as np
import voice_007 as B
from prosody import direct
CV, EP, REPO = B.CV, B.EP, B.REPO
WORK = CV / "ep007v2"; TAKES = WORK / "takes"; OUT = EP
VOICE = {"son": "hm_psi", "mum": "hf_alpha", "hr": "hm_omega"}
BASE = {"son": 152.0, "mum": 192.0, "hr": 118.0}          # resting pitch, Hz: Rohan young and higher, HR deep (v1: both ~130)
REFS = {  # role: (text, speed, shift st, melody width)
    "sonup": ("Yes! Yes, absolutely! I love this company! Are you serious? Oh my god, that's amazing! No no no, wait, wait! Mum, please! Not now! I can explain everything!", 1.05, 2.5, 1.7),
    "sonlow": ("Um... so, yeah. I mean, honestly? I just care too much. It's... it's a real problem, you know? Oh. Okay. And, um... what about me?", 0.95, 2.0, 1.5),
    "mumup": ("What? What did you say? Assistant? I am your mother! I cooked, I cleaned, I ironed your shirt! And this is how you talk about me? Wow! Very nice! Shabash!", 1.05, 1.5, 1.7),
    "mumlow": ("Hmm. Listen to me. I know this boy. I know what time he sleeps, and I know what time he wakes up. But I know a very nice girl. Such a good family. You will like her.", 0.95, 0.0, 1.5),
    "hrup": ("Oh, wow! That is wonderful! Finally! In twenty years, nobody has ever told me the truth! Please, please, will you join us? Yes? Oh, this is fantastic news! Welcome!", 1.05, 0.5, 1.8),
    "hrlow": ("So. Tell me, what makes you special? Very interesting. And who, may I ask, is that? I see. Well, we are looking for someone who can truly handle it.", 0.95, -1.5, 1.6),
}
A, M, D = (0.95, 0.30, 0.8), (0.7, 0.40, 0.8), (0.4, 0.45, 0.7)   # (exaggeration, cfg, temperature)
SEEDS = [11, 22, 33, 44, 55, 66]
# id: (refs, sets, tts texts, target: median st from BASE, melody spread st (p10-p90), end glide st, pace, keep n last words of a carrier (0 = whole))
def X(refs, sets, texts, med, spread, end, rate=1.0, keep=0):
    return dict(refs=refs.split(), sets=sets, texts=texts, med=med, spread=spread, end=end, rate=rate, keep=keep)
DIR = {
    "hr_01": X("hrlow hrup", [M, A], ["So... what is your biggest weakness?", "What is your biggest weakness?"], 0, 8, 2, 1.0, 5),
    "son_01": X("sonlow", [M, A], ["I work... too hard.", "I just... work too hard."], 0.5, 8, -3, 0.92),
    "mum_01": X("mumup mumlow", [M, A], ["He woke up at noon!", "He woke up at NOON."], 2, 9, -3),
    "hr_02": X("hrlow hrup", [M, A], ["Wait. Who is that?", "Who is THAT?"], 1.5, 9, 4, 1.0, 3),
    "son_02": X("sonlow sonup", [M, A], ["My... um, assistant?", "My... assistant?"], 2.5, 7, 3),
    "mum_02": X("mumup", [A, M], ["Assistant?! Nine months I carried you!", "Assistant? NINE months, I carried you!"], 3, 11, -3, 1.0),
    "hr_03": X("hrlow hrup", [M, A], ["Can you handle pressure?", "Tell me, can you handle pressure?"], -0.5, 8, 3, 1.0, 4),
    "son_03": X("sonup", [A, M], ["I LOVE pressure!", "Me? I LOVE pressure!"], 3, 10, 0, 1.0, 3),
    "mum_03": X("mumlow", [D, M], ["Pressure cooker."], -1, 5, -2, 0.95),
    "hr_04": X("hrlow hrup", [M, A], ["So, where do you see him in five years?", "Where do you see him, in five years?"], 0.5, 9, 2, 1.0, 8),
    "mum_04": X("mumlow", [D, M], ["Same chair."], -1.5, 5, -3, 0.95),
    "hr_05a": X("hrup", [A, M], ["Finally! Someone honest!", "Finally... someone honest!"], 2.5, 10, -2, 0.95),
    "hr_05b": X("hrup", [A, M], ["Ma'am... do YOU want to be our recruiter?", "Ma'am! Do you want to be our recruiter?"], 3, 10, 5),
    "mum_05": X("mumlow mumup", [M, A], ["First. Your salary?", "First... what is your salary?"], 0, 9, 4),
    "hr_06": X("hrup hrlow", [M, A], ["Ninety thousand!", "Ninety... thousand."], 1, 8, -2),
    "mum_06": X("mumlow", [D, M], ["Ninety thousand only?", "Only?", "That is only?"], -1.5, 5, 3, 0.95, 1),
    "mum_07": X("mumup mumlow", [M, D], ["Tell me your name, and your age?", "And what is your age?"], 1, 6, 3, 1.0, 1),
    "hr_07": X("hrup hrlow", [M, D], ["Thirty-four?", "Um, thirty-four."], 4, 7, 2),
    "mum_08": X("mumup mumlow", [A, M], ["Hmm. Are you married?", "And are you married?"], 2.5, 8, 5, 1.0, 1),
    "hr_08": X("hrlow hrup", [D, M], ["No, aunty.", "No... aunty."], 6, 6, -3, 0.92),
    "hr_10": X("hrlow hrup", [M, A], ["So, can you recruit someone good?", "Can you recruit someone good?"], 1.5, 9, 3, 1.0, 5),
    "mum_09": X("mumlow mumup", [M, A], ["I know a girl.", "I know... a girl."], 1, 9, -2, 0.88),
    "hr_09": X("hrup", [A, M], ["You're hired!", "YOU'RE HIRED!!", "You are hired!"], 6, 10, 0),
    "son_04": X("sonlow sonup", [M, D], ["And me?", "And... me?"], 3.5, 8, 4, 0.95),
    "mum_10": X("mumlow", [D, M], ["We'll call you.", "Okay. We'll call you."], 0.5, 6, -2, 1.0, 3),
}
REACT = {"hr_clear": ("hrlow", "[clear throat]", ("Throat clearing", "Cough")), "hr_gasp": ("hrup", "[gasp]", ("Gasp", "Breathing")),
         "son_sigh": ("sonlow", "[sigh]", ("Sigh", "Breathing", "Groan"))}


def refp(tok): return CV / "refs" / f"ref_{tok}_{VOICE[tok[:3] if tok[:2] != 'hr' else 'hr']}.wav"
def role(lid): return lid.split("_")[0]


def cmd_refs(_):
    for tok, (text, sp, sh, rg) in REFS.items():
        subprocess.run([sys.executable, str(REPO / "voice/tts.py"), "ref", "--role", tok, "--voice", VOICE["hr" if tok[:2] == "hr" else tok[:3]], "--text", text,
                        "--speed", str(sp), "--lang", "b", "--shift", str(sh), "--range", str(rg)], check=True)


def jobs():
    for lid, d in DIR.items():
        for ri, r in enumerate(d["refs"]):
            for si, st in enumerate(d["sets"]):
                for ti, tx in enumerate(d["texts"]):
                    for sd in SEEDS:
                        yield lid, dict(id=f"{lid}/r{ri}s{si}t{ti}/{sd}", text=tx, ref=str(refp(r)), model="std", exaggeration=st[0], cfg_weight=st[1], temperature=st[2],
                                        seed=sd, gap=0.2, split=False, out=str(TAKES / f"{lid}__r{ri}s{si}t{ti}__{sd}.wav"))


def cmd_render(_):
    WORK.mkdir(parents=True, exist_ok=True); jp = WORK / "jobs.jsonl"
    js = [j for _, j in jobs()]
    for k, (r, tx, _) in REACT.items():
        js += [dict(id=f"{k}/{sd}", text=tx, ref=str(refp(r)), model="turbo", exaggeration=0.5, cfg_weight=0.5, temperature=0.8, seed=sd, gap=0.2, split=False,
                    out=str(TAKES / f"react_{k}__{sd}.wav")) for sd in range(1, 13)]
    js.sort(key=lambda j: j["model"]); jp.write_text("".join(json.dumps(j) + "\n" for j in js)); print(len(js), "jobs", flush=True)
    subprocess.run([sys.executable, str(REPO / "voice/tts.py"), "jobs", str(jp)], check=True)


def track(y, sr):
    """(median Hz, spread st, end st, melody movement st/s, loudness movement dB)"""
    import librosa, soxr
    s = soxr.resample(y, sr, 16000).astype(np.float32)
    f0, vf, _ = librosa.pyin(s, fmin=70, fmax=520, sr=16000, frame_length=1024, hop_length=160)
    ok = vf & ~np.isnan(f0); f = f0[ok]
    if len(f) < 8: return None
    med = float(np.median(f)); st = 12 * np.log2(f / med); n = max(4, len(st) // 4)
    r = librosa.feature.rms(y=s, frame_length=640, hop_length=160)[0]; db = 20 * np.log10(r + 1e-6); db = db[db > db.max() - 30]
    return med, float(np.percentile(st, 92) - np.percentile(st, 8)), float(np.median(st[-n:]) - np.median(st[:-n])), float(np.std(db))


def cut_tail(y, sr, ws, keep):
    """Keep the last `keep` words (cut at the quietest 10 ms near the word start)."""
    if not keep or len(ws) <= keep: return y
    a = int(ws[-keep].start * sr); h = sr // 100
    c = [(float(np.sqrt(np.mean(y[i:i + h] ** 2))), i) for i in range(max(0, a - 10 * h), min(len(y) - h, a + 6 * h), h // 2)]
    a = min(c)[1] if c else a
    z = y[a:].copy(); k = min(len(z), int(.006 * sr)); z[:k] *= np.linspace(0, 1, k)
    return np.concatenate([np.zeros(int(.1 * sr), np.float32), z, np.zeros(int(.1 * sr), np.float32)])


def shape(y, sr, lid, t):
    d = DIR[lid]; med, sp, end, _ = t
    want = BASE[role(lid)] * 2 ** (d["med"] / 12)
    sh = float(np.clip(12 * np.log2(want / med), -2.5, 3.0)); rg = float(np.clip(d["spread"] / max(sp, 1), 0.8, 1.6)); en = float(np.clip(d["end"] - end * rg, -2.5, 3.0)) * 0.7
    return direct(y, sr, sh, rg, en, d["rate"]), dict(shift=round(sh, 2), range=round(rg, 2), end=round(en, 2), rate=d["rate"])


OKW = {"hr_07": ("thirty four", "34"), "mum_02": ("assistant 9 months i carried you",), "hr_05b": ("maam do you want to be our recruiter", "mam do you want to be our recruiter", "mom do you want to be our recruiter", "ma am do you want to be our recruiter"),
       "hr_06": ("90 000", "90000"), "hr_08": ("no auntie", "no anti"), "hr_04": ("where do you see him in 5 years",), "mum_08": (), "hr_09": ("you are hired",)}
def right(lid, hyp):
    n = lambda s: " ".join(re.findall(r"[a-z0-9']+", s.lower().replace("-", " ").replace(",0", " 0").replace("’", "'")))
    h = n(hyp).replace("'", ""); want = n(B.LINES[lid]["text"]).replace("'", "")
    return h == want or h in {w.replace("'", "") for w in OKW.get(lid, ())} or h.replace(" um ", " ") == want


def cmd_pick(only):
    import soundfile as sf
    asr = B.asr_model(); picks = json.load(open(WORK / "picks.json")) if only else {}
    SH = WORK / "shaped"; SH.mkdir(exist_ok=True)
    for lid in (only or DIR):
        d, want = DIR[lid], None; rows = []
        refe = [B.embed(refp(r)) for r in d["refs"]]
        for l2, j in jobs():
            if l2 != lid or not Path(j["out"]).exists(): continue
            y, sr = sf.read(j["out"], dtype="float32")
            s = B.span(y, sr)
            if s is None: continue
            if d["keep"]:
                segs, _ = asr.transcribe(j["out"], language="en", beam_size=3, word_timestamps=True, initial_prompt=j["text"], condition_on_previous_text=False)
                y = cut_tail(y, sr, [w for g in segs for w in g.words], d["keep"])
                s = B.span(y, sr)
                if s is None: continue
            tr = track(y, sr)
            if tr is None or s[2] > 0.75 or s[1] - s[0] > 1.5 * B.LINES[lid]["max_s"] or np.mean(np.abs(y) > 0.99) > 0.001: continue
            w = 12 * np.log2(tr[0] / (BASE[role(lid)] * 2 ** (d["med"] / 12)))
            cost = 0.12 * max(0, abs(w) - 1) + 0.07 * max(0, d["spread"] - tr[1]) + 0.05 * max(0, tr[1] - d["spread"] - 4) + 0.05 * abs(d["end"] - tr[2]) - 0.02 * min(tr[3], 9) + 0.1 * max(0, s[1] - s[0] - B.LINES[lid]["max_s"])
            rows.append((cost, j, y, sr, tr))
        rows.sort(key=lambda r: r[0]); good = []; tried = 0
        for cost, j, y, sr, tr in rows[:30]:
            tried += 1
            z, info = shape(y, sr, lid, tr); fp = SH / f"{lid}__{j['id'].split('/')[1]}__{j['seed']}.wav"; sf.write(str(fp), z, sr, subtype="PCM_16")
            hyp = B.transcribe(asr, fp)
            if not right(lid, hyp): continue
            t2 = track(z, sr); sim = float(max(B.embed(fp) @ e for e in refe))
            good.append(dict(file=str(fp), take=j["out"], text=j["text"], ref=Path(j["ref"]).name, set=[j["exaggeration"], j["cfg_weight"], j["temperature"]], seed=j["seed"], shape=info, asr=hyp,
                             med=round(t2[0], 1), spread=round(t2[1], 1), end=round(t2[2], 1), dyn=round(t2[3], 1), sim=round(sim, 2), cost=round(cost - 0.8 * sim, 3)))
            if len(good) >= 6: break
        good.sort(key=lambda g: g["cost"]); picks[lid] = good
        g = good[0] if good else None
        print(lid, f"{len(rows)} usable, {tried} tried, {len(good)} ok |", {k: g[k] for k in ("med", "spread", "end", "dyn", "sim", "shape", "asr")} if g else "NONE " + str([B.transcribe(asr, r[1]["out"]) for r in rows[:4]]), flush=True)
    json.dump(picks, open(WORK / "picks.json", "w"), indent=1)


def cmd_react(_):
    import soundfile as sf, soxr, torch
    from transformers import ASTForAudioClassification, ASTFeatureExtractor
    p = str(CV / "wheels/ast"); fe = ASTFeatureExtractor.from_pretrained(p); m = ASTForAudioClassification.from_pretrained(p).eval()
    for k, (_, _, labs) in REACT.items():
        best = []
        for fp in sorted(TAKES.glob(f"react_{k}__*.wav")):
            y, sr = sf.read(str(fp), dtype="float32"); s = B.span(y, sr)
            if s is None or s[1] - s[0] > 1.6: continue
            x = soxr.resample(y, sr, 16000); x = fe(x, sampling_rate=16000, return_tensors="pt")
            with torch.inference_mode(): pr = torch.sigmoid(m(**x).logits[0])
            top = [(m.config.id2label[int(i)], round(float(pr[i]), 2)) for i in pr.argsort(descending=True)[:4]]
            sc = sum(float(pr[m.config.label2id[l]]) for l in labs)
            best.append((sc, round(s[1] - s[0], 2), fp.name, top))
        best.sort(reverse=True)
        for b in best[:3]: print(k, b, flush=True)
        if best: shutil.copy2(TAKES / best[0][2], WORK / f"{k}.wav")


def cmd_finalize(_):
    picks = json.load(open(WORK / "picks.json")); ch = json.load(open(EP / "picks_v2.json")) if (EP / "picks_v2.json").exists() else {}
    man = dict(version=2, script="episodes/007-mum-interview/script-v1.3.md", lines=[]); wj = {}; asr = B.asr_model(); dia = WORK / "dialog"; dia.mkdir(exist_ok=True)
    pub = REPO / "remotion/public/episodes/007/voice"
    for lid in DIR:
        g = picks[lid][ch.get(lid, 0)]; out = EP / f"{lid}.wav"; tot = B.master(g["file"], out)
        t = dia / f"{lid}.txt"; t.write_text(B.LINES[lid]["text"] + "\n")
        subprocess.run(["bash", str(REPO / "scripts/lipsync.sh"), str(out), str(out.with_suffix(".json")), str(t)], check=True, env=dict(os.environ, LIPSYNC_IN_JOB="1"))
        wj[lid] = B.word_times(asr, out, B.LINES[lid]["text"]); hyp = B.transcribe(asr, out)
        man["lines"].append(dict(line=lid, speaker=role(lid), text=B.LINES[lid]["text"], tts_text=g["text"], voice=VOICE[role(lid)], model="chatterbox std 0.1.7", seconds=tot, asr_master=hyp,
                                 **{k: g[k] for k in ("ref", "set", "seed", "shape", "med", "spread", "end", "sim")}))
        for f in (out, out.with_suffix(".json")): shutil.copy2(f, pub / f.name)
        print(lid, tot, hyp, flush=True)
    json.dump(man, open(EP / "manifest.json", "w"), indent=1); json.dump(wj, open(EP / "words.json", "w"), indent=1)


if __name__ == "__main__":
    dict(refs=cmd_refs, render=cmd_render, pick=cmd_pick, react=cmd_react, finalize=cmd_finalize)[sys.argv[1]](sys.argv[2:])
