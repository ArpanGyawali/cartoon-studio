// SmallTown: present-day small-town / farmland story-world pieces (Case #003), SVG-native (put them in
// a <Layer>), 1080x1920 frame coordinates. Flat fills only. Pieces: Sky (day / golden / dusk), Hills,
// Ground, Road (stopped traffic only: no near-misses are ever staged), TreeLine, TelephonePole,
// HouseWall (window for a homeowner), FlowerBed, PicketFence, Barn, RouteShield ("US 224"-style
// sign, generic), ChickenShop (generic fried-chicken shop: red-white awning, bucket in the window,
// NO logo, NO mascot, no real signage), PrincessPalace (a cosy sanctuary stall: cushion, fairy
// lights, hay, a hand-painted sign).
import React from "react";
import { colors, fonts, palette } from "../theme";
import { inked } from "../rigs/RigFrame";

export const TOWN = {
  sky: "#9ED3E6",
  skyHigh: "#7CC0DA",
  goldSky: "#F2B35E",
  goldHigh: "#E9874E",
  hills: "#7FB069",
  hillsGold: "#B7964A",
  grass: "#8CC063",
  grassDark: "#76A84F",
  grassGold: "#C9A14A",
  grassGoldDark: "#A9823A",
  road: "#5A5E66",
  wood: "#9A6142",
  woodDark: "#6E4430",
};

export const Sky: React.FC<{ tone?: "day" | "golden"; sun?: { x: number; y: number; r?: number }; clouds?: number; t?: number }> = ({ tone = "day", sun, clouds = 3, t = 0 }) => {
  const gold = tone === "golden";
  return (
    <g>
      <rect x={-200} y={-200} width={1480} height={2320} fill={gold ? TOWN.goldSky : TOWN.sky} />
      <rect x={-200} y={-200} width={1480} height={700} fill={gold ? TOWN.goldHigh : TOWN.skyHigh} />
      <rect x={-200} y={480} width={1480} height={120} fill={gold ? "#EE9F55" : "#8CCAE0"} />
      {sun ? (
        <g>
          <circle cx={sun.x} cy={sun.y} r={(sun.r ?? 90) * 1.5} fill={gold ? "#FFE3A3" : "#FFF6D8"} opacity={0.45} />
          <circle cx={sun.x} cy={sun.y} r={sun.r ?? 90} fill={gold ? "#FFD27A" : "#FFF0B8"} stroke={palette.ink} strokeWidth={5} />
        </g>
      ) : null}
      {Array.from({ length: clouds }).map((_, i) => {
        const cx = ((i * 410 + 120 + t * 0.4) % 1400) - 160;
        const cy = 330 + (i % 2) * 150;
        return (
          <g key={i} transform={`translate(${cx} ${cy})`}>
            <path d="M -110 30 C -130 -10 -80 -36 -50 -20 C -40 -60 30 -66 50 -26 C 90 -40 130 -6 110 30 Z" fill={gold ? "#FBD7A0" : colors.paper} stroke={palette.ink} strokeWidth={5} strokeLinejoin="round" />
          </g>
        );
      })}
    </g>
  );
};

export const Hills: React.FC<{ y: number; tone?: "day" | "golden" }> = ({ y, tone = "day" }) => (
  <path d={`M -200 ${y + 40} C 100 ${y - 60} 300 ${y - 20} 520 ${y + 10} C 740 ${y - 70} 980 ${y - 30} 1280 ${y + 20} L 1280 2200 L -200 2200 Z`} fill={tone === "golden" ? TOWN.hillsGold : TOWN.hills} stroke={palette.ink} strokeWidth={5} />
);

export const TreeLine: React.FC<{ y: number; tone?: "day" | "golden"; seed?: number }> = ({ y, tone = "day", seed = 0 }) => (
  <g>
    {Array.from({ length: 9 }).map((_, i) => {
      const x = i * 140 - 60 + ((i * 37 + seed * 53) % 50);
      const r = 46 + ((i * 29 + seed) % 22);
      return (
        <g key={i}>
          <rect x={x - 7} y={y - 30} width={14} height={40} fill={TOWN.woodDark} />
          <circle cx={x} cy={y - 30 - r * 0.6} r={r} fill={tone === "golden" ? "#7A7A36" : "#4E8A47"} stroke={palette.ink} strokeWidth={5} />
        </g>
      );
    })}
  </g>
);

