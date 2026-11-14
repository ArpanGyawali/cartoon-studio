#!/usr/bin/env python3
"""Review helper: tile review PNGs (labelled with frame numbers) into sheets of up to 8, 360x640 each.
Usage: python3 scripts/montage_v2.py DIR OUTPREFIX"""
import sys, glob, os
from PIL import Image, ImageDraw, ImageFont
d, pre = sys.argv[1], sys.argv[2]
files = sorted(glob.glob(os.path.join(d, "*.png")))
font = ImageFont.truetype("/usr/share/fonts/dejavu-sans-fonts/DejaVuSans-Bold.ttf", 28)
for k in range(0, len(files), 8):
    chunk = files[k:k + 8]
    sheet = Image.new("RGB", (4 * 365, 2 * 645), (40, 40, 40))
    for i, f in enumerate(chunk):
        im = Image.open(f).convert("RGB").resize((360, 640))
        x, y = (i % 4) * 365, (i // 4) * 645
        sheet.paste(im, (x, y))
        ImageDraw.Draw(sheet).text((x + 8, y + 8), os.path.basename(f)[:-4], font=font, fill=(255, 0, 0))
    sheet.save(f"{pre}-{k // 8:02d}.png")
    print(f"{pre}-{k // 8:02d}.png")
