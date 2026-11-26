// Act 4 local props and set dressing (Film F01). Pure functions of their props; animation is driven by the shots.
import React from "react";
import { INK, inked } from "../../../../sketch/kit";
import { L, SignText, Veil, newsFont, periodFont } from "../../../../sets/f01/common";
import { Frame, MonaLisa } from "../../../../sets/f01/Paintings";
import { clamp01, lerp, noise, ramp } from "../../../../rigs/moves";
import { SetLook } from "../../anim/look";

export const st = (w: number, c = INK) => ({ fill: "none", stroke: c, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });
export const GREEN = "#3E8A4A";
export const RED = "#C8323B";
export const CREAM = "#F4F1EA";

// ---------- the period name card (rough cut's NameCard) with a strike-through ----------
export const NameCard: React.FC<{ text: string; t: number; strike?: number; y?: number }> = ({ text, t, strike = 0, y = 112 }) => {
  const k = t < 0 ? 0 : lerp(1.5, 1, ramp(t, 0, 7, "pop"));
  if (t < 0) return null;
  const w = text.length * 46 + 120;
  return (
    <g transform={`translate(960 ${y}) scale(${k}) rotate(-2)`} opacity={clamp01(t / 3)}>
      <rect x={-w / 2} y={-62} width={w} height={124} rx={6} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={5} />
      <rect x={-w / 2 + 12} y={-50} width={w - 24} height={100} rx={3} fill="none" stroke="#3A2E26" strokeWidth={2} />
      <text x={0} y={26} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={72} letterSpacing={4} fill="#9A2E2A">{text}</text>
      {strike > 0 ? <path d={`M ${-w / 2 + 40} 14 L ${-w / 2 + 40 + (w - 80) * strike} ${14 - 26 * strike}`} {...st(14, INK)} /> : null}
    </g>
  );
};