export const Ground: React.FC<{ y: number; tone?: "day" | "golden"; tufts?: number; seed?: number }> = ({ y, tone = "day", tufts = 14, seed = 1 }) => {
  const gold = tone === "golden";
  return (
    <g>
      <rect x={-200} y={y} width={1480} height={2200 - y} fill={gold ? TOWN.grassGold : TOWN.grass} />
      <path d={`M -200 ${y} L 1280 ${y}`} stroke={palette.ink} strokeWidth={5} />
      {Array.from({ length: tufts }).map((_, i) => {
        const x = ((i * 263 + seed * 97) % 1180) - 50;
        const yy = y + 40 + ((i * 151 + seed * 31) % Math.max(60, 1900 - y));
        return <path key={i} d={`M ${x} ${yy} l 8 -26 l 6 22 l 8 -30 l 6 34`} fill="none" stroke={gold ? TOWN.grassGoldDark : TOWN.grassDark} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />;
      })}
    </g>
  );
};

/** A two-lane road band; `scroll` slides the centre dashes (for a moving camera, never for traffic). */
export const Road: React.FC<{ y: number; h?: number; scroll?: number }> = ({ y, h = 150, scroll = 0 }) => (
  <g>
    <rect x={-200} y={y} width={1480} height={h} fill={TOWN.road} stroke={palette.ink} strokeWidth={5} />
    {Array.from({ length: 10 }).map((_, i) => (
      <rect key={i} x={((((i * 200 - scroll) % 2000) + 2000) % 2000) - 200} y={y + h / 2 - 6} width={110} height={12} rx={5} fill={colors.lamp} />
    ))}
    <path d={`M -200 ${y + 14} L 1280 ${y + 14} M -200 ${y + h - 14} L 1280 ${y + h - 14}`} stroke={colors.paper} strokeWidth={5} />
  </g>
);

export const TelephonePole: React.FC<{ x: number; groundY: number; top?: number; w?: number }> = ({ x, groundY, top = -100, w = 70 }) => (
  <g>
    <rect x={x - w / 2} y={top} width={w} height={groundY - top + 10} {...inked("#8A5E3E", 6)} />
    {[0.2, 0.45, 0.7].map((k) => (
      <path key={k} d={`M ${x - w / 2 + 8} ${top + (groundY - top) * k} l ${w - 20} 6`} stroke={TOWN.woodDark} strokeWidth={4} strokeLinecap="round" />
    ))}
    {/* staples and old paper scraps */}
    <rect x={x - 26} y={top + 200} width={30} height={22} fill="#E9DFC9" stroke={palette.ink} strokeWidth={3} transform={`rotate(-12 ${x} ${top + 200})`} />
  </g>
);

/** The side of a house: siding, a window (x,y,w,h = the glass) with sill and curtains. */
export const HouseWall: React.FC<{ win: { x: number; y: number; w: number; h: number }; bottom: number; color?: string }> = ({ win, bottom, color = "#E8D9B5" }) => (
  <g>
    <rect x={-100} y={-100} width={1280} height={bottom + 100} fill={color} />
    {Array.from({ length: Math.ceil((bottom + 100) / 60) }).map((_, i) => (
      <path key={i} d={`M -100 ${i * 60 - 40} L 1180 ${i * 60 - 40}`} stroke="#CDBB92" strokeWidth={5} />
    ))}
    <path d={`M -100 ${bottom} L 1180 ${bottom}`} stroke={palette.ink} strokeWidth={6} />
    <rect x={win.x - 24} y={win.y - 24} width={win.w + 48} height={win.h + 48} rx={6} {...inked(colors.paper, 6)} />
    <rect x={win.x} y={win.y} width={win.w} height={win.h} fill="#5E7E86" />
    <rect x={win.x} y={win.y} width={win.w} height={win.h * 0.45} fill="#6E8E96" />
  </g>
);
/** The window glass + frame drawn OVER whoever stands behind it (draw the person between HouseWall and this). */
export const WindowFrame: React.FC<{ win: { x: number; y: number; w: number; h: number }; glass?: boolean }> = ({ win, glass = true }) => (
  <g>
    {glass ? <path d={`M ${win.x + 20} ${win.y + 30} L ${win.x + 70} ${win.y + 30} L ${win.x + 20} ${win.y + 100} Z`} fill={colors.paper} opacity={0.4} /> : null}
    <path d={`M ${win.x + win.w / 2} ${win.y} L ${win.x + win.w / 2} ${win.y + win.h} M ${win.x} ${win.y + win.h / 2} L ${win.x + win.w} ${win.y + win.h / 2}`} stroke={colors.paper} strokeWidth={14} />
    <path d={`M ${win.x + win.w / 2} ${win.y} L ${win.x + win.w / 2} ${win.y + win.h} M ${win.x} ${win.y + win.h / 2} L ${win.x + win.w} ${win.y + win.h / 2}`} stroke={palette.ink} strokeWidth={4} opacity={0.5} />
    <path d={`M ${win.x - 10} ${win.y - 10} C ${win.x + 40} ${win.y + 60} ${win.x + 20} ${win.y + 140} ${win.x - 10} ${win.y + win.h * 0.6} Z`} {...inked("#E07A8A", 5)} />
    <path d={`M ${win.x + win.w + 10} ${win.y - 10} C ${win.x + win.w - 40} ${win.y + 60} ${win.x + win.w - 20} ${win.y + 140} ${win.x + win.w + 10} ${win.y + win.h * 0.6} Z`} {...inked("#E07A8A", 5)} />
    <rect x={win.x - 40} y={win.y + win.h} width={win.w + 80} height={30} rx={6} {...inked(colors.paper, 6)} />
    <rect x={win.x - 24} y={win.y - 24} width={win.w + 48} height={win.h + 48} rx={6} fill="none" stroke={palette.ink} strokeWidth={6} />
  </g>
);

