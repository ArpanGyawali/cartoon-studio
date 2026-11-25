"""Film F01: re-time r044_narrator_a (words.json had no usable times: the prompted ASR skipped the first five sentences, so v6's
captions were out of sync at 4:56). Each phrase between silences is transcribed alone, without a prompt, and aligned to the script."""
import json, re, sys, tempfile
from pathlib import Path
import numpy as np, soundfile as sf
import final as F
LID = "r044_narrator_a"
wav = F.PUB / f"{LID}.wav"; y, sr = sf.read(str(wav), dtype="float32"); y = y if y.ndim == 1 else y.mean(1)
hop = sr // 100; e = np.sqrt(np.mean(y[: len(y) // hop * hop].reshape(-1, hop) ** 2, axis=1)); on = e > max(10 ** (-55 / 20), e.max() * 10 ** (-35 / 20))
seg, st, gap = [], None, 0
for i, v in enumerate(list(on) + [False] * 40):
    if v:
        st = i if st is None else st; end = i; gap = 0
    elif st is not None:
        gap += 1
        if gap >= 20: seg.append([st / 100, (end + 1) / 100]); st = None
print("phrases", seg)
got = []
for a, b in seg:
    with tempfile.NamedTemporaryFile(suffix=".wav") as t:
        pad = np.zeros(int(sr * .3), np.float32); sf.write(t.name, np.concatenate([pad, y[int(max(0, a - .05) * sr):int((b + .05) * sr)], pad]), sr)
        for w in F.transcribe(Path(t.name)):
            got.append([w.word.strip(), min(max(w.start - .3 + max(0, a - .05), a), b), min(max(w.end - .3 + max(0, a - .05), a), b)])
print(got)
script = F.line(LID)["text"].split(); n = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
diff = [(x, g[0]) for x, g in zip(script, got) if n(x) != n(g[0])]; print("spelling differences", diff)
assert len(script) == len(got) and len(diff) <= 2, "words differ"   # neighbours/neighbors, "it hit" heard as "I hit"
W = json.loads((F.PUB / "words.json").read_text()); W[LID]["words"] = [dict(text=s, start=round(g[1], 3), end=round(g[2], 3)) for s, g in zip(script, got)]
W[LID]["note"] = "re-timed per phrase, v18.py"
(F.PUB / "words.json").write_text(json.dumps(W, indent=1, ensure_ascii=False)); print("OK", W[LID]["words"])
