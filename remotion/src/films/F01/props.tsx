// Film F01 props. Hand props are drawn with the grip at (0, 0) in rig units (Person draws them at the
// hand, un-mirrored). Scene props take scene coordinates. Cast-style ink (5 px) so props read with
// the characters, not the soft background.
import React from "react";
import { INK, inked } from "../../sketch/kit";
import { MonaLisa } from "../../sets/f01/Paintings";

const st = (w: number, c = INK) => ({ fill: "none", stroke: c, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });
const R = (a = 0, children: React.ReactNode) => <g transform={`rotate(${a})`}>{children}</g>;

export const Screwdriver: React.FC<{ a?: number }> = ({ a = 0 }) => R(a, <g><path d="M 0 0 L 110 0" {...st(10)} /><path d="M 0 0 L 110 0" {...st(5, "#B9BFC6")} /><rect x={-60} y={-14} width={70} height={28} rx={10} {...inked("#C8463A", 4)} /></g>);

export const BrassHandle: React.FC<{ a?: number; face?: boolean }> = ({ a = 0, face }) => R(a,
  <g>
    <path d="M 0 0 L 50 0" {...st(12)} /><path d="M 0 0 L 50 0" {...st(6, "#9A8A6A")} />
    <circle cx={64} cy={0} r={34} {...inked("#E0B850", 4.5)} />
    <circle cx={54} cy={-10} r={9} fill="#FFF3C0" />
    {face ? (
      // his own sweating face reflected in the brass
      <g transform="translate(66 4)">
        <circle cx={-8} cy={-6} r={6} fill="#FFFFFF" stroke={INK} strokeWidth={2} /><circle cx={8} cy={-6} r={6} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
        <circle cx={-7} cy={-5} r={2.6} fill={INK} /><circle cx={9} cy={-5} r={2.6} fill={INK} />
        <path d="M -12 10 Q 0 4 12 10" {...st(2.5)} /><path d="M -10 6 Q -18 2 -20 -4 M 10 6 Q 18 2 20 -4" {...st(2.5, "#3A2A20")} />
        <path d="M 18 -20 C 22 -14 24 -10 18 -6 C 12 -10 14 -14 18 -20 Z" fill="#9AD4EA" stroke={INK} strokeWidth={1.5} />
      </g>
    ) : null}
  </g>,
);

/** The flat bundle: the panel wrapped in a white smock. `peek` = the cloth slipped: her eyes show. */
export const Bundle: React.FC<{ w?: number; h?: number; a?: number; peek?: boolean; look?: [number, number]; color?: string }> = ({ w = 200, h = 290, a = 0, peek, look = [1, 0], color = "#F1EDE3" }) =>
  R(a,
    <g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} {...inked(color)} />
      {peek ? (
        <g>
          <clipPath id="bpeek"><rect x={-w / 2 + 6} y={-h / 2 + 40} width={w - 12} height={70} /></clipPath>
          <g clipPath="url(#bpeek)"><MonaLisa cx={0} cy={-h / 2 + 40 + 112} w={w * 1.6} frame="none" look={look} /></g>
          <path d={`M ${-w / 2} ${-h / 2 + 40} Q 0 ${-h / 2 + 30} ${w / 2} ${-h / 2 + 40}`} {...st(4)} />
          <path d={`M ${-w / 2} ${-h / 2 + 110} Q 0 ${-h / 2 + 124} ${w / 2} ${-h / 2 + 106}`} {...inked(color, 4)} />
          <rect x={-w / 2} y={-h / 2 + 110} width={w} height={h - 110} rx={12} {...inked(color)} />
        </g>
      ) : null}
      <path d={`M ${-w / 2 + 10} ${h * 0.12} Q 0 ${h * 0.2} ${w / 2 - 10} ${h * 0.08}`} {...st(3.5, "#C9C2B2")} />
      <path d={`M ${-w * 0.2} ${h / 2 - 6} L ${-w * 0.1} ${h / 2 + 40} L ${w * 0.05} ${h / 2 - 4}`} {...inked(color, 4)} />
    </g>,
  );

