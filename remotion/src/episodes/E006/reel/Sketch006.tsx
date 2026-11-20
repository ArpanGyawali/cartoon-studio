// Sketch #006 "I Can't Wait" (conversation joke, script v1.1): the animated reel. 1080x1920, 30 fps.
// Shots follow the approved storyboard v2 (../Storyboard.tsx: cast, sets, props, framings). Timings: ./timing.ts.
// Faces first: push-ins on every beat, Rhubarb lip sync on every line, seeded blinks, brow anticipation,
// and a held expression on each punchline (3 collapse, 4 idea, 5 pale side-eye, 6c sorry, 6e foam face).
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, random, Sequence, staticFile, useCurrentFrame } from "remotion";
import { fonts } from "../../../theme";
import { blink } from "../../../lib/springs";
import { Proof } from "../../../rigs/Proof";
import {
  Candle, Car, Character, ChocolateBar, FoamBlob, FoamFace, FoamSnowman, FoamSplat, HotWaterBottle, INK, inked, toScene,
  type Arms, type Expr, type MouthKind, type Prop, type Pt,
} from "../../../sketch/kit";
import { LR, LivingRoomBack, LivingRoomFront } from "../../../sets/SketchLivingRoom";
import { CarBack, CarFront } from "../../../sets/SketchCar";
import { StreetBack, StreetWall } from "../../../sets/SketchStreet";
import {
  BOY, BOY_LR, BOY_PALE, BOY_ST, BOY_WIN, CallScreen, Dust, E6, GIRL, MotionWiggle, NB_ST, NEIGHBOUR, PROOF_WALL, PhoneOnShoulder, Ting,
  armsBlast, armsDroop, armsNb, crop, headOf,
} from "../Storyboard";
import { CUTS, K, LINES, SHOTS, TOTAL, type Line } from "./timing";
import { CUES, WORDS } from "./cues";
import { existsSfx, SFX } from "./sfx";

export const SKETCH006_FRAMES = TOTAL;

