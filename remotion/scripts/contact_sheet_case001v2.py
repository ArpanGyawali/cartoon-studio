#!/usr/bin/env python3
"""Contact sheet for the Case #001 v2 storyboard.

Reads renders/case001v2/storyboard/scene-NN.png and src/episodes/E001v2/storyboard.json, writes
renders/case001v2/storyboard/contact-sheet.png: all 17 scenes in a grid, numbered, with the time,
the beat and the voice line under each thumbnail. Run from remotion/ (render-case001v2-storyboard.sh
calls it at the end).
"""
import json
import os
import textwrap

from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, "..", "renders", "case001v2", "storyboard")
DATA = json.load(open(os.path.join(ROOT, "src", "episodes", "E001v2", "storyboard.json")))

COLS = 6
TW, TH = 330, 587  # thumbnail (1080x1920 scaled)
PAD = 26
TEXT_H = 230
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
        path = os.path.join(OUT, f"scene-{s['n']:02d}.png")
        if os.path.exists(path):
            im = Image.open(path).convert("RGB").resize((TW, TH), Image.Resampling.LANCZOS)
            sheet.paste(im, (x, y))
        else:
            d.rectangle([x, y, x + TW, y + TH], fill=(200, 200, 200))
            d.text((x + 20, y + TH // 2), "missing", font=f_beat, fill=INK)
        d.rectangle([x - 3, y - 3, x + TW + 3, y + TH + 3], outline=INK, width=4)
        # number badge
        d.rounded_rectangle([x + 8, y + 8, x + 78, y + 56], radius=10, fill=INK)
        d.text((x + 43, y + 32), f"{s['n']:02d}", font=f_num, fill=LAMP, anchor="mm")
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
        for line in textwrap.wrap(s["voice"], 35)[:7]:
            d.text((x, ty), line, font=f_voice, fill=(70, 70, 74))
            ty += 19
    out = os.path.join(OUT, "contact-sheet.png")
    sheet.save(out, optimize=True)
    print("wrote", out, sheet.size)


if __name__ == "__main__":
    main()