export const Toolbag: React.FC = () => (
  <g transform="translate(0 30)">
    <path d="M -40 -10 Q 0 -60 40 -10" {...st(10)} /><path d="M -40 -10 Q 0 -60 40 -10" {...st(5, "#6E4A30")} />
    <path d="M -110 0 L 110 0 L 96 130 L -96 130 Z" {...inked("#7A5236")} />
    <path d="M -110 0 L 110 0" {...st(5, "#5A3A26")} />
    <path d="M 60 -6 L 80 -60 M 20 -4 L 10 -50" {...st(8, "#9AA0A8")} />
  </g>
);

export const Pliers: React.FC<{ a?: number }> = ({ a = 0 }) => R(a,
  <g><path d="M -10 -8 L 70 -20 M -10 8 L 70 20" {...st(10)} /><path d="M -10 -8 L 70 -20 M -10 8 L 70 20" {...st(5, "#C8463A")} /><path d="M 70 -20 L 120 -4 M 70 20 L 120 4" {...st(9, "#8A9098")} /></g>,
);
export const Key: React.FC<{ a?: number }> = ({ a = 0 }) => R(a,
  <g><circle cx={20} cy={0} r={18} {...inked("#D9B45A", 4)} /><circle cx={20} cy={0} r={7} fill="#FFFFFF" /><path d="M 38 0 L 110 0 M 96 0 L 96 18 M 108 0 L 108 14" {...st(8, "#B9973E")} /></g>,
);