// ---------- Italy: one simple street per city, scrolling behind the parade ----------
export type City = "florence" | "rome" | "milan";
const CITY: Record<City, { sky: string; a: string; b: string; ground: string; far: string }> = {
  florence: { sky: "#CFE0E4", a: "#E6C79A", b: "#DDB487", ground: "#C9B390", far: "#D9A07C" },
  rome: { sky: "#F3DFB8", a: "#E3B58C", b: "#EBC59E", ground: "#CDB894", far: "#CDAE86" },
  milan: { sky: "#D5DBE6", a: "#D9D2C6", b: "#CFC6BA", ground: "#B9B2A8", far: "#E6E3DD" },
};
const Landmark: React.FC<{ city: City }> = ({ city }) => {
  const c = CITY[city].far;
  if (city === "florence")
    return (
      <g>
        <path d="M 560 620 L 560 420 Q 620 150 800 130 Q 980 150 1040 420 L 1040 620 Z" fill={c} {...L} />
        <path d="M 800 130 L 800 620 M 680 190 Q 630 320 620 620 M 920 190 Q 970 320 980 620" {...st(4, "#F1E6D2")} />
        <path d="M 770 130 L 770 70 L 800 20 L 830 70 L 830 130 Z" fill="#F1E6D2" {...L} />
        <path d="M 1180 620 L 1180 170 L 1170 170 L 1170 100 L 1290 100 L 1290 170 L 1280 170 L 1280 620 Z" fill="#CFA877" {...L} />
      </g>
    );
  if (city === "rome")
    return (
      <g>
        <path d="M 380 640 L 400 250 Q 960 130 1300 260 L 1420 420 L 1440 640 Z" fill={c} {...L} />
        {[0, 1, 2].map((r) => Array.from({ length: 10 - r }).map((_, i) => (
          <path key={`${r}${i}`} d={`M ${440 + i * 96 + r * 8} ${590 - r * 115} l 0 -40 q 28 -44 56 0 l 0 40 Z`} fill="#A9885F" {...L} />
        )))}
      </g>
    );
  return (
    <g>
      <path d="M 460 640 L 460 400 L 960 170 L 1460 400 L 1460 640 Z" fill={c} {...L} />
      {[460, 585, 710, 835, 960, 1085, 1210, 1335, 1460].map((x, i) => {
        const top = 400 - (230 * (1 - Math.abs(i - 4) / 4));
        return <path key={x} d={`M ${x - 18} 640 L ${x - 18} ${top} L ${x} ${top - 110} L ${x + 18} ${top} L ${x + 18} 640 Z`} fill="#EFECE6" {...L} />;
      })}
      {[620, 960, 1300].map((x) => <path key={x} d={`M ${x - 50} 640 L ${x - 50} 520 Q ${x} 440 ${x + 50} 520 L ${x + 50} 640 Z`} fill="#A9A49C" {...L} />)}
    </g>
  );
};
export const ItalyStreet: React.FC<{ city: City; scroll: number }> = ({ city, scroll }) => {
  const c = CITY[city];
  return (
    <g>
      <rect x={-400} y={-400} width={2720} height={2000} fill={c.sky} />
      <g transform={`translate(${-scroll * 0.15} 0)`}><Landmark city={city} /></g>
      <g transform={`translate(${-scroll * 0.6} 0)`}>
        {[-300, 260, 1500, 2060].map((x, i) => (
          <g key={x}>
            <rect x={x} y={i % 2 ? 250 : 190} width={430} height={720} fill={i % 2 ? c.b : c.a} {...L} />
            <path d={`M ${x - 20} ${i % 2 ? 250 : 190} l 470 0 l -20 -34 l -430 0 Z`} fill="#B5714F" {...L} />
            {[50, 180, 310].map((dx) => <rect key={dx} x={x + dx} y={330} width={70} height={120} rx={4} fill="#7E9A8A" {...L} />)}
          </g>
        ))}
      </g>
      <rect x={-400} y={760} width={2720} height={600} fill={c.ground} {...L} />
      <Veil o={0.2} />
    </g>
  );
};
/** Tricolour bunting across the top of the street. */
export const Bunting: React.FC<{ f: number; scroll: number; y?: number }> = ({ f, scroll, y = 40 }) => (
  <g transform={`translate(${-(scroll * 0.6) % 270} 0)`}>
    <path d={`M -300 ${y} ${Array.from({ length: 10 }).map((_, i) => `Q ${-165 + i * 270} ${y + 70} ${-30 + i * 270} ${y}`).join(" ")}`} {...st(4, "#6B5A4C")} />
    {Array.from({ length: 30 }).map((_, i) => {
      const x = -300 + i * 90;
      const u = (((x + 300) % 270) / 270) * 2 - 1;
      const yy = y + 35 * (1 - u * u);
      return <path key={i} d={`M ${x - 24} ${yy} L ${x + 24} ${yy} L ${x + 5 * Math.sin(f * 0.2 + i)} ${yy + 52} Z`} fill={[GREEN, CREAM, RED][i % 3]} stroke="#6B5A4C" strokeWidth={3} />;
    })}
  </g>
);
export const Confetti: React.FC<{ f: number; n?: number }> = ({ f, n = 26 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const x = (i * 173 + 40 * Math.sin(f * 0.05 + i)) % 1960;
      const y = (i * 97 + f * (4 + (i % 4))) % 900 - 40;
      return <rect key={i} x={x} y={y} width={16} height={10} fill={[GREEN, CREAM, RED, "#F4D27A"][i % 4]} transform={`rotate(${(f * 7 + i * 50) % 360} ${x + 8} ${y + 5})`} />;
    })}
  </g>
);
/** The little paper tricolour on a stick (hand at 0,0). */
export const FlagStick: React.FC<{ a?: number; wave?: number }> = ({ a = 0, wave = 0 }) => (
  <g transform={`rotate(${a})`}>
    <path d="M 0 30 L 0 -150" {...st(9)} />
    <path d="M 0 30 L 0 -150" {...st(4, "#B08A5A")} />
    {[GREEN, CREAM, RED].map((c, i) => <path key={c} d={`M ${4 + i * 40} ${-146 + wave * i} l 40 ${wave} l 0 84 l -40 ${-wave} Z`} fill={c} stroke={INK} strokeWidth={3} />)}
  </g>
);

