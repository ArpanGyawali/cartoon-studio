// A tiny general's peaked cap for Mr. Sure's imagined heroics (Case #001 thought bubble).
// Generic and fictional: plain drab with a gold band and a made-up star badge, no real insignia.
import React from "react";
import { palette } from "../theme";
import { inked } from "../rigs/RigFrame";

/** Drawn in Mr. Sure's head space: perches on the crown of the dome, tipped back and too small. */
export const GeneralHat: React.FC<{ tilt?: number }> = ({ tilt = -10 }) => (
  <g transform={`translate(18 -628) rotate(${tilt})`}>
    {/* crown */}
    <path d="M -58 -6 C -64 -42 -30 -64 10 -62 C 54 -60 74 -40 64 -6 Z" {...inked("#5E6B3F")} />
    {/* gold band */}
    <path d="M -58 -6 L 64 -6 L 62 -22 L -58 -22 Z" {...inked("#E2B54A")} />
    {/* badge */}
    <path d="M 4 -50 L 9 -38 L 22 -38 L 12 -30 L 16 -18 L 4 -26 L -8 -18 L -4 -30 L -14 -38 L -1 -38 Z" {...inked("#FFC857", 3)} />
    {/* peak */}
    <path d="M 20 -4 C 50 -6 86 0 96 10 C 70 16 40 12 18 6 Z" {...inked(palette.ink)} />
  </g>
);
