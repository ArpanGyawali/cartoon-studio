// The rubber caveman mask (Case #005). Drawn in kit head space (sketch/kit.tsx Head: centre 0,0,
// rx 118, ry 112, facing right in 3/4 view), so it can be passed as a Character `headOverlay` and
// tilts with the head. The eyeholes sit exactly over the kit eyes, so the wearer's real eyes (and a
// ring of real skin) read through them: his eyes carry the acting. The bushy unibrow is rubber that
// stretches with the wearer's brows (pass his expression's `brows`), and the mouth hole shows his
// real mouth under two big buck teeth. Ugly on purpose: heavy brow, wild hair, potato nose, underbite.
// Held in a hand instead of worn: pass `empty` (dark holes) and wrap in a transform.
import React from "react";
import type { Pt } from "../sketch/kit";

const INK = "#1B1B1E";
export const RUBBER = "#B98A5C";
const RUBBER_SHADE = "#9C6E44";
const HAIR = "#5E3C1F";
const LIP = "#9E5A44";

/** Eyehole centres and radii in kit head space (back eye, front eye). Shared with PlainMask. */
export const MASK_HOLES = {
  back: { cx: -3.5, cy: -11, rx: 29, ry: 36 },
  front: { cx: 74.3, cy: -11, rx: 31, ry: 38 },
} as const;

const hole = (h: { cx: number; cy: number; rx: number; ry: number }) =>
  `M ${h.cx - h.rx} ${h.cy} a ${h.rx} ${h.ry} 0 1 0 ${2 * h.rx} 0 a ${h.rx} ${h.ry} 0 1 0 ${-2 * h.rx} 0 Z`;

const MOUTH_HOLE = { cx: 50, cy: 68, rx: 38, ry: 31 };