// ---------- passports ----------
export const Passport: React.FC<{ x: number; y: number; name: string; color: string; t: number; stamp: number; look: [number, number]; lids: number }> = ({ x, y, name, color, t, stamp, look, lids }) => {
  const k = lerp(0.6, 1, ramp(t, 0, 7, "pop"));
  if (t < 0) return null;
  return (
    <g transform={`translate(${x} ${y + 500 * (1 - ramp(t, 0, 7, "out"))}) scale(${k})`}>
      <rect x={-258} y={-344} width={516} height={688} rx={22} fill={color} stroke={INK} strokeWidth={6} />
      <rect x={-236} y={-322} width={472} height={644} rx={10} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={4} />
      <g transform="translate(0 -70)"><MonaLisa cx={0} cy={0} w={260} frame="none" look={look} lids={lids} /></g>
      <text x={0} y={206} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={name.length > 8 ? 54 : 64} fill="#2A211B">{name}</text>
      {[240, 268, 296].map((yy, i) => <path key={yy} d={`M -190 ${yy} L ${190 - i * 50} ${yy}`} {...st(7, "#C9BFA4")} />)}
      {stamp > 0 ? (
        <g transform={`translate(128 60) rotate(-16) scale(0.82) scale(${lerp(2.4, 1, ramp(stamp, 0, 4, "in"))})`} opacity={clamp01(stamp / 3)}>
          <circle r={92} {...st(11, RED)} />
          <circle r={72} {...st(5, RED)} />
          <path d="M -34 2 L -8 28 L 40 -30" {...st(16, RED)} />
        </g>
      ) : null}
    </g>
  );
};

// ---------- 61: her face on everything ----------
export const Poster: React.FC<{ kind: "post" | "news" | "ad"; label: string; tint: string; look: [number, number]; lids: number }> = ({ kind, label, tint, look, lids }) => (
  <g>
    <rect x={-150} y={-190} width={300} height={380} rx={kind === "post" ? 10 : 2} fill={kind === "news" ? "#EFE6CC" : tint} stroke={INK} strokeWidth={5} />
    {kind === "news" ? (
      <g>
        <text x={0} y={-140} textAnchor="middle" fontFamily={newsFont} fontWeight={700} fontSize={36} fill="#2A211B">{label}</text>
        <path d="M -134 -124 L 134 -124" {...st(3, "#2A211B")} />
        <MonaLisa cx={0} cy={4} w={160} frame="none" look={look} lids={lids} />
        {[138, 156, 174].map((y) => <path key={y} d={`M -130 ${y} L 130 ${y}`} {...st(6, "#A89878")} />)}
      </g>
    ) : (
      <g>
        <MonaLisa cx={0} cy={-28} w={196} frame={kind === "ad" ? "gilt" : "none"} look={look} lids={lids} />
        <text x={0} y={174} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={label.length > 10 ? 32 : 40} fill={INK}>{label}</text>
      </g>
    )}
  </g>
);

