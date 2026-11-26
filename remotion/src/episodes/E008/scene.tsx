// Sketch #008 "My Single Friend": looks, sets and props. Script v1 (episodes/008-single-friend/script-v1.md).
// Cross-cut phone call, faces big: Bunty (wacky) on a night rooftop, Pinky (innocent) in her cosy room.
import React from "react";
import { fonts } from "../../theme";
import { Emoji, INK, inked, type Arms, type Expr, type Look, type Pt } from "../../sketch/kit";
import { Depth } from "../../lib/look";

export const W = 1080;
export const H = 1920;
const L = { stroke: "#5B4E63", strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const ink = (w = 5, color = INK) => ({ fill: "none", stroke: color, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

// ---------- looks ----------
export const BUNTY: Look = {
  skin: "#C98B5E", skinShade: "#AE7146", hair: "spiky", hairColor: "#16110E",
  top: "#D93D4A", collar: "#F06B74", chain: "#F2C94C", bottom: "#2A2E3A", shoes: "#F3EAD3",
};
export const PINKY: Look = {
  skin: "#A66D47", skinShade: "#8C5634", hair: "bob", hairColor: "#2B1A12", bow: "#F27BA6",
  top: "#BFE3F2", topTrim: "#FFFFFF", bottom: "#BFE3F2", shoes: "#F7F3E9", earrings: "#FFC857",
};

// ---------- expressions ----------
export const XB = {
  flirt: { lid: 0.22, eyeScale: 1.06, pupilScale: 1, look: [0.65, 0], brows: [[0.55, 0.95], [0.6, 1.0]], mouth: "grin", tilt: -7 },
  flirtUp: { lid: 0.05, eyeScale: 1.1, pupilScale: 1, look: [0.65, -0.1], brows: [[1.0, 1.35], [1.05, 1.4]], mouth: "grin", tilt: -9 },
  freeze: { lid: 0, eyeScale: 1.2, pupilScale: 0.42, look: [0.1, 0], brows: [[0.7, 0.9], [0.7, 0.9]], mouth: "grin", tilt: -2 },
  // v1.4 (creator): he is overconfident and sleazy, never caring
  smug: { lid: 0.38, eyeScale: 1.05, pupilScale: 1, look: [0.75, 0], brows: [[0.05, 0.35], [0.6, 1.1]], mouth: "smirk", tilt: -9 },
  caring: { lid: 0.35, eyeScale: 1.06, pupilScale: 1.2, look: [0.6, 0.15], brows: [[0.95, -0.15], [0.95, -0.15]], mouth: "smile", tilt: 11, sparkle: 0.4 },
  idea: { lid: 0, eyeScale: 1.28, pupilScale: 0.75, look: [0.2, -0.5], brows: [[0.7, 0.9], [0.7, 0.9]], mouth: "grin", tilt: -8, sparkle: 1 },
  point: { lid: 0.1, eyeScale: 1.14, pupilScale: 0.9, look: [0.9, 0], brows: [[0.3, 0.8], [0.4, 0.9]], mouth: "grin", tilt: -5 },
  pumped: { lid: 0, eyeScale: 1.2, pupilScale: 0.7, look: [0.5, -0.2], brows: [[-0.25, 0.55], [-0.25, 0.55]], mouth: "cheer", tilt: -5 },
  dead: { lid: 0.5, eyeScale: 1, pupilScale: 0.32, look: [0.1, 0.05], brows: [[-0.2, -0.2], [-0.2, -0.2]], mouth: "flat", tilt: 0 },
  scroll: { lid: 0.55, eyeScale: 1, pupilScale: 0.4, look: [0.5, 0.9], brows: [[-0.15, -0.2], [-0.15, -0.2]], mouth: "flat", tilt: 6 },
} satisfies Record<string, Expr>;
export const XP = {
  sweet: { lid: 0.12, eyeScale: 1.22, pupilScale: 1.4, look: [0.55, 0.05], brows: [[0.55, 0.35], [0.55, 0.35]], mouth: "smile", tilt: 7, blush: true, sparkle: 0.8 },
  sip: { lid: 0.7, eyeScale: 1.2, pupilScale: 1.3, look: [0.4, 0.4], brows: [[0.4, 0.3], [0.4, 0.3]], mouth: "tiny", tilt: 4, blush: true },
  sorry: { lid: 0.18, eyeScale: 1.22, pupilScale: 1.45, look: [0.6, 0.1], brows: [[0.95, -0.05], [0.95, -0.05]], mouth: "wavy", tilt: 11, blush: true, sparkle: 0.6 },
  huh: { lid: 0, eyeScale: 1.34, pupilScale: 0.7, look: [0.6, 0], brows: [[0.55, 0.75], [0.55, 0.75]], mouth: "tiny", tilt: -3 },
  teddy: { lid: 0.1, eyeScale: 1.26, pupilScale: 1.2, look: [-0.95, 0.5], brows: [[0.7, 0.4], [0.7, 0.4]], mouth: "tiny", tilt: -8, blush: true },
  polite: { lid: 0.25, eyeScale: 1.2, pupilScale: 1.35, look: [0.6, 0.05], brows: [[0.6, 0.25], [0.6, 0.25]], mouth: "smile", tilt: 6, blush: true, sparkle: 0.7 },
  // v1.2 (creator): innocent at first, a little more annoyed with every answer
  tired: { lid: 0.32, eyeScale: 1.12, pupilScale: 1.05, look: [0.6, 0.1], brows: [[0.45, -0.05], [0.45, -0.05]], mouth: "flat", tilt: 5, sparkle: 0.15 },
  unimpressed: { lid: 0.42, eyeScale: 1.08, pupilScale: 0.9, look: [-0.95, 0.35], brows: [[-0.1, 0.2], [0.15, 0.45]], mouth: "flat", tilt: -6 },
  annoyed: { lid: 0.46, eyeScale: 1.05, pupilScale: 0.85, look: [0.6, 0.05], brows: [[-0.35, 0.1], [-0.35, 0.1]], mouth: "flat", tilt: -2 },
  done: { lid: 0.55, eyeScale: 1.02, pupilScale: 0.75, look: [0.2, 0.3], brows: [[-0.45, 0.05], [-0.45, 0.05]], mouth: "flat", tilt: 0 },
  frozenSmile: { lid: 0.12, eyeScale: 1.22, pupilScale: 1.4, look: [0.05, 0.05], brows: [[0.5, 0.35], [0.5, 0.35]], mouth: "smile", tilt: 4, blush: true, sparkle: 0.9 },
} satisfies Record<string, Expr>;

// ---------- arms (rig units; phone at the ear = back hand) ----------
const EAR: Pick<Arms, "backElbow" | "backHand"> = { backElbow: [-132, -318], backHand: [-104, -418] };
export const AB = {
  phone: { frontElbow: [80, -292], frontHand: [64, -214], ...EAR },
  pad: { frontElbow: [150, -470], frontHand: [70, -610], ...EAR }, // v1.4: slicks his gelled hair (overconfident)
  point: { frontElbow: [150, -360], frontHand: [250, -392], ...EAR },
  pump: { frontElbow: [128, -430], frontHand: [112, -590], ...EAR },
  pumpLow: { frontElbow: [134, -372], frontHand: [128, -470], ...EAR },
  scroll: { frontElbow: [100, -290], frontHand: [112, -352], backElbow: [-72, -300], backHand: [70, -340] },
} satisfies Record<string, Arms>;
export const AP = {
  hold: { frontElbow: [90, -280], frontHand: [86, -300], ...EAR },
  sip: { frontElbow: [96, -300], frontHand: [92, -350], ...EAR },
  down: { frontElbow: [86, -270], frontHand: [96, -196], ...EAR },
  hang: { frontElbow: [92, -296], frontHand: [92, -360], backElbow: [-92, -300], backHand: [16, -380] },
} satisfies Record<string, Arms>;

/** Phone against the ear, in head space (drawn with the head). */
export const EarPhone: React.FC<{ color?: string }> = ({ color = "#3A3D46" }) => (
  <g transform="translate(-112 66) rotate(-62)">
    <rect x={-40} y={-74} width={80} height={148} rx={15} {...inked(color, 4.5)} />
    <rect x={-28} y={-62} width={26} height={36} rx={8} fill="#24262B" />
  </g>
);

// ---------- Bunty's rooftop ----------
const Skyline: React.FC<{ y: number; c: string; win: string; seed: number; dx?: number }> = ({ y, c, win, seed, dx = 0 }) => {
  const b: React.ReactNode[] = [];
  let x = -200 + dx;
  let i = 0;
  while (x < 1300) {
    const w = 90 + ((seed * 37 + i * 53) % 90);
    const h = 180 + ((seed * 91 + i * 71) % 330);
    b.push(<rect key={`b${i}`} x={x} y={y - h} width={w} height={h + 400} fill={c} />);
    for (let r = 0; r < Math.floor(h / 46); r++)
      for (let k = 0; k < Math.floor(w / 34); k++)
        if ((seed + i * 7 + r * 3 + k * 5) % 4 === 0) b.push(<rect key={`w${i}-${r}-${k}`} x={x + 12 + k * 34} y={y - h + 20 + r * 46} width={16} height={22} fill={win} />);
    x += w + 8;
    i++;
  }
  return <g>{b}</g>;
};

/** Night rooftop. `wind` 0..1 flaps the laundry; `t` is the frame (for the flap). */
export type Undies = "torn" | "polka";
/** `depth`: LookDefs id; when set (look v2) the sky/skyline blur (far) and the tank/dish/laundry blur lightly (mid). */
export const Rooftop: React.FC<{ t: number; wind?: number; believe?: number; undies?: Undies; depth?: string; par?: { far?: string; mid?: string } }> = ({ t, wind = 0.4, believe = 0, undies = "torn", depth, par }) => {
  const flap = (i: number) => Math.sin(t * 0.35 + i) * 18 * wind;
  return (
    <g>
      <defs>
        <linearGradient id="sky8" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1C2347" /><stop offset="0.7" stopColor="#3A3F73" /><stop offset="1" stopColor="#6B5C8C" /></linearGradient>
        <linearGradient id="sun8" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FF9A5A" /><stop offset="0.55" stopColor="#FFC857" /><stop offset="1" stopColor="#FFE9A8" /></linearGradient>
      </defs>
      <Depth id={depth ?? ""} on={!!depth} layer="far" xf={par?.far}>
      <rect x={-200} y={-200} width={1500} height={2400} fill="url(#sky8)" />
      {[[120, 220], [300, 140], [860, 260], [980, 120], [620, 90], [460, 300], [760, 380]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3 + (i % 3)} fill="#FFF6D6" opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 0.06 + i))} />
      ))}
      <circle cx={880} cy={330} r={74} fill="#FFF2C4" /><circle cx={906} cy={312} r={70} fill="#3A3F73" opacity={0.0} />
      <Skyline y={1000} c="#2B2F57" win="#6A6896" seed={3} />
      <Skyline y={1120} c="#232647" win="#F3C66B" seed={7} dx={-40} />
      </Depth>
      <Depth id={depth ?? ""} on={false} layer="mid" xf={par?.mid}>
      {/* water tank, left */}
      <g>
        <rect x={-30} y={760} width={270} height={360} rx={30} fill="#2C2C33" {...L} stroke="#141418" />
        {[820, 900, 980, 1060].map((y) => <path key={y} d={`M -26 ${y} L 236 ${y}`} stroke="#3F3F48" strokeWidth={10} />)}
        <ellipse cx={105} cy={760} rx={135} ry={26} fill="#3F3F48" stroke="#141418" strokeWidth={3} />
        <rect x={60} y={730} width={90} height={30} rx={8} fill="#3F3F48" stroke="#141418" strokeWidth={3} />
        <path d="M -30 1120 L 260 1120 L 260 1180 L -30 1180 Z" fill="#6D6A73" />
      </g>
      {/* dish antenna */}
      <g transform="translate(960 1040) rotate(-20)"><path d="M -70 0 A 70 50 0 0 0 70 0 Z" fill="#C9C6CF" {...L} /><path d="M 0 0 L 0 -46 M 0 30 L 0 110" stroke="#C9C6CF" strokeWidth={8} /></g>
      {/* laundry line, flapping in the wind: shirt, dupatta, pants and (creator's request) torn triangle underwear */}
      <path d={`M 250 880 Q 600 ${930 + flap(0) * 0.3} 1100 860`} stroke="#9A93A6" strokeWidth={4} fill="none" />
      <g transform={`translate(420 905) skewX(${flap(1)})`}><path d="M -50 0 L 50 0 L 64 30 L 40 36 L 40 130 L -40 130 L -40 36 L -64 30 Z" fill="#E7B35A" {...L} /></g>
      <g transform={`translate(640 915) skewX(${flap(2)})`}><path d="M -60 0 L 60 0 L 70 190 Q 0 210 -70 190 Z" fill="#7FB7A4" {...L} /><path d="M -64 120 L 66 120" stroke="#5E9886" strokeWidth={8} /></g>
      <g transform={`translate(820 900) skewX(${flap(3)})`}><path d="M -30 0 L 30 0 L 34 90 L 6 90 L 0 40 L -6 90 L -34 90 Z" fill="#B7B0D8" {...L} /></g>
      {undies === "polka" ? (
        <g transform={`translate(985 878) rotate(${flap(4) * 0.6}) skewX(${flap(4) * 0.5}) scale(1.75) translate(0 -2)`}>
          <path d="M -58 0 L 58 0 L 54 18 L 8 86 L -8 86 L -54 18 Z" fill="#E4572E" stroke="#5B4E63" strokeWidth={4} strokeLinejoin="round" />
          <path d="M -58 0 L 58 0 L 56 12 L -56 12 Z" fill="#FFFFFF" stroke="#5B4E63" strokeWidth={3} />
          {[[-30, 30], [4, 28], [30, 34], [-10, 54], [10, 62]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill="#FFFFFF" />)}
          <path d="M -40 -2 l 0 -10 M 40 -2 l 0 -10" stroke="#C9C6CF" strokeWidth={6} strokeLinecap="round" />
        </g>
      ) : (
      <g transform={`translate(985 878) rotate(${flap(4) * 0.6}) skewX(${flap(4) * 0.5}) scale(1.575) translate(0 -2)`}>
        {/* his underwear: faded, holes, a sewn-on patch (he's broke) */}
        <path d="M -58 0 L 58 0 L 54 18 L 8 86 L -8 86 L -54 18 Z" fill="#D9D3C3" stroke="#5B4E63" strokeWidth={4} strokeLinejoin="round" />
        <path d="M -58 0 L -40 5 L -24 -1 L -8 6 L 10 0 L 26 6 L 42 0 L 58 4 L 56 13 L -56 13 Z" fill="#BDB6A6" stroke="#5B4E63" strokeWidth={3} strokeLinejoin="round" />
        <path d="M -30 26 l 7 -5 l 6 6 l 7 -3 l 2 9 l -6 7 l -9 -2 l -7 -6 Z" fill="#2B2F57" stroke="#5B4E63" strokeWidth={2.5} />
        <path d="M 18 40 l 6 -4 l 5 5 l -1 7 l -7 2 l -4 -5 Z" fill="#2B2F57" stroke="#5B4E63" strokeWidth={2.5} />
        <path d="M -4 62 l 5 -3 l 4 4 l -3 6 l -5 -2 Z" fill="#2B2F57" stroke="#5B4E63" strokeWidth={2} />
        <rect x={20} y={14} width={22} height={20} fill="#8FB0C8" stroke="#5B4E63" strokeWidth={2.5} transform="rotate(8 31 24)" />
        <path d="M 20 16 l 4 4 M 26 14 l 4 4 M 34 15 l 4 4 M 40 22 l -4 4 M 40 30 l -4 4" stroke="#5B4E63" strokeWidth={2} />
        <path d="M -40 -2 l 0 -10 M 40 -2 l 0 -10" stroke="#C9C6CF" strokeWidth={6} strokeLinecap="round" />
      </g>
      )}
      </Depth>
      {/* parapet */}
      <rect x={-200} y={1500} width={1500} height={600} fill="#8B8593" />
      <rect x={-200} y={1480} width={1500} height={44} fill="#A39DAB" {...L} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M ${-120 + i * 210} 1524 L ${-120 + i * 210} 2100`} stroke="#7C7684" strokeWidth={4} />)}
      {/* motivational flash */}
      {believe > 0.01 ? (
        <g opacity={believe}>
          <rect x={-200} y={-200} width={1500} height={2400} fill="url(#sun8)" />
          <g transform="translate(540 1180)">
            {Array.from({ length: 16 }, (_, i) => <path key={i} d="M 0 0 L -60 -1400 L 60 -1400 Z" fill="#FFFFFF" opacity={0.22} transform={`rotate(${i * 22.5 + t * 1.5})`} />)}
            <circle r={230} fill="#FFF4C9" />
          </g>
          <path d="M -200 1260 L 240 900 L 420 1080 L 640 820 L 1300 1260 Z" fill="#E98A5A" opacity={0.75} />
        </g>
      ) : null}
    </g>
  );
};

/** BELIEVE stamp, drawn in front of Bunty during the motivational flash. */
export const BelieveStamp: React.FC<{ o: number; t: number }> = ({ o, t }) => (
  <g opacity={o} transform={`translate(540 1235) rotate(-6) scale(${0.9 + 0.1 * o + 0.02 * Math.sin(t * 0.8)})`}>
    <text x={0} y={0} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={190} fill="#FFFFFF" stroke="#C8323B" strokeWidth={14} paintOrder="stroke" letterSpacing={10}>BELIEVE</text>
  </g>
);

export const WindLines: React.FC<{ t: number; y?: number }> = ({ t, y = 600 }) => (
  <g {...ink(5, "#E9E6F5")} opacity={0.75}>
    {[0, 1, 2].map((i) => {
      const x = ((t * 34 + i * 420) % 1700) - 300;
      return <path key={i} d={`M ${x} ${y + i * 110} q 60 -24 120 0 t 120 0 m 40 -30 q 40 -16 80 0`} />;
    })}
  </g>
);

// ---------- Pinky's room ----------
/** `depth`: LookDefs id; when set (look v2) wallpaper/window blur (far), shelf/signs/lamp blur lightly (mid). */
export const PinkyRoom: React.FC<{ t: number; depth?: string; par?: { wall?: string; lamp?: string } }> = ({ t, depth, par }) => (
  <g>
    <Depth id={depth ?? ""} on={!!depth} layer="far" xf={par?.wall}>
    <rect x={-200} y={-200} width={1500} height={2400} fill="#F6D7D9" />
    {Array.from({ length: 48 }, (_, i) => <circle key={i} cx={(i % 8) * 160 + ((i >> 3) % 2) * 80 - 40} cy={(i >> 3) * 210 + 40} r={9} fill="#F0C2C7" />)}
    {/* window with fairy lights, right */}
    <rect x={700} y={250} width={380} height={520} rx={10} fill="#2D3260" {...L} />
    <path d="M 890 250 L 890 770 M 700 510 L 1080 510" stroke="#F3E7E9" strokeWidth={14} />
    <circle cx={1000} cy={360} r={34} fill="#FFF2C4" />
    <path d="M 680 240 Q 780 300 880 250 Q 980 300 1100 240" stroke="#6B5A4C" strokeWidth={2} fill="none" />
    {Array.from({ length: 9 }, (_, i) => {
      const x = 690 + i * 48;
      const y = 245 + Math.abs(Math.sin((i / 8) * Math.PI * 2)) * 44;
      const on = 0.55 + 0.45 * Math.sin(t * 0.12 + i * 1.3);
      return <circle key={i} cx={x} cy={y} r={11} fill={["#FFD36E", "#FF9DB8", "#9FE3D0"][i % 3]} opacity={on} />;
    })}
    </Depth>
    <Depth id={depth ?? ""} on={false} layer="mid" xf={par?.wall}>
    {/* shelf with plushies and a heart sign, left */}
    <rect x={-20} y={470} width={330} height={20} fill="#E4B9A0" {...L} />
    <g transform="translate(60 470)"><circle cx={0} cy={-44} r={40} fill="#BFE3F2" {...L} /><circle cx={-28} cy={-80} r={14} fill="#BFE3F2" {...L} /><circle cx={28} cy={-80} r={14} fill="#BFE3F2" {...L} /></g>
    <g transform="translate(200 470)"><path d="M -40 0 Q -46 -70 0 -80 Q 46 -70 40 0 Z" fill="#FFE38A" {...L} /><circle cx={-12} cy={-50} r={5} fill="#5B4E63" /><circle cx={12} cy={-50} r={5} fill="#5B4E63" /></g>
    <g transform="translate(150 300) rotate(-4)">
      <rect x={-120} y={-70} width={240} height={140} rx={14} fill="#FFFFFF" {...L} />
      <path d="M -60 -4 c -14 -26 -50 -10 -32 16 l 32 30 l 32 -30 c 18 -26 -18 -42 -32 -16 Z" fill="#F27BA6" transform="translate(-10 -4) scale(0.8)" />
      <text x={34} y={14} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={38} fill="#C2457A">be kind</text>
    </g>
    </Depth>
    {/* her standards (v1.2): the rich/poor contrast, sets up "You're not my standard" */}
    <g transform={par?.wall}>
    <g transform="translate(200 700) rotate(-3) scale(0.95)">
      <rect x={-140} y={-150} width={280} height={300} rx={16} fill="#FFFFFF" {...L} />
      <rect x={-140} y={-150} width={280} height={64} rx={16} fill="#F27BA6" />
      <text x={0} y={-104} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={34} fill="#FFFFFF">MY STANDARDS</text>
      {["6 ft", "Earns", "Own car"].map((t, i) => (
        <g key={t} transform={`translate(0 ${-40 + i * 68})`}>
          <text x={-108} y={14} fontFamily={fonts.display} fontWeight={800} fontSize={40} fill="#5B4E63">{t}</text>
          <path d="M 70 0 l 14 16 l 30 -36" fill="none" stroke="#2E8B57" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
    </g>
    </g>
    <Depth id={depth ?? ""} on={false} layer="mid" xf={par?.lamp}>
    {/* lamp glow */}
    <circle cx={120} cy={1000} r={260} fill="#FFE7B0" opacity={0.35} />
    <path d="M 60 880 L 180 880 L 210 980 L 30 980 Z" fill="#FFD9A0" {...L} /><rect x={112} y={980} width={16} height={200} fill="#C9A37E" />
    </Depth>
    {/* armchair back */}
    <path d="M 170 1900 L 170 1000 Q 170 860 330 850 L 780 850 Q 940 860 940 1000 L 940 1900 Z" fill="#E88BAE" {...L} stroke="#9E4A6E" />
    <path d="M 240 1900 L 240 1040 Q 240 930 360 925 L 750 925 Q 870 930 870 1040 L 870 1900 Z" fill="#F2A3C0" />
  </g>
);

/** Front of the armchair (arms + cushion), drawn over Pinky. */
export const ArmchairFront: React.FC = () => (
  <g>
    <path d="M 60 1900 L 60 1420 Q 60 1330 170 1330 Q 280 1330 280 1420 L 280 1900 Z" fill="#E88BAE" stroke="#9E4A6E" strokeWidth={3} />
    <path d="M 830 1900 L 830 1420 Q 830 1330 940 1330 Q 1050 1330 1050 1420 L 1050 1900 Z" fill="#E88BAE" stroke="#9E4A6E" strokeWidth={3} />
    <rect x={240} y={1560} width={620} height={360} rx={40} fill="#F7B6CE" stroke="#9E4A6E" strokeWidth={3} />
  </g>
);

/** Teddy on the chair arm. `look` -1..1 slides both pupils (−1 = toward Pinky). */
export const Teddy: React.FC<{ x: number; y: number; s?: number; look?: number; blink?: boolean }> = ({ x, y, s = 1, look = 0, blink }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={120} rx={95} ry={90} {...inked("#B07A4E", 5)} />
    <ellipse cx={0} cy={140} rx={55} ry={50} fill="#D7AE85" />
    <circle cx={-78} cy={-84} r={36} {...inked("#B07A4E", 5)} /><circle cx={78} cy={-84} r={36} {...inked("#B07A4E", 5)} />
    <circle cx={-78} cy={-84} r={18} fill="#D7AE85" /><circle cx={78} cy={-84} r={18} fill="#D7AE85" />
    <circle cx={0} cy={0} r={100} {...inked("#B07A4E", 5)} />
    <ellipse cx={0} cy={36} rx={46} ry={36} {...inked("#D7AE85", 4)} />
    <ellipse cx={0} cy={18} rx={16} ry={11} fill={INK} />
    <path d="M -14 50 Q 0 62 14 50" {...ink(4)} />
    {[-36, 36].map((ex) =>
      blink ? <path key={ex} d={`M ${ex - 13} -22 Q ${ex} -14 ${ex + 13} -22`} {...ink(5)} /> : (
        <g key={ex}>
          <circle cx={ex} cy={-24} r={16} fill="#FFFFFF" stroke={INK} strokeWidth={3.5} />
          <circle cx={ex + look * 8} cy={-23} r={8} fill={INK} />
          <circle cx={ex + look * 8 + 3} cy={-26} r={2.6} fill="#FFFFFF" />
        </g>
      ),
    )}
    <path d="M -40 92 Q 0 112 40 92 L 30 120 Q 0 130 -30 120 Z" fill="#F27BA6" stroke={INK} strokeWidth={4} />
  </g>
);

/** Glass of milk with a bendy straw; `straw` = scene point of the straw tip (relative to the glass centre). */
export const Milk: React.FC<{ at: Pt; tip?: Pt; level?: number; s?: number }> = ({ at, tip = [26, -150], level = 0.8, s = 1 }) => (
  <g transform={`translate(${at[0]} ${at[1]}) scale(${s})`}>
    <path d={`M 22 -56 L ${tip[0] * 0.4 + 14} ${-80 + tip[1] * 0.25} L ${tip[0]} ${tip[1]}`} {...ink(14, INK)} />
    <path d={`M 22 -56 L ${tip[0] * 0.4 + 14} ${-80 + tip[1] * 0.25} L ${tip[0]} ${tip[1]}`} {...ink(8, "#F27BA6")} />
    <path d="M -40 -60 L 40 -60 L 32 70 Q 0 78 -32 70 Z" fill="#E8F4F8" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M ${-40 + 8 * (1 - level)} ${70 - 130 * level} L ${40 - 8 * (1 - level)} ${70 - 130 * level} L 32 70 Q 0 78 -32 70 Z`} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
    <path d="M -26 -40 L -22 50" stroke="#FFFFFF" strokeWidth={6} opacity={0.8} />
  </g>
);

