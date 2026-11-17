// GuessCloud: Mr. Sure's guesses ALWAYS appear here, never in the fact pill (show-bible.md
// "Guess vs fact"). It is everything the CaptionPill is not: a wobbly, lumpy thought-cloud in warm
// lamp-pale (the pill is a flat paper capsule), tilted text, a trail of bubbles to his head, and a
// small ink "GUESS" tag pinned to its corner. At the end of every reel it floats back and POPS.
import React from "react";
import { noise2D } from "@remotion/noise";
import { interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fonts, palette, wordCount } from "../theme";
import { springAt } from "../lib/springs";

export type GuessCloudProps = {
  text: string;
  /** Cloud centre, px. */
  x: number;
  y: number;
  /** Cloud width, px (height follows the text). */
  w?: number;
  /** Where the bubble trail points (his head), px. */
  tailTo?: { x: number; y: number };
  /** Frame (relative) it pops in. */
  at?: number;
  /** Frame (relative) it bursts like a balloon. */
  popAt?: number;
  fontSize?: number;
  tilt?: number;
  /** 0..1: the right half sags like a leaking balloon (a guess that is only half wrong). */
  deflate?: number;
};

const FILL = palette.lampPale;

/** Lumpy cloud outline around an ellipse; every bump wobbles with noise (never a clean pill). */
const cloud = (rx: number, ry: number, frame: number, seed: string, bumps = 11, deflate = 0) => {
  // the leaking side: x > 0 shrinks towards the centre line and sags
  const sagK = (x: number) => (deflate > 0 ? Math.max(0, Math.min(1, x / (rx * 0.5))) * deflate : 0);
  const pts = Array.from({ length: bumps }, (_, i) => {
    const a = (i / bumps) * Math.PI * 2 + 0.3;
    const wob = 1 + noise2D(`${seed}-r`, i * 0.9, frame / 14) * 0.05;
    const x0 = Math.cos(a) * rx * wob;
    const y0 = Math.sin(a) * ry * wob;
    const k = sagK(x0);
    return { x: x0 * (1 - 0.16 * k), y: y0 * (1 - 0.55 * k) + ry * 0.62 * k };
  });
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < bumps; i++) {
    const p0 = pts[i];
    const p1 = pts[(i + 1) % bumps];
    const mx = (p0.x + p1.x) / 2;
    const my = (p0.y + p1.y) / 2;
    const ol = Math.hypot(mx, my) || 1;
    const bulge = (34 + noise2D(`${seed}-b`, i, frame / 18) * 8 + (i % 3) * 6) * (1 - 0.75 * sagK(mx));
    d += ` Q ${(mx + (mx / ol) * bulge).toFixed(1)} ${(my + (my / ol) * bulge).toFixed(1)} ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }
  return d + " Z";
};

export const GuessCloud: React.FC<GuessCloudProps> = ({ text, x, y, w = 560, tailTo, at = 0, popAt, fontSize = 64, tilt = -4, deflate = 0 }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  if (frame < at) return null;
  const over = wordCount(text) > 7;
  const pop = springAt(frame, fps, at, "pop");
  const popped = popAt !== undefined && frame >= popAt;
  const pf = popped ? frame - (popAt as number) : 0;
  // balloon: swells for 3 frames before the burst
  const swell = popAt !== undefined && !popped ? interpolate(frame, [popAt - 4, popAt], [1, 1.12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  const rx = w / 2 - 30;
  const lines = text.length > 14 ? 2 : 1;
  const ry = fontSize * (lines === 2 ? 1.15 : 0.78) + 18;
  const d = cloud(rx, ry, frame, "guess", 11, deflate);
  const tag = (
    <g transform={`translate(${-rx * 0.78} ${-ry - 26}) rotate(-12)`}>
      <rect x={-8} y={-8} width={172} height={66} rx={14} fill={colors.paper} />
      <rect x={0} y={0} width={156} height={50} rx={10} fill={colors.ink} />
      <circle cx={22} cy={25} r={7} fill={colors.lamp} />
      <text x={92} y={38} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={34} fill={colors.lamp} letterSpacing={2}>
        GUESS
      </text>
    </g>
  );
  // trail of three shrinking bubbles towards the thinker
  const trail = tailTo
    ? [0.3, 0.58, 0.82].map((u, i) => {
        const bx = x + (tailTo.x - x) * u;
        const by = y + ry * 0.6 + (tailTo.y - y - ry * 0.6) * u;
        const r = (24 - i * 6) * springAt(frame, fps, at + 2 + i * 2, "pop");
        return (
          <g key={i}>
            <circle cx={bx} cy={by} r={r + 5} fill={colors.paper} />
            <circle cx={bx} cy={by} r={r} fill={FILL} stroke={colors.ink} strokeWidth={5} />
          </g>
        );
      })
    : null;

  if (popped) {
    // burst: ink spikes, torn cloud scraps flying out, the words tumbling, a POP! on mute
    if (pf > 14) return null;
    const k = pf / 14;
    const scraps = Array.from({ length: 9 }, (_, i) => {
      const a = (i / 9) * Math.PI * 2 + random(`scrap-${i}`) * 0.5;
      const dist = (rx * 0.5 + 260 * Math.min(1, pf / 6)) * (0.8 + random(`scrap-d-${i}`) * 0.4);
      const sx = Math.cos(a) * dist;
      const sy = Math.sin(a) * dist * 0.7 + pf * pf * 0.8;
      const s = (1 - k * 0.6) * (0.7 + random(`scrap-s-${i}`) * 0.6);
      return (
        <g key={i} transform={`translate(${sx.toFixed(1)} ${sy.toFixed(1)}) rotate(${(random(`scrap-r-${i}`) - 0.5) * 140 + pf * 12}) scale(${s.toFixed(3)})`}>
          <path d="M -40 10 Q -46 -24 -12 -26 Q 0 -48 26 -30 Q 52 -26 44 4 Q 30 18 6 8 Q -14 22 -40 10 Z" fill={FILL} stroke={colors.ink} strokeWidth={5} strokeLinejoin="round" />
        </g>
      );
    });
    const spikes = Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      const r0 = rx * (0.55 + Math.min(1, pf / 5) * 0.35);
      const r1 = r0 + 90 * (1 - k);
      return (
        <path
          key={i}
          d={`M ${(Math.cos(a) * r0).toFixed(1)} ${(Math.sin(a) * r0 * 0.7).toFixed(1)} L ${(Math.cos(a) * r1).toFixed(1)} ${(Math.sin(a) * r1 * 0.7).toFixed(1)}`}
          stroke={colors.ink}
          strokeWidth={11 * (1 - k) + 3}
          strokeLinecap="round"
        />
      );
    });
    const words = text.split(/\s+/);
    return (
      <svg width={width} height={height} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
        <g transform={`translate(${x} ${y})`}>
          {spikes}
          {scraps}
          {words.map((wd, i) => (
            <text
              key={i}
              x={(i - (words.length - 1) / 2) * fontSize * 2.1}
              y={pf * pf * 1.6 + i * 10}
              transform={`rotate(${(i % 2 ? 1 : -1) * (10 + pf * 3)} ${(i - (words.length - 1) / 2) * fontSize * 2.1} ${pf * pf * 1.6})`}
              textAnchor="middle"
              fontFamily={fonts.display}
              fontWeight={800}
              fontSize={fontSize * 0.8}
              fill={colors.ink}
              stroke={colors.paper}
              strokeWidth={8}
              paintOrder="stroke"
              opacity={1 - k * 0.7}
            >
              {wd}
            </text>
          ))}
          <g transform={`rotate(-8) scale(${(0.7 + 0.3 * Math.min(1, pf / 3)).toFixed(3)})`}>
            <text x={0} y={-ry - 40} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={96} fill={colors.lamp} stroke={colors.ink} strokeWidth={14} paintOrder="stroke" letterSpacing={2}>
              POP!
            </text>
          </g>
        </g>
      </svg>
    );
  }

  const scale = (0.3 + 0.7 * pop) * swell;
  return (
    <svg width={width} height={height} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
      {trail}
      <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${scale.toFixed(4)})`}>
        {/* paper halo so the cloud reads on the night wall and on the field */}
        <path d={d} fill={colors.paper} stroke={colors.paper} strokeWidth={22} strokeLinejoin="round" />
        <path d={d} fill={FILL} stroke={over ? colors.stamp : colors.ink} strokeWidth={7} strokeLinejoin="round" />
        {/* a dashed inner line: "imagined", not printed */}
        <path d={d} fill="none" stroke={palette.lampDeep} strokeWidth={4} strokeDasharray="14 12" transform="scale(0.86)" />
        <foreignObject x={-rx} y={-ry} width={rx * 2 * (1 - 0.2 * deflate)} height={ry * 2}>
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              fontFamily: fonts.display,
              fontWeight: 800,
              fontSize,
              lineHeight: 1.0,
              color: colors.ink,
              letterSpacing: -0.5,
            }}
          >
            {text}
          </div>
        </foreignObject>
        {tag}
      </g>
    </svg>
  );
};