// ---------- court ----------
/** The patriotic balloon: `size` 0..1.3 (breath), `limp` 0..1 (deflated rag). String end at (0, 0); body above. */
export const PatriotBalloon: React.FC<{ size: number; limp?: number; a?: number; string?: number }> = ({ size, limp = 0, a = 0, string = 150 }) => {
  const rx = 92 * size * (1 - 0.6 * limp);
  const ry = 112 * size * (1 - 0.45 * limp);
  return (
    <g transform={`rotate(${a})`}>
      {string > 0 ? <path d={`M 0 0 q ${-16 - 20 * limp} ${-string * 0.35} 0 ${-string * 0.6} t 0 ${-string * 0.4}`} {...st(4)} /> : null}
      <g transform={`translate(0 ${-string - ry})`}>
        <clipPath id="a4ball"><path d={`M 0 ${-ry} C ${rx * 1.3} ${-ry} ${rx * 1.2} ${ry * 0.6} 0 ${ry} C ${-rx * 1.2} ${ry * 0.6} ${-rx * 1.3} ${-ry} 0 ${-ry} Z`} /></clipPath>
        <g clipPath="url(#a4ball)">
          <rect x={-rx * 1.3} y={-ry} width={rx * 0.95} height={ry * 2} fill={GREEN} />
          <rect x={-rx * 0.35} y={-ry} width={rx * 0.7} height={ry * 2} fill={CREAM} />
          <rect x={rx * 0.35} y={-ry} width={rx} height={ry * 2} fill={RED} />
        </g>
        <path d={`M 0 ${-ry} C ${rx * 1.3} ${-ry} ${rx * 1.2} ${ry * 0.6} 0 ${ry} C ${-rx * 1.2} ${ry * 0.6} ${-rx * 1.3} ${-ry} 0 ${-ry} Z`} {...st(5)} />
        <path d={`M -12 ${ry + 14} L 0 ${ry - 2} L 12 ${ry + 14} Z`} {...inked(RED, 4)} />
        {limp < 0.3 && size > 0.4 ? <path d={`M ${-rx * 0.5} ${-ry * 0.5} q 6 ${-ry * 0.2} ${rx * 0.3} ${-ry * 0.26}`} {...st(8, "#FFFFFF")} opacity={0.8} /> : null}
        {limp > 0.4 ? <path d={`M ${-rx * 0.4} ${-ry * 0.3} q ${rx * 0.4} ${ry * 0.3} ${rx * 0.7} 0 M ${-rx * 0.3} ${ry * 0.2} q ${rx * 0.3} ${ry * 0.3} ${rx * 0.6} 0`} {...st(4)} /> : null}
      </g>
    </g>
  );
};
/** Thought panel (picture in a scalloped cloud) with tail puffs towards `tail`. */
export const Thought: React.FC<{ x: number; y: number; k: number; tail: [number, number]; children: React.ReactNode }> = ({ x, y, k, tail, children }) => {
  if (k <= 0.01) return null;
  const pts = Array.from({ length: 12 }).map((_, i) => [Math.cos((i / 12) * 2 * Math.PI) * 310, Math.sin((i / 12) * 2 * Math.PI) * 168]);
  return (
    <g>
      {[0.2, 0.45, 0.65].map((t, i) => <circle key={t} cx={lerp(tail[0], x - 290, t)} cy={lerp(tail[1], y, t)} r={(9 + i * 7) * k} {...inked("#FFFDF6", 4)} />)}
      <g transform={`translate(${x} ${y}) scale(${k})`}>
        {pts.map(([px, py], i) => <circle key={i} cx={px} cy={py} r={86} {...inked("#FFFDF6", 5)} />)}
        <ellipse rx={332} ry={196} fill="#FFFDF6" />
        {children}
      </g>
    </g>
  );
};
/** An 18th-century looking cart full of frames (its idea of a book engraving). Wheels turn with `roll`. */
export const ArtCart: React.FC<{ roll: number }> = ({ roll }) => (
  <g>
    {[[-56, -96, 10], [4, -110, -6], [58, -92, 8]].map(([x, y, a], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>
        <rect x={-34} y={-44} width={68} height={88} {...inked("#C9A04A", 4)} />
        <rect x={-24} y={-34} width={48} height={68} fill={["#8E9D84", "#B0624F", "#6C8CA6"][i]} />
        <circle cy={-8} r={10} fill="#E6C38E" /><path d="M -18 34 Q 0 0 18 34 Z" fill="#3F3A26" />
      </g>
    ))}
    <path d="M -110 -62 L 110 -62 L 92 0 L -92 0 Z" {...inked("#9A6E44", 5)} />
    {[-56, 56].map((x) => (
      <g key={x} transform={`translate(${x} 10) rotate(${roll})`}>
        <circle r={34} {...inked("#B98A58", 5)} /><path d="M -34 0 L 34 0 M 0 -34 L 0 34" {...st(4)} /><circle r={7} fill={INK} />
      </g>
    ))}
    <path d="M 108 -30 L 190 -20" {...st(8, "#6E4A30")} />
  </g>
);
/** The accused's cage, drawn in front (bars left and right, clear of his face). Cage spans x0..x1. */
export const CageBars: React.FC<{ x0: number; x1: number; top: number; bars: number[]; rail: number }> = ({ x0, x1, top, bars, rail }) => (
  <g>
    <path d={`M ${x0} ${top} L ${x1} ${top}`} {...st(16, "#3E3A36")} />
    {bars.map((x) => <path key={x} d={`M ${x} ${top} L ${x} 1200`} {...st(12, "#3E3A36")} />)}
    <path d={`M ${x0} ${rail} L ${x1} ${rail}`} {...st(16, "#3E3A36")} />
    <path d={`M ${x0} ${rail + 190} L ${x1} ${rail + 190}`} {...st(12, "#3E3A36")} />
  </g>
);
/** Court wall: panelling in the set's colours (a clean close-up background). */
export const CourtWall: React.FC<{ light?: number }> = ({ light = 1300 }) => (
  <g>
    <SetLook name="court" />
    <rect x={-400} y={-400} width={2720} height={2000} fill="#CDA67E" />
    <rect x={-400} y={-400} width={2720} height={470} fill="#D9BC92" />
    <rect x={-400} y={70} width={2720} height={28} fill="#8A6040" {...L} />
    {[-160, 340, 840, 1340, 1840].map((x) => <rect key={x} x={x} y={150} width={420} height={560} fill="none" stroke="#B89068" strokeWidth={6} />)}
    <path d={`M ${light} 98 L ${light + 260} 98 L ${light} 1100 L ${light - 480} 1100 Z`} fill="#FFF4D6" opacity={0.2} />
    <rect x={-400} y={800} width={2720} height={500} fill="#9A7050" {...L} />
    <Veil />
  </g>
);
export const HaHa: React.FC<{ f: number; at: number; items: [number, number, number][] }> = ({ f, at, items }) => (
  <g>
    {items.map(([x, y, size], i) => {
      const t = f - at - i * 4;
      if (t < 0) return null;
      const k = ramp(t, 0, 6, "pop");
      return <g key={i} transform={`translate(${x} ${y + 8 * Math.sin(f * 0.6 + i)}) rotate(${(i % 2 ? 8 : -8) + 4 * Math.sin(f * 0.5 + i)}) scale(${k})`}><g stroke="#FFF8E6" strokeWidth={12} style={{ paintOrder: "stroke" }}><SignText x={0} y={0} size={size} color={INK} weight={900}>HA!</SignText></g></g>;
    })}
  </g>
);
export const PressCamera: React.FC<{ x: number; y: number; s?: number; pop: number }> = ({ x, y, s = 1, pop }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 60 L -80 500 M 0 60 L 80 500" {...st(16, "#3E3A36")} />
    <rect x={-110} y={-100} width={220} height={180} rx={12} {...inked("#3A3634", 5)} />
    <path d="M -110 -80 L -170 -60 L -170 50 L -110 66 Z" {...inked("#7A3A34", 5)} />
    <circle cx={-178} cy={-4} r={42} {...inked("#5A5654", 5)} />
    <path d="M 60 -100 L 60 -190" {...st(10)} />
    <path d="M 10 -200 L 110 -200 L 96 -180 L 24 -180 Z" {...inked("#9AA0A8", 4)} />
    {pop > 0.02 ? (
      <g transform={`translate(60 -230) scale(${0.6 + 1.2 * pop})`} opacity={pop}>
        {Array.from({ length: 8 }).map((_, i) => <path key={i} d="M -12 -40 L 0 -150 L 12 -40 Z" fill="#FFF3C0" transform={`rotate(${i * 45})`} />)}
        <circle r={64} fill="#FFFFFF" />
      </g>
    ) : null}
  </g>
);

