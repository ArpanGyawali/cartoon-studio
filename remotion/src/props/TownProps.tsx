// TownProps: present-day small-town story props (Case #003), reusable. SVG-native unless noted (put
// SVG ones in a <Layer>). WantedPoster (an animal's mugshot, "WANTED" + a tagline, never a name),
// FoodBowl, ShapeDust (a dust cloud left in the shape of whoever bolted), WallCalendar (month flip),
// WelcomeBanner, Bush, SignLabel (a hand-lettered tag: GOAT? / SHEEP!), and HTML cards: SocialEventCard
// (generic social-app event, no real logo), SocialPost, Polaroid (frames any scene as a photo).
import React, { useId } from "react";
import { colors, fonts, palette } from "../theme";
import { inked } from "../rigs/RigFrame";
import { Sheep } from "../rigs/guests/Sheep";

// ---------------------------------------------------------------- WANTED poster
/** (x, y) = top centre (the staple); w = width. `crown` puts a tiny crown on the mugshot (the loop frame). */
export const WantedPoster: React.FC<{ x: number; y: number; w?: number; rotate?: number; crown?: boolean; tagline?: string; t?: number; flutter?: number }> = ({ x, y, w = 560, rotate = 0, crown = false, tagline = "45 DAYS AT LARGE", t = 0, flutter = 0 }) => {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const k = w / 560;
  const curl = Math.sin(t / 3) * 10 * flutter;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <g transform={`scale(${k})`}>
        <path d={`M -280 0 L 280 0 L ${280 + curl * 0.4} 739 L ${-280 + curl} ${739 + curl * 0.5} Z`} fill="#F1E6C8" stroke={palette.ink} strokeWidth={7} strokeLinejoin="round" />
        <path d="M -260 20 L 260 20 L 260 720 L -260 720 Z" fill="none" stroke="#C9B48A" strokeWidth={4} />
        <text x={0} y={128} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={128} fill={colors.stamp} stroke={palette.ink} strokeWidth={6} paintOrder="stroke" letterSpacing={4}>
          WANTED
        </text>
        {/* mugshot with a height chart */}
        <defs>
          <clipPath id={`mug${id}`}>
            <rect x={-220} y={160} width={440} height={380} />
          </clipPath>
        </defs>
        <rect x={-220} y={160} width={440} height={380} fill="#D9D2C2" stroke={palette.ink} strokeWidth={6} />
        <g clipPath={`url(#mug${id})`}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={i} d={`M -220 ${200 + i * 64} L 220 ${200 + i * 64}`} stroke="#A9A190" strokeWidth={4} />
          ))}
          <Sheep x={-140} y={760} scale={1.65} pose="stand" eye="side" crown={crown} />
        </g>
        <rect x={-220} y={160} width={440} height={380} fill="none" stroke={palette.ink} strokeWidth={6} />
        <text x={0} y={620} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={tagline.length > 14 ? 48 : 56} fill={palette.ink} letterSpacing={1}>
          {tagline}
        </text>
        <path d="M -200 650 L 200 650" stroke={colors.stamp} strokeWidth={6} />
        <text x={0} y={700} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={30} fill="#6A5A40">
          DO NOT TRY TO GRAB
        </text>
        {/* staple */}
        <rect x={-18} y={4} width={36} height={8} rx={2} fill="#8A9098" stroke={palette.ink} strokeWidth={2} />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- food bowl + dust