export const WineGlass: React.FC<{ fizz?: boolean; a?: number }> = ({ fizz, a = 0 }) => R(a,
  <g transform="translate(0 -40)">
    <path d="M -34 -60 L 34 -60 Q 34 0 0 6 Q -34 0 -34 -60 Z" {...inked("#E9F2F4", 4)} />
    <path d="M -30 -36 L 30 -36 Q 28 0 0 4 Q -28 0 -30 -36 Z" fill="#8E2A3A" />
    <path d="M 0 6 L 0 50 M -24 50 L 24 50" {...st(6)} />
    {fizz ? (
      <g>
        {[[-14, -50, 6], [10, -46, 5], [0, -70, 7], [-20, -90, 5], [16, -96, 8], [-4, -122, 6], [20, -140, 5], [-16, -150, 7]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#F4F1EA" stroke={INK} strokeWidth={2.5} />)}
        <path d="M -50 -110 l -20 -10 M 50 -120 l 20 -10 M -46 -150 l -18 -16 M 46 -158 l 16 -18" {...st(4)} />
      </g>
    ) : null}
  </g>,
);

export const Postcards: React.FC<{ a?: number }> = ({ a = 0 }) => R(a,
  <g transform="translate(20 -50)">
    {[-16, -4, 8].map((r, i) => (
      <g key={i} transform={`rotate(${r})`}>
        <rect x={-50} y={-70} width={100} height={130} {...inked("#F3EAD3", 3.5)} />
        <rect x={-38} y={-58} width={76} height={80} fill={["#9AA58A", "#C9A86A", "#8E9CA8"][i]} />
      </g>
    ))}
  </g>,
);

export const GlassPane: React.FC<{ a?: number; reflect?: React.ReactNode }> = ({ a = 0, reflect }) => R(a,
  <g>
    <rect x={-20} y={-280} width={300} height={360} rx={6} fill="#DDEEF2" stroke="#7E9AA2" strokeWidth={5} opacity={0.9} />
    {reflect}
    <path d="M 20 -250 L 100 -250 M 30 -226 L 70 -226" {...st(8, "#FFFFFF")} opacity={0.8} />
  </g>,
);

export const Pen: React.FC<{ a?: number; flourish?: boolean }> = ({ a = 0 }) => R(a,
  <g><path d="M 0 0 L -14 -110" {...st(12)} /><path d="M 0 0 L -14 -110" {...st(6, "#2E3A55")} /><path d="M 0 0 L 4 22" {...st(5, "#C9A04A")} /><path d="M -14 -110 Q -40 -170 -6 -200 Q 6 -150 -10 -110 Z" {...inked("#F4F1EA", 3)} /></g>,
);

export const Letter: React.FC<{ a?: number; text?: string; w?: number }> = ({ a = 0, text, w = 180 }) => R(a,
  <g transform="translate(10 -60)">
    <rect x={-w / 2} y={-w * 0.6} width={w} height={w * 1.2} {...inked("#F6F0DE", 4)} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${-w / 2 + 16} ${-w * 0.45 + i * 26} L ${w / 2 - 20 - (i % 2) * 30} ${-w * 0.45 + i * 26}`} {...st(4, "#8A8070")} />)}
    {text ? <text x={0} y={w * 0.48} textAnchor="middle" fontFamily="serif" fontStyle="italic" fontWeight={700} fontSize={26} fill="#2E3A55">{text}</text> : null}
  </g>,
);

export const Spoon: React.FC<{ a?: number; soup?: boolean }> = ({ a = 0, soup }) => R(a,
  <g><path d="M 0 0 L 90 -10" {...st(9)} /><path d="M 0 0 L 90 -10" {...st(4, "#B9BFC6")} /><ellipse cx={110} cy={-12} rx={26} ry={14} {...inked(soup ? "#D9A04A" : "#B9BFC6", 4)} /></g>,
);

export const CoffeePot: React.FC<{ a?: number; pour?: boolean }> = ({ a = 0, pour }) => R(a,
  <g>
    <path d="M 10 -20 Q 50 -30 40 20" {...st(10)} />
    <path d="M -20 -60 L 70 -60 L 80 60 L -30 60 Z" {...inked("#5E7A8A")} transform="translate(30 0)" />
    <path d="M 110 -30 L 160 -60" {...st(12)} /><path d="M 110 -30 L 160 -60" {...st(6, "#5E7A8A")} />
    {pour ? <path d="M 162 -58 Q 176 -20 170 40" {...st(8, "#6B3A1A")} /> : null}
  </g>,
);

export const Cup: React.FC<{ rattle?: boolean }> = ({ rattle }) => (
  <g>
    <ellipse cx={0} cy={10} rx={60} ry={14} {...inked("#F4F1EA", 4)} />
    <path d="M -36 -40 L 36 -40 L 30 6 Q 0 14 -30 6 Z" {...inked("#F4F1EA", 4)} />
    <path d="M 36 -30 q 22 4 16 22 q -4 10 -18 8" {...st(5)} />
    {rattle ? <path d="M -80 -20 l -14 -8 M -84 0 l -16 0 M 80 -20 l 14 -8 M 84 0 l 16 0" {...st(4)} /> : null}
  </g>
);

export const Notebook: React.FC<{ a?: number }> = ({ a = 0 }) => R(a,
  <g transform="translate(10 -50)"><rect x={-50} y={-70} width={100} height={130} {...inked("#F3EAD3", 4)} /><rect x={-50} y={-70} width={100} height={18} fill="#6E4A30" /><path d="M -34 -30 L 34 -30 M -34 -6 L 24 -6 M -34 18 L 30 18" {...st(3.5, "#8A8070")} /></g>,
);

export const Magnifier: React.FC<{ a?: number; r?: number; children?: React.ReactNode }> = ({ a = 0, r = 60, children }) => R(a,
  <g>
    <path d="M 0 0 L 70 -70" {...st(18)} /><path d="M 0 0 L 70 -70" {...st(10, "#6E4A30")} />
    <g transform={`translate(${70 + r * 0.7} ${-70 - r * 0.7})`}>
      <circle r={r} fill="#E6F2F4" opacity={0.9} />
      {children}
      <circle r={r} {...st(10, "#C9A04A")} /><circle r={r} {...st(3)} />
      <path d={`M ${-r * 0.5} ${-r * 0.3} Q ${-r * 0.3} ${-r * 0.6} 0 ${-r * 0.6}`} {...st(6, "#FFFFFF")} />
    </g>
  </g>,
);

export const Tweezers: React.FC<{ a?: number; card?: boolean }> = ({ a = 0, card }) => R(a,
  <g><path d="M 0 -6 L 90 -2 M 0 6 L 90 2" {...st(6, "#8A9098")} />{card ? <g transform="translate(110 0) rotate(10)"><rect x={-30} y={-40} width={60} height={80} {...inked("#F6F0DE", 3)} /><ellipse cx={0} cy={0} rx={16} ry={22} {...st(3, "#3A3A6A")} /><ellipse cx={0} cy={0} rx={8} ry={12} {...st(2.5, "#3A3A6A")} /></g> : null}</g>,
);

export const Newspaper: React.FC<{ a?: number; headline?: string; w?: number }> = ({ a = 0, headline = "LA JOCONDE", w = 300 }) => R(a,
  <g transform={`translate(${w * 0.2} -40)`}>
    <rect x={-w / 2} y={-w * 0.6} width={w} height={w * 0.8} {...inked("#EFE6CC", 4)} />
    <text x={0} y={-w * 0.6 + 40} textAnchor="middle" fontFamily="serif" fontWeight={900} fontSize={w * 0.11} fill="#2A211B">{headline}</text>
    <rect x={-w / 2 + 16} y={-w * 0.6 + 56} width={w * 0.45} height={w * 0.4} fill="#D8CCAE" stroke="#3A2E26" strokeWidth={2} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${w * 0.02} ${-w * 0.6 + 70 + i * 26} L ${w / 2 - 16} ${-w * 0.6 + 70 + i * 26}`} {...st(6, "#A89878")} />)}
  </g>,
);

