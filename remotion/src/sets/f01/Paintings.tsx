// Film F01 paintings, drawn by us as simple cartoon versions (no photos, no copies of the real paint
// surface): the Mona Lisa (eyes can glance), Raphael's Castiglione (deeply uncomfortable), Francis I,
// plus anonymous background canvases (simple shapes, no other real paintings) and the four iron hooks.
import React from "react";

const INK = "#2A211B";
const ln = (w: number, c = INK) => ({ fill: "none", stroke: c, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });
const ink = (fill: string, w = 1.6) => ({ fill, stroke: INK, strokeWidth: w, strokeLinejoin: "round" as const });

export type FrameKind = "none" | "wood" | "gilt" | "box";

/** Picture frame around a w x h canvas at (0,0) top-left. `box` = the 1911 glass box with its brace. */
export const Frame: React.FC<{ w: number; h: number; kind: FrameKind; children: React.ReactNode }> = ({ w, h, kind, children }) => {
  if (kind === "none") return <g>{children}<rect width={w} height={h} {...ink("none", Math.max(2, w * 0.012))} /></g>;
  const b = kind === "wood" ? w * 0.09 : w * 0.13;
  const col = kind === "wood" ? "#6E4A2E" : "#C9A04A";
  const col2 = kind === "wood" ? "#57391F" : "#A97F2E";
  const lw = Math.max(2.5, w * 0.012);
  return (
    <g>
      {kind === "box" ? <rect x={-b - w * 0.08} y={-b - w * 0.08} width={w + 2 * b + w * 0.16} height={h + 2 * b + w * 0.16} rx={4} fill="#DDE8EA" stroke="#7E8C90" strokeWidth={lw} opacity={0.95} /> : null}
      <rect x={-b} y={-b} width={w + 2 * b} height={h + 2 * b} {...ink(col, lw)} />
      <rect x={-b * 0.45} y={-b * 0.45} width={w + b * 0.9} height={h + b * 0.9} {...ink(col2, lw * 0.7)} />
      {children}
      <rect width={w} height={h} {...ink("none", lw * 0.8)} />
      {kind === "box" ? (
        <g>
          <path d={`M ${-b - w * 0.05} ${-b - w * 0.02} L ${-b + w * 0.25} ${-b - w * 0.02}`} {...ln(lw * 1.6, "#FFFFFF")} opacity={0.7} />
          <path d={`M ${w + b + w * 0.04} ${h * 0.2} L ${w + b + w * 0.04} ${h * 0.55}`} {...ln(lw * 1.4, "#FFFFFF")} opacity={0.6} />
        </g>
      ) : null}
    </g>
  );
};

/** The Mona Lisa, our cartoon version. Centre (cx, cy), canvas width w (height = 1.45 w).
 *  look: pupils -1..1 (x + = her left, towards the viewer's right). smile 0..1. */