/** Bunty's tiny therapist notepad + pen, at a scene point. */
export const Pad: React.FC<{ at: Pt; s?: number; pen?: number }> = ({ at, s = 1, pen = 0 }) => (
  <g transform={`translate(${at[0]} ${at[1]}) rotate(-12) scale(${s})`}>
    <rect x={-58} y={-80} width={116} height={140} rx={8} {...inked("#FFF6D6", 5)} />
    {[-36, -12, 12, 36].map((d) => <circle key={d} cx={d} cy={-80} r={6} {...inked("#B9C2BE", 3)} />)}
    <path d="M -40 -40 L 36 -40 M -40 -12 L 30 -12 M -40 16 L 20 16" stroke="#C9C0A8" strokeWidth={5} />
    <g transform={`translate(${44 + pen} -20) rotate(30)`}><rect x={-5} y={-62} width={10} height={80} rx={4} {...inked("#2E6FB3", 3)} /><path d="M -5 18 L 0 32 L 5 18 Z" {...inked("#F3EAD3", 3)} /></g>
  </g>
);

export const Bulb: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={150} fill="#FFF4B0" opacity={0.45 * glow} />
    <g {...ink(8)} opacity={glow}><path d="M -120 -40 l -40 -16 M 0 -130 l 0 -40 M 120 -40 l 40 -16 M -96 50 l -38 16 M 96 50 l 38 16" /></g>
    <path d="M -56 -10 A 62 62 0 1 1 56 -10 Q 36 20 32 56 L -32 56 Q -36 20 -56 -10 Z" {...inked("#FFE45C", 6)} />
    <path d="M -14 50 L -6 4 L 6 24 L 14 -4 L 14 50" {...ink(4, "#C98A1A")} />
    <rect x={-32} y={56} width={64} height={34} rx={6} {...inked("#AEB5BE", 5)} />
    <path d="M -30 70 L 30 70" {...ink(4)} />
  </g>
);