export const Bouquet: React.FC<{ a?: number }> = ({ a = 0 }) => R(a,
  <g><path d="M 0 0 L 30 -90 M 0 0 L 0 -100 M 0 0 L -26 -90" {...st(5, "#5E7E4A")} />{[[30, -100, "#E9A4AE"], [0, -112, "#F4F1EA"], [-28, -100, "#F2D27A"], [14, -124, "#D9707A"]].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={18} {...inked(c as string, 3)} />)}</g>,
);

export const Hanky: React.FC<{ a?: number }> = ({ a = 0 }) => R(a, <path d="M -20 -10 L 130 -60 L 170 60 Q 100 120 20 80 Q -20 40 -20 -10 Z" {...inked("#F4F1EA", 4)} />);

export const Phone1911: React.FC<{ a?: number }> = ({ a = 0 }) => R(a,
  <g><path d="M -10 0 Q -30 -60 20 -80" {...st(14)} /><path d="M -10 0 Q -30 -60 20 -80" {...st(8, "#2A2622")} /><ellipse cx={30} cy={-84} rx={24} ry={16} {...inked("#2A2622", 4)} /><ellipse cx={-14} cy={8} rx={22} ry={14} {...inked("#2A2622", 4)} /></g>,
);

export const Gavel: React.FC<{ a?: number }> = ({ a = 0 }) => R(a,
  <g><path d="M 0 0 L 0 -110" {...st(14)} /><path d="M 0 0 L 0 -110" {...st(8, "#8A5A36")} /><rect x={-50} y={-150} width={100} height={46} rx={10} {...inked("#8A5A36", 4)} /></g>,
);

export const Clipboard: React.FC<{ a?: number; tally?: boolean }> = ({ a = 0, tally }) => R(a,
  <g transform="translate(20 -60)">
    <rect x={-60} y={-80} width={120} height={160} rx={6} {...inked("#B08A5A", 4)} />
    <rect x={-48} y={-66} width={96} height={136} fill="#F6F0DE" />
    <rect x={-20} y={-90} width={40} height={20} rx={4} {...inked("#9AA0A8", 3)} />
    {tally ? <g>{[0, 1, 2, 3].map((r) => <path key={r} d={`M -36 ${-40 + r * 30} l 0 18 m 10 -18 l 0 18 m 10 -18 l 0 18 m 10 -18 l 0 18 m -46 -4 l 50 -10`} {...st(3)} />)}<text x={20} y={66} fontFamily="serif" fontWeight={900} fontSize={34} fill="#C8323B">??</text></g> : null}
  </g>,
);

