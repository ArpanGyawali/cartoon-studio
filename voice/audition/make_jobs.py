"""Expand plan.json into <out_root>/jobs.jsonl (std + turbo) and refs.jsonl. Identical (voice, line, params, seed)
renders are deduplicated, so caught/neutral lines shared by several presets are made once per seed.
    python voice/audition/make_jobs.py voice/audition/plan.json
"""
import json, sys
from pathlib import Path

plan = json.load(open(sys.argv[1]))
out, refs_dir = Path(plan["out_root"]), Path(plan["refs_dir"])
out.mkdir(parents=True, exist_ok=True)


def tag(e, c, t):
    return f"x{e:.2f}_c{c:.2f}_t{t:.2f}"


refs, jobs, seen = [], [], set()
for role, voices in plan["voices"].items():
    for v in voices:
        refs.append(dict(role=role, voice=v, text=plan["ref_text"][role], speed=plan["ref_speed"]))
        ref = str(refs_dir / f"ref_{role}_{v}.wav")
        for preset, table in plan["presets"][role].items():
            for ln in (l for l in plan["lines"] if l["role"] == role):
                e, c, t = table[ln["kind"]]
                for sd in plan["seeds"]:
                    p = out / "takes" / role / v / f"{ln['id']}__{tag(e, c, t)}__s{sd}.wav"
                    if p in seen:
                        continue
                    seen.add(p)
                    jobs.append(dict(id=ln["id"], role=role, voice=v, kind=ln["kind"], text=ln["text"], ref=ref, model="std",
                                     exaggeration=e, cfg_weight=c, temperature=t, seed=sd, gap=ln.get("gap", 0.3), out=str(p)))
tx = plan["turbo_extras"]
for v in plan["voices"]["sure"]:
    for ln in tx["lines"]:
        p = out / "takes" / "turbo" / v / f"{ln['id']}__turbo_t{tx['temperature']:.2f}__s{tx['seed']}.wav"
        jobs.append(dict(id=ln["id"], role="sure", voice=v, kind="turbo", text=ln["text"], ref=str(refs_dir / f"ref_sure_{v}.wav"),
                         model="turbo", temperature=tx["temperature"], seed=tx["seed"], out=str(p)))
std = [j for j in jobs if j["model"] == "std"]
with open(out / "jobs.jsonl", "w") as f:
    f.writelines(json.dumps(j) + "\n" for j in std + [j for j in jobs if j["model"] == "turbo"])
with open(out / "refs.jsonl", "w") as f:
    f.writelines(json.dumps(r) + "\n" for r in refs)
print(f"{len(refs)} refs, {len(std)} std jobs, {len(jobs) - len(std)} turbo jobs -> {out}/jobs.jsonl")