// ---------- phone screens (inserts) ----------
const Avatar: React.FC<{ letter: string; color: string; x: number; y: number; r: number }> = ({ letter, color, x, y, r }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={color} />
    <text x={x} y={y + r * 0.36} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={r * 1.05} fill="#FFFFFF">{letter}</text>
  </g>
);

/** Pinky's phone during the call: Bunty's name, the timer, the red button. `pressed` 0..1, `ended` shows "Call ended". */
export const CallScreen: React.FC<{ pressed: number; ended: boolean; finger: number }> = ({ pressed, ended, finger }) => (
  <g transform="translate(0 170) scale(0.92) translate(47 0)">
    <rect x={190} y={260} width={700} height={1360} rx={90} {...inked("#24262B", 8)} />
    <rect x={214} y={290} width={652} height={1300} rx={70} fill="#2D2F3A" />
    <Avatar letter="B" color="#D93D4A" x={540} y={600} r={120} />
    <text x={540} y={810} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={84} fill="#FFFFFF">Bunty</text>
    <text x={540} y={880} textAnchor="middle" fontFamily={fonts.display} fontWeight={700} fontSize={44} fill={ended ? "#FF6B6B" : "#9FE3B8"}>{ended ? "Call ended" : "0:21"}</text>
    <text x={540} y={950} textAnchor="middle" fontFamily={fonts.display} fontWeight={700} fontSize={40} fill="#FFB86B">(don't pick up)</text>
    <g transform={`translate(540 1330) scale(${1 - 0.12 * pressed})`}>
      <circle r={110} fill={ended ? "#7A3B3B" : "#E5484D"} />
      <path d="M -60 10 Q 0 -40 60 10 L 44 34 L 20 18 L 20 -2 Q 0 -10 -20 -2 L -20 18 L -44 34 Z" fill="#FFFFFF" />
    </g>
    {/* her finger, pink nail */}
    <g transform={`translate(${560 + (1 - finger) * 240} ${1420 + (1 - finger) * 560})`}>
      <path d="M -46 0 L -46 520 L 46 520 L 46 0 Q 46 -50 0 -50 Q -46 -50 -46 0 Z" {...inked("#A66D47", 6)} />
      <path d="M -26 -18 Q -26 -40 0 -40 Q 26 -40 26 -18 L 26 20 L -26 20 Z" fill="#F27BA6" stroke={INK} strokeWidth={4} />
    </g>
  </g>
);

const CONTACTS = ["Mom", "Pinky", "Pinky 2", "Neha", "Neha Old"];
const PICK = 2; // he taps "Pinky 2" (creator, v1.2)
/** Bunty's contacts. `scroll` 0..1 slides the list up; `tap` 0..1 highlights the last row. */
export const ContactList: React.FC<{ scroll: number; tap: number; thumb: number }> = ({ scroll, tap, thumb }) => (
  <g transform="translate(0 170) scale(0.92) translate(47 0)">
    <rect x={190} y={260} width={700} height={1360} rx={90} {...inked("#24262B", 8)} />
    <clipPath id="cl8"><rect x={214} y={290} width={652} height={1300} rx={70} /></clipPath>
    <rect x={214} y={290} width={652} height={1300} rx={70} fill="#F7F5F0" />
    <g clipPath="url(#cl8)">
      <text x={260} y={410} fontFamily={fonts.display} fontWeight={800} fontSize={64} fill={INK}>Contacts</text>
      <g transform={`translate(0 ${560 - scroll * 50})`}>
        {CONTACTS.map((c, i) => {
          const last = i === PICK;
          return (
            <g key={c} transform={`translate(0 ${i * 190})`}>
              {last && tap > 0 ? <rect x={214} y={-80} width={652} height={170} fill="#FFE38A" opacity={tap} /> : null}
              <Avatar letter={c[0]} color={i === 0 ? "#2F7E78" : ["#C2457A", "#7B3FA0", "#E4572E", "#C8323B"][i - 1]} x={320} y={0} r={58} />
              <text x={410} y={22} fontFamily={fonts.display} fontWeight={800} fontSize={60} fill={last ? "#C8323B" : INK}>{c}</text>
              <path d={`M 230 95 L 850 95`} stroke="#E2DED3" strokeWidth={3} />
            </g>
          );
        })}
      </g>
    </g>
    <g transform={`translate(${790 + (1 - thumb) * 120} ${560 - 50 + PICK * 190 + 40 + (1 - thumb) * 700})`}>
      <path d="M -58 0 L -70 600 L 70 600 L 58 0 Q 58 -62 0 -62 Q -58 -62 -58 0 Z" {...inked("#C98B5E", 6)} />
      <path d="M -30 -26 Q -30 -48 0 -48 Q 30 -48 30 -26 L 30 6 L -30 6 Z" fill="#F0D9C4" stroke={INK} strokeWidth={4} />
    </g>
  </g>
);

/** Persistent title pill, top (inside the 250 px safe line). */
export const Title: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`translate(540 330) scale(${s})`}>
    <rect x={-330} y={-66} width={660} height={132} rx={30} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    <text x={-46} y={24} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={66} fill={INK}>My single friend</text>
    <Emoji kind="skull" x={262} y={2} s={1.5} />
  </g>
);

