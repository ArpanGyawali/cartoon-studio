# v2 hand choices: "Pressure cooker." keeps its clean v1 take (new refs garbled it); reactions trimmed and levelled.
import json, numpy as np, soundfile as sf, librosa
import voice_007 as B, voice_007v2 as V
p = json.load(open(V.WORK / "picks.json")); v1 = {l["line"]: l for l in json.load(open(V.EP / "v1/manifest.json"))["lines"]}["mum_03"]
t = V.track(*sf.read(v1["source_take"], dtype="float32"))
p["mum_03"] = [dict(file=v1["source_take"], take=v1["source_take"], text=v1["tts_text"], ref=v1["ref"].split("/")[-1], set=[v1["exaggeration"], v1["cfg_weight"], v1["temperature"]], seed=v1["seed"], shape={}, med=round(t[0], 1), spread=round(t[1], 1), end=round(t[2], 1), sim=None)]
json.dump(p, open(V.WORK / "picks.json", "w"), indent=1)
json.dump({"hr_09": 1, "son_04": 4, "hr_07": 1, "mum_10": 1, "mum_08": 4}, open(V.EP / "picks_v2.json", "w"))
for n in ("hr_gasp", "son_sigh"):
    y, sr = sf.read(str(V.WORK / f"{n}.wav"), dtype="float32"); a, b, *_ = B.span(y, sr); y = y[int(max(0, a - .02) * sr):int((b + .03) * sr)]
    k = int(.015 * sr); y[:k] *= np.linspace(0, 1, k); y[-k:] *= np.linspace(1, 0, k); y = librosa.resample(y, orig_sr=sr, target_sr=48000)
    y = y * min(10 ** (-4 / 20) / np.abs(y).max(), 10 ** (-22 / 20) / np.sqrt(np.mean(y ** 2))); sf.write(str(B.REPO / f"remotion/public/episodes/007/sfx/{n}.wav"), y, 48000, subtype="PCM_24"); print(n, len(y) / 48000)
asr = B.asr_model()
for lid, pause in (("mum_02", .30), ("mum_05", .18)):  # a beat after the first word, cut at the quietest 10 ms
    g = p[lid][0]; src = g["file"].replace("__beat.wav", ".wav")
    ws = B.word_times(asr, src, B.LINES[lid]["text"])["words"]; h = sr // 100; y, sr = sf.read(src, dtype="float32")
    lo, hi = int((ws[0]["end"] - .12) * sr), int((ws[1]["start"] + .10) * sr); lo, hi = min(lo, hi - 4 * h), max(hi, lo + 4 * h)
    i = min((float(np.sqrt(np.mean(y[k:k + h] ** 2))), k) for k in range(max(0, lo), hi, h // 2))[1] + h // 2
    a, b = y[:i].copy(), y[i:].copy(); n = int(.012 * sr); a[-n:] *= np.linspace(1, 0, n); b[:n] *= np.linspace(0, 1, n)
    dst = src.replace(".wav", "__beat.wav"); sf.write(dst, np.concatenate([a, np.zeros(int(pause * sr), np.float32), b]), sr, subtype="PCM_16")
    g["file"] = dst; g["shape"] = dict(g["shape"], pause=pause); print("beat", lid, round(i / sr, 2), ws[:2])
json.dump(p, open(V.WORK / "picks.json", "w"), indent=1)
V.cmd_finalize([])
