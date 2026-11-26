# Side-by-side BEFORE|AFTER mp4 from two same-size renders + an audio source (Remotion's stripped ffmpeg + numpy).
# Usage: python3 ab_compose.py a.mp4 b.mp4 audio.mp4 out.mp4
import os, sys
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ffpipe import frames, writer
a, b, au, out = sys.argv[1:5]
lab = {}
for t in ("BEFORE", "AFTER"):
    im = Image.new("RGB", (150, 44), "black"); ImageDraw.Draw(im).text((10, 12), t, fill=(255, 220, 0)); lab[t] = np.array(im)
write, close = writer(out, au)
n = 0
for x, y in zip(frames(a), frames(b)):
    H, W, _ = x.shape; G = 12
    fr = np.full((H, W * 2 + G, 3), 255, np.uint8); fr[:, :W] = x; fr[:, W + G:] = y
    fr[8:52, 8:158] = lab["BEFORE"]; fr[8:52, W + G + 8:W + G + 158] = lab["AFTER"]
    write(fr); n += 1
close(); print("frames", n, "->", out)