// ---------- helpers ----------
const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
const ramp = (f: number, a: number, b: number, ease = Easing.inOut(Easing.cubic)) => ease(clamp01((f - a) / (b - a)));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpPt = (a: Pt, b: Pt, t: number): Pt => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const mixExpr = (a: Expr, b: Expr, t: number): Expr => ({
  lid: lerp(a.lid, b.lid, t),
  eyeScale: lerp(a.eyeScale, b.eyeScale, t),
  pupilScale: lerp(a.pupilScale, b.pupilScale, t),
  look: lerpPt(a.look, b.look, t),
  brows: [lerpPt(a.brows[0], b.brows[0], t), lerpPt(a.brows[1], b.brows[1], t)],
  mouth: t < 0.5 ? a.mouth : b.mouth,
  tilt: lerp(a.tilt, b.tilt, t),
  sweat: t < 0.5 ? a.sweat : b.sweat,
  tremble: t < 0.5 ? a.tremble : b.tremble,
  blush: t < 0.5 ? a.blush : b.blush,
});
const mixArms = (a: Arms, b: Arms, t: number): Arms => ({
  frontElbow: lerpPt(a.frontElbow, b.frontElbow, t),
  frontHand: lerpPt(a.frontHand, b.frontHand, t),
  backElbow: lerpPt(a.backElbow, b.backElbow, t),
  backHand: lerpPt(a.backHand, b.backHand, t),
  backHidden: t < 0.5 ? a.backHidden : b.backHidden,
});
/** Blend through a list of [frame, value] keys (eased per segment). */
const keysExpr = (f: number, keys: [number, Expr][]): Expr => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (f < keys[i][0]) return mixExpr(keys[i - 1][1], keys[i][1], ramp(f, keys[i - 1][0], keys[i][0]));
  return keys[keys.length - 1][1];
};
const keysArms = (f: number, keys: [number, Arms][]): Arms => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (f < keys[i][0]) return mixArms(keys[i - 1][1], keys[i][1], ramp(f, keys[i - 1][0], keys[i][0]));
  return keys[keys.length - 1][1];
};
const withBlink = (e: Expr, f: number, seed: string): Expr => ({ ...e, lid: Math.max(e.lid, blink(f, 30, seed)) });
const pop = (f: number, at: number, len = 6) => interpolate(f - at, [0, len * 0.6, len], [0, 1.12, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

const takeFrames = (l: Line) => Math.ceil(CUES[l.id][CUES[l.id].length - 1].end * 30);
const lineAt = (f: number, who: "boy" | "girl"): Line | undefined => [...LINES].reverse().find((l) => l.who === who && f >= l.at && f < l.at + takeFrames(l));
/** Rhubarb mouth for whoever is talking; X (rest) falls back to the expression's own mouth. */
const talk = (f: number, who: "boy" | "girl"): MouthKind | undefined => {
  const l = lineAt(f, who);
  if (!l) return undefined;
  const t = (f - l.at) / 30;
  const c = CUES[l.id].find((q) => t >= q.start && t < q.end);
  return !c || c.value === "X" ? undefined : (c.value as MouthKind);
};
const crops = (a: [number, number, number], b: [number, number, number], t: number) => crop(lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t));

const View: React.FC<{ v: string; children: React.ReactNode }> = ({ v, children }) => (
  <svg x={0} y={0} width={1080} height={1920} viewBox={v} preserveAspectRatio="xMidYMid slice">{children}</svg>
);

/** Proof hosted in the scene (her rig is its own nested <svg>); ground point x, y. */
const ProofHost: React.FC<{ x: number; y: number; s: number; lid?: number; look?: Pt; tilt?: number; ears?: number; foam?: number }> = ({ x, y, s, lid, look = [-0.9, -0.1], tilt = 0, ears, foam = 0 }) => (
  <g>
    <svg x={x - 320 * s} y={y - 520 * s} width={640 * s} height={550 * s} overflow="visible">
      <Proof x={0} y={0} scale={s} facing={-1} pose="sit" lid={lid} lookAt={{ x: look[0], y: look[1] }} breathe={false} blinkSeed="r6" rim={false} headTilt={tilt} ears={ears} />
    </svg>
    {foam > 0 ? <g transform={`translate(${x - 46 * s} ${y - 452 * s}) scale(${foam})`}><FoamBlob x={0} y={0} rx={70 * s} ry={42 * s} n={7} seed={12} lw={4} /></g> : null}
  </g>
);

// ---------- captions (word-synced from words.json, 2-4 words a page, key words highlighted) ----------
const CAP_Y = 1385;
const CAP_Y_TOP = 400; // shot 1: his face hangs low (upside down), so the captions go up top
const norm = (w: string) => w.toLowerCase().replace(/[^a-z']/g, "");
const pagesOf = (l: Line) => {
  const n = WORDS[l.id].length;
  let sizes = l.pages;
  if (sizes.reduce((a, b) => a + b, 0) !== n) {
    // the take's words differ from the script split: 3 a page, no orphan
    sizes = [];
    let left = n;
    while (left > 0) {
      const k = left === 4 ? 2 : Math.min(3, left);
      sizes.push(k);
      left -= k;
    }
  }
  const out: { first: number; n: number }[] = [];
  let i = 0;
  for (const k of sizes) {
    out.push({ first: i, n: k });
    i += k;
  }
  return out;
};
const Captions: React.FC<{ f: number }> = ({ f }) => {
  // the most recently started line that is still talking (lines overlap in the phone call)
  const live = LINES.filter((q) => f >= q.at && f < q.at + Math.round(WORDS[q.id][WORDS[q.id].length - 1].end * 30) + 8);
  const l = live[live.length - 1];
  if (!l) return null;
  const words = WORDS[l.id];
  const t = (f - l.at) / 30;
  let wi = 0;
  words.forEach((w, i) => {
    if (t >= w.start + (i === 0 ? 0.05 : 0) - 0.02) wi = i;
  });
  const pages = pagesOf(l);
  const page = pages.find((p) => wi >= p.first && wi < p.first + p.n) ?? pages[pages.length - 1];
  const pageStart = l.at + Math.round(words[page.first].start * 30);
  const k = interpolate(f - pageStart, [0, 5], [0.8, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.2, 1.6, 0.4, 1) });
  const txt = (i: number) => (l.upper?.includes(norm(words[i].text)) ? words[i].text.toUpperCase() : words[i].text);
  const shown = Array.from({ length: page.n }, (_, j) => txt(page.first + j));
  const text = shown.join(" ");
  const size = 64;
  const width = Math.max(240, text.length * size * 0.5 + 90);
  return (
    <g transform={`translate(540 ${f < SHOTS.s2.from ? CAP_Y_TOP : CAP_Y}) scale(${k})`}>
      <rect x={-width / 2} y={-size * 0.95} width={width} height={size * 1.75} rx={size * 0.87} fill="#F7F3E9" stroke={INK} strokeWidth={5} />
      <text x={0} y={size * 0.33} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={size}>
        {shown.map((w, j) => {
          const idx = page.first + j;
          return (
            <tspan key={j} fill={l.hot.includes(norm(words[idx].text)) ? "#E4572E" : INK} opacity={idx <= wi ? 1 : 0.45}>
              {(j ? " " : "") + w}
            </tspan>
          );
        })}
      </text>
    </g>
  );
};

const Sound: React.FC = () => (
  <>
    {LINES.map((l) => {
      const len = takeFrames(l) + 6;
      const ph = l.phone !== undefined ? Math.min(len, l.phone - l.at) : 0; // frames heard through his phone
      return (
        <React.Fragment key={l.id}>
          {ph > 0 ? (
            <Sequence from={l.at} durationInFrames={ph} layout="none">
              <Audio src={staticFile(`episodes/006/mix/${l.id}_phone.wav`)} volume={l.gain} />
            </Sequence>
          ) : null}
          {ph < len ? (
            <Sequence from={l.at + ph} durationInFrames={len - ph} layout="none">
              <Audio src={staticFile(`episodes/006/voice/${l.id}.wav`)} startFrom={ph} volume={l.gain} />
            </Sequence>
          ) : null}
        </React.Fragment>
      );
    })}
    {SFX.filter((s) => existsSfx(s.file)).map((s, i) => (
      <Sequence key={i} from={s.at} durationInFrames={s.frames} layout="none">
        <Audio src={staticFile(`episodes/006/sfx/${s.file}`)} volume={s.gain} />
      </Sequence>
    ))}
  </>
);

// ---------- shared bits ----------
const hLR = headOf(BOY_LR);
const PhoneTalk: React.FC<{ f: number; on: boolean }> = ({ f, on }) => (
  <g>
    {PhoneOnShoulder}
    {on ? (
      <g fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={0.85}>
        {[0, 1].map((i) => {
          const k = ((f * 0.12 + i * 0.5) % 1 + 1) % 1;
          return <path key={i} d={`M ${-205 - k * 26} ${10 - 18 - k * 10} q ${-14 - k * 8} ${28 + k * 10} 0 ${56 + k * 20}`} opacity={1 - k} />;
        })}
      </g>
    ) : null}
  </g>
);
const Mist: React.FC<{ x: number; y: number; dir: 1 | -1; o?: number; drift?: number }> = ({ x, y, dir, o = 0.85, drift = 0 }) => (
  <g opacity={o} transform={`translate(${x} ${y + drift})`}>
    {[[0, 0, 26], [44, -14, 34], [92, -6, 30], [130, -22, 22]].map(([dx, dy, r], i) => <circle key={i} cx={dir * dx} cy={dy} r={r} fill="#E8F1F8" stroke="#A9C3D6" strokeWidth={3} />)}
    {[[18, 18], [66, -40], [110, 14], [150, -6]].map(([dx, dy], i) => <circle key={`d${i}`} cx={dir * dx} cy={dy} r={5} fill="#A9C3D6" />)}
  </g>
);
const Sparkle: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) =>
  s <= 0 ? null : <path transform={`translate(${x} ${y}) scale(${s})`} d="M 0 -22 L 6 -6 L 22 0 L 6 6 L 0 22 L -6 6 L -22 0 L -6 -6 Z" {...inked("#FFE08A", 3)} />;
const Match: React.FC<{ x: number; y: number; lit: number }> = ({ x, y, lit }) => (
  <g transform={`translate(${x} ${y}) rotate(35)`}>
    <path d="M 0 0 L 0 -70" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    <path d="M 0 0 L 0 -70" stroke="#E9C98F" strokeWidth={5} strokeLinecap="round" />
    <circle cx={0} cy={-72} r={8} {...inked("#C0392B", 3)} />
    {lit > 0 ? (
      <g transform={`translate(0 -84) scale(${lit})`}>
        <path d="M 0 -40 C 12 -22 14 -8 0 0 C -14 -8 -12 -22 0 -40 Z" {...inked("#FFB547", 3.5)} />
        <path d="M 0 -24 C 5 -16 6 -8 0 -4 C -6 -8 -5 -16 0 -24 Z" fill="#FFF3B0" />
      </g>
    ) : null}
  </g>
);

// ---------- the living room ----------
const CANDLE1 = { x: 830, y: LR.tableTop + 2, s: 0.95 };
const A1 = {
  rest: { frontElbow: [110, -250], frontHand: [130, -210], backElbow: [-40, -270], backHand: [-30, -200], backHidden: true } as Arms,
  spritzA: { frontElbow: [160, -240], frontHand: [100, -310], backElbow: [-40, -270], backHand: [-30, -200], backHidden: true } as Arms,
  spritzB: { frontElbow: [110, -250], frontHand: [-40, -320], backElbow: [-40, -270], backHand: [-30, -200], backHidden: true } as Arms,
  gun: { frontElbow: [120, -380], frontHand: [230, -420], backElbow: [-40, -270], backHand: [-30, -200], backHidden: true } as Arms,
  gunUp: { frontElbow: [120, -390], frontHand: [222, -450], backElbow: [-40, -270], backHand: [-30, -200], backHidden: true } as Arms,
  match: { frontElbow: [160, -300], frontHand: [232, -258], backElbow: [-40, -270], backHand: [-30, -200], backHidden: true } as Arms,
  pump: { frontElbow: [150, -410], frontHand: [120, -560], backElbow: [-20, -400], backHand: [-60, -540] } as Arms,
  sprawl: { frontElbow: [120, -470], frontHand: [150, -610], backElbow: [-60, -300], backHand: [20, -250] } as Arms,
};

/** The chips bag (generic, no brand) and loose chips. */
const ChipsBag: React.FC<{ x: number; y: number; rot: number; s?: number }> = ({ x, y, rot, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -60 -70 L 60 -70 L 52 70 L -52 70 Z" {...inked("#F2B84B", 5)} />
    <path d="M -60 -70 l 10 -10 l 10 10 l 10 -10 l 10 10 l 10 -10 l 10 10 l 10 -10 l 10 10 l 10 -10 l 10 10 l 10 -10 l 10 10" fill="none" stroke={INK} strokeWidth={4} />
    <ellipse cx={0} cy={6} rx={34} ry={26} fill="#E4572E" />
    <text x={0} y={16} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={26} fill="#FFFFFF">CHIPS</text>
  </g>
);
const Chip: React.FC<{ x: number; y: number; rot: number; s?: number }> = ({ x, y, rot, s = 1 }) => (
  <path transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} d="M -16 -6 Q -4 -18 14 -8 Q 20 6 4 12 Q -16 12 -16 -6 Z" {...inked("#F6CF6B", 3)} />
);
const CHIP_BITS = Array.from({ length: 14 }, (_, i) => ({ dx: (random(`cx${i}`) - 0.5) * 900, up: 300 + random(`cu${i}`) * 520, rot: random(`cr${i}`) * 720 - 360, s: 0.8 + random(`cs${i}`) * 0.7 }));

/** Shots 1-2: sprawled upside down on the sofa (feet over the backrest), then the spring up. */
const SPRAWL = { x: 430, y: 1108, rot: 160, scale: 0.85 };
const LAZY: Expr = { lid: 0.62, eyeScale: 1, pupilScale: 1, look: [0.2, 0.1], brows: [[-0.1, -0.15], [-0.1, -0.15]], mouth: "flat", tilt: 0 };
const POP: Expr = { lid: 0, eyeScale: 1.45, pupilScale: 0.55, look: [0.3, 0], brows: [[1.1, 1.1], [1.1, 1.1]], mouth: "o", tilt: -4 };
const Shot12: React.FC<{ f: number }> = ({ f }) => {
  const sp = f >= K.spring.from ? ramp(f, K.spring.from, K.spring.to, Easing.out(Easing.back(1.3))) : 0;
  const spLin = ramp(f, K.spring.from, K.spring.to, Easing.linear);
  const ox = lerp(SPRAWL.x, BOY_LR.x, sp);
  const oy = lerp(SPRAWL.y, BOY_LR.y, spLin) - Math.sin(spLin * Math.PI) * 260;
  const rot = lerp(SPRAWL.rot, 0, sp);
  const sc = lerp(SPRAWL.scale, BOY_LR.scale, spLin);
  const land = f >= K.spring.to && f < K.spring.to + 5 ? 1 - Math.sin(((f - K.spring.to) / 5) * Math.PI) * 0.08 : 1;
  const up = f >= K.spring.from;
  const picked = f >= K.ring.pick;
  const ringing = !picked;
  // expression: lazy and half-asleep, then eyes POP, then the gleeful grin with the brow wiggle on "WAIT"
  const waitAt = (LINES.find((l) => l.id === "boy_01")?.at ?? 0) + Math.round((WORDS.boy_01.find((w) => /wait/i.test(w.text))?.start ?? 0.9) * 30);
  let e: Expr = withBlink(LAZY, f, "b1lazy");
  if (up) e = keysExpr(f, [[K.spring.from, POP], [K.spring.to + 10, POP], [waitAt - 4, { ...E6.grin, eyeScale: 1.3 }]]);
  const wig = up && f >= waitAt ? Math.sin(f * 1.4) * 0.35 : 0;
  e = { ...e, brows: [[e.brows[0][0] + wig, e.brows[0][1] + wig], [e.brows[1][0] + wig, e.brows[1][1] + wig]] };
  const arms = up ? mixArms(A1.sprawl, f >= waitAt - 6 ? A1.pump : A1.rest, ramp(f, K.spring.from, K.spring.to + 4)) : A1.sprawl;
  // the bag on his belly (follows him until the spring), chips everywhere after
  const belly = [SPRAWL.x + 70, SPRAWL.y + 140] as Pt;
  const fly = (f - K.spring.from) / 30;
  const g = 1500;
  const buzz = ringing && f % 4 < 2 ? 3 : -3;
  const crumbs = [[-40, 20, 30], [30, 50, -40], [70, -10, 80], [-10, 80, 10]];
  const v = up
    ? crops([560, 1150, 700], [hLR[0] + 40, hLR[1] + 60, 560], ramp(f, K.spring.from, K.spring.to + 6, Easing.out(Easing.cubic)))
    : crops([640, 1205, 500], [640, 1210, 470], ramp(f, 0, K.spring.from));
  const girlOn = !!talk(f, "girl");
  return (
    <View v={v}>
      <LivingRoomBack />
      <g transform={`translate(${ox} ${oy}) rotate(${rot}) scale(1 ${land})`}>
        <Character
          look={BOY} expr={e} mouth={talk(f, "boy")} x={0} y={0} scale={sc} facing={1} arms={arms}
          headOverlay={
            <g>
              {picked ? <PhoneTalk f={f} on={girlOn} /> : null}
              {!up ? <Chip x={-10} y={-96} rot={20} s={1.3} /> : null}
            </g>
          }
        />
      </g>
      {!up ? (
        <g>
          <ChipsBag x={belly[0]} y={belly[1]} rot={-22} />
          {crumbs.map(([dx, dy, r], i) => <Chip key={i} x={belly[0] + dx} y={belly[1] + dy} rot={r} />)}
          {!picked ? (
            <g transform={`translate(${belly[0] + 110 + buzz} ${belly[1] - 30}) rotate(-30)`}>
              <rect x={-36} y={-64} width={72} height={128} rx={12} {...inked("#3A3D46", 4.5)} />
              <rect x={-28} y={-54} width={56} height={100} rx={6} fill="#7FD1C8" />
              <g fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round">
                <path d="M -60 -50 q -16 30 0 60 M -80 -64 q -22 44 0 88 M 60 -50 q 16 30 0 60 M 80 -64 q 22 44 0 88" opacity={f % 8 < 5 ? 1 : 0.35} />
              </g>
            </g>
          ) : null}
        </g>
      ) : (
        <g>
          {fly < 1.6 ? <ChipsBag x={belly[0] - 260 * fly} y={belly[1] - 700 * fly + 0.5 * g * fly * fly} rot={-22 + fly * 500} /> : null}
          {CHIP_BITS.map((c, i) => {
            const y = belly[1] - c.up * fly + 0.5 * g * fly * fly;
            return y < 1950 ? <Chip key={i} x={belly[0] + c.dx * fly} y={y} rot={c.rot * fly} s={c.s * 1.3} /> : null;
          })}
          {f >= waitAt ? <MotionWiggle x={hLR[0] + 40} y={hLR[1] - 215} s={1.1 * pop(f, waitAt, 4)} /> : null}
        </g>
      )}
    </View>
  );
};

/** Shot 3: the gleeful prep montage (candle, finger-gun, cologne); her "One thing..." lands mid-spritz. */
const Shot3: React.FC<{ f: number }> = ({ f }) => {
  const turned = f >= K.gun.from + 1 && f < K.gun.to;
  const arms = keysArms(f, [
    [K.match.from, A1.rest], [K.match.from + 5, A1.match], [K.match.to - 2, A1.match],
    [K.gun.from + 1, A1.gun], [K.gun.click, A1.gunUp], [K.gun.click + 3, A1.gun],
    [K.spritzA.from, A1.rest], [K.spritzA.mist, A1.spritzA], [K.spritzB.from, A1.spritzA], [K.spritzB.mist, A1.spritzB],
  ]);
  const holding = f >= K.spritzA.from - 4;
  const mist = (f >= K.spritzA.mist && f < K.spritzA.mist + 7 ? -1 : f >= K.spritzB.mist && (f < K.spritzB.mist + 7 || (f - K.spritzB.mist) % 12 < 5) ? 1 : undefined) as 1 | -1 | undefined;
  const props: Prop[] = holding ? [{ kind: "cologne", hand: "front", angle: f >= K.spritzB.from ? 10 : -10, mist }] : [];
  const wig = f >= K.gun.click - 2 && f < K.gun.to ? Math.sin(f * 1.4) * 0.35 : 0;
  const base: Expr = turned ? { ...E6.grin, look: [1, 0], lid: 0.2, mouth: "smirk" } : E6.grin;
  const e: Expr = { ...base, brows: [[base.brows[0][0] + wig, base.brows[0][1] + wig], [base.brows[1][0] + wig, base.brows[1][1] + wig]] };
  const lean = f < K.match.to ? 8 * ramp(f, K.match.from, K.match.from + 5) * (1 - ramp(f, K.match.to - 4, K.match.to)) : -3;
  const hand = toScene(BOY_LR, arms.frontHand);
  const w = interpolate(f, [SHOTS.s3.from, SHOTS.s3.to], [620, 560]);
  const lit = f >= K.match.lit;
  const strike = interpolate(f, [K.match.strike, K.match.strike + 3, K.match.strike + 6], [0, 1.6, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const girlOn = !!talk(f, "girl");
  return (
    <View v={crop(hLR[0] + 110, hLR[1] + 70, w)}>
      <LivingRoomBack />
      {f >= K.spritzA.mist + 7 ? <Mist x={hLR[0] - 60} y={hLR[1] + 150} dir={-1} o={0.55} drift={-(f - K.spritzA.mist) * 0.2} /> : null}
      <Character
        look={BOY} expr={withBlink(e, f, "b3")} mouth={talk(f, "boy")} {...BOY_LR} facing={turned ? -1 : 1} x={turned ? BOY_LR.x + 25 : BOY_LR.x} lean={lean}
        arms={arms} props={props} headOverlay={<PhoneTalk f={f} on={girlOn} />}
      />
      <LivingRoomFront />
      <Candle x={CANDLE1.x} y={CANDLE1.y} s={CANDLE1.s} lit={lit} />
      {f < K.match.to ? <Match x={hand[0] + 6} y={hand[1] + 4} lit={f >= K.match.strike ? strike : 0} /> : null}
      {turned ? <Sparkle x={hLR[0] - 120} y={hLR[1] + 40} s={pop(f, K.gun.click, 5) * (1 - ramp(f, K.gun.to - 3, K.gun.to))} /> : null}
    </View>
  );
};

// ---------- her car ----------
const GIRL_CAR = { x: 650, y: 1640, scale: 1.3, facing: -1 as const };
const gCar = headOf(GIRL_CAR, "sit");
const WHEEL: Arms = { frontElbow: [190, -320], frontHand: [262, -400], backElbow: [150, -300], backHand: [250, -470] };
const GirlInCar: React.FC<{ f: number; e: Expr; arms?: Arms; lean?: number }> = ({ f, e, arms = WHEEL, lean = 0 }) => {
  const bob = Math.sin(f * 0.45) * 3 + Math.sin(f * 1.3) * 1.2;
  return (
    <g>
      <CarBack />
      <g opacity={0.5}>
        {[0, 1, 2].map((i) => {
          const k = ((f * 0.03 + i / 3) % 1 + 1) % 1;
          return <circle key={i} cx={40 + k * 200} cy={560 + k * 260} r={18 + k * 30} fill="#86A877" />;
        })}
      </g>
      <g transform={`translate(0 ${bob})`}>
        <Character look={GIRL} expr={e} mouth={talk(f, "girl")} stance="sit" {...GIRL_CAR} lean={lean} arms={arms} />
      </g>
      <CarFront screen={<CallScreen />} />
    </g>
  );
};
const ShotCar: React.FC<{ f: number }> = ({ f }) => {
  // sweet and casual: eyes open, soft smile (never sleepy)
  const e0: Expr = { lid: 0, eyeScale: 1.1, pupilScale: 1.05, look: [0.6, 0.05], brows: [[0.55, 0.7], [0.55, 0.7]], mouth: "smile", tilt: 6, blush: true };
  const a = SHOTS.s3car.from;
  const e = keysExpr(f, [[a, e0], [a + 10, { ...e0, tilt: 10, look: [0.8, 0] }], [a + 24, { ...e0, tilt: 12, brows: [[0.75, 0.85], [0.75, 0.85]] }]]);
  const w = interpolate(f, [a, SHOTS.s3car.to], [640, 580]);
  return (
    <View v={crop(525, gCar[1] + 40, w)}>
      <GirlInCar f={f} e={e} />
    </View>
  );
};

// ---------- the collapse ----------
const A3 = {
  high: { frontElbow: [120, -270], frontHand: [110, -250], backElbow: [-40, -270], backHand: [-30, -200], backHidden: true } as Arms,
  drop: { frontElbow: [80, -250], frontHand: [100, -190], backElbow: [-40, -270], backHand: [-30, -200], backHidden: true } as Arms,
};
const Shot4: React.FC<{ f: number }> = ({ f }) => {
  const frozen: Expr = { ...E6.grin, eyeScale: 1.2, pupilScale: 0.7, look: [0.2, 0] };
  const bl = ramp(f, K.browL.from, K.browL.to);
  const br = ramp(f, K.browR.from, K.browR.to);
  let e: Expr;
  if (f < K.browR.to) {
    const d = E6.dying;
    e = mixExpr(frozen, d, br * 0.85);
    e = { ...e, brows: [lerpPt(frozen.brows[0], d.brows[0], bl), lerpPt(frozen.brows[1], d.brows[1], br)] as [Pt, Pt], mouth: br > 0.5 ? "forced" : "grin" };
  } else {
    e = keysExpr(f, [[K.browR.to, E6.dying], [K.dead.from, E6.dying], [K.dead.to, E6.dead], [K.defeated.from, E6.dead], [K.defeated.to, E6.defeated]]);
  }
  if (f >= K.dead.to) e = { ...e, lid: Math.max(e.lid, blink(f, 30, "b4")) };
  const sink = 8 * ramp(f, K.defeated.from, K.defeated.to + 20);
  const arms = mixArms(A3.high, A3.drop, ramp(f, K.browR.from, K.dead.to));
  const out = f >= K.candleOut;
  const w = interpolate(f, [SHOTS.s4.from, SHOTS.s4.to], [410, 370]);
  const smokeK = ramp(f, K.candleOut, K.candleOut + 14, Easing.out(Easing.cubic));
  const flick = !out && f > K.candleOut - 8 ? 0.75 + Math.sin(f * 2.3) * 0.2 : 1;
  const cx = hLR[0] + 160;
  const cy = hLR[1] + 262;
  return (
    <View v={crop(hLR[0] + 10, hLR[1] + 20, w)}>
      <LivingRoomBack />
      <Character look={BOY} expr={e} mouth={talk(f, "boy")} {...BOY_LR} sink={sink} arms={arms} headOverlay={PhoneOnShoulder} />
      <LivingRoomFront />
      <g transform={`translate(${hLR[0] - 100} ${hLR[1] + 175}) scale(0.7) translate(${-(hLR[0] - 100)} ${-(hLR[1] + 175)})`}>
        <Mist x={hLR[0] - 100} y={hLR[1] + 175} dir={-1} o={0.8 - 0.35 * ramp(f, SHOTS.s4.from, SHOTS.s4.to)} drift={(f - SHOTS.s4.from) * 0.1} />
      </g>
      <g transform={`translate(${cx} ${cy})`}>
        <rect x={-90} y={-4} width={200} height={26} rx={6} {...inked("#9C6B45", 4)} />
        <g transform={`scale(1 ${flick})`} style={{ transformOrigin: "0px -80px" }}>
          <Candle x={0} y={0} s={0.62} lit={!out} />
        </g>
        {out ? (
          <g opacity={1 - 0.6 * ramp(f, K.candleOut + 8, SHOTS.s4.to)} transform={`translate(0 ${-smokeK * 8}) scale(${0.4 + 0.6 * smokeK})`}>
            <Candle x={0} y={0} s={0.62} lit={false} smoke />
          </g>
        ) : null}
      </g>
    </View>
  );
};

// ---------- the idea ----------
const A5 = {
  limp: A3.drop,
  point: { frontElbow: [150, -330], frontHand: [175, -470], backElbow: [-150, -420], backHand: [-300, -460] } as Arms,
};
const ALERT: Expr = { lid: 0, eyeScale: 1.2, pupilScale: 0.55, look: [-1, 0.1], brows: [[0.7, 0.3], [0.7, 0.3]], mouth: "flat", tilt: 0, sweat: true };
const Shot5: React.FC<{ f: number }> = ({ f }) => {
  const d = K.dart;
  const look: Pt = f < d[1] ? [-1, 0.1] : f < d[2] ? [0, -1] : f < d[3] ? [-0.6, 0.6] : [1, -0.35];
  // "I can't..." staring at it (the penny dropping), "WAIT!" the idea lights up
  const stare: Expr = { ...ALERT, look: [1, -0.35], eyeScale: 1.3, pupilScale: 0.45, brows: [[0.2, 0.5], [0.2, 0.5]] };
  let e: Expr = { ...ALERT, look };
  if (f >= d[3]) e = mixExpr({ ...ALERT, look: [1, -0.35] }, stare, ramp(f, d[3], K.idea.from));
  if (f >= K.idea.from) e = mixExpr(stare, { ...E6.idea, brows: [[0.9, 1.1], [0.9, 1.1]] }, ramp(f, K.idea.from, K.idea.to, Easing.out(Easing.back(2))));
  if (f >= K.idea.to) e = withBlink(E6.idea, f, "b5");
  const arms = mixArms(A5.limp, A5.point, ramp(f, K.point.from, K.point.to, Easing.out(Easing.back(1.6))));
  const gleam = f >= K.ting;
  const ex = LR.extinguisher;
  const a: [number, number, number] = [hLR[0] + 60, hLR[1] + 40, 560];
  const b: [number, number, number] = [700, ex.y - 20, 470];
  const b2: [number, number, number] = [hLR[0] + 60, hLR[1] + 40, 440];
  const c: [number, number, number] = [hLR[0] + 40, hLR[1] + 70, 680];
  // push to the extinguisher, then snap onto his face for "WAIT!", then out for the pointing arm
  const v = f < K.idea.from ? crops(a, b, ramp(f, K.push.from, K.push.to)) : f < K.point.from ? crops(b2, b2, 0) : crops(b2, c, ramp(f, K.point.from, K.point.to + 4));
  const shake = (f >= K.point.from && f < K.point.from + 4) || (f >= K.idea.from && f < K.idea.from + 3) ? (f % 2 ? 4 : -4) : 0;
  const go = ramp(f, SHOTS.s5.to - 14, SHOTS.s5.to, Easing.in(Easing.cubic));
  return (
    <View v={v}>
      <LivingRoomBack extinguisher={gleam ? "gleam" : "on"} />
      <Character look={BOY} expr={e} mouth={talk(f, "boy")} {...BOY_LR} x={BOY_LR.x + shake - go * 60} lean={-4 * ramp(f, K.point.from, K.point.to) - go * 8} arms={arms} headOverlay={PhoneOnShoulder} />
      <LivingRoomFront />
      <Candle x={CANDLE1.x} y={CANDLE1.y} s={CANDLE1.s} lit={false} />
      {gleam ? <Ting x={ex.x} y={ex.y - 90} s={1.05 * pop(f, K.ting, 5) * (1 - 0.3 * ramp(f, K.ting + 20, K.ting + 30))} /> : null}
      {f >= K.idea.from && f < K.idea.to + 14 ? <Sparkle x={hLR[0] + 150} y={hLR[1] - 160} s={1.6 * pop(f, K.idea.from, 5)} /> : null}
    </View>
  );
};

// ---------- her, sincere; then him at the window (L-cut) ----------
const ShotHer: React.FC<{ f: number }> = ({ f }) => {
  const a = SHOTS.her.from;
  const sincere: Expr = { lid: 0, eyeScale: 1.3, pupilScale: 1.15, look: [0.8, -0.05], brows: [[1.35, 0.75], [1.35, 0.75]], mouth: "open", tilt: 7 };
  const e = keysExpr(f, [[a, sincere], [a + 14, { ...sincere, tilt: 10, look: [0.9, 0] }], [a + 30, { ...sincere, brows: [[1.5, 0.85], [1.5, 0.85]], tilt: 3, look: [0.95, -0.1] }]]);
  const lean = 7 * ramp(f, a, a + 8);
  const turn = ramp(f, a + 30, a + 40);
  const arms = mixArms(WHEEL, { ...WHEEL, frontHand: [250, -430], backHand: [262, -440] }, turn);
  const w = interpolate(f, [a, SHOTS.her.to], [560, 520]);
  return (
    <View v={crop(545, gCar[1] + 30, w)}>
      <GirlInCar f={f} e={e} arms={arms} lean={lean} />
    </View>
  );
};
const hWin = headOf(BOY_WIN);
const ShotWin: React.FC<{ f: number }> = ({ f }) => {
  const a = SHOTS.win.from;
  const pale = f >= K.pale;
  const watch: Expr = { ...E6.idea, look: [1, 0.15], mouth: "grimace" };
  const e = keysExpr(f, [[a, watch], [K.pale - 2, watch], [K.pale + 4, { ...E6.pale, look: [1, 0.15] }], [K.slide.from, { ...E6.pale, look: [1, 0.15] }], [K.slide.to, E6.pale]]);
  const carX = interpolate(f, [K.carIn.from, K.carIn.to], [-160, 300], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const rock = f >= K.carIn.to && f < K.carIn.to + 8 ? Math.sin((f - K.carIn.to) * 1.4) * 3 * (1 - (f - K.carIn.to) / 8) : 0;
  const w = interpolate(f, [a, SHOTS.win.to], [720, 600]);
  const cx = interpolate(f, [a, SHOTS.win.to], [520, 640]);
  return (
    <View v={crop(cx, hWin[1] + 40, w)}>
      <LivingRoomBack
        extinguisher={f >= K.slide.to ? "gleam" : "on"}
        windowExtra={<g transform={`rotate(${rock} ${carX} ${LR.window.y + 590})`}><Car x={carX} y={LR.window.y + 590} s={0.42} facing={-1} /></g>}
      />
      <Character
        look={pale ? BOY_PALE : BOY} expr={withBlink(e, f, "b6")} {...BOY_WIN} sink={pale ? 4 : 0}
        arms={{ frontElbow: [60, -250], frontHand: [70, -180], backElbow: [-50, -260], backHand: [-40, -200], backHidden: true }}
        props={[{ kind: "phoneBack", hand: "front", angle: 8 }]}
      />
      <LivingRoomFront />
      <Candle x={CANDLE1.x} y={CANDLE1.y} s={CANDLE1.s} lit={false} />
      {f >= K.slide.to ? <Ting x={LR.extinguisher.x} y={LR.extinguisher.y - 90} s={0.7 * pop(f, K.slide.to, 5)} /> : null}
    </View>
  );
};

// ---------- STREET (6a-6e) ----------
const Street: React.FC<{ foam: number; door: number; behind?: React.ReactNode; children: React.ReactNode }> = ({ foam, door, behind, children }) => (
  <g>
    <StreetBack foam={foam} doorOpen={door} />
    {behind}
    <StreetWall />
    {children}
  </g>
);
const hST = headOf(BOY_ST);
/** Ring of the pin, held in his teeth (head space). */
const RingInTeeth: React.FC<{ recoil: boolean }> = ({ recoil }) => (
  <g>
    {recoil ? (
      <g>
        <path d="M -150 -120 l -70 -10 M -160 -60 l -80 0 M -150 0 l -66 8" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <path d="M -70 34 q 8 -8 16 0 t 16 0 t 16 0 M -66 52 q 8 -8 16 0 t 16 0" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
        <path d="M 20 100 q 8 -7 16 0 t 16 0 t 16 0" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
      </g>
    ) : (
      <g>
        <circle cx={66} cy={72} r={13} fill="none" stroke={INK} strokeWidth={8} />
        <circle cx={66} cy={72} r={13} fill="none" stroke="#B9BFC6" strokeWidth={4} />
      </g>
    )}
  </g>
);
const FlyPin: React.FC<{ x: number; y: number; rot: number; label: number }> = ({ x, y, rot, label }) => (
  <g transform={`translate(${x} ${y})`}>
    <g transform={`rotate(${rot})`}>
      <circle cx={-34} cy={0} r={11} fill="none" stroke={INK} strokeWidth={7} />
      <circle cx={-34} cy={0} r={11} fill="none" stroke="#B9BFC6" strokeWidth={3.5} />
      <path d="M -22 0 L 30 0" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <path d="M -22 0 L 30 0" stroke="#B9BFC6" strokeWidth={4} strokeLinecap="round" />
    </g>
    {label > 0 ? (
      <text x={-150} y={-40} transform={`scale(${label})`} fontFamily={fonts.display} fontWeight={800} fontSize={44} fill="#FFFFFF" stroke={INK} strokeWidth={6} paintOrder="stroke">ping!</text>
    ) : null}
  </g>
);
const ProofWall: React.FC<{ f: number; lid: number; look: Pt; foam?: number }> = ({ lid, look, foam = 0 }) => (
  <ProofHost x={PROOF_WALL.x} y={PROOF_WALL.y} s={PROOF_WALL.s} lid={lid} look={look} foam={foam} />
);

const Shot6a: React.FC<{ f: number }> = ({ f }) => {
  const wide = f >= CUTS.s7aWide;
  const blasting = f >= K.blast;
  // run out of the door (first frames), the yank on the pin, the blast + recoil skid
  const runIn = interpolate(f, [SHOTS.s7a.from, SHOTS.s7a.from + 6], [-80, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const skid = blasting ? -40 * ramp(f, K.blast, K.blast + 10, Easing.out(Easing.cubic)) : 0;
  const boy = { ...BOY_ST, x: BOY_ST.x + runIn + skid };
  const yank = ramp(f, K.yank, K.yank + 3) * (1 - ramp(f, K.pin + 1, K.pin + 5));
  const preExpr: Expr = { ...E6.heroic, mouth: "grimace", tilt: -10 - yank * 14 };
  const e = blasting ? { ...E6.heroic, lid: 0.55, mouth: "grimace" as MouthKind, tremble: true } : preExpr;
  const jetLen = blasting ? 420 * ramp(f, K.blast, K.blast + 4, Easing.out(Easing.cubic)) : 0;
  const whip = blasting ? 95 * (1 - 0.55 * ramp(f, K.blast, K.blast + 26)) : 0;
  const props: Prop[] = [{ kind: "extinguisher", hand: "front", angle: blasting ? -24 + Math.sin(f * 0.9) * 5 : -10, jet: jetLen, whip, phase: f * 0.75 }];
  const foam = ramp(f, K.foam.from, K.foam.to, Easing.linear);
  // pin: ring in his teeth until K.pin, then it pings out up and right
  const pinK = ramp(f, K.pin, K.pin + 12, Easing.out(Easing.quad));
  const head = headOf(boy);
  const ringAt: Pt = [head[0] + 66 * boy.scale, head[1] + 72 * boy.scale];
  const handAt = toScene(boy, armsBlast.frontHand);
  // faces first: tight on the pin in his teeth, then a close two-shot of him + the jet (the house half in frame)
  const v = wide ? crops([420, 1102, 470], [400, 1100, 440], ramp(f, CUTS.s7aWide, SHOTS.s7a.to)) : crops([400, 1049, 330], [400, 1052, 310], ramp(f, SHOTS.s7a.from, CUTS.s7aWide));
  const shake = blasting && f < K.blast + 6 ? (f % 2 ? 6 : -6) : 0;
  return (
    <View v={v}>
      <Street foam={foam} door={0}>
        <ProofWall f={f} lid={blasting ? 0.15 : 0.4} look={[-0.9, -0.2]} />
        {blasting ? <Dust x={boy.x - 10} y={boy.y - 2} /> : null}
        {blasting ? <path d={`M ${boy.x - 190} 1060 l -90 0 M ${boy.x - 200} 1130 l -110 0 M ${boy.x - 190} 1200 l -90 0`} stroke={INK} strokeWidth={6} strokeLinecap="round" /> : null}
        <Character
          look={blasting ? { ...BOY, hair: "short" } : BOY} expr={blasting ? e : withBlink(e, f, "b6a")} {...boy} x={boy.x + shake} lean={blasting ? -13 : -3 - yank * 6}
          arms={armsBlast} props={props} headOverlay={<RingInTeeth recoil={blasting} />}
        />
        {/* the pin wire from his teeth to the handle while he yanks */}
        {f < K.pin ? <path d={`M ${ringAt[0]} ${ringAt[1]} Q ${(ringAt[0] + handAt[0]) / 2 + 20} ${(ringAt[1] + handAt[1]) / 2 + 30 - yank * 30} ${handAt[0] + 70} ${handAt[1] - 6}`} fill="none" stroke="#9AA1A8" strokeWidth={4} /> : null}
        {f >= K.pin ? <FlyPin x={lerp(ringAt[0] + 20, ringAt[0] + 110, pinK)} y={lerp(ringAt[1], ringAt[1] - 170, pinK) - Math.sin(pinK * Math.PI) * 30} rot={f * 40} label={pop(f, K.pin, 4) * (1 - ramp(f, K.pin + 14, K.pin + 18))} /> : null}
      </Street>
    </View>
  );
};

const Shot6b: React.FC<{ f: number }> = ({ f }) => {
  const door = ramp(f, K.door.from, K.door.to);
  const step = ramp(f, K.step.from, K.step.to);
  const nb = { ...NB_ST, x: lerp(855, NB_ST.x, step), y: lerp(1205, NB_ST.y, step), scale: lerp(0.62, NB_ST.scale, step) };
  const houseLook: Expr = { ...E6.nbConfused, look: [-0.7, -0.9], brows: [[0.5, 0.6], [0.5, 0.6]], mouth: "o" };
  const e = keysExpr(f, [[SHOTS.s7b.from, { ...E6.nbConfused, look: [0.3, 0], mouth: "neutral" }], [K.lookHouse.from, { ...E6.nbConfused, look: [0.3, 0], mouth: "neutral" }], [K.lookHouse.to, houseLook], [K.lookBoy.from, houseLook], [K.lookBoy.to, E6.nbConfused]]);
  const boy = { ...BOY_ST, x: 430 };
  const onBoy = f >= CUTS.s7bBoy;
  const v = onBoy ? crops([450, 1049, 330], [450, 1052, 300], ramp(f, CUTS.s7bBoy, SHOTS.s7b.to)) : crops([830, 1040, 400], [845, 1046, 350], ramp(f, SHOTS.s7b.from, CUTS.s7bBoy));
  const drip = (((f - SHOTS.s7b.from) % 20) + 20) % 20 / 20;
  const hand = toScene(boy, armsBlast.frontHand);
  const walk = step > 0 && step < 1 ? Math.abs(Math.sin(f * 0.8)) * 8 : 0;
  return (
    <View v={v}>
      <Street foam={1} door={door}>
        <ProofWall f={f} lid={0.5} look={[0.6, 0]} />
        {f >= K.lookBoy.to ? <text x={NB_ST.x + 40} y={850} transform={`translate(${NB_ST.x + 40} 850) scale(${pop(f, K.lookBoy.to, 5)}) translate(${-(NB_ST.x + 40)} -850)`} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={110} fill="#FFFFFF" stroke={INK} strokeWidth={6} paintOrder="stroke">?</text> : null}
        {f >= K.step.from ? <Character look={NEIGHBOUR} expr={withBlink(e, f, "n6b")} {...nb} y={nb.y - walk} arms={armsNb} props={[{ kind: "wateringCan", hand: "front", angle: 0 }]} /> : null}
        <Character look={BOY} expr={withBlink(E6.caught, f, "b6b")} {...boy} arms={armsBlast} props={[{ kind: "extinguisher", hand: "front", angle: -14, drip: true }]} />
        <circle cx={hand[0] + 150} cy={hand[1] + 40 + drip * 120} r={8} {...inked("#FFFFFF", 3)} opacity={1 - drip} />
      </Street>
    </View>
  );
};

const Shot6c: React.FC<{ f: number }> = ({ f }) => {
  const boy = { ...BOY_ST, x: 430 };
  const hand = toScene(boy, armsBlast.frontHand);
  const hitK = (i: number) => (f >= K.hits[i] ? pop(f, K.hits[i], 5) : 0);
  const recoil = Math.sin(f * 1.1) * 3;
  const nbE: Expr = f < K.hits[0] ? E6.nbConfused : E6.nbHit;
  const jet = 205 * ramp(f, K.spray, K.spray + 4, Easing.out(Easing.cubic));
  const squeeze = f % 6 < 3;
  const v = crops([630, 1016, 640], [625, 1040, 560], ramp(f, SHOTS.s7c.from, SHOTS.s7c.from + 18, Easing.out(Easing.cubic)));
  return (
    <View v={v}>
      <Street foam={1} door={1}>
        <ProofWall f={f} lid={f >= K.proofFoamed ? 0.55 : 0} look={[0.9, 0]} foam={f >= K.proofFoamed ? pop(f, K.proofFoamed, 4) : 0} />
        <Character
          look={{ ...NEIGHBOUR, glassesTilt: f >= K.hits[0] ? 18 : 0 }} expr={nbE} {...NB_ST} lean={f >= K.hits[0] ? 7 + recoil : 0}
          arms={armsNb} props={[{ kind: "wateringCan", hand: "front", angle: f >= K.hits[0] ? 20 : 0, water: f >= K.hits[0], pour: f }]}
        />
        {/* the hits pile up on him */}
        {hitK(0) > 0 ? <g transform={`translate(842 1105) scale(${hitK(0)}) translate(-842 -1105)`}><FoamSplat x={842} y={1105} r={46} seed={51} drips={3} dripLen={1.6} /></g> : null}
        {hitK(1) > 0 ? <g transform={`translate(895 1010) scale(${hitK(1)}) translate(-895 -1010)`}><FoamSplat x={895} y={1010} r={30} seed={53} drips={1} dripLen={1.2} /></g> : null}
        {hitK(2) > 0 ? <g transform={`translate(815 1190) scale(${hitK(2)}) translate(-815 -1190)`}><FoamSplat x={815} y={1190} r={32} seed={55} drips={2} dripLen={1.4} /></g> : null}
        {hitK(3) > 0 ? <g transform={`translate(870 1080) scale(${hitK(3)}) translate(-870 -1080)`}><FoamBlob x={870} y={1080} rx={80} ry={90} n={9} seed={57} lw={4.5} /></g> : null}
        <Character look={BOY} expr={E6.sorry} mouth={talk(f, "boy")} {...boy} lean={10} arms={armsBlast} props={[{ kind: "extinguisher", hand: "front", angle: -20 + Math.sin(f * 0.8) * 3, jet, whip: 18, phase: f * 0.6 }]} />
        {/* the hands keep squeezing */}
        {squeeze ? <path d={`M ${hand[0] - 10} ${hand[1] - 46} l -8 -22 M ${hand[0] + 16} ${hand[1] - 42} l 10 -20 M ${hand[0] - 34} ${hand[1] - 30} l -20 -12`} stroke={INK} strokeWidth={5} strokeLinecap="round" /> : null}
      </Street>
    </View>
  );
};

const Shot6d: React.FC<{ f: number }> = ({ f }) => {
  const shoe: Pt = [BOY_ST.x + 42 * BOY_ST.scale, BOY_ST.y - 14];
  const pf = f >= K.pfft;
  const splat = pf ? pop(f, K.pfft + 2, 4) : 0;
  const proofClose = f >= CUTS.s7dProof;
  // Proof: head-shake (flicks the foam off toward the boy), then the slow blink
  const sh = ramp(f, K.shake.from, K.shake.to, Easing.linear);
  const tilt = f >= K.shake.from && f < K.shake.to ? Math.sin(sh * Math.PI * 5) * 16 * (1 - sh * 0.5) : 0;
  const lid = f < K.blink.from ? 0.5 : f < K.blink.shut ? lerp(0.5, 1, ramp(f, K.blink.from, K.blink.shut)) : f < K.blink.open ? 1 : lerp(1, 0.55, ramp(f, K.blink.open, K.blink.to));
  const foamOn = f < K.shake.from + 4;
  const fly = ramp(f, K.shake.from + 4, K.shake.from + 16, Easing.out(Easing.quad));
  const px = PROOF_WALL.x;
  const py = PROOF_WALL.y;
  const scene = (
    <Street foam={1} door={1}>
      <FoamSnowman x={NB_ST.x} y={NB_ST.y + 10} s={0.62} eyes={[0, 0]} lid={f >= K.snowBlink && f < K.snowBlink + 3 ? 1 : 0.35} can pour={f} />
      <ProofHost x={px} y={py} s={PROOF_WALL.s} lid={proofClose ? lid : 0.5} look={proofClose ? [0.1, 0.25] : [0.6, 0.1]} tilt={tilt} ears={f >= K.shake.to ? 0.5 : undefined} foam={foamOn ? 1 : 0} />
      {/* foam flicked off her head, flying left toward the boy */}
      {!foamOn && fly < 1 ? [0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${px - 40 - fly * (220 + i * 70)} ${py - 200 - Math.sin(fly * Math.PI) * (60 + i * 25) + fly * 60})`}>
          <FoamBlob x={0} y={0} rx={16 - i * 2} ry={12 - i * 2} n={6} seed={70 + i} lw={3} />
        </g>
      )) : null}
      {f >= K.shake.to ? <FoamBlob x={px - 4} y={py - 196} rx={11} ry={8} n={6} seed={61} lw={3} /> : null}
      <Character look={BOY} expr={withBlink(E6.caught, f, "b6d")} {...BOY_ST} arms={armsDroop} props={[{ kind: "extinguisher", hand: "front", angle: 80, pfft: f >= K.pfft - 1 && f < K.pfft + 4, drip: !(f >= K.pfft - 1 && f < K.pfft + 4) }]} />
      {splat > 0 ? <g transform={`translate(${shoe[0] + 10} ${shoe[1] - 14}) scale(${splat}) translate(${-(shoe[0] + 10)} ${-(shoe[1] - 14)})`}><FoamSplat x={shoe[0] + 10} y={shoe[1] - 14} r={24} seed={81} drips={1} dripLen={0.8} /></g> : null}
      {pf && !proofClose && f >= CUTS.s7dBoy ? <text x={shoe[0] - 135} y={shoe[1] - 30} transform={`translate(${shoe[0] - 135} ${shoe[1] - 30}) scale(${pop(f, K.pfft + 2, 4)}) translate(${-(shoe[0] - 135)} ${-(shoe[1] - 30)})`} fontFamily={fonts.display} fontWeight={800} fontSize={46} fill="#FFFFFF" stroke={INK} strokeWidth={6} paintOrder="stroke">pfft.</text> : null}
    </Street>
  );
  const v = proofClose
    ? crops([px - 10, py - 200, 360], [px - 10, py - 205, 330], ramp(f, CUTS.s7dProof, SHOTS.s7d.to))
    : f >= CUTS.s7dBoy
      ? crops([360, 1128, 330], [360, 1130, 310], ramp(f, CUTS.s7dBoy, CUTS.s7dProof))
      : crops([880, 1168, 380], [880, 1172, 350], ramp(f, SHOTS.s7d.from, CUTS.s7dBoy));
  return <View v={v}>{scene}</View>;
};

const GIRL_ST = { x: 570, y: 1480, scale: 0.85, facing: -1 as const };
const gArms: Arms = { frontElbow: [80, -250], frontHand: [40, -300], backElbow: [-30, -270], backHand: [20, -300], backHidden: true };
const Shot6e: React.FC<{ f: number }> = ({ f }) => {
  const close = f >= CUTS.s7eClose;
  const walk = ramp(f, K.walkIn.from, K.walkIn.to, Easing.out(Easing.cubic));
  const girl = { ...GIRL_ST, x: lerp(800, GIRL_ST.x, walk) };
  const bob = walk < 1 ? Math.abs(Math.sin(f * 0.9)) * 10 : 0;
  const gHand = toScene(girl, gArms.frontHand);
  const gE = keysExpr(f, [[SHOTS.s7e.from, { ...E6.girlSweet, lid: 0 }], [CUTS.s7eSnow - 8, { ...E6.girlSweet, lid: 0 }], [CUTS.s7eSnow - 2, E6.girlHappy]]);
  const snow = { x: 860, y: NB_ST.y + 10 };
  const eyesK = ramp(f, K.turnHead.from, K.turnHead.to);
  const capK = ramp(f, K.cap.from, K.cap.to, Easing.in(Easing.quad));
  const capOff: Pt | undefined = capK > 0 ? [-70 * capK, 50 * capK + 30 * capK * capK] : undefined;
  const boyE: Expr = keysExpr(f, [[SHOTS.s7e.from, { ...E6.caught, look: [0.9, 0] }], [SHOTS.s7e.from + 18, { ...E6.caught, look: [0.9, 0] }], [SHOTS.s7e.from + 32, E6.tiny]]);
  const boyFinal = close ? withBlink({ ...E6.tiny, look: [0.9, 0.05] }, f < K.hold ? f : 0, "b6e") : withBlink(boyE, f, "b6e1");
  const dripK = ((((f - K.hold) / 30) % 1) + 1) % 1;
  const v = close
    ? crops([hST[0] + 20, hST[1] + 40, 430], [hST[0] + 20, hST[1] + 30, 390], ramp(f, CUTS.s7eClose, TOTAL, Easing.out(Easing.cubic)))
    : f >= CUTS.s7eSnow
      ? crops([880, 1184, 400], [880, 1186, 370], ramp(f, CUTS.s7eSnow, CUTS.s7eClose))
      : crops([500, 1197, 600], [500, 1200, 580], ramp(f, SHOTS.s7e.from, CUTS.s7eSnow));
  const hold = close && f >= K.hold;
  return (
    <View v={v}>
      <Street foam={1} door={1}>
        <ProofHost x={PROOF_WALL.x} y={PROOF_WALL.y} s={PROOF_WALL.s} lid={0.6} look={[0.9, 0.1]} />
        <FoamSnowman x={snow.x} y={snow.y} s={0.62} eyes={[lerp(0, -1, eyesK), lerp(0, 0.1, eyesK)]} lid={f >= K.eBlink && f < K.eBlink + 3 ? 1 : 0.3} can pour={f} capOff={capOff} />
        {capK > 0.3 && f < K.cap.to + 12 ? (
          <text x={snow.x - 70} y={snow.y - 640 * 0.62 + 60} textAnchor="middle" transform={`translate(${snow.x - 70} ${snow.y - 337}) scale(${pop(f, K.cap.from + 3, 4)}) translate(${-(snow.x - 70)} ${-(snow.y - 337)})`} fontFamily={fonts.display} fontWeight={800} fontSize={44} fill="#FFFFFF" stroke={INK} strokeWidth={6} paintOrder="stroke">plop</text>
        ) : null}
        <Character look={BOY} expr={boyFinal} mouth={talk(f, "boy")} {...BOY_ST} sink={6} arms={armsDroop} props={[{ kind: "extinguisher", hand: "front", angle: 34, drip: true }]} headOverlay={<FoamFace />} />
        {hold ? <circle cx={hST[0] + 8} cy={hST[1] + 112 + dripK * 50} r={7} {...inked("#FFFFFF", 3)} opacity={1 - dripK} /> : null}
        {!close && f < CUTS.s7eSnow ? (
          <g transform={`translate(0 ${-bob})`}>
            <Character look={GIRL} expr={withBlink(gE, f, "g6e")} mouth={talk(f, "girl")} {...girl} arms={gArms} />
            <g transform={`translate(${girl.x + 70} ${girl.y - 115}) scale(0.72)`}><ChocolateBar /></g>
            <g transform={`translate(${girl.x - 10} ${girl.y - 225}) scale(0.6)`}><HotWaterBottle /></g>
            <circle cx={gHand[0]} cy={gHand[1]} r={21 * girl.scale} {...inked(GIRL.skin)} />
          </g>
        ) : null}
      </Street>
    </View>
  );
};

export const Sketch006: React.FC<{ noCaptions?: boolean; coverTitle?: string[] }> = ({ noCaptions, coverTitle }) => {
  const f = useCurrentFrame();
  const S = SHOTS;
  let shot: React.ReactNode;
  if (f < S.s3.from) shot = <Shot12 f={f} />;
  else if (f < S.s3car.from) shot = <Shot3 f={f} />;
  else if (f < S.s4.from) shot = <ShotCar f={f} />;
  else if (f < S.s5.from) shot = <Shot4 f={f} />;
  else if (f < S.her.from) shot = <Shot5 f={f} />;
  else if (f < S.win.from) shot = <ShotHer f={f} />;
  else if (f < S.s7a.from) shot = <ShotWin f={f} />;
  else if (f < S.s7b.from) shot = <Shot6a f={f} />;
  else if (f < S.s7c.from) shot = <Shot6b f={f} />;
  else if (f < S.s7d.from) shot = <Shot6c f={f} />;
  else if (f < S.s7e.from) shot = <Shot6d f={f} />;
  else shot = <Shot6e f={f} />;
  return (
    <AbsoluteFill style={{ background: "#141414" }}>
      <Sound />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        {shot}
        {noCaptions ? null : <Captions f={f} />}
      </svg>
      {coverTitle ? (
        <div style={{ position: "absolute", top: 255, left: 40, right: 130, padding: "22px 16px 30px", borderRadius: 40, background: "rgba(20,20,20,0.82)", textAlign: "center", fontFamily: fonts.display, fontWeight: 800, fontSize: 88, lineHeight: 1.05, whiteSpace: "nowrap", color: "#fff" }}>
          {coverTitle.map((t, i) => (<div key={i} style={{ color: i === coverTitle.length - 1 ? "#ff5a3c" : "#fff" }}>{t}</div>))}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
