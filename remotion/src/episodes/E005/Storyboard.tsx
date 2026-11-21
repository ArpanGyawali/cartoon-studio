// Episode 005 "The Crows Never Forgot" (fun fact): storyboard, one still per scene beat of the
// approved script v4.1 (episodes/005-crow-grudge/script-v4.1.md). Render one frame per still:
//   npx remotion still Episode005Storyboard out.png --frame=N   (N = 0..11, see EPISODE005_STILLS)
// The dark bar at the top is a storyboard annotation only (beat, time, note), not part of the reel.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { colors, fonts, palette } from "../../theme";
import { CampusBack, CampusBranch, CL, LampPost } from "../../sets/CampusLawn";
import { NightOffice, SET } from "../../sets/NightOffice";
import { Camera } from "../../camera/Camera";
import { MrSure } from "../../rigs/MrSure";
import { Proof } from "../../rigs/Proof";
import { Crow, crowHead, type CrowProps } from "../../rigs/guests/Crow";
import { CrowChick } from "../../rigs/guests/CrowChick";
import { Dave, DAVE_ARMS, DAVE_EXPR, DAVE_LOOK, daveHead, daveHeadTop, daveToScene, PeanutBag } from "../../rigs/guests/Dave";
import { CavemanMask } from "../../props/CavemanMask";
import { CaseFolder } from "../../props/CaseFolder";
import { Polaroid } from "../../props/TownProps";
import { GuessCloud } from "../../text/GuessCloud";
import { FactCaption } from "../E001v2/sb";
import { CaptionPillSB, Character, Head, INK, type Arms, type Look, type Pt } from "../../sketch/kit";

const W = 1080;
const H = 1920;

export const crop = (cx: number, cy: number, w: number) => {
  const h = (w * 16) / 9;
  return `${cx - w / 2} ${cy - h * 0.42} ${w} ${h}`;
};

/** Foot y for a bird standing on a CampusBranch (x0, y0)-(x1, y1) at x (on the limb's upper half). */
export const onBranch = (b: [number, number, number, number], x: number) => {
  const [x0, y0, x1, y1] = b;
  const t = (x - x0) / (x1 - x0);
  return y0 + (y1 - y0) * t - 14 * 4 * t * (1 - t) * 0.5 - 10;
};

export const rnd = (k: number) => {
  const v = Math.sin(k * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

// ---------- annotation + on-screen text ----------
const Label: React.FC<{ n: string; time: string; title: string; note?: string }> = ({ n, time, title, note }) => (
  <g>
    <rect x={24} y={24} width={1032} height={note ? 176 : 112} rx={24} fill={INK} opacity={0.88} />
    <text x={52} y={96} fontFamily={fonts.display} fontWeight={800} fontSize={54} fill="#FFC857">{n}</text>
    <text x={150} y={96} fontFamily={fonts.display} fontWeight={800} fontSize={44} fill="#F7F3E9">{title}</text>
    <text x={1030} y={96} textAnchor="end" fontFamily={fonts.mono} fontWeight={800} fontSize={30} fill="#C9C4B6">{time}</text>
    {note ? <text x={52} y={160} fontFamily={fonts.display} fontWeight={600} fontSize={31} fill="#E6E0D2">{note}</text> : null}
  </g>
);

/** Comic SFX lettering (white, ink outline), screen or scene space. */
export const Sfx: React.FC<{ x: number; y: number; text: string; size?: number; rot?: number; fill?: string }> = ({ x, y, text, size = 80, rot = 0, fill = "#FFFFFF" }) => (
  <text x={x} y={y} transform={`rotate(${rot} ${x} ${y})`} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * 0.09} paintOrder="stroke" strokeLinejoin="round">{text}</text>
);

export const Burst: React.FC<{ x: number; y: number; r: number; n?: number; fill?: string; rot?: number }> = ({ x, y, r, n = 12, fill = "#FFFFFF", rot = 0 }) => {
  const pts = Array.from({ length: n * 2 }).map((_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2 + (rot * Math.PI) / 180;
    const rr = i % 2 ? r * 0.68 : r * (1 + (rnd(i + n) - 0.5) * 0.18);
    return `${(x + rr * Math.cos(a)).toFixed(1)} ${(y + rr * Math.sin(a)).toFixed(1)}`;
  });
  return <path d={`M ${pts.join(" L ")} Z`} fill={fill} stroke={INK} strokeWidth={5} strokeLinejoin="round" />;
};

/** Short ink strokes radiating from a point (snap, shock, surprise). */
export const Rays: React.FC<{ x: number; y: number; r0: number; r1: number; n?: number; from?: number; to?: number; w?: number; color?: string }> = ({ x, y, r0, r1, n = 6, from = -150, to = -30, w = 6, color = INK }) => (
  <g stroke={color} strokeWidth={w} strokeLinecap="round">
    {Array.from({ length: n }).map((_, i) => {
      const a = ((from + ((to - from) * i) / Math.max(1, n - 1)) * Math.PI) / 180;
      return <path key={i} d={`M ${x + r0 * Math.cos(a)} ${y + r0 * Math.sin(a)} L ${x + r1 * Math.cos(a)} ${y + r1 * Math.sin(a)}`} />;
    })}
  </g>
);

export const SpeedArcs: React.FC<{ x: number; y: number; r: number; a0: number; a1: number; n?: number; gap?: number }> = ({ x, y, r, a0, a1, n = 3, gap = 34 }) => (
  <g fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round">
    {Array.from({ length: n }).map((_, i) => {
      const rr = r + i * gap;
      const p0 = [x + rr * Math.cos((a0 * Math.PI) / 180), y + rr * Math.sin((a0 * Math.PI) / 180)];
      const p1 = [x + rr * Math.cos((a1 * Math.PI) / 180), y + rr * Math.sin((a1 * Math.PI) / 180)];
      return <path key={i} d={`M ${p0[0]} ${p0[1]} A ${rr} ${rr} 0 0 ${a1 > a0 ? 1 : 0} ${p1[0]} ${p1[1]}`} />;
    })}
  </g>
);

export const Feather: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 0 -40 C 18 -20 18 20 0 40 C -18 20 -18 -20 0 -40 Z" fill="#2E3340" stroke={INK} strokeWidth={3} />
    <path d="M 0 -36 L 0 50" stroke="#6B7282" strokeWidth={3} strokeLinecap="round" />
  </g>
);