export const FoodBowl: React.FC<{ x: number; y: number; s?: number; spin?: number; full?: boolean }> = ({ x, y, s = 1, spin = 0, full = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(spin * 0.8) * 8 * Math.min(1, spin / 4)}) scale(${s})`}>
    {full ? (
      <g>
        {[-50, -20, 10, 40, -36, -4, 26].map((cx, i) => (
          <ellipse key={i} cx={cx} cy={-40 - (i > 3 ? 18 : 0)} rx={20} ry={12} {...inked(i % 2 ? "#C9A040" : "#E8C66A", 3)} />
        ))}
      </g>
    ) : null}
    <path d="M -100 -40 L 100 -40 L 76 6 L -76 6 Z" {...inked("#3E7C74", 6)} />
    <path d="M -100 -40 L 100 -40" stroke={colors.paper} strokeWidth={8} strokeLinecap="round" />
  </g>
);

/** A dust cloud in the outline of a running sheep (she was here a frame ago). k = 0..1 dissipation. */
export const ShapeDust: React.FC<{ x: number; y: number; s?: number; k?: number; facing?: 1 | -1 }> = ({ x, y, s = 1, k = 0, facing = 1 }) => {
  const pts: [number, number, number][] = [
    [-120, -150, 50], [-70, -190, 54], [-10, -200, 56], [50, -190, 54], [100, -160, 48], [-110, -110, 44], [-40, -120, 56], [40, -120, 56], [110, -110, 40],
    [150, -220, 40], [180, -250, 38], [200, -220, 30], [-90, -40, 26], [-60, -40, 24], [70, -40, 26], [100, -40, 24], [-150, -140, 26],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} opacity={1 - k}>
      {pts.map(([px, py, r], i) => (
        <circle key={i} cx={px - k * 60 - (i % 3) * k * 20} cy={py - k * 30 * (i % 2)} r={r * (1 + k * 0.6)} fill="#E6CFA0" stroke={palette.ink} strokeWidth={4} opacity={0.95} />
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- calendar
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DEC"];
/** A wall calendar; `month` is shown, `flip` 0..1 animates the page above it lifting away. */
export const WallCalendar: React.FC<{ x: number; y: number; month: string; prev?: string; flip?: number; s?: number; circled?: boolean }> = ({ x, y, month, prev, flip = 1, s = 1, circled = false }) => {
  const page = (m: string) => (
    <g>
      <rect x={-180} y={0} width={360} height={360} rx={10} {...inked(colors.paper, 6)} />
      <rect x={-180} y={0} width={360} height={96} rx={10} {...inked(colors.stamp, 6)} />
      <text x={0} y={68} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={m.length > 7 ? 54 : 64} fill={colors.paper} stroke={palette.ink} strokeWidth={4} paintOrder="stroke">
        {m}
      </text>
      {Array.from({ length: 20 }).map((_, i) => (
        <rect key={i} x={-160 + (i % 5) * 66} y={118 + Math.floor(i / 5) * 56} width={50} height={40} rx={4} fill="#E9DFC9" />
      ))}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -60 -20 L 0 -50 L 60 -20" fill="none" stroke={palette.ink} strokeWidth={5} />
      {page(month)}
      {circled ? <ellipse cx={-94} cy={140} rx={40} ry={30} fill="none" stroke={colors.stamp} strokeWidth={7} /> : null}
      {prev && flip < 1 ? (
        <g transform={`translate(0 ${-flip * 300}) rotate(${-flip * 50} -180 0)`} opacity={1 - flip}>
          {page(prev)}
        </g>
      ) : null}
    </g>
  );
};
export { MONTHS };

// ---------------------------------------------------------------- banner, bush, label
export const WelcomeBanner: React.FC<{ x: number; y: number; w?: number; text?: string; sag?: number }> = ({ x, y, w = 640, text = "WELCOME", sag = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M ${-w / 2 - 20} -60 L ${-w / 2} 0 M ${w / 2 + 20} -60 L ${w / 2} 0`} stroke={palette.ink} strokeWidth={5} />
    <path d={`M ${-w / 2} 0 Q 0 ${30 + sag} ${w / 2} 0 L ${w / 2} 110 Q 0 ${140 + sag} ${-w / 2} 110 Z`} {...inked(colors.lamp, 6)} />
    <text x={0} y={84 + sag * 0.6} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={84} fill={colors.stamp} stroke={palette.ink} strokeWidth={4} paintOrder="stroke" letterSpacing={2}>
      {text}
    </text>
  </g>
);

export const Bush: React.FC<{ x: number; y: number; s?: number; shake?: number }> = ({ x, y, s = 1, shake = 0 }) => (
  <g transform={`translate(${x + Math.sin(shake * 2.2) * 6 * Math.min(1, shake)} ${y}) scale(${s})`}>
    <path d="M -170 0 C -210 -60 -160 -140 -100 -130 C -90 -200 10 -220 40 -160 C 90 -210 190 -170 170 -100 C 220 -70 200 0 170 0 Z" {...inked("#4E8A47", 7)} />
    {[-90, 0, 90, -40, 50].map((lx, i) => (
      <path key={i} d={`M ${lx} ${-50 - (i % 2) * 50} q 20 -20 40 0`} fill="none" stroke="#3A6E36" strokeWidth={6} strokeLinecap="round" />
    ))}
  </g>
);