export const MonaLisa: React.FC<{ cx: number; cy: number; w: number; frame?: FrameKind; look?: [number, number]; smile?: number; rot?: number; sepia?: boolean; lids?: number }> = ({ cx, cy, w, frame = "wood", look = [0.35, 0], smile = 0.6, rot = 0, sepia, lids = 0.25 }) => {
  const k = w / 100;
  const h = 145;
  const ex = look[0] * 1.6;
  const ey = look[1] * 1.0;
  const body = (
    <g transform={`scale(${k})`}>
      <clipPath id={`ml${Math.round(cx)}${Math.round(cy)}${Math.round(w)}`}><rect width={100} height={h} /></clipPath>
      <g clipPath={`url(#ml${Math.round(cx)}${Math.round(cy)}${Math.round(w)})`}>
        <rect width={100} height={h} fill="#8E9D84" />
        <rect y={0} width={100} height={30} fill="#A6B39A" />
        <path d="M 0 60 Q 15 48 22 58 L 22 90 L 0 90 Z" fill="#7C8A67" />
        <path d="M 100 52 Q 84 44 78 56 L 78 90 L 100 90 Z" fill="#7C8A67" />
        <path d="M 4 72 Q 12 66 18 74 Q 10 80 6 86" {...ln(1.6, "#C9A86A")} />
        <path d="M 96 66 Q 88 62 84 70" {...ln(1.6, "#5E7E86")} />
        {/* hair, behind */}
        <path d="M 32 34 Q 30 12 50 12 Q 70 12 68 34 L 72 70 Q 66 74 62 66 L 38 66 Q 34 74 28 70 Z" {...ink("#3A291D")} />
        {/* dress + shoulders */}
        <path d="M 14 145 Q 12 86 30 72 Q 40 66 50 70 Q 60 66 70 72 Q 88 86 86 145 Z" {...ink("#3F3A26")} />
        <path d="M 36 70 Q 50 84 64 70 Q 60 66 50 68 Q 40 66 36 70 Z" {...ink("#E2BE88", 1.2)} />
        <path d="M 36 71 Q 50 86 64 71" {...ln(1.4, "#2A211B")} />
        {/* sleeves (ochre) and folded hands */}
        <path d="M 16 118 Q 30 104 56 112 L 54 126 Q 30 124 18 134 Z" {...ink("#9A6E34")} />
        <path d="M 84 116 Q 70 106 52 114 L 54 126 Q 72 122 84 130 Z" {...ink("#8A6230")} />
        <ellipse cx={58} cy={118} rx={10} ry={6} {...ink("#E2BE88", 1.2)} />
        <ellipse cx={46} cy={121} rx={9} ry={5.5} {...ink("#E2BE88", 1.2)} />
        {/* neck + face */}
        <path d="M 44 54 L 44 68 Q 50 72 56 68 L 56 54 Z" {...ink("#DDB781", 1.2)} />
        <ellipse cx={50} cy={42} rx={14} ry={18} {...ink("#E6C38E")} />
        {/* centre-parted hair over the forehead + thin veil */}
        <path d="M 36 40 Q 36 22 50 22 Q 64 22 64 40 Q 60 28 50 27 Q 40 28 36 40 Z" fill="#3A291D" />
        <path d="M 34 26 Q 50 16 66 26" {...ln(0.8, "#1E1610")} opacity={0.6} />
        {/* eyes */}
        {[44, 56].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy={40} rx={3.6} ry={2.3} fill="#F7EEDC" />
            <circle cx={x + ex} cy={40.2 + ey} r={1.5} fill="#2A1A10" />
            <path d={`M ${x - 3.8} ${40 - 2.3 + lids * 2} Q ${x} ${37.4 + lids * 2.2} ${x + 3.8} ${40 - 2.3 + lids * 2}`} {...ln(0.9, "#5A3E28")} />
            <path d={`M ${x - 3.8} 40 Q ${x} 37.3 ${x + 3.8} 40 Q ${x} 42.8 ${x - 3.8} 40 Z`} {...ln(0.7, "#5A3E28")} />
          </g>
        ))}
        <path d="M 50 43 Q 51.5 47 49.6 48" {...ln(0.8, "#B48A5A")} />
        <path d={`M 45.5 51.5 Q 50 ${52.4 + smile * 1.2} 54.5 ${51.5 - smile * 1.4}`} {...ln(1.1, "#7A4A30")} />
      </g>
      <rect width={100} height={h} fill="#C9A86A" opacity={sepia ? 0.35 : 0.06} />
    </g>
  );
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rot}) translate(${-w / 2} ${(-h * k) / 2})`}>
      <Frame w={w} h={h * k} kind={frame}>{body}</Frame>
    </g>
  );
};

/** Raphael's Baldassare Castiglione, our cartoon: bearded man in a black beret, looking deeply
 *  uncomfortable, like an understudy who knows nobody bought tickets for him. */
export const Castiglione: React.FC<{ cx: number; cy: number; w: number; frame?: FrameKind; rot?: number; panic?: number }> = ({ cx, cy, w, frame = "gilt", rot = 0, panic = 0.5 }) => {
  const k = w / 100;
  const h = 122;
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rot}) translate(${-w / 2} ${(-h * k) / 2})`}>
      <Frame w={w} h={h * k} kind={frame}>
        <g transform={`scale(${k})`}>
          <rect width={100} height={h} fill="#7E7466" />
          <path d="M 6 122 Q 6 76 30 68 Q 50 62 70 68 Q 94 76 94 122 Z" {...ink("#3C3B3E")} />
          <path d="M 22 122 Q 26 86 40 78 L 60 78 Q 74 86 78 122 Z" fill="#59575A" />
          <path d="M 40 74 Q 50 82 60 74 L 56 96 L 44 96 Z" fill="#F1EADB" stroke={INK} strokeWidth={1} />
          <ellipse cx={50} cy={46} rx={15} ry={18} {...ink("#E4BE98")} />
          <path d="M 35 46 Q 34 70 50 72 Q 66 70 65 46 Q 62 58 50 60 Q 38 58 35 46 Z" {...ink("#5A4434", 1.2)} />
          <path d="M 30 30 Q 28 16 50 14 Q 72 16 72 30 Q 50 36 30 30 Z" {...ink("#1F1D20")} />
          <path d="M 28 30 Q 50 40 74 30 Q 76 36 70 38 Q 50 42 30 38 Q 24 36 28 30 Z" {...ink("#2A282C", 1.2)} />
          {/* worried brows, eyes darting sideways */}
          <path d={`M 39 ${38 - panic * 2} L 46 ${40 - panic * 3}`} {...ln(1.4, "#3A2A20")} />
          <path d={`M 54 ${40 - panic * 3} L 61 ${38 - panic * 2}`} {...ln(1.4, "#3A2A20")} />
          {[43, 57].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy={44} rx={3.6} ry={2.8} fill="#F7EEDC" stroke="#5A3E28" strokeWidth={0.7} />
              <circle cx={x + 2.2} cy={44.4} r={1.5} fill="#3A5A7A" />
            </g>
          ))}
          <path d="M 45 56 q 2.5 -1.6 5 0 t 5 0" {...ln(1.1, "#7A4A30")} />
          <path transform="translate(68 36) scale(0.22)" d="M 0 -26 C 12 -8 17 6 0 18 C -17 6 -12 -8 0 -26 Z" fill="#BFE0EA" stroke={INK} strokeWidth={4} />
          <path d="M 14 110 Q 30 100 46 106 L 44 114 Q 28 112 16 118 Z" {...ink("#E4BE98", 1)} />
        </g>
      </Frame>
    </g>
  );
};