export const Paper: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-40} y={-52} width={80} height={104} rx={4} fill="#FBF8F0" stroke={INK} strokeWidth={4} />
    {[-30, -14, 2, 18].map((yy) => <path key={yy} d={`M -26 ${yy} L 26 ${yy}`} stroke="#8FA6B3" strokeWidth={4} strokeLinecap="round" />)}
  </g>
);

export const Notes: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g fill={INK}>
    {[[0, 0, -10], [70, -60, 8], [140, -10, -4]].map(([dx, dy, r], i) => (
      <g key={i} transform={`translate(${x + dx} ${y + dy}) rotate(${r})`}>
        <ellipse cx={0} cy={0} rx={16} ry={12} transform="rotate(-20)" />
        <rect x={12} y={-56} width={6} height={56} />
        {i === 1 ? <path d="M 18 -56 q 22 6 22 28" stroke={INK} strokeWidth={6} fill="none" /> : null}
      </g>
    ))}
  </g>
);

/** Flashback treatment: warm sepia wash, rounded dark vignette edge, wobbly film frame. */
export const FlashbackTint: React.FC<{ view: string }> = ({ view }) => {
  const [x, y, w, h] = view.split(" ").map(Number);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#C79A5A" opacity={0.26} style={{ mixBlendMode: "multiply" }} />
      <rect x={x + w * 0.02} y={y + h * 0.012} width={w * 0.96} height={h * 0.976} rx={w * 0.06} fill="none" stroke="#5A4630" strokeWidth={w * 0.06} opacity={0.35} />
    </g>
  );
};

/** A sky full of crows: flying birds at mixed sizes plus flat distant specks (deterministic). */
export const Flock: React.FC<{ n: number; x0: number; x1: number; y0: number; y1: number; seed: number; s0?: number; s1?: number; avoid?: [number, number, number][] }> = ({ n, x0, x1, y0, y1, seed, s0 = 0.28, s1 = 0.55, avoid = [] }) => {
  const birds: React.ReactNode[] = [];
  let k = 0;
  for (let i = 0; birds.length < n && i < n * 6; i++) {
    const x = x0 + rnd(seed + i * 3.1) * (x1 - x0);
    const y = y0 + rnd(seed + i * 7.7) * (y1 - y0);
    if (avoid.some(([ax, ay, ar]) => Math.hypot(x - ax, y - ay) < ar)) continue;
    const s = s0 + rnd(seed + i * 5.3) * (s1 - s0);
    const far = s < s0 + (s1 - s0) * 0.35;
    birds.push(
      <Crow key={k++} x={x} y={y} scale={s} facing={rnd(seed + i) > 0.5 ? 1 : -1} pose={rnd(seed + i * 2) > 0.3 ? "fly" : "swoop"} flat={far ? "#3D4558" : undefined} beak={0.8} brow={1} rotate={(rnd(seed + i * 9) - 0.5) * 20} />,
    );
  }
  return <g>{birds}</g>;
};

/** Mr. Sure hosted inside an SVG scene (his rig is its own nested <svg>). Ground point at x, y. */
export const SureAt: React.FC<{ x: number; y: number; s: number } & Omit<React.ComponentProps<typeof MrSure>, "x" | "y" | "scale">> = ({ x, y, s, ...rest }) => (
  <svg x={x - 320 * s} y={y - 820 * s} width={640 * s} height={850 * s} overflow="visible">
    <MrSure x={0} y={0} scale={s} breathe={false} {...rest} />
  </svg>
);

// ---------- recurring cast ----------
/** The leg band: saturated yellow (v1.1: bigger and brighter so the same crow reads in every scene). */
export const BAND = "#FFD21F";
/** The banded crow (the one Dave caught): shaggy notched crest, heavy lids, lamp-yellow band. */
export const Boss: React.FC<Omit<CrowProps, "boss" | "band">> = (p) => <Crow boss band={BAND} {...p} />;

export const RESEARCHER: Look = {
  skin: "#C98E62", skinShade: "#B07650", hair: "short", hairColor: "#2B211C",
  top: "#5E8C5A", bottom: "#4C4A5A", shoes: "#2B2B2B",
};

/** The cartoon research photo (scene 9): a generic researcher in the caveman mask, crows scolding. */
export const ResearchPhotoScene: React.FC = () => {
  const at = { x: 540, y: 1500, scale: 1.15, facing: 1 as const };
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <CampusBack />
      <Character look={RESEARCHER} expr={{ ...DAVE_EXPR.panic, look: [0.3, -0.8] }} {...at} arms={DAVE_ARMS.fists} headOverlay={<CavemanMask brows={DAVE_EXPR.panic.brows} />} />
      <Crow x={260} y={760} scale={0.9} pose="swoop" facing={1} />
      <Crow x={850} y={700} scale={0.9} pose="fly" facing={-1} beak={1} brow={1} />
      <Crow x={250} y={CL.perches.leftLimb[0][1]} scale={0.8} pose="scream" facing={1} />
      <Crow x={CL.perches.rightLimb[1][0]} y={CL.perches.rightLimb[1][1]} scale={0.8} pose="scream" facing={-1} />
      <Crow x={CL.perches.lampL[0]} y={CL.perches.lampL[1]} scale={0.7} pose="scream" facing={1} />
    </svg>
  );
};