/** A hand-lettered card on a stick-pin: GOAT? / SHEEP!; `variant` sets the colour. */
export const SignLabel: React.FC<{ x: number; y: number; text: string; rotate?: number; size?: number; tone?: "question" | "answer"; flip?: number }> = ({ x, y, text, rotate = -4, size = 1, tone = "question", flip = 1 }) => {
  const fs = 96 * size;
  const w = text.length * fs * 0.62 + 80 * size;
  const h = fs * 1.35;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${size >= 0 ? flip : 1} 1)`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18 * size} fill={tone === "question" ? colors.lamp : colors.paper} stroke={palette.ink} strokeWidth={7} />
      {tone === "answer" ? <rect x={-w / 2 + 10} y={-h / 2 + 10} width={w - 20} height={h - 20} rx={12} fill="none" stroke={colors.stamp} strokeWidth={6} /> : null}
      <text x={0} y={fs * 0.35} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={fs} fill={tone === "question" ? palette.ink : colors.stamp} stroke={tone === "answer" ? palette.ink : "none"} strokeWidth={4} paintOrder="stroke">
        {text}
      </text>
    </g>
  );
};

// ---------------------------------------------------------------- HTML cards
/** Generic social-app event card (no real platform logo or colours): title, "Going" button, avatars. */
export const SocialEventCard: React.FC<{ title: string; x: number; y: number; w?: number; avatars: React.ReactNode[]; going?: boolean; tilt?: number; scale?: number }> = ({ title, x, y, w = 820, avatars, going = true, tilt = -2, scale = 1 }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, rotate: `${tilt}deg`, scale: String(scale) }}>
    <div style={{ background: colors.paper, border: `7px solid ${colors.ink}`, borderRadius: 34, boxShadow: "12px 14px 0 rgba(0,0,0,0.3)", overflow: "hidden" }}>
      <div style={{ background: "#3E7C74", height: 150, borderBottom: `7px solid ${colors.ink}`, display: "flex", alignItems: "center", gap: 18, padding: "0 34px" }}>
        <div style={{ width: 96, height: 96, borderRadius: 18, background: colors.paper, border: `5px solid ${colors.ink}`, fontFamily: fonts.display, fontWeight: 800, fontSize: 30, lineHeight: 1, color: colors.stamp, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 22 }}>NOV</span>
          <span style={{ fontSize: 44, color: colors.ink }}>11</span>
        </div>
        <div style={{ fontFamily: fonts.mono, fontWeight: 800, fontSize: 30, color: colors.paper, letterSpacing: 2 }}>EVENT</div>
      </div>
      <div style={{ padding: "26px 36px 30px" }}>
        <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 70, lineHeight: 1.0, color: colors.ink, letterSpacing: -1 }}>{title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 24 }}>
          <div style={{ background: going ? colors.lamp : "#E9DFC9", border: `5px solid ${colors.ink}`, borderRadius: 999, padding: "6px 30px 10px", fontFamily: fonts.display, fontWeight: 800, fontSize: 48, color: colors.ink }}>✔ Going</div>
          <div style={{ display: "flex", alignItems: "center" }}>{avatars}</div>
        </div>
      </div>
    </div>
  </div>
);

/** One round avatar for SocialEventCard (children = an SVG face in a 100x100 box), popping in at k. */
export const Avatar: React.FC<{ k: number; bg: string; children?: React.ReactNode; size?: number; ring?: string }> = ({ k, bg, children, size = 96, ring = colors.ink }) =>
  k <= 0 ? null : (
    <div style={{ width: size, height: size, marginLeft: -22, borderRadius: "50%", background: bg, border: `5px solid ${ring}`, overflow: "hidden", scale: String(k), boxShadow: `0 0 0 4px ${colors.paper}` }}>
      <svg width={size} height={size} viewBox="0 0 100 100">
        {children}
      </svg>
    </div>
  );

/** Generic social post: an avatar dot, a bold line of text and an icon row. */
export const SocialPost: React.FC<{ x: number; y: number; w?: number; text: string; sub?: string; icon?: React.ReactNode; tilt?: number; scale?: number }> = ({ x, y, w = 840, text, sub, icon, tilt = 2, scale = 1 }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, rotate: `${tilt}deg`, scale: String(scale) }}>
    <div style={{ background: colors.paper, border: `7px solid ${colors.ink}`, borderRadius: 34, boxShadow: "12px 14px 0 rgba(0,0,0,0.3)", padding: "28px 36px 34px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 70, height: 70, borderRadius: "50%", background: "#5A9A4A", border: `5px solid ${colors.ink}` }} />
        <div style={{ height: 22, width: 260, borderRadius: 11, background: "#D9D2C2" }} />
      </div>
      <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 112, lineHeight: 1.0, color: colors.stamp, marginTop: 22, letterSpacing: -2, WebkitTextStroke: `3px ${colors.ink}` }}>{text}</div>
      {sub ? <div style={{ fontFamily: fonts.display, fontWeight: 600, fontSize: 44, color: colors.ink, marginTop: 10 }}>{sub}</div> : null}
      {icon ? <div style={{ marginTop: 18 }}>{icon}</div> : null}
    </div>
  </div>
);

/** A photo print: frames any full-frame (1080x1920) scene, cropped to `crop` (x, y, w, h in scene px). */
export const Polaroid: React.FC<{ x: number; y: number; w: number; crop: { x: number; y: number; w: number; h: number }; rotate?: number; children: React.ReactNode }> = ({ x, y, w, crop, rotate = 0, children }) => {
  const k = w / crop.w;
  const h = crop.h * k;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w + 36, height: h + 100, background: colors.paper, border: `6px solid ${colors.ink}`, borderRadius: 8, padding: 18, boxSizing: "border-box", rotate: `${rotate}deg`, boxShadow: "10px 12px 0 rgba(0,0,0,0.35)" }}>
      <div style={{ position: "relative", width: w - 12, height: h, overflow: "hidden", border: `4px solid ${colors.ink}` }}>
        <div style={{ position: "absolute", left: -crop.x * k, top: -crop.y * k, width: 1080, height: 1920, transformOrigin: "0 0", scale: String(k) }}>{children}</div>
      </div>
    </div>
  );
};