/** Francis I, our cartoon: plumed black hat, long nose, beard, puffed gold-striped sleeves. */
export const FrancisI: React.FC<{ cx: number; cy: number; w: number; frame?: FrameKind; rot?: number }> = ({ cx, cy, w, frame = "gilt", rot = 0 }) => {
  const k = w / 100;
  const h = 120;
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rot}) translate(${-w / 2} ${(-h * k) / 2})`}>
      <Frame w={w} h={h * k} kind={frame}>
        <g transform={`scale(${k})`}>
          <rect width={100} height={h} fill="#3E5A78" />
          <path d="M 2 120 Q 0 74 30 66 L 70 66 Q 100 74 98 120 Z" {...ink("#2A2622")} />
          {[10, 20, 30].map((x) => <path key={x} d={`M ${x} 78 L ${x + 4} 120`} {...ln(3, "#D9B45A")} />)}
          {[70, 80, 90].map((x) => <path key={x} d={`M ${x} 78 L ${x - 4} 120`} {...ln(3, "#D9B45A")} />)}
          <path d="M 38 68 L 62 68 L 56 120 L 44 120 Z" fill="#F1EADB" stroke={INK} strokeWidth={1} />
          <ellipse cx={50} cy={44} rx={14} ry={18} {...ink("#E9C29C")} />
          <path d="M 36 48 Q 36 74 50 76 Q 64 74 64 48 Q 60 60 50 62 Q 40 60 36 48 Z" {...ink("#4A3020", 1.2)} />
          <path d="M 50 40 Q 58 52 51 56" {...ln(1.4, "#9A6A48")} />
          {[44, 56].map((x) => <g key={x}><ellipse cx={x} cy={40} rx={3} ry={2} fill="#F7EEDC" /><circle cx={x + 1} cy={40} r={1.3} fill="#2A1A10" /></g>)}
          <path d="M 42 35 L 47 34 M 53 34 L 58 35" {...ln(1.2, "#3A2A20")} />
          <path d="M 26 28 Q 30 14 52 14 Q 76 14 78 28 Q 52 34 26 28 Z" {...ink("#1B1A1E")} />
          <path d="M 60 18 Q 82 4 92 18 Q 80 16 66 26 Z" {...ink("#F4F1EA", 1)} />
          <circle cx={46} cy={24} r={2.4} fill="#D9B45A" />
        </g>
      </Frame>
    </g>
  );
};

/** Anonymous background canvas: simple shapes only. */
export const Canvas: React.FC<{ x: number; y: number; w: number; h: number; kind: "landscape" | "sea" | "still" | "figure" | "dark"; frame?: FrameKind }> = ({ x, y, w, h, kind, frame = "gilt" }) => (
  <g transform={`translate(${x} ${y})`}>
    <Frame w={w} h={h} kind={frame}>
      <g>
        {kind === "landscape" ? (
          <g>
            <rect width={w} height={h} fill="#C9C7A4" />
            <path d={`M 0 ${h * 0.6} Q ${w * 0.3} ${h * 0.42} ${w * 0.6} ${h * 0.58} T ${w} ${h * 0.5} L ${w} ${h} L 0 ${h} Z`} fill="#8E9A6A" />
            <circle cx={w * 0.72} cy={h * 0.3} r={Math.min(w, h) * 0.08} fill="#E9D9A0" />
          </g>
        ) : null}
        {kind === "sea" ? (
          <g>
            <rect width={w} height={h} fill="#A8B8B8" />
            <rect y={h * 0.55} width={w} height={h * 0.45} fill="#6E8A92" />
            <path d={`M ${w * 0.4} ${h * 0.55} L ${w * 0.5} ${h * 0.2} L ${w * 0.6} ${h * 0.55} Z`} fill="#EFE6D2" />
          </g>
        ) : null}
        {kind === "still" ? (
          <g>
            <rect width={w} height={h} fill="#6E5A44" />
            <ellipse cx={w * 0.5} cy={h * 0.72} rx={w * 0.32} ry={h * 0.1} fill="#B9A27E" />
            <circle cx={w * 0.42} cy={h * 0.62} r={w * 0.1} fill="#C46A4A" />
            <circle cx={w * 0.58} cy={h * 0.64} r={w * 0.09} fill="#D9B45A" />
          </g>
        ) : null}
        {kind === "figure" ? (
          <g>
            <rect width={w} height={h} fill="#7E6E5A" />
            <ellipse cx={w * 0.5} cy={h * 0.36} rx={w * 0.14} ry={h * 0.12} fill="#D9B894" />
            <path d={`M ${w * 0.2} ${h} Q ${w * 0.22} ${h * 0.56} ${w * 0.5} ${h * 0.52} Q ${w * 0.78} ${h * 0.56} ${w * 0.8} ${h} Z`} fill="#8E3A32" />
          </g>
        ) : null}
        {kind === "dark" ? (
          <g>
            <rect width={w} height={h} fill="#4E4436" />
            <path d={`M ${w * 0.1} ${h * 0.8} Q ${w * 0.5} ${h * 0.5} ${w * 0.9} ${h * 0.75}`} {...ln(Math.max(2, w * 0.02), "#7A6A50")} />
          </g>
        ) : null}
      </g>
    </Frame>
  </g>
);

/** Four iron hooks (two pairs) where she hung. Centre x, top y, spread = the canvas width. */
export const Hooks: React.FC<{ cx: number; y: number; spread: number; s?: number; pale?: { w: number; h: number } }> = ({ cx, y, spread, s = 1, pale }) => (
  <g>
    {pale ? <rect x={cx - pale.w / 2} y={y + 18 * s} width={pale.w} height={pale.h} fill="#FFFFFF" opacity={0.22} stroke="#6B5A4C" strokeWidth={2} strokeDasharray="10 10" /> : null}
    {[-0.5, -0.32, 0.32, 0.5].map((t) => (
      <g key={t} transform={`translate(${cx + t * spread} ${y}) scale(${s})`}>
        <rect x={-6} y={-6} width={12} height={12} rx={2} fill="#3A3634" />
        <path d="M 0 4 L 0 26 Q 0 38 12 36" fill="none" stroke="#2A2624" strokeWidth={7} strokeLinecap="round" />
      </g>
    ))}
  </g>
);
