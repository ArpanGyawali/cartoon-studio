#!/usr/bin/env python3
"""Concept sketches for the cast and set via the Gemini image API (reference only; nothing here goes into a reel).

Run on a compute node:  srun -A punim0401 -p sapphire -t 00:20:00 --mem=2G python3 scripts/concept_art.py
Reads GEMINI_API_KEY from .env, writes PNGs plus prompts.json to brand/concepts/.
"""
import base64, json, os, pathlib, sys, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "brand" / "concepts"
MODEL = "gemini-3.1-flash-image"

STYLE = (
    "Flat 2D vector cartoon for a vertical phone video, bold clean 4 px near-black (#1B1B1E) outlines, "
    "flat fills with no gradients, limited palette: deep teal night (#0E3B43), warm lamp yellow (#FFC857), "
    "cream paper (#F7F3E9), stamp red-orange (#E4572E). Appealing, friendly, simple shapes that read at phone size, "
    "in the spirit of modern TV limited animation. No text, no watermark, no logos."
)
SURE = (
    "Mr. Sure, an over-confident but likeable night clerk, full body, three-quarter view, standing. "
    "Big head about half his body height, round soft body shapes. One bold hair curl shaped like a question mark "
    "rising clearly above his head. Tiny glasses with a thick dark frame perched low on his nose. "
    "A short, wide, triangular tie that sticks out past his chest outline. Thick block eyebrows. "
    "A pen tucked behind one ear, angled outward. Cream shirt, teal trousers, stamp-red tie."
)
PROOF = (
    "Proof, a sleek, silent, unimpressed cat, full body, sitting upright, three-quarter view. "
    "Triangular shape language: tall pointed ears (the left ear has a small notch), a long tail ending in a curl, "
    "one white front paw, otherwise dark charcoal fur, half-lidded knowing eyes."
)
JOBS = [
    ("sure_A_confident", f"{SURE} Pose: chin up, one finger raised, smug grin, eyebrows high, as if saying 'Easy.' {STYLE} Plain cream background."),
    ("sure_B_tie_adjust", f"{SURE} Pose: adjusting his tie with both hands, eyes closed in self-satisfaction. {STYLE} Plain cream background."),
    ("sure_C_caught_out", f"{SURE} Pose: caught out, shoulders up, eyes wide, brows tilted, tiny mouth, glasses slipping. {STYLE} Plain cream background."),
    ("sure_D_turnaround", f"Character turnaround sheet of {SURE} Front, three-quarter, side and back views in a row, neutral standing pose. {STYLE} Plain cream background. 16:9."),
    ("proof_A_unimpressed", f"{PROOF} Slow unimpressed blink, tail curled beside her. {STYLE} Plain cream background."),
    ("proof_B_pawpush", f"{PROOF} Pushing a small cream case-file folder forward with her one white paw, looking straight at the viewer. {STYLE} Plain cream background."),
    ("proof_C_back_turned", f"{PROOF} Sitting with her back turned, looking over her shoulder, the notched ear and curled tail clearly visible. {STYLE} Plain cream background."),
    ("duo_office", f"Wide vertical shot of a tiny night office: a desk lamp throwing a warm pool of light on the wall, an in-tray of case files, a wall of small glowing screens, a rubber stamp, a mug, a shelf with odd props, a small wall tally board. {SURE} stands behind the desk, confident; {PROOF} sits on the desk, unimpressed. Both stand in front of the lamp pool so their outlines read against the dark teal wall. {STYLE} 9:16 vertical."),
]
RATIO = {"sure_D_turnaround": "16:9", "duo_office": "9:16"}


def key():
    for line in (ROOT / ".env").read_text().splitlines():
        if line.startswith("GEMINI_API_KEY="):
            return line.split("=", 1)[1].strip()
    sys.exit("GEMINI_API_KEY missing in .env")


def gen(name, prompt, k):
    body = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"responseModalities": ["IMAGE"], "imageConfig": {"aspectRatio": RATIO.get(name, "1:1")}},
    }
    req = urllib.request.Request(
        f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent",
        data=json.dumps(body).encode(), headers={"Content-Type": "application/json", "x-goog-api-key": k})
    with urllib.request.urlopen(req, timeout=180) as r:
        data = json.load(r)
    for part in data["candidates"][0]["content"]["parts"]:
        if "inlineData" in part:
            (OUT / f"{name}.png").write_bytes(base64.b64decode(part["inlineData"]["data"]))
            return True
    return False


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    k, log = key(), {}
    only = set(sys.argv[1:])
    for name, prompt in JOBS:
        if only and name not in only:
            continue
        try:
            ok = gen(name, prompt, k)
        except Exception as e:  # report and continue with the rest
            ok = f"error: {e}"
        log[name] = {"model": MODEL, "prompt": prompt, "ok": ok}
        print(name, ok, flush=True)
    (OUT / "prompts.json").write_text(json.dumps(log, indent=1))


if __name__ == "__main__":
    main()