export const Duster: React.FC<{ a?: number }> = ({ a = 0 }) => R(a,
  <g><path d="M 0 0 L 100 -20" {...st(10)} /><path d="M 0 0 L 100 -20" {...st(5, "#8A5A36")} /><path d="M 100 -20 Q 150 -80 190 -40 Q 220 -10 190 20 Q 150 40 100 -20 Z" {...inked("#E9C9A8", 4)} /><path d="M 120 -20 L 190 -40 M 120 -16 L 196 0" {...st(3, "#C9A48A")} /></g>,
);

export const Brush: React.FC<{ a?: number; paint?: string }> = ({ a = 0, paint = "#F2E7CF" }) => R(a,
  <g><path d="M 0 0 L 80 0" {...st(12)} /><path d="M 0 0 L 80 0" {...st(6, "#9A6A3A")} /><rect x={80} y={-16} width={30} height={32} {...inked("#B9BFC6", 3.5)} /><path d="M 110 -16 L 150 -12 L 150 12 L 110 16 Z" {...inked(paint, 3.5)} /></g>,
);

export const Thumb: React.FC<{ a?: number }> = ({ a = 0 }) => R(a, <g><path d="M 0 -10 L -6 -56" {...st(26)} /><path d="M 0 -10 L -6 -56" {...st(16, "#EDBB98")} /></g>);
/** A fist with the thumb stuck out (thumb points up at a = 0; negative a tips it back). */
export const ThumbFist: React.FC<{ a?: number; skin?: string }> = ({ a = 0, skin = "#EDBB98" }) => R(a, <g>
  <path d="M -14 -14 L -18 -50" {...st(28)} /><path d="M -14 -14 L -18 -50" {...st(18, skin)} />
  <ellipse cx={-18} cy={-48} rx={6} ry={5} fill="#F7DCC8" />
  <rect x={-26} y={-24} width={52} height={50} rx={16} {...inked(skin, 4)} />
  <path d="M 6 -10 L 26 -10 M 6 4 L 26 4 M 6 17 L 24 17" {...st(3)} />
</g>);
/** An open hand, fingers up, for a wave. */
export const Palm: React.FC<{ a?: number; skin?: string }> = ({ a = 0, skin = "#EDBB98" }) => R(a, <g>
  {[-18, -6, 6, 18].map((x, i) => <g key={x}><path d={`M ${x * 0.7} -10 L ${x} ${-54 + Math.abs(i - 1.5) * 6}`} {...st(16)} /><path d={`M ${x * 0.7} -10 L ${x} ${-54 + Math.abs(i - 1.5) * 6}`} {...st(8, skin)} /></g>)}
  <path d="M -22 4 L -40 -20" {...st(16)} /><path d="M -22 4 L -40 -20" {...st(8, skin)} />
  <ellipse cx={0} cy={0} rx={26} ry={24} {...inked(skin, 4)} />
</g>);
export const Finger: React.FC<{ a?: number; skin?: string }> = ({ a = 0, skin = "#EDBB98" }) => R(a, <g><path d="M 10 0 L 56 0" {...st(22)} /><path d="M 10 0 L 56 0" {...st(12, skin)} /></g>);

export const Paintbucket: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = "#F2E7CF" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -50 -100 L 50 -100 L 42 0 L -42 0 Z" {...inked("#9AA0A8", 4)} />
    <ellipse cx={0} cy={-100} rx={50} ry={12} {...inked(color, 4)} />
    <path d="M -50 -96 Q 0 -150 50 -96" {...st(4)} />
  </g>
);

export const Suitcase: React.FC<{ x: number; y: number; s?: number; a?: number; color?: string }> = ({ x, y, s = 1, a = 0, color = "#7A5236" }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path d="M -30 -110 Q 0 -140 30 -110" {...st(10)} />
    <rect x={-150} y={-110} width={300} height={200} rx={16} {...inked(color)} />
    <path d="M -150 -40 L 150 -40" {...st(4, "#5A3A26")} />
    {[-110, 110].map((cx) => <rect key={cx} x={cx - 14} y={-114} width={28} height={30} rx={4} {...inked("#C9A04A", 3)} />)}
  </g>
);