// ---------- v2.1 foreground layers (always drawn blurred, parallax k ~1.5) ----------
/** Tulsi pot in the near bottom-right corner of the rooftop (South Asian rooftops have one). */
export const TulsiPot: React.FC<{ t: number }> = ({ t }) => (
  <g transform={`translate(1010 1980) rotate(${Math.sin(t * 0.05) * 1.2})`}>
    <path d="M -150 -260 L 150 -260 L 120 40 L -120 40 Z" fill="#B5562F" />
    <rect x={-170} y={-300} width={340} height={60} rx={14} fill="#C9683C" />
    <path d="M -150 -200 L 150 -200" stroke="#8E3F20" strokeWidth={14} />
    {[[-90, -420, 80, 0.9], [10, -500, 95, 1], [100, -410, 75, 0.85], [-30, -360, 70, 0.8], [60, -600, 70, 0.9], [-80, -560, 65, 0.85]].map(([x, y, r, o], i) => (
      <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.72} fill={i % 2 ? "#2F6E35" : "#3E8E41"} opacity={o} transform={`rotate(${(i - 3) * 14} ${x} ${y})`} />
    ))}
    <path d="M 0 -280 L 10 -620 M 0 -300 L -90 -430 M 4 -330 L 100 -420" stroke="#4B6B2E" strokeWidth={12} strokeLinecap="round" />
  </g>
);
/** Fairy-light string drooping across the near top of Pinky's room: big soft bokeh. */
export const FairyFore: React.FC<{ t: number }> = ({ t }) => (
  <g transform="translate(0 170)">
    <path d="M -120 40 Q 260 300 620 150 Q 900 40 1220 210" stroke="#4A3A40" strokeWidth={6} fill="none" />
    {Array.from({ length: 8 }, (_, i) => {
      const u = i / 7;
      const x = -60 + u * 1220;
      const y = u < 0.55 ? 40 + 260 * Math.sin((u / 0.55) * Math.PI) * 0.62 + 20 : 150 - 90 * Math.sin(((u - 0.55) / 0.45) * Math.PI) + 60 * (u - 0.55) / 0.45;
      const on = 0.6 + 0.4 * Math.sin(t * 0.1 + i * 1.7);
      return <circle key={i} cx={x} cy={y + 30} r={34} fill={["#FFD36E", "#FF9DB8", "#9FE3D0"][i % 3]} opacity={on} />;
    })}
  </g>
);