// ---------- 67: the balance ----------
/** tilt -1 (left down) .. 1 (right down). Left pan: a tricolour rosette; right pan: coins. Pivot at (0, 0). */
export const Balance: React.FC<{ tilt: number; swing: number; arm?: number }> = ({ tilt, swing, arm = 210 }) => {
  const a = tilt * 13;
  const r = (a * Math.PI) / 180;
  const end = (s: 1 | -1): [number, number] => [s * arm * Math.cos(r), s * arm * Math.sin(r)];
  const Pan: React.FC<{ s: 1 | -1; children: React.ReactNode }> = ({ s, children }) => {
    const [x, y] = end(s);
    return (
      <g transform={`translate(${x} ${y}) rotate(${swing * 3})`}>
        <path d="M 0 0 L -66 180 M 0 0 L 66 180" {...st(5, "#6E4A2E")} />
        {children}
        <path d="M -82 180 L 82 180 Q 60 224 0 224 Q -60 224 -82 180 Z" {...inked("#C9A04A", 5)} />
      </g>
    );
  };
  return (
    <g>
      <Pan s={-1}>
        <g transform="translate(0 134) scale(0.88)">
          <path d="M -16 20 L -34 54 L -4 46 Z M 16 20 L 34 54 L 4 46 Z" {...inked(GREEN, 4)} />
          <circle r={48} {...inked(RED, 5)} /><circle r={33} fill={CREAM} /><circle r={17} fill={GREEN} />
        </g>
      </Pan>
      <Pan s={1}>
        <g transform="translate(0 4) scale(0.88)">{[[-40, 190], [34, 190], [-4, 190], [-22, 172], [18, 172], [-2, 154]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={36} ry={14} {...inked("#F2C94C", 4)} />)}</g>
      </Pan>
      <g transform={`rotate(${a})`}>
        <path d={`M ${-arm} 0 L ${arm} 0`} {...st(22)} /><path d={`M ${-arm} 0 L ${arm} 0`} {...st(12, "#C9A04A")} />
      </g>
      <circle r={22} {...inked("#C9A04A", 5)} />
    </g>
  );
};
export const PriceTag: React.FC<{ a: number; s?: number }> = ({ a, s = 1 }) => (
  <g transform={`rotate(${a}) scale(${s})`}>
    <path d="M 0 0 L 0 40" {...st(5)} />
    <path d="M -120 70 L -90 40 L 120 40 L 120 120 L -120 120 Z" {...inked("#F3EAD3", 5)} />
    <text x={4} y={96} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={44} fill="#9A2E2A">500.000 L.</text>
  </g>
);
/** A letter held up: header + his own words (hand at 0,0). */
export const BigLetter: React.FC<{ a: number; head: string; words: string }> = ({ a, head, words }) => (
  <g transform={`rotate(${a}) translate(0 -100) scale(0.85)`}>
    <rect x={-124} y={-150} width={248} height={290} {...inked("#F8F2E0", 5)} />
    <text x={-104} y={-104} fontFamily={newsFont} fontStyle="italic" fontWeight={700} fontSize={30} fill="#5A4E42">{head}</text>
    {[-76, -50, -24].map((y, i) => <path key={y} d={`M -104 ${y} L ${100 - i * 22} ${y}`} {...st(4, "#B4A890")} />)}
    <text x={0} y={30} textAnchor="middle" fontFamily={newsFont} fontWeight={700} fontSize={36} fill="#2E3A55">{words}</text>
    {[58, 82].map((y, i) => <path key={y} d={`M -104 ${y} L ${90 - i * 60} ${y}`} {...st(4, "#B4A890")} />)}
  </g>
);

