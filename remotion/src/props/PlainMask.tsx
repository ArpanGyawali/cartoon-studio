// The bland smiling mask (Case #005, the mask test). Kit head space like CavemanMask: same eyeholes,
// so the wearer's real eyes read through, but everything else is painted on and never moves: thin
// arched brows, pink cheeks and a fixed polite smile. The joke is the
// contrast between that frozen smile and the eyes behind it.
import React from "react";
import { MASK_HOLES } from "./CavemanMask";

const INK = "#1B1B1E";
const FACE_FILL = "#EFE4CF";
const SHADE = "#D8C8AA";
const PAINT_HAIR = "#9A7650";


const hole = (h: { cx: number; cy: number; rx: number; ry: number }) =>
  `M ${h.cx - h.rx} ${h.cy} a ${h.rx} ${h.ry} 0 1 0 ${2 * h.rx} 0 a ${h.rx} ${h.ry} 0 1 0 ${-2 * h.rx} 0 Z`;
const inked = (fill: string, w = 5) => ({ fill, stroke: INK, strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
const line = (w: number, color = INK) => ({ fill: "none", stroke: color, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

// v2 (2026-11-21, storyboard note "it read as Dave's real face"): the mask is now visibly an OBJECT.
// It is smaller than his head and sits forward on the face, so his real hair, ear and the back of his
// head show around it; a black elastic strap runs from its edge back over his hair; a darker rim shows
// the rubber's thickness along the back edge; no painted hair (his own hair is above it).
const FACE = "M -70 8 C -72 -60 -30 -100 30 -100 C 94 -100 136 -60 134 6 C 132 70 98 118 30 118 C -34 118 -68 76 -70 8 Z";

export const PlainMask: React.FC<{ empty?: boolean; jaw?: number }> = ({ empty, jaw = 0 }) => {
  const H = MASK_HOLES;
  const k = 0.9;
  return (
    <g transform={`translate(0 ${jaw * 4})`}>
      {empty ? (
        <g fill="#4A3C2E">
          <ellipse cx={H.back.cx} cy={H.back.cy} rx={H.back.rx * k} ry={H.back.ry * k} />
          <ellipse cx={H.front.cx} cy={H.front.cy} rx={H.front.rx * k} ry={H.front.ry * k} />
        </g>
      ) : null}
      {/* the elastic strap, from the mask's back edge over his hair to the back of his head */}
      {empty ? null : (
        <g>
          <path d="M -64 -26 C -86 -34 -108 -34 -126 -24" {...line(17)} />
          <path d="M -64 -26 C -86 -34 -108 -34 -126 -24" {...line(10, "#3A3D46")} />
          <path d="M -70 -27 C -88 -33 -104 -33 -118 -27" {...line(2.5, "#6B7080")} />
        </g>
      )}
      {/* rubber thickness: a darker rim peeking out behind the back edge */}
      <path d={FACE} transform="translate(-9 3)" {...inked(SHADE, 5)} />
      <path d={FACE + " " + hole({ ...H.back, rx: H.back.rx * k, ry: H.back.ry * k }) + " " + hole({ ...H.front, rx: H.front.rx * k, ry: H.front.ry * k })} fillRule="evenodd" {...inked(FACE_FILL, 6)} />
      {/* strap rivet */}
      {empty ? null : <circle cx={-60} cy={-24} r={7} {...inked("#B9BFC6", 3.5)} />}
      {/* thin, painted, permanently pleasant brows */}
      <path d="M -26 -58 Q -4 -72 20 -60" {...line(5, PAINT_HAIR)} />
      <path d="M 50 -62 Q 76 -76 102 -60" {...line(5, PAINT_HAIR)} />
      {/* eyehole rims */}
      <ellipse cx={H.back.cx} cy={H.back.cy} rx={H.back.rx * k + 3} ry={H.back.ry * k + 3} {...line(3.5)} />
      <ellipse cx={H.front.cx} cy={H.front.cy} rx={H.front.rx * k + 3} ry={H.front.ry * k + 3} {...line(3.5)} />
      {/* small polite nose, pink cheeks, the fixed smile with dimples */}
      <path d="M 110 10 Q 124 30 108 40" {...line(4)} />
      <ellipse cx={-14} cy={44} rx={18} ry={11} fill="#F0A59A" opacity={0.75} />
      <ellipse cx={112} cy={58} rx={14} ry={10} fill="#F0A59A" opacity={0.75} />
      <path d="M 8 64 Q 56 104 106 68" {...line(5.5)} />
      <path d="M 4 58 q -4 6 2 12 M 110 62 q 6 4 2 12" {...line(3.5)} />
      {/* a glossy highlight: it's plastic */}
      <path d="M 92 -82 Q 118 -70 126 -40" {...line(5, "#FFFFFF")} opacity={0.8} />
    </g>
  );
};
