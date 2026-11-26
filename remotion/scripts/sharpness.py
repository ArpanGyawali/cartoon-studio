#!/usr/bin/env python3
"""Edge sharpness of a crop in two stills (look-change regression check, 2026-11-27).
Usage: python3 sharpness.py BEFORE.png AFTER.png X Y W H
Prints p99.5 and max of |horizontal gradient| on the grayscale crop. AFTER should be within ~10 % of BEFORE;
a ~30 % drop is the Chrome soft-rasterize bug (a character copy under a filter/clip/opacity; see playbook 1d)."""
import sys
import numpy as np
from PIL import Image
a, b = sys.argv[1:3]; x, y, w, h = map(int, sys.argv[3:7])
res = []
for p in (a, b):
    g = np.asarray(Image.open(p).convert("L").crop((x, y, x + w, y + h)), dtype=np.float32)
    d = np.abs(np.diff(g, axis=1)); res.append((np.percentile(d, 99.5), d.max()))
    print(f"{p}: p99.5={res[-1][0]:.0f} max={res[-1][1]:.0f}")
r = res[1][0] / max(res[0][0], 1e-6)
print(f"ratio p99.5 after/before = {r:.2f} -> {'OK' if r >= 0.9 else 'SOFTER: check for a character copy under a filter/clip/opacity'}")
sys.exit(0 if r >= 0.9 else 1)