/** Flowers in a bed; `eaten` (0..count) are bare stalks from the left. */
export const FlowerBed: React.FC<{ x: number; y: number; count?: number; eaten?: number; gap?: number }> = ({ x, y, count = 6, eaten = 0, gap = 70 }) => (
  <g>
    <path d={`M ${x - 40} ${y + 10} C ${x - 40} ${y - 30} ${x + count * gap} ${y - 30} ${x + count * gap} ${y + 10} Z`} {...inked("#7A4A32", 5)} />
    {Array.from({ length: count }).map((_, i) => {
      const fx = x + i * gap;
      const gone = i < eaten;
      return (
        <g key={i}>
          <path d={`M ${fx} ${y - 10} L ${fx} ${y - (gone ? 40 : 90)}`} stroke="#3E7C3A" strokeWidth={8} strokeLinecap="round" />
          {gone ? null : <Flower x={fx} y={y - 96} color={["#E4572E", "#FFC857", "#E07A8A"][i % 3]} />}
        </g>
      );
    })}
  </g>
);
export const Flower: React.FC<{ x: number; y: number; color?: string; s?: number }> = ({ x, y, color = "#E4572E", s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 72, 144, 216, 288].map((a) => (
      <ellipse key={a} cx={0} cy={-16} rx={11} ry={17} transform={`rotate(${a})`} {...inked(color, 3.5)} />
    ))}
    <circle r={10} {...inked(colors.lamp, 3.5)} />
  </g>
);

export const PicketFence: React.FC<{ x0: number; x1: number; y: number; h?: number; color?: string }> = ({ x0, x1, y, h = 160, color = colors.paper }) => {
  const n = Math.ceil((x1 - x0) / 58);
  return (
    <g>
      <rect x={x0} y={y - h * 0.75} width={x1 - x0} height={20} {...inked(color, 5)} />
      <rect x={x0} y={y - h * 0.3} width={x1 - x0} height={20} {...inked(color, 5)} />
      {Array.from({ length: n }).map((_, i) => {
        const px = x0 + i * 58;
        return <path key={i} d={`M ${px} ${y} L ${px} ${y - h + 20} L ${px + 19} ${y - h} L ${px + 38} ${y - h + 20} L ${px + 38} ${y} Z`} {...inked(color, 5)} />;
      })}
    </g>
  );
};

export const Barn: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -300 0 L -300 -320 L -180 -460 L 180 -460 L 300 -320 L 300 0 Z" {...inked("#B5452E", 7)} />
    <path d="M -320 -312 L -180 -480 L 180 -480 L 320 -312" fill="none" stroke={colors.paper} strokeWidth={22} strokeLinejoin="round" />
    <rect x={-120} y={-250} width={240} height={250} {...inked("#8A3322", 6)} />
    <path d="M -120 -250 L 120 0 M 120 -250 L -120 0" stroke={colors.paper} strokeWidth={14} />
    <rect x={-120} y={-250} width={240} height={250} fill="none" stroke={colors.paper} strokeWidth={14} />
    <rect x={-50} y={-400} width={100} height={80} {...inked(colors.paper, 6)} />
  </g>
);