const inked = (fill: string, w = 5) => ({ fill, stroke: INK, strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
const line = (w: number, color = INK) => ({ fill: "none", stroke: color, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

// face outline: bigger than the head, jutting jaw (underbite), lumpy brow shelf
const FACE =
  "M -124 34 C -136 -58 -82 -128 0 -128 C 72 -128 120 -94 126 -50 Q 140 -30 124 -10 L 128 22 C 136 62 138 98 114 122 Q 62 138 0 126 Q -72 120 -110 96 Q -128 68 -124 34 Z";

// wild mane: jagged tufts over the top and down the back, breaking the head outline
const MANE =
  "M -138 70 L -150 30 L -168 18 L -148 -4 L -170 -34 L -142 -44 L -156 -84 L -120 -84 L -118 -126 L -86 -108 L -70 -152 L -44 -118 L -14 -162 L 4 -122 L 40 -156 L 46 -116 L 84 -140 L 78 -102 L 116 -110 L 100 -76 L 124 -66 L 92 -62 Q 30 -98 -40 -92 Q -100 -84 -112 -20 Q -118 30 -110 70 Z";

/** Unibrow halves follow the wearer's brow raise ([inner, outer] in eye heights, kit convention). */
const browPath = (brows: [Pt, Pt]) => {
  const k = 27; // EYE_RY in kit
  const [b, f] = brows;
  const bottom: Pt[] = [[-46, -48 - b[1] * k], [36, -54 - b[0] * k], [40, -54 - f[0] * k], [120, -46 - f[1] * k]];
  // shaggy top edge: sample the bottom polyline, lift by the thickness, alternate tufts
  const T = 30;
  const top: Pt[] = [];
  const N = 14;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const seg = t < 0.48 ? 0 : t < 0.52 ? 1 : 2;
    const [p0, p1] = [bottom[seg], bottom[seg + 1]];
    const lt = seg === 0 ? t / 0.48 : seg === 1 ? (t - 0.48) / 0.04 : (t - 0.52) / 0.48;
    const x = p0[0] + (p1[0] - p0[0]) * lt;
    const y = p0[1] + (p1[1] - p0[1]) * lt;
    const tuft = i % 2 === 0 ? 12 : 0;
    top.push([x + (i % 2 === 0 ? 4 : 0), y - T - tuft]);
  }
  const d = [`M ${bottom[0][0] - 6} ${bottom[0][1] + 4}`, ...bottom.slice(1).map((p) => `L ${p[0]} ${p[1]}`), `L ${bottom[3][0] + 8} ${bottom[3][1] - 8}`];
  for (let i = top.length - 1; i >= 0; i--) d.push(`L ${top[i][0].toFixed(1)} ${top[i][1].toFixed(1)}`);
  return d.join(" ") + " Z";
};

export type CavemanMaskProps = {
  /** The wearer's brows ([back, front] each [inner, outer]); the rubber brow stretches with them. */
  brows?: [Pt, Pt];
  /** Draw dark empty holes (mask held in a hand, nobody inside). */
  empty?: boolean;
  /** Hide the mouth hole (mask closed over the mouth). */
  noMouthHole?: boolean;
};

export const CavemanMask: React.FC<CavemanMaskProps> = ({ brows = [[0, 0], [0, 0]], empty, noMouthHole }) => {
  const H = MASK_HOLES;
  const M = MOUTH_HOLE;
  const holes = hole(H.back) + " " + hole(H.front) + (noMouthHole ? "" : " " + hole(M));
  return (
    <g>
      {empty ? (
        <g fill="#3A2416">
          <ellipse cx={H.back.cx} cy={H.back.cy} rx={H.back.rx} ry={H.back.ry} />
          <ellipse cx={H.front.cx} cy={H.front.cy} rx={H.front.rx} ry={H.front.ry} />
          {noMouthHole ? null : <ellipse cx={M.cx} cy={M.cy} rx={M.rx} ry={M.ry} />}
        </g>
      ) : null}
      <path d={MANE} {...inked(HAIR)} />
      {/* the rubber face, holes cut through */}
      <path d={FACE + " " + holes} fillRule="evenodd" {...inked(RUBBER)} />
      {/* shading: cheek hollows and the jowl */}
      <path d="M 92 50 Q 112 70 106 100" {...line(4, RUBBER_SHADE)} />
      <path d="M -60 70 Q -40 96 -6 104" {...line(4, RUBBER_SHADE)} />
      {/* thick rubber rims round the eyeholes */}
      <ellipse cx={H.back.cx} cy={H.back.cy} rx={H.back.rx} ry={H.back.ry} {...line(7, RUBBER_SHADE)} />
      <ellipse cx={H.front.cx} cy={H.front.cy} rx={H.front.rx} ry={H.front.ry} {...line(7, RUBBER_SHADE)} />
      <ellipse cx={H.back.cx} cy={H.back.cy} rx={H.back.rx + 3.5} ry={H.back.ry + 3.5} {...line(3.5)} />
      <ellipse cx={H.front.cx} cy={H.front.cy} rx={H.front.rx + 3.5} ry={H.front.ry + 3.5} {...line(3.5)} />
      {/* fat lips round the mouth hole, big buck teeth, two little underbite fangs */}
      {noMouthHole ? (
        <path d={`M ${M.cx - 36} ${M.cy} Q ${M.cx} ${M.cy + 14} ${M.cx + 36} ${M.cy - 4}`} {...line(7, LIP)} />
      ) : (
        <g>
          <ellipse cx={M.cx} cy={M.cy} rx={M.rx + 2} ry={M.ry + 2} {...line(10, LIP)} />
          <ellipse cx={M.cx} cy={M.cy} rx={M.rx + 7} ry={M.ry + 7} {...line(3.5)} />
          <ellipse cx={M.cx} cy={M.cy} rx={M.rx - 3} ry={M.ry - 3} {...line(3)} />
        </g>
      )}
      <path d={`M ${M.cx - 20} ${M.cy - M.ry + 2} L ${M.cx - 20} ${M.cy - M.ry + 26} Q ${M.cx - 11} ${M.cy - M.ry + 32} ${M.cx - 2} ${M.cy - M.ry + 26} L ${M.cx - 2} ${M.cy - M.ry + 2} Z`} {...inked("#FFF8E6", 4)} />
      <path d={`M ${M.cx + 1} ${M.cy - M.ry + 2} L ${M.cx + 1} ${M.cy - M.ry + 24} Q ${M.cx + 10} ${M.cy - M.ry + 30} ${M.cx + 19} ${M.cy - M.ry + 24} L ${M.cx + 19} ${M.cy - M.ry + 2} Z`} {...inked("#FFF8E6", 4)} />
      <path d={`M ${M.cx - 34} ${M.cy + M.ry + 4} L ${M.cx - 28} ${M.cy + M.ry - 14} L ${M.cx - 22} ${M.cy + M.ry + 2} Z`} {...inked("#FFF8E6", 3.5)} />
      <path d={`M ${M.cx + 24} ${M.cy + M.ry + 2} L ${M.cx + 31} ${M.cy + M.ry - 15} L ${M.cx + 37} ${M.cy + M.ry + 3} Z`} {...inked("#FFF8E6", 3.5)} />
      {/* potato nose sticking out past the face line */}
      <path d="M 96 -6 C 112 -14 150 -6 152 22 C 154 44 128 50 108 44 C 92 40 86 22 96 -6 Z" {...inked(RUBBER)} />
      <ellipse cx={128} cy={34} rx={8} ry={5} fill={INK} transform="rotate(-12 128 34)" />
      <path d="M 106 6 q 10 -6 20 -2" {...line(4, "#D9AE82")} />
      {/* the bushy unibrow (block brows, house style) */}
      <path d={browPath(brows)} {...inked(HAIR, 4.5)} />
      {/* forehead wrinkles and stubble */}
      <path d="M -20 -96 q 30 -10 60 0 M -6 -82 q 22 -6 44 0" {...line(3.5, RUBBER_SHADE)} />
      {[[-40, 104], [-22, 112], [-4, 116], [80, 112], [96, 104], [-56, 92], [12, 120], [100, 92]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.6} fill={RUBBER_SHADE} />
      ))}
      {/* the rolled rubber edge under the chin: it is a mask */}
      <path d="M -112 98 Q -94 112 -76 106 Q -58 120 -36 114 Q -16 128 6 122 Q 30 134 54 126 Q 80 134 102 122 Q 112 120 116 116" {...line(5)} />
      <path d="M -100 106 Q -60 124 0 128 Q 60 136 108 124" {...line(4, "#D6AB7E")} />
    </g>
  );
};