/** The white wooden case with the false bottom (row 45), open or shut. */
export const WhiteCase: React.FC<{ x: number; y: number; s?: number; open?: boolean; bottomUp?: boolean }> = ({ x, y, s = 1, open, bottomUp }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {open ? <path d="M -260 -150 L 260 -150 L 230 -330 L -230 -330 Z" {...inked("#F1EDE3")} /> : null}
    <rect x={-260} y={-150} width={520} height={150} rx={6} {...inked("#F1EDE3")} />
    <path d="M -260 -100 L 260 -100" {...st(3, "#C9C2B2")} />
    {[-200, 200].map((cx) => <rect key={cx} x={cx - 18} y={-160} width={36} height={22} rx={3} {...inked("#9AA0A8", 3)} />)}
    {open && !bottomUp ? <rect x={-236} y={-150} width={472} height={24} fill="#3A332E" opacity={0.5} /> : null}
    {bottomUp ? (
      <g>
        <rect x={-236} y={-150} width={472} height={60} fill="#3A2A22" />
        <path d="M -236 -150 L -236 -330 L 236 -330 L 236 -150" {...inked("#E8E2D2", 4)} transform="translate(0 -10) skewX(-6)" />
      </g>
    ) : null}
  </g>
);

export const Mandolin: React.FC<{ x: number; y: number; s?: number; a?: number }> = ({ x, y, s = 1, a = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path d="M 0 -40 L 0 -220" {...st(26)} /><path d="M 0 -40 L 0 -220" {...st(16, "#6E4A30")} />
    <path d="M -24 -240 L 24 -240 L 20 -200 L -20 -200 Z" {...inked("#5A3A26", 4)} />
    <ellipse cx={0} cy={40} rx={90} ry={110} {...inked("#B8783A")} />
    <circle cx={0} cy={10} r={22} fill="#2A1A10" />
    <path d="M -8 -200 L -8 110 M 0 -200 L 0 110 M 8 -200 L 8 110" {...st(2, "#F4F1EA")} />
    <path d="M -30 110 L 30 110" {...st(8, "#3A2A20")} />
  </g>
);

export const Twang: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...st(5)}>
    <path d="M -130 -20 q 10 -20 20 0 t 20 0 t 20 0" /><path d="M 90 -40 q 10 -20 20 0 t 20 0 t 20 0" /><path d="M -120 60 l -30 10 M 120 50 l 30 10" />
  </g>
);

export const Cuffs: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={-34} cy={0} r={26} {...st(14)} /><circle cx={-34} cy={0} r={26} {...st(7, "#B9BFC6")} />
    <circle cx={34} cy={0} r={26} {...st(14)} /><circle cx={34} cy={0} r={26} {...st(7, "#B9BFC6")} />
    <path d="M -8 0 L 8 0" {...st(8, "#8A9098")} />
  </g>
);

export const Candle1911: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={50} ry={12} {...inked("#C9A04A", 4)} />
    <rect x={-16} y={-120} width={32} height={120} {...inked("#F6E9D2", 4)} />
    <path d="M 0 -170 C 14 -150 16 -136 0 -126 C -16 -136 -14 -150 0 -170 Z" {...inked("#FFB547", 3.5)} />
    <path d="M 0 -156 C 6 -146 6 -140 0 -134 C -6 -140 -6 -146 0 -156 Z" fill="#FFF3B0" />
  </g>
);

export const SoupBowl: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -80 -40 Q -70 20 0 24 Q 70 20 80 -40 Z" {...inked("#F4F1EA")} />
    <ellipse cx={0} cy={-40} rx={80} ry={16} {...inked("#D9A04A", 4)} />
    <path d="M -20 -70 q -10 -16 0 -30 M 16 -66 q -10 -16 0 -30" {...st(4, "#B8AFA3")} />
  </g>
);

export const Lire: React.FC<{ x: number; y: number; s?: number; a?: number }> = ({ x, y, s = 1, a = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path d="M -10 0 L 120 0" {...st(4)} />
    <path d="M 120 -40 L 330 -40 L 330 40 L 120 40 L 96 0 Z" {...inked("#F3EAD3", 4)} />
    <circle cx={116} cy={0} r={8} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
    <text x={226} y={14} textAnchor="middle" fontFamily="serif" fontWeight={900} fontSize={36} fill="#2A211B">500.000 L.</text>
  </g>
);