// ---------- 68 ----------
export const SentenceCard: React.FC<{ stamp: number }> = ({ stamp }) => (
  <g>
    <rect x={-440} y={-300} width={880} height={600} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={6} />
    <rect x={-416} y={-276} width={832} height={552} fill="none" stroke="#3A2E26" strokeWidth={3} />
    <text x={0} y={-190} textAnchor="middle" fontFamily={newsFont} fontWeight={700} fontSize={44} letterSpacing={8} fill="#6B5A4C">SENTENCE</text>
    <path d="M -180 -160 L 180 -160" {...st(4, "#6B5A4C")} />
    <text x={0} y={-30} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={112} fill="#2A211B">ONE YEAR,</text>
    <text x={0} y={100} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={104} fill="#2A211B">FIFTEEN DAYS</text>
    {stamp > 0 ? (
      <g transform={`rotate(-9) scale(${lerp(2.6, 1, ramp(stamp, 0, 4, "in"))})`} opacity={clamp01(stamp / 2)}>
        <rect x={-424} y={-92} width={848} height={184} rx={14} fill="#F3EAD3" fillOpacity={0.82} stroke={RED} strokeWidth={15} />
        <text x={0} y={34} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={96} letterSpacing={3} fill={RED}>SEVEN MONTHS</text>
      </g>
    ) : null}
  </g>
);
export const FrameOf: React.FC<{ w: number; h: number; children: React.ReactNode }> = ({ w, h, children }) => <Frame w={w} h={h} kind="gilt">{children}</Frame>;
export const jitter = (f: number, seed: number, amp: number) => amp * noise(f, seed, 1.5);
