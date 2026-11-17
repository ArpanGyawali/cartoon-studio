#!/usr/bin/env python3
"""Contact sheet for the Case #002 storyboard, or (with --reel) for the v2 reel stills.

--reel: reads renders/case002/stills_v2/<beat>-a-fNNNN.png and src/episodes/E002/cues.json, writes
renders/case002/stills_v2/contact-sheet.png (one still per beat, time, beat name, the captions shown).

Reads renders/case002/storyboard/scene-<id>.png and src/episodes/E002/storyboard.json, writes
renders/case002/storyboard/contact-sheet.png: every still in a grid, numbered, with the time,
the beat and the voice line under each thumbnail. Run from remotion/ (render-case002-storyboard.sh
calls it at the end).
"""
import json
import os
import textwrap

from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, "..", "renders", "case002", "storyboard")
DATA = json.load(open(os.path.join(ROOT, "src", "episodes", "E002", "storyboard.json")))

COLS = 6
TW, TH = 330, 587  # thumbnail (1080x1920 scaled)
PAD = 26
TEXT_H = 250
HEAD = 130
INK = (27, 27, 30)
PAPER = (247, 243, 233)
LAMP = (255, 200, 87)
NIGHT = (14, 59, 67)
STAMP = (228, 87, 46)


def font(bold: bool, size: int) -> ImageFont.FreeTypeFont:
    name = "DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"
    for d in ("/usr/share/fonts/dejavu-sans-fonts", "/usr/share/fonts/dejavu", "/usr/share/fonts/truetype/dejavu"):
        p = os.path.join(d, name)
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def main() -> None:
    scenes = DATA["scenes"]
    rows = (len(scenes) + COLS - 1) // COLS
    W = PAD + COLS * (TW + PAD)
    H = HEAD + rows * (TH + TEXT_H + PAD) + PAD
    sheet = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(sheet)
    d.rectangle([0, 0, W, HEAD - 30], fill=NIGHT)
    d.text((PAD, 22), DATA["title"], font=font(True, 40), fill=PAPER)
    d.text((PAD, 72), "One key frame per scene, for approval before animation. Voice line under each frame.", font=font(False, 22), fill=LAMP)
    f_num = font(True, 34)
    f_beat = font(True, 17)
    f_voice = font(False, 16)
    for i, s in enumerate(scenes):
        r, c = divmod(i, COLS)
        x = PAD + c * (TW + PAD)
        y = HEAD + r * (TH + TEXT_H + PAD)
        path = os.path.join(OUT, f"scene-{s['id']}.png")
        if os.path.exists(path):
            im = Image.open(path).convert("RGB").resize((TW, TH), Image.Resampling.LANCZOS)
            sheet.paste(im, (x, y))
        else:
            d.rectangle([x, y, x + TW, y + TH], fill=(200, 200, 200))
            d.text((x + 20, y + TH // 2), "missing", font=f_beat, fill=INK)
        d.rectangle([x - 3, y - 3, x + TW + 3, y + TH + 3], outline=INK, width=4)
        # number badge
        bw = 26 + 24 * len(s["id"])
        d.rounded_rectangle([x + 8, y + 8, x + 8 + bw, y + 56], radius=10, fill=INK)
        d.text((x + 8 + bw // 2, y + 32), s["id"], font=f_num, fill=LAMP, anchor="mm")
        place = "OFFICE" if s["place"] == "office" else "STORY"
        d.rounded_rectangle([x + TW - 104, y + 10, x + TW - 8, y + 40], radius=8, fill=STAMP if place == "OFFICE" else NIGHT)
        d.text((x + TW - 56, y + 25), place, font=font(True, 15), fill=PAPER, anchor="mm")
        ty = y + TH + 10
        d.text((x, ty), f"{s['time']} s", font=f_beat, fill=STAMP)
        ty += 22
        for line in textwrap.wrap(s["beat"], 31)[:3]:
            d.text((x, ty), line, font=f_beat, fill=INK)
            ty += 21
        ty += 4
        for line in textwrap.wrap(s["voice"], 35)[:8]:
            d.text((x, ty), line, font=f_voice, fill=(70, 70, 74))
            ty += 19
    out = os.path.join(OUT, "contact-sheet.png")
    sheet.save(out, optimize=True)
    print("wrote", out, sheet.size)


def reel() -> None:
    import glob
    import sys
    i = sys.argv.index("--reel")
    sub = sys.argv[i + 1] if len(sys.argv) > i + 1 else "stills_v2"
    out_dir = os.path.join(ROOT, "..", "renders", "case002", sub)
    cues = json.load(open(os.path.join(ROOT, "src", "episodes", "E002", "cues.json")))
    beats = cues["beats"]
    voice = {v["beat"]: v for v in cues["voice"]}
    rows = (len(beats) + COLS - 1) // COLS
    W = PAD + COLS * (TW + PAD)
    H = HEAD + rows * (TH + TEXT_H + PAD) + PAD
    sheet = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(sheet)
    d.rectangle([0, 0, W, HEAD - 30], fill=NIGHT)
    d.text((PAD, 22), f"Case #002 reel draft ({os.path.basename(out_dir)}): {cues['seconds']} s, {len(beats)} beats", font=font(True, 40), fill=PAPER)
    d.text((PAD, 72), "One still per beat (start + 10 frames). Time = beat start.", font=font(False, 22), fill=LAMP)
    f_num = font(True, 30)
    f_beat = font(True, 17)
    f_voice = font(False, 16)
    for i, b in enumerate(beats):
        r, c = divmod(i, COLS)
        x = PAD + c * (TW + PAD)
        y = HEAD + r * (TH + TEXT_H + PAD)
        hits = sorted(glob.glob(os.path.join(out_dir, f"{b['id']}-a-f*.png")))
        if hits:
            im = Image.open(hits[0]).convert("RGB").resize((TW, TH), Image.Resampling.LANCZOS)
            sheet.paste(im, (x, y))
        else:
            d.rectangle([x, y, x + TW, y + TH], fill=(200, 200, 200))
        d.rectangle([x - 3, y - 3, x + TW + 3, y + TH + 3], outline=INK, width=4)
        bw = 26 + 20 * len(b["id"])
        d.rounded_rectangle([x + 8, y + 8, x + 8 + bw, y + 52], radius=10, fill=INK)
        d.text((x + 8 + bw // 2, y + 30), b["id"], font=f_num, fill=LAMP, anchor="mm")
        place = "OFFICE" if b["place"] == "office" else "STORY"
        d.rounded_rectangle([x + TW - 104, y + 10, x + TW - 8, y + 40], radius=8, fill=STAMP if place == "OFFICE" else NIGHT)
        d.text((x + TW - 56, y + 25), place, font=font(True, 15), fill=PAPER, anchor="mm")
        ty = y + TH + 10
        d.text((x, ty), f"{b['from'] / cues['fps']:.2f}-{b['to'] / cues['fps']:.2f} s (scene {b['scene']})", font=f_beat, fill=STAMP)
        ty += 22
        for line in textwrap.wrap(b["name"], 31)[:3]:
            d.text((x, ty), line, font=f_beat, fill=INK)
            ty += 21
        caps = [p["text"] for p in cues["captions"] if b["from"] <= p["from"] < b["to"]]
        for line in textwrap.wrap(" / ".join(caps), 35)[:7]:
            d.text((x, ty), line, font=f_voice, fill=(70, 70, 74))
            ty += 19
    out = os.path.join(out_dir, "contact-sheet.png")
    sheet.save(out, optimize=True)
    print("wrote", out, sheet.size)


if __name__ == "__main__":
    import sys
    reel() if "--reel" in sys.argv else main()