// ---------- the shots ----------
export const EPISODE005_STILLS = ["shot1", "shot2", "shot3a", "shot3b", "shot4", "shot5", "shot6a", "shot6b", "shot7", "shot8", "shot9a", "shot9b"] as const;
export const EPISODE005_STORYBOARD_FRAMES = EPISODE005_STILLS.length;

type Cap = { t: string; hot?: boolean }[];
type Shot = { label: React.ReactNode; view?: string; scene?: React.ReactNode; cap: Cap | null; capY?: number; over?: React.ReactNode; html?: React.ReactNode; flashback?: boolean };

export const TREE_TRUNK = (x0: number, x1: number) => (
  <g>
    <path d={`M ${x0} 2000 C ${x0 + 20} 1500 ${x0 - 10} 900 ${x0 + 30} 200 L ${x1 - 20} 200 C ${x1 + 10} 900 ${x1 - 20} 1500 ${x1} 2000 Z`} fill="#8C6B52" stroke="#5E4634" strokeWidth={4} strokeLinejoin="round" />
    <path d={`M ${x0 + 60} 1700 q 14 -90 0 -180 M ${x1 - 70} 1300 q 12 -80 0 -160 M ${x0 + 90} 900 q 10 -70 0 -140 M ${x1 - 60} 640 q 10 -60 0 -120`} fill="none" stroke="#6F5440" strokeWidth={4} strokeLinecap="round" />
  </g>
);

// Office camera for scene 9: lifts the desk so the caption sits on the desk front, faces stay big.
export const OFFICE_ZOOM = 1.27;
export const OFFICE_ORIGIN: [number, number] = [540, 2087];
export const toScreen = (x: number, y: number): Pt => [OFFICE_ORIGIN[0] + (x - OFFICE_ORIGIN[0]) * OFFICE_ZOOM, OFFICE_ORIGIN[1] + (y - OFFICE_ORIGIN[1]) * OFFICE_ZOOM];
export const WINDOW = { x: 700, y: 810, w: 230, h: 230 };

const OfficeWindow: React.FC<{ crow?: boolean }> = ({ crow }) => (
  <g>
    <rect x={WINDOW.x - 14} y={WINDOW.y - 14} width={WINDOW.w + 28} height={WINDOW.h + 28} rx={8} fill={palette.paper} stroke={INK} strokeWidth={5} />
    <rect x={WINDOW.x} y={WINDOW.y} width={WINDOW.w} height={WINDOW.h} fill="#123038" stroke={INK} strokeWidth={4} />
    <circle cx={WINDOW.x + 170} cy={WINDOW.y + 56} r={26} fill="#F3E7B8" />
    <circle cx={WINDOW.x + 182} cy={WINDOW.y + 48} r={22} fill="#123038" />
    {[[30, 40], [90, 24], [130, 110], [40, 150]].map(([dx, dy], i) => <circle key={i} cx={WINDOW.x + dx} cy={WINDOW.y + dy} r={3} fill="#F3E7B8" />)}
    {crow ? (
      <g>
        <ellipse cx={WINDOW.x + WINDOW.w / 2} cy={WINDOW.y + 130} rx={110} ry={100} fill="#2C5A61" />
        <Boss x={WINDOW.x + 130} y={WINDOW.y + WINDOW.h - 6} scale={0.92} facing={-1} pose="perch" look={[1, 0.25]} lid={0.4} brow={1} />
      </g>
    ) : null}
    <rect x={WINDOW.x - 24} y={WINDOW.y + WINDOW.h} width={WINDOW.w + 48} height={18} rx={4} fill={palette.paper} stroke={INK} strokeWidth={5} />
  </g>
);

