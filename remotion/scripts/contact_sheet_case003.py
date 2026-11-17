#!/usr/bin/env python3
"""Contact sheets for Case #003, from src/episodes/E003/cues.json.

  (default)        storyboard: renders/case003/storyboard/scene-NN.png -> renders/case003/case003-storyboard-sheet.png
                   (11 scenes, time, beat, the voice line under each thumbnail)
  --reel DIR NAME  reel stills: renders/case003/DIR/<beat>-a-fNNNN.png -> renders/case003/NAME
                   (one still per beat start + 10 frames, time, beat name, captions shown)
Run from remotion/.
"""
import glob
import json
import os
import sys
import textwrap

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "..", "renders", "case003")
CUES = json.load(open(os.path.join(ROOT, "src", "episodes", "E003", "cues.json")))
COLS = 6
TW, TH = 330, 587
PAD = 26
TEXT_H = 250
HEAD = 130
INK = (27, 27, 30)
PAPER = (247, 243, 233)
LAMP = (255, 200, 87)
NIGHT = (14, 59, 67)
STAMP = (228, 87, 46)


def font(bold, size):
    name = "DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"
    for d in ("/usr/share/fonts/dejavu-sans-fonts", "/usr/share/fonts/dejavu", "/usr/share/fonts/truetype/dejavu"):
        p = os.path.join(d, name)
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def sheet_of(items, title, sub, out):
    rows = (len(items) + COLS - 1) // COLS
    W = PAD + COLS * (TW + PAD)
    H = HEAD + rows * (TH + TEXT_H + PAD) + PAD
    sheet = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(sheet)
    d.rectangle([0, 0, W, HEAD - 30], fill=NIGHT)
    d.text((PAD, 22), title, font=font(True, 40), fill=PAPER)
    d.text((PAD, 72), sub, font=font(False, 22), fill=LAMP)
    for i, it in enumerate(items):
        r, c = divmod(i, COLS)
        x = PAD + c * (TW + PAD)
        y = HEAD + r * (TH + TEXT_H + PAD)
        if it["path"] and os.path.exists(it["path"]):
            sheet.paste(Image.open(it["path"]).convert("RGB").resize((TW, TH), Image.Resampling.LANCZOS), (x, y))
        else:
            d.rectangle([x, y, x + TW, y + TH], fill=(200, 200, 200))
        d.rectangle([x - 3, y - 3, x + TW + 3, y + TH + 3], outline=INK, width=4)
        bw = 26 + 20 * len(it["id"])
        d.rounded_rectangle([x + 8, y + 8, x + 8 + bw, y + 52], radius=10, fill=INK)
        d.text((x + 8 + bw // 2, y + 30), it["id"], font=font(True, 30), fill=LAMP, anchor="mm")
        office = it["place"] == "office"
        d.rounded_rectangle([x + TW - 104, y + 10, x + TW - 8, y + 40], radius=8, fill=STAMP if office else NIGHT)
        d.text((x + TW - 56, y + 25), "OFFICE" if office else "STORY", font=font(True, 15), fill=PAPER, anchor="mm")
        ty = y + TH + 10
        d.text((x, ty), it["time"], font=font(True, 17), fill=STAMP)
        ty += 22
        for line in textwrap.wrap(it["name"], 31)[:4]:
            d.text((x, ty), line, font=font(True, 17), fill=INK)
            ty += 21
        ty += 4
        for line in textwrap.wrap(it["text"], 35)[:7]:
            d.text((x, ty), line, font=font(False, 16), fill=(70, 70, 74))
            ty += 19
    sheet.save(out, optimize=True)
    print("wrote", out, sheet.size)


def place_of(beat):
    return next(b["place"] for b in CUES["beats"] if b["id"] == beat)


def storyboard():
    items = []
    for s in CUES["storyboard"]:
        scene_of = {x["id"]: x["scene"] for x in CUES["beats"]}
        lines = [v for v in CUES["voice"] if scene_of[v["beat"]] == s["scene"]]
        text = " / ".join(f"{v['speaker'].upper()}: {v['text']}" for v in lines) or "(silence: 30-frame hold)"
        if s["scene"] == 9:
            text = "(silence: 30-frame punchline hold, no caption)"
        items.append({"id": s["id"], "path": os.path.join(OUT, "storyboard", f"scene-{s['id']}.png"), "place": place_of(s["beat"]), "time": f"{s['frame'] / CUES['fps']:.2f} s (frame {s['frame']})", "name": s["title"], "text": text})
    sheet_of(items, f"Case #003: The Wadsworth Sheep (storyboard, {CUES['seconds']} s)", "One key frame per scene (taken from the animated reel). Voice line under each frame.", os.path.join(OUT, "case003-storyboard-sheet.png"))


def reel(sub, name):
    items = []
    for b in CUES["beats"]:
        hits = sorted(glob.glob(os.path.join(OUT, sub, f"{b['id']}-a-f*.png")))
        caps = [p["text"] for p in CUES["captions"] if b["from"] <= p["from"] < b["to"]]
        items.append({"id": b["id"], "path": hits[0] if hits else None, "place": b["place"], "time": f"{b['from'] / CUES['fps']:.2f}-{b['to'] / CUES['fps']:.2f} s (scene {b['scene']})", "name": b["name"], "text": " / ".join(caps)})
    sheet_of(items, f"Case #003 reel ({name}): {CUES['seconds']} s, {len(items)} beats", "One still per beat (start + 10 frames). Captions shown in each beat under it.", os.path.join(OUT, name))


if __name__ == "__main__":
    if "--reel" in sys.argv:
        i = sys.argv.index("--reel")
        reel(sys.argv[i + 1], sys.argv[i + 2])
    else:
        storyboard()