/** A route marker on a post (US-highway-style shield outline, generic): "US" over the number. */
export const RouteShield: React.FC<{ x: number; y: number; s?: number; number?: string; post?: number }> = ({ x, y, s = 1, number = "224", post = 260 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-10} y={0} width={20} height={post} {...inked("#8A9098", 4)} />
    <rect x={-96} y={-196} width={192} height={200} rx={10} {...inked(palette.ink, 4)} />
    <path d="M -80 -184 C -60 -170 -30 -176 0 -186 C 30 -176 60 -170 80 -184 C 90 -140 86 -100 80 -70 C 70 -30 30 -10 0 -6 C -30 -10 -70 -30 -80 -70 C -86 -100 -90 -140 -80 -184 Z" fill={colors.paper} stroke={palette.ink} strokeWidth={4} />
    <text x={0} y={-130} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={44} fill={palette.ink}>
      US
    </text>
    <text x={0} y={-56} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={66} fill={palette.ink} letterSpacing={-2}>
      {number}
    </text>
  </g>
);

/** Generic fried-chicken shop front. (x, y) = bottom-left corner; ~760 wide. No logo, no mascot. */
export const ChickenShop: React.FC<{ x: number; y: number; s?: number; t?: number; bucketGlow?: number }> = ({ x, y, s = 1, t = 0, bucketGlow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={0} y={-560} width={760} height={560} {...inked("#E9DFC9", 7)} />
    <rect x={0} y={-640} width={760} height={90} {...inked(colors.stamp, 7)} />
    {/* drumstick icon sign (no words) */}
    <g transform="translate(380 -596)">
      <ellipse cx={-10} cy={0} rx={60} ry={30} {...inked("#C9772E", 5)} />
      <path d="M 44 -6 L 84 -12 M 44 6 L 84 12" stroke={palette.ink} strokeWidth={16} strokeLinecap="round" />
      <path d="M 44 -6 L 84 -12 M 44 6 L 84 12" stroke={colors.paper} strokeWidth={8} strokeLinecap="round" />
      <circle cx={92} cy={-14} r={10} {...inked(colors.paper, 4)} />
      <circle cx={92} cy={14} r={10} {...inked(colors.paper, 4)} />
    </g>
    {/* red-white striped awning, scalloped */}
    {Array.from({ length: 10 }).map((_, i) => (
      <path key={i} d={`M ${i * 76} -540 L ${i * 76 + 76} -540 L ${i * 76 + 76} -450 Q ${i * 76 + 38} -420 ${i * 76} -450 Z`} {...inked(i % 2 ? colors.paper : colors.stamp, 5)} />
    ))}
    {/* big window with the bucket */}
    <rect x={60} y={-400} width={400} height={300} rx={8} {...inked("#BFE3F2", 7)} />
    <path d="M 90 -380 L 160 -380 L 90 -300 Z" fill={colors.paper} opacity={0.5} />
    {bucketGlow > 0 ? <circle cx={260} cy={-230} r={130} fill={colors.lamp} opacity={0.35 * bucketGlow} /> : null}
    <g transform="translate(260 -130)">
      <path d="M -90 -150 L 90 -150 L 70 0 L -70 0 Z" {...inked(colors.paper, 6)} />
      {[-60, -20, 20, 60].map((sx) => (
        <path key={sx} d={`M ${sx - 14} -150 L ${sx + 14} -150 L ${sx * 0.78 + 11} 0 L ${sx * 0.78 - 11} 0 Z`} fill={colors.stamp} />
      ))}
      <path d="M -90 -150 L 90 -150 L 70 0 L -70 0 Z" fill="none" stroke={palette.ink} strokeWidth={6} />
      {/* golden pieces poking out */}
      {[-50, 0, 46].map((cx, i) => (
        <ellipse key={i} cx={cx} cy={-160 - (i % 2) * 14} rx={34} ry={26} {...inked("#D9902E", 5)} />
      ))}
      {Array.from({ length: 3 }).map((_, i) => (
        <path key={i} d={`M ${-40 + i * 40} ${-210 - ((t + i * 7) % 20) * 2} q 10 -14 0 -28`} fill="none" stroke={colors.paper} strokeWidth={5} strokeLinecap="round" opacity={0.8} />
      ))}
    </g>
    {/* door */}
    <rect x={530} y={-330} width={170} height={330} rx={6} {...inked("#BFE3F2", 7)} />
    <rect x={540} y={-180} width={30} height={10} rx={4} fill={palette.ink} />
  </g>
);

/** The sanctuary "palace": a stall interior with hay, fairy lights, a cushion and a painted sign. */
export const PrincessPalace: React.FC<{ t?: number; sign?: boolean }> = ({ t = 0, sign = true }) => (
  <g>
    <rect x={-200} y={-200} width={1480} height={2400} fill="#C99A62" />
    {Array.from({ length: 14 }).map((_, i) => (
      <path key={i} d={`M ${i * 90 - 60} -200 L ${i * 90 - 60} 2200`} stroke="#A8794A" strokeWidth={6} />
    ))}
    <rect x={-200} y={1240} width={1480} height={1000} fill="#E8C66A" />
    <path d="M -200 1240 L 1280 1240" stroke={palette.ink} strokeWidth={6} />
    {Array.from({ length: 40 }).map((_, i) => {
      const hx = (i * 131) % 1180;
      const hy = 1270 + ((i * 53) % 560);
      return <path key={i} d={`M ${hx} ${hy} l 40 -10`} stroke="#C9A040" strokeWidth={5} strokeLinecap="round" />;
    })}
    {/* fairy lights: a sagging string with blinking bulbs */}
    {[0, 1].map((row) => {
      const y0 = 420 + row * 170;
      const d = `M -40 ${y0} Q 270 ${y0 + 120} 540 ${y0 + 10} Q 810 ${y0 + 120} 1120 ${y0}`;
      return (
        <g key={row}>
          <path d={d} fill="none" stroke={palette.ink} strokeWidth={4} />
          {Array.from({ length: 12 }).map((_, i) => {
            const u = (i + 0.5) / 12;
            const bx = -40 + u * 1160;
            const half = u < 0.5 ? u * 2 : (u - 0.5) * 2;
            const by = y0 + Math.sin(half * Math.PI) * 60 + (u < 0.5 ? 0 : 5);
            const on = Math.sin(t / 6 + i * 1.7 + row) > -0.3;
            const col = [colors.lamp, "#E07A8A", "#8FD3C7", "#F7F3E9"][(i + row) % 4];
            return (
              <g key={i}>
                {on ? <circle cx={bx} cy={by + 14} r={26} fill={col} opacity={0.35} /> : null}
                <ellipse cx={bx} cy={by + 14} rx={10} ry={14} fill={on ? col : "#8A7A60"} stroke={palette.ink} strokeWidth={3} />
              </g>
            );
          })}
        </g>
      );
    })}
    {sign ? (
      <g transform="translate(540 300) rotate(-3)">
        <path d="M -30 -110 L 0 -150 L 30 -110" fill="none" stroke={palette.ink} strokeWidth={5} />
        <rect x={-330} y={-110} width={660} height={150} rx={22} {...inked("#F2D0D8", 7)} />
        <rect x={-312} y={-92} width={624} height={114} rx={16} fill="none" stroke="#C9576E" strokeWidth={4} strokeDasharray="14 10" />
        <text x={0} y={-12} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={86} fill="#B23A58" stroke={palette.ink} strokeWidth={4} paintOrder="stroke" letterSpacing={1}>
          PRINCESS PALACE
        </text>
        {[-300, 300].map((hx) => (
          <path key={hx} transform={`translate(${hx} -100) scale(0.8)`} d="M 0 10 C -30 -20 -10 -40 0 -22 C 10 -40 30 -20 0 10 Z" {...inked("#E07A8A", 4)} />
        ))}
      </g>
    ) : null}
  </g>
);

/** A plump velvet cushion with tassels (the throne). Centre-bottom at (x, y). */
export const Cushion: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 520 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M ${-w / 2} -20 C ${-w / 2 - 20} -110 ${w / 2 + 20} -110 ${w / 2} -20 C ${w / 2 + 10} 20 ${-w / 2 - 10} 20 ${-w / 2} -20 Z`} {...inked("#B23A58", 7)} />
    <path d={`M ${-w / 2 + 40} -60 C ${-w / 4} -84 ${w / 4} -84 ${w / 2 - 40} -60`} fill="none" stroke="#D25C78" strokeWidth={12} strokeLinecap="round" />
    {[-1, 1].map((sd) => (
      <g key={sd} transform={`translate(${(sd * w) / 2} -20)`}>
        <path d="M 0 0 L 0 40" stroke={palette.ink} strokeWidth={5} />
        <path d="M -12 40 L 12 40 L 8 76 L -8 76 Z" {...inked(colors.lamp, 4)} />
      </g>
    ))}
  </g>
);