const shotFor = (f: number): Shot => {
  switch (f) {
    // 1 HOOK -----------------------------------------------------------------------------------
    case 0: {
      const dave = { x: 540, y: 1840, scale: 1.65, facing: 1 as const };
      const top = daveHeadTop(dave);
      const arms: Arms = { frontElbow: [96, -250], frontHand: [140, -330], backElbow: [-110, -330], backHand: [-150, -410] };
      const hand = daveToScene(dave, arms.frontHand);
      const boardTop: Pt = [hand[0] + 30 * dave.scale, hand[1] - 32 * dave.scale];
      const head = daveHead(dave);
      return {
        label: <Label n="1" time="0.0-4.0 s" title="HOOK: frozen. Crows land." note="Eyes dart L, R, up; tiny swallow. Pull back: the sky is full of crows." />,
        view: crop(540, 806, 1080),
        scene: (
          <g>
            <CampusBack />
            <Flock n={46} x0={-40} x1={1120} y0={230} y1={760} seed={11} avoid={[[540, 380, 250], [top[0], top[1] - 120, 200]]} />
            {CL.perches.leftLimb.map(([x, y], i) => <Crow key={`l${i}`} x={x} y={y} scale={0.5} facing={1} pose={i === 1 ? "scream" : "perch"} look={[1, 0.6]} brow={0.9} />)}
            {CL.perches.rightLimb.map(([x, y], i) => <Crow key={`r${i}`} x={x} y={y} scale={0.5} facing={-1} pose={i === 2 ? "scream" : "perch"} look={[1, 0.6]} brow={0.9} />)}
            <Crow x={CL.perches.lampL[0]} y={CL.perches.lampL[1]} scale={0.55} facing={1} pose="perch" look={[1, 0.5]} brow={0.9} />
            <Dave {...dave} expr={DAVE_EXPR.frozenUp} arms={arms} items={[{ kind: "clipboard", hand: "front", angle: -6, offset: [30, 170] }]} />
            {/* gulp */}
            <path d={`M ${head[0] - 40} ${head[1] + 205} q 10 10 0 20 M ${head[0] + 60} ${head[1] + 205} q -10 10 0 20`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
            <Sfx x={head[0] - 250} y={head[1] + 60} text="gulp" size={48} rot={-8} />
            {/* crow on his head, peering down over his forehead */}
            <Crow x={top[0] - 20} y={top[1] + 6} scale={1.05} facing={1} pose="perch" headTilt={34} look={[0.2, 1]} brow={0.7} lid={0.25} />
            {/* crow on the clipboard, leaning in to his face */}
            <Crow x={boardTop[0] + 60} y={boardTop[1]} scale={0.95} facing={-1} pose="perch" headTilt={10} look={[1, -0.3]} brow={0.8} lid={0.3} />
          </g>
        ),
        cap: [{ t: "Scientists" }, { t: "wore" }, { t: "a" }, { t: "MASK", hot: true }],
        over: (
          <g>
            <g transform="rotate(-3 520 380)">
              <rect x={170} y={282} width={700} height={190} rx={22} fill={colors.paper} stroke={INK} strokeWidth={7} />
              <text x={520} y={366} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={80} fill={INK}>THE CROWS</text>
              <text x={520} y={448} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={80} fill={colors.stamp} stroke={INK} strokeWidth={3} paintOrder="stroke">NEVER FORGOT</text>
            </g>
          </g>
        ),
      };
    }
    // 2 MR. SURE -------------------------------------------------------------------------------
    case 1: {
      const sure = { x: 370, y: 1700, s: 1.45 };
      const crow = { x: 790, y: 1062, scale: 1.55 };
      return {
        label: <Label n="2" time="4.0-6.5 s" title="Mr. Sure pops in. Easy." note="Arms folded, smirk. The crow on the lamp slowly turns its head to him. CAW." />,
        view: crop(540, 806, 1080),
        scene: (
          <g>
            <CampusBack />
            <LampPost x={crow.x} base={2000} top={1076} />
            <Burst x={sure.x} y={sure.y - 600} r={430} n={14} fill="#FFF3CF" />
            <SureAt x={sure.x} y={sure.y} s={sure.s} pose="armsFolded" brows="smug" eyes="half" mouth="X" lookAt={{ x: 1, y: 0 }} curlProud={1} blinkSeed="e5s2" />
            <Crow x={crow.x} y={crow.y} scale={crow.scale} facing={1} pose="perch" headTurn={-1} look={[1, 0.1]} lid={0.5} brow={0.6} />
            <SpeedArcs x={crow.x - 20} y={crow.y - 220} r={110} a0={200} a1={250} n={2} gap={28} />
            <Sfx x={crow.x + 120} y={crow.y - 330} text="caw." size={58} rot={8} />
          </g>
        ),
        cap: [{ t: "forget" }, { t: "in" }, { t: "FIVE SECONDS", hot: true }],
        html: <GuessCloud text="FIVE SECONDS" x={470} y={400} w={480} fontSize={64} tailTo={{ x: 390, y: 640 }} at={-30} tilt={-3} />,
      };
    }
    // 3a THE ORIGINAL MISTAKE: net -------------------------------------------------------------
    case 2: {
      const dave = { x: 200, y: 1760, scale: 1.35, facing: 1 as const, lean: 12 };
      const arms: Arms = { frontElbow: [150, -270], frontHand: [240, -320], backElbow: [90, -260], backHand: [180, -290] };
      const hand = daveToScene(dave, arms.frontHand);
      const hoop = { x: 820, y: 1440, rx: 150, ry: 60, rot: -14 };
      const crow = { x: 800, y: 1720, scale: 1.3 };
      const view = crop(500, 1390, 960);
      return {
        label: <Label n="3a" time="6.5-9.0 s" title="Flashback: the net. WHOOSH." note="Sneaky tiptoe in the mask. Net comes down. (Then: tiny band, gentle release.)" />,
        view,
        flashback: true,
        scene: (
          <g>
            <CampusBack />
            <Dave {...dave} sink={12} expr={DAVE_EXPR.sneaky} arms={arms} />
            {/* the pole from his hands to the hoop, the net bag trailing */}
            <path d={`M ${hand[0] - 60} ${hand[1] + 20} L ${hoop.x - 146} ${hoop.y + 30}`} stroke={INK} strokeWidth={20} strokeLinecap="round" />
            <path d={`M ${hand[0] - 60} ${hand[1] + 20} L ${hoop.x - 146} ${hoop.y + 30}`} stroke="#C99A5B" strokeWidth={10} strokeLinecap="round" />
            <circle cx={hand[0]} cy={hand[1]} r={21 * dave.scale} fill={DAVE_LOOK.skin} stroke={INK} strokeWidth={6} />
            <Crow x={crow.x} y={crow.y} scale={crow.scale} facing={-1} pose="scream" look={[-0.2, -1]} eyeScale={1.35} pupilScale={0.55} brow={-0.8} browRaise={0.6} ruffle />
            <g transform={`rotate(${hoop.rot} ${hoop.x} ${hoop.y})`}>
              <path d={`M ${hoop.x - hoop.rx} ${hoop.y} C ${hoop.x - hoop.rx} ${hoop.y - 260} ${hoop.x + 40} ${hoop.y - 330} ${hoop.x + 120} ${hoop.y - 250} C ${hoop.x + 160} ${hoop.y - 160} ${hoop.x + hoop.rx} ${hoop.y - 80} ${hoop.x + hoop.rx} ${hoop.y}`} fill="#FFFFFF" fillOpacity={0.35} stroke="#6E7782" strokeWidth={4} />
              {[-100, -50, 0, 50, 100].map((dx) => <path key={dx} d={`M ${hoop.x + dx} ${hoop.y} Q ${hoop.x + dx * 0.6 + 20} ${hoop.y - 200} ${hoop.x + 100} ${hoop.y - 250}`} fill="none" stroke="#6E7782" strokeWidth={2.5} />)}
              {[0.25, 0.5, 0.75].map((k) => <path key={k} d={`M ${hoop.x - hoop.rx * (1 - k * 0.5)} ${hoop.y - 260 * k} Q ${hoop.x + 20} ${hoop.y - 260 * k - 40} ${hoop.x + hoop.rx * (1 - k * 0.3)} ${hoop.y - 120 * k}`} fill="none" stroke="#6E7782" strokeWidth={2.5} />)}
              <ellipse cx={hoop.x} cy={hoop.y} rx={hoop.rx} ry={hoop.ry} fill="none" stroke={INK} strokeWidth={10} />
              <ellipse cx={hoop.x} cy={hoop.y} rx={hoop.rx} ry={hoop.ry} fill="none" stroke="#9AA3AD" strokeWidth={5} />
            </g>
            <SpeedArcs x={hand[0] - 40} y={hand[1] + 30} r={520} a0={-60} a1={-25} n={3} gap={40} />
            <Sfx x={hoop.x - 90} y={hoop.y - 360} text="WHOOSH!" size={96} rot={10} />
          </g>
        ),
        cap: [{ t: "There" }, { t: "you" }, { t: "go," }, { t: "buddy!", hot: true }],
      };
    }
    // 3b the stare + CLICK ---------------------------------------------------------------------
    case 3: {
      const B3: [number, number, number, number] = [1240, 1060, 560, 1000];
      const crow = { x: 800, y: onBranch(B3, 800), scale: 2.1, facing: -1 as const };
      const ch = crowHead(crow);
      const dave = { x: 260, y: 1660, scale: 1.15, facing: 1 as const };
      return {
        label: <Label n="3b" time="9.0-12.0 s" title="Released. It stops. It stares." note="Band on its leg. Slow head turn. Shutter CLICK: his face is filed." />,
        view: crop(540, 806, 1080),
        flashback: true,
        scene: (
          <g>
            <CampusBack />
            <Dave {...dave} expr={DAVE_EXPR.cheerful} arms={DAVE_ARMS.wave} />
            <CampusBranch x0={1240} y0={1060} x1={560} y1={1000} w={60} />
            <Boss x={crow.x} y={crow.y} scale={crow.scale} facing={-1} pose="perch" look={[1, 0.3]} lid={0.38} brow={1} />
            {/* the mugshot it just took */}
            <g transform="translate(800 470) rotate(7)">
              <rect x={-130} y={-150} width={260} height={300} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
              <rect x={-110} y={-130} width={220} height={210} fill="#BFD3D9" stroke={INK} strokeWidth={4} />
              <clipPath id="mug5"><rect x={-110} y={-130} width={220} height={210} /></clipPath>
              <g clipPath="url(#mug5)">
                <g transform="translate(-20 -10) scale(0.72)"><Head look={DAVE_LOOK} expr={{ ...DAVE_EXPR.cheerful, tilt: 0 }} overlay={<CavemanMask brows={DAVE_EXPR.cheerful.brows} />} /></g>
              </g>
              <text x={0} y={128} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={40} fill={colors.stamp}>THIS GUY.</text>
            </g>
            <Rays x={ch[0] - 30} y={ch[1] - 10} r0={120} r1={170} n={5} from={-200} to={-120} />
            <Sfx x={ch[0] - 230} y={ch[1] - 120} text="CLICK" size={74} rot={-10} />
          </g>
        ),
        cap: [{ t: "No" }, { t: "hard" }, { t: "feelings!", hot: true }],
      };
    }
    // 4 TWO YEARS LATER ------------------------------------------------------------------------
    case 4: {
      const B4: [number, number, number, number] = [1240, 1110, 560, 1046];
      const crow = { x: 820, y: onBranch(B4, 820), scale: 2.2, facing: -1 as const };
      const ch = crowHead(crow);
      const dave = { x: 320, y: 1720, scale: 1.25, facing: 1 as const };
      const dh = daveHead(dave);
      return {
        label: <Label n="4" time="12.0-15.5 s" title="2 years later. Same lawn." note="He strolls, humming. The crow spots him: eyes widen, beak slowly opens." />,
        view: crop(540, 806, 1080),
        scene: (
          <g>
            <CampusBack />
            {[[150, 640, -20, "14"], [300, 560, 15, "3"], [470, 680, -8, "27"], [80, 820, 25, "9"]].map(([x, y, r, d], i) => (
              <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
                <rect x={-50} y={-60} width={100} height={120} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
                <rect x={-50} y={-60} width={100} height={26} rx={6} fill={colors.stamp} stroke={INK} strokeWidth={4} />
                <text x={0} y={36} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={52} fill={INK}>{d}</text>
              </g>
            ))}
            <Dave {...dave} expr={DAVE_EXPR.humming} arms={DAVE_ARMS.clipboard} items={[{ kind: "clipboard", hand: "front", angle: 14, offset: [10, 150] }]} />
            <Notes x={dh[0] + 160} y={dh[1] - 140} />
            <CampusBranch x0={1240} y0={1110} x1={560} y1={1046} w={60} />
            <Crow x={crow.x} y={crow.y} scale={crow.scale} facing={-1} pose="perch" look={[1, 0.45]} eyeScale={1.38} pupilScale={0.5} lid={0} brow={-0.3} browRaise={0.9} beak={0.35} />
            <Rays x={ch[0]} y={ch[1] - 20} r0={130} r1={190} n={5} from={-150} to={-40} />
          </g>
        ),
        cap: [{ t: "Surely" }, { t: "they've" }, { t: "FORGOTTEN.", hot: true }],
        over: (
          <g transform="rotate(-4 540 350)">
            <rect x={300} y={290} width={480} height={110} rx={14} fill={INK} />
            <text x={540} y={368} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={70} fill={colors.lamp}>2 YEARS LATER</text>
          </g>
        ),
      };
    }
    // 5 THE MOB --------------------------------------------------------------------------------
    case 5: {
      const dave = { x: 540, y: 1800, scale: 1.4, facing: 1 as const };
      const arms: Arms = { frontElbow: [245, -320], frontHand: [170, -690], backElbow: [-150, -480], backHand: [-60, -690] };
      return {
        label: <Label n="5" time="15.5-22.0 s" title="THE MOB. The boss in the middle." note="1 crow, 5, 20. Every crow SCREAMS. He ducks; papers fly. Nobody touches him." />,
        view: crop(540, 806, 1080),
        scene: (
          <g>
            <CampusBack />
            <Flock n={14} x0={-40} x1={1120} y0={260} y1={560} seed={51} s0={0.3} s1={0.5} />
            {[...CL.perches.leftLimb, ...CL.perches.leftHigh].map(([x, y], i) => <Crow key={`l${i}`} x={x} y={y} scale={0.75} facing={1} pose="scream" look={[0.6, 0.8]} />)}
            {[...CL.perches.rightLimb, ...CL.perches.rightHigh].map(([x, y], i) => <Crow key={`r${i}`} x={x} y={y} scale={0.75} facing={-1} pose="scream" look={[0.6, 0.8]} />)}
            <Crow x={CL.perches.lampL[0]} y={CL.perches.lampL[1]} scale={0.9} facing={1} pose="scream" />
            <Crow x={CL.perches.lampR[0]} y={CL.perches.lampR[1]} scale={0.9} facing={-1} pose="scream" />
            <CampusBranch x0={-80} y0={800} x1={760} y1={740} w={56} leaves={false} />
            <Boss x={560} y={onBranch([-80, 800, 760, 740], 560)} scale={1.7} facing={1} pose="perch" look={[0, 1]} lid={0.45} brow={1} toothpick />
            <Dave {...dave} sink={24} expr={DAVE_EXPR.panic} arms={arms} />
            <Crow x={90} y={1300} scale={1.1} facing={1} pose="swoop" />
            <Crow x={1040} y={1200} scale={1.1} facing={-1} pose="swoop" />
            <path d="M -40 1250 L 40 1240 M -30 1300 L 30 1296" stroke={INK} strokeWidth={6} strokeLinecap="round" />
            <path d="M 1110 1150 L 1180 1140 M 1100 1200 L 1170 1196" stroke={INK} strokeWidth={6} strokeLinecap="round" />
            {[[300, 880, 30, 1], [800, 860, -40, 0.9], [240, 1100, 70, 0.8], [880, 1020, -20, 1.1], [420, 680, 20, 0.8], [700, 1000, 50, 0.9]].map(([x, y, r, s], i) => <Feather key={i} x={x} y={y} rot={r} s={s} />)}
            <Paper x={250} y={1010} rot={-25} s={1.2} />
            <Paper x={860} y={1290} rot={30} s={1.1} />
            <Paper x={760} y={640} rot={12} s={0.9} />
            <Sfx x={180} y={640} text="CAW!" size={70} rot={-12} />
            <Sfx x={900} y={600} text="CAW!" size={70} rot={10} />
          </g>
        ),
        cap: [{ t: "SO" }, { t: "YOU" }, { t: "REMEMBER!", hot: true }],
      };
    }
    // 6a THE MASK TEST: plain mask, silence ----------------------------------------------------
    case 6:
    case 7: {
      const plain = f === 6;
      const dave = { x: 610, y: 1800, scale: 1.45, facing: 1 as const };
      const arms: Arms = { frontElbow: [-20, -290], frontHand: [-92, -360], backElbow: [-120, -280], backHand: [-190, -320] };
      const grip = daveToScene(dave, arms.frontHand);
      const B6: [number, number, number, number] = [1240, 1150, 700, 1090];
      const B6u: [number, number, number, number] = [1240, 760, 640, 700];
      return {
        label: plain ? (
          <Label n="6a" time="22.0-25.0 s" title="Mask test: the plain face." note="Behind a tree. Silence. A crow casually scratches. He peeks out, grinning." />
        ) : (
          <Label n="6b" time="25.0-28.0 s" title="Caveman on: EVERY head turns." note="All at once. One drops its fry. Caw storm, he swaps back. Silence again." />
        ),
        view: crop(540, 806, 1080),
        scene: (
          <g>
            <CampusBack />
            <CampusBranch x0={1240} y0={1150} x1={700} y1={1090} w={58} />
            {plain ? (
              <g>
                <Crow x={930} y={onBranch(B6, 930)} scale={1.6} facing={-1} pose="scratch" look={[-0.4, -0.5]} />
                <Crow x={1060} y={onBranch(B6, 1060)} scale={1.2} facing={-1} pose="perch" headTurn={-1} lid={0.9} brow={-0.1} />
                <Sfx x={850} y={660} text="scritch scritch..." size={44} rot={-6} />
              </g>
            ) : (
              <g>
                <CampusBranch x0={1240} y0={760} x1={640} y1={700} w={48} leaves={false} />
                <Crow x={730} y={onBranch(B6u, 730)} scale={1.25} facing={-1} pose="perch" look={[1, 0.6]} eyeScale={1.35} lid={0} brow={1} beak={0.8} />
                <Crow x={900} y={onBranch(B6u, 900)} scale={1.25} facing={-1} pose="perch" look={[1, 0.6]} eyeScale={1.35} lid={0} brow={1} />
                {/* the fry it dropped */}
                <g transform="translate(640 690) rotate(70)"><rect x={-40} y={-8} width={80} height={16} rx={3} fill="#F2C14E" stroke={INK} strokeWidth={4} /></g>
                <path d="M 626 620 l 0 -34 M 652 626 l 6 -30" stroke={INK} strokeWidth={4} strokeLinecap="round" />
                <Sfx x={590} y={780} text="plip" size={40} rot={-10} />
                <Crow x={930} y={onBranch(B6, 930)} scale={1.6} facing={-1} pose="scratch" look={[1, 0.25]} eyeScale={1.4} lid={0} pupilScale={0.55} brow={1} />
                <Crow x={1060} y={onBranch(B6, 1060)} scale={1.2} facing={-1} pose="perch" look={[1, 0.2]} eyeScale={1.35} lid={0} brow={1} />
                <Rays x={760} y={600} r0={50} r1={90} n={3} from={-160} to={-110} />
                <Rays x={950} y={630} r0={50} r1={90} n={3} from={-70} to={-20} />
                <Rays x={860} y={870} r0={110} r1={160} n={4} from={-170} to={-100} />
                <Sfx x={960} y={1290} text="!!!" size={80} rot={8} />
              </g>
            )}
            <Dave {...dave} mask={plain ? "plain" : "caveman"} expr={plain ? DAVE_EXPR.smugPeek : DAVE_EXPR.horrified} arms={arms} items={[{ kind: plain ? "caveman" : "plain", hand: "back", angle: 12, size: 0.9, offset: [-110, 60] }]} />
            {TREE_TRUNK(200, 470)}
            <circle cx={grip[0]} cy={grip[1]} r={21 * dave.scale} fill={DAVE_LOOK.skin} stroke={INK} strokeWidth={7} />
            <path d={`M ${grip[0] - 18} ${grip[1] - 10} q 10 -6 18 2`} stroke={INK} strokeWidth={4} fill="none" />
          </g>
        ),
        cap: plain ? [{ t: "See?" }, { t: "NEW", hot: true }, { t: "FACE.", hot: true }] : [{ t: "Oh," }, { t: "come" }, { t: "ON!", hot: true }],
      };
    }
    // 7 PASSING IT ON --------------------------------------------------------------------------
    case 8: {
      const dave = { x: 330, y: 1840, scale: 1.5, facing: 1 as const };
      const arms: Arms = { frontElbow: [120, -260], frontHand: [40, -330], backElbow: [-110, -280], backHand: [-180, -330] };
      const B: [number, number, number, number] = [1240, 930, 380, 866];
      const branchY = (x: number) => onBranch(B, x);
      return {
        label: <Label n="7" time="28.0-34.0 s" title="Passing it on." note="Boss spots him, turns to the chicks, points its beak. All three SCREAM. Slow tilt." />,
        view: crop(540, 806, 1080),
        scene: (
          <g>
            <CampusBack />
            <CampusBranch x0={1240} y0={930} x1={380} y1={866} w={62} />
            {[360, 500, 640].map((x, i) => (
              <CrowChick key={x} x={x} y={branchY(x) - 4} scale={1.45} facing={-1} pose="scream" look={[1, 0.7]} tilt={(i - 1) * 6} />
            ))}
            <Boss x={1000} y={branchY(1000) - 2} scale={1.55} facing={-1} pose="point" look={[1, 0.55]} lid={0.5} brow={1} headTilt={14} toothpick />
            <Sfx x={520} y={600} text="SCREEE!" size={76} rot={-6} />
            <Dave {...dave} expr={DAVE_EXPR.offended} arms={arms} />
          </g>
        ),
        cap: [{ t: "TEACHING" }, { t: "YOUR" }, { t: "KIDS?!", hot: true }],
      };
    }
    // 8 THE PEACE TREATY (punchline) -----------------------------------------------------------
    case 9: {
      const dave = { x: 470, y: 1930, scale: 1.75, facing: 1 as const };
      const top = daveHeadTop(dave);
      return {
        label: <Label n="8" time="34.0-40.0 s" title="Peace treaty. HOLD 1.5 s." note="Boss takes the WHOLE bag. Smile collapses. Chick lands on the mask: CAW!" />,
        view: crop(540, 806, 1080),
        scene: (
          <g>
            <CampusBack />
            {/* the boss flying off with the entire bag */}
            <g>
              <g transform="translate(790 640) rotate(-8) scale(0.5)"><PeanutBag /></g>
              <Boss x={800} y={520} scale={1.05} facing={1} pose="fly" look={[1, 0.3]} lid={0.5} brow={0.6} />
              <path d="M 560 430 L 660 440 M 540 490 L 650 495 M 580 560 L 670 556" stroke={INK} strokeWidth={6} strokeLinecap="round" />
            </g>
            <Dave {...dave} expr={DAVE_EXPR.crossEyed} arms={DAVE_ARMS.emptyOffer} items={[{ kind: "bagCorner", hand: "front", angle: -10, size: 1.2, offset: [10, -16] }]} />
            <CrowChick x={top[0] + 10} y={top[1] + 20} scale={2.0} facing={1} pose="scream" look={[0.2, 1]} tilt={28} />
            <Burst x={top[0] + 250} y={top[1] - 110} r={120} n={12} rot={8} />
            <Sfx x={top[0] + 250} y={top[1] - 86} text="CAW!" size={76} rot={-6} fill={colors.stamp} />
          </g>
        ),
        cap: [{ t: "CAW!", hot: true }],
      };
    }
    // 9a THE REAL STORY: the photo -------------------------------------------------------------
    case 10:
    case 11: {
      const photo = f === 10;
      const proofSet = photo ? { x: 830, y: SET.deskY, s: 0.85 } : { x: 850, y: SET.deskY, s: 0.85 };
      const folderScreen = toScreen(390, 1262);
      return {
        label: photo ? (
          <Label n="9a" time="40.0-47.0 s" title="The real story. Proof's photo." note="She slides it across. He leans in, brows up; the smug look drains away." />
        ) : (
          <Label n="9b" time="47.0-55.0 s" title="CLICK. She walks out." note="Crow at the window. He turns slowly. Folder: FILE #005 + tease. Loop to hook." />
        ),
        cap: photo ? [{ t: "two" }, { t: "point" }, { t: "seven" }, { t: "YEARS.", hot: true }] : [{ t: "Now" }, { t: "it" }, { t: "DOES.", hot: true }],
        html: (
          <AbsoluteFill>
            <Camera drift={0} zoom={OFFICE_ZOOM} zoomOrigin={OFFICE_ORIGIN}>
              <NightOffice
                tally={{ sure: 0, proof: 4 }}
                shelf={["feather", "caveman", "jar"]}
                hide={photo ? ["mug", "stamp", "tray"] : ["mug", "stamp", "tray", "lamp"]}
                wallExtra={<OfficeWindow crow={!photo} />}
                behindDesk={
                  photo ? (
                    <MrSure x={300} y={SET.standY} scale={1.1} pose="resting" lean={9} brows="raised" eyes="wide" mouth="E" lookAt={{ x: 0.9, y: 0.7 }} curlWilt={30} breathe={false} blinkSeed="e5-9a" />
                  ) : (
                    <MrSure x={300} y={SET.standY} scale={1.1} pose="caughtOut" brows="worried" eyes="wide" mouth="F" lookAt={{ x: 1, y: -0.6 }} curlWilt={60} breathe={false} sweatAt={-20} blinkSeed="e5-9b" />
                  )
                }
                onDesk={
                  <>
                    {photo ? null : <CaseFolder caseNumber={5} label="FILE #005" nextLabel="NEXT FILE" tease="He couldn't wait." x={390} y={1262} width={330} rotate={-3} cardOn="tab" at={-30} />}
                    <Proof
                      x={proofSet.x} y={proofSet.y} scale={proofSet.s} facing={photo ? -1 : 1}
                      pose={photo ? "pawPush" : "walkOut"} walking={false}
                      lookAt={photo ? { x: 0.2, y: 0.4 } : { x: 0.6, y: 0 }} lid={0.65} blinkSeed="e5-p" breathe={false}
                    />
                  </>
                }
              />
              {photo ? (
                <Polaroid x={400} y={1080} w={300} rotate={-4} crop={{ x: 120, y: 560, w: 840, h: 760 }}>
                  <ResearchPhotoScene />
                </Polaroid>
              ) : null}
            </Camera>
            {photo ? <FactCaption text="2.7 YEARS" y={330} /> : null}
          </AbsoluteFill>
        ),
        over: photo ? (
          <g>
            <Sfx x={toScreen(330, 870)[0]} y={toScreen(330, 870)[1]} text="!" size={110} rot={8} />
          </g>
        ) : (
          <g>
            <Rays x={toScreen(815, 900)[0]} y={toScreen(815, 900)[1]} r0={180} r1={230} n={5} from={-170} to={-100} color={colors.paper} w={8} />
            <Sfx x={toScreen(700, 760)[0]} y={toScreen(700, 760)[1]} text="CLICK" size={70} rot={-10} />
            <g transform={`translate(${folderScreen[0] + 330} ${folderScreen[1] + 120}) rotate(-12)`}>
              <rect x={-120} y={-38} width={240} height={76} rx={10} fill="none" stroke={INK} strokeWidth={11} />
              <rect x={-120} y={-38} width={240} height={76} rx={10} fill="none" stroke={colors.stamp} strokeWidth={6} />
              <text x={0} y={16} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={40} fill={colors.stamp} stroke={INK} strokeWidth={3} paintOrder="stroke">FUN FACT</text>
            </g>
          </g>
        ),
      };
    }
    default:
      return { label: null, cap: null };
  }
};

export const Episode005Storyboard: React.FC = () => {
  const f = useCurrentFrame();
  const shot = shotFor(f);
  return (
    <AbsoluteFill style={{ background: "#141414" }}>
      {shot.scene && shot.view ? (
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
          <svg x={0} y={0} width={W} height={H} viewBox={shot.view} preserveAspectRatio="xMidYMid slice">
            {shot.scene}
            {shot.flashback ? <FlashbackTint view={shot.view} /> : null}
          </svg>
        </svg>
      ) : null}
      {shot.html}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {shot.over}
        {shot.cap ? <CaptionPillSB x={540} y={shot.capY ?? 1400} words={shot.cap} /> : null}
        {shot.label}
      </svg>
    </AbsoluteFill>
  );
};
