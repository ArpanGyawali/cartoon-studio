#!/usr/bin/env python3
"""Contact sheets for the Film F01 storyboard.

Reads renders/f01/storyboard/<id>.png and src/films/F01/storyboard.json; writes
renders/f01/storyboard/contact_sheet_1.png, _2, _3 (18 stills each: id, rows, place, the line and the
gag under every thumbnail; key frames marked) and review/rNN.png (2x2 grids at half size, for checking).
Run from remotion/ (render-f01-storyboard.sh calls it).
"""
import json
import os
import textwrap

from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, "..", "renders", "f01", "storyboard")
DATA = json.load(open(os.path.join(ROOT, "src", "films", "F01", "storyboard.json")))

COLS, PER = 3, 18
TW, TH = 600, 338
PAD = 30
TEXT_H = 200
HEAD = 140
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


def sheet(frames, idx, total):
    rows = (len(frames) + COLS - 1) // COLS
    W = PAD + COLS * (TW + PAD)
    H = HEAD + rows * (TH + TEXT_H + PAD) + PAD
    im = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, W, HEAD - 30], fill=NIGHT)
    d.text((PAD, 20), f"{DATA['title']}  ·  sheet {idx}/{total}", font=font(True, 34), fill=PAPER)
    d.text((PAD, 66), "One still per scene for approval before animation. Line (blue) and gag under each frame. ★ = key frame.", font=font(False, 21), fill=LAMP)
    fid, frow, fline, fgag = font(True, 30), font(True, 18), font(False, 17), font(False, 17)
    for i, s in enumerate(frames):
        r, c = divmod(i, COLS)
        x = PAD + c * (TW + PAD)
        y = HEAD + r * (TH + TEXT_H + PAD)
        p = os.path.join(OUT, f"{s['id']}.png")
        if os.path.exists(p):
            im.paste(Image.open(p).convert("RGB").resize((TW, TH), Image.Resampling.LANCZOS), (x, y))
        else:
            d.rectangle([x, y, x + TW, y + TH], fill=(200, 200, 200))
        d.rectangle([x - 3, y - 3, x + TW + 3, y + TH + 3], outline=STAMP if s["key"] else INK, width=6 if s["key"] else 3)
        ty = y + TH + 8
        d.text((x, ty), s["id"] + (" ★" if s["key"] else ""), font=fid, fill=STAMP if s["key"] else INK)
        d.text((x + 150, ty + 8), f"rows {s['rows']} · {s['place']}", font=frow, fill=INK)
        ty += 40
        for line in textwrap.wrap(s["line"], 62)[:2]:
            d.text((x, ty), line, font=fline, fill=(30, 70, 140))
            ty += 21
        ty += 4
        for line in textwrap.wrap("Gag: " + s["gag"], 62)[:5]:
            d.text((x, ty), line, font=fgag, fill=INK)
            ty += 21
    return im


def main() -> None:
    frames = DATA["frames"]
    groups = [frames[i:i + PER] for i in range(0, len(frames), PER)]
    for k, g in enumerate(groups, 1):
        sheet(g, k, len(groups)).save(os.path.join(OUT, f"contact_sheet_{k}.png"), optimize=True)
    rv = os.path.join(OUT, "review")
    os.makedirs(rv, exist_ok=True)
    have = [f for f in frames if os.path.exists(os.path.join(OUT, f"{f['id']}.png"))]
    for k in range(0, len(have), 4):
        g = Image.new("RGB", (1920, 1080), (20, 20, 20))
        for j, f in enumerate(have[k:k + 4]):
            t = Image.open(os.path.join(OUT, f"{f['id']}.png")).convert("RGB").resize((956, 536), Image.Resampling.LANCZOS)
            g.paste(t, ((j % 2) * 964, (j // 2) * 544))
        g.save(os.path.join(rv, f"r{k // 4:02d}.png"))
    print("contact sheets:", len(groups), "review grids:", (len(have) + 3) // 4)


if __name__ == "__main__":
    main()
