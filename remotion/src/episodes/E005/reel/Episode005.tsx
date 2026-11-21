// #005 "The Crows Never Forgot" (fun fact, script v4.1): the animated reel. 1080x1920, 30 fps.
// Shots follow the approved storyboard (../Storyboard.tsx) plus the creator's storyboard notes (2026-11-21):
// a soft landing net (not a birdcage) and a bigger crow (3a); no held masks at the frame edge, a plain mask that
// reads as a MASK, a narrow trunk (6); crow brows that are not glasses (rig); the chick screaming straight down
// the eyehole + big cross-eyes + a silent 1.5 s hold (8); a filled frame in 9b; Dave's arm off his chin (5).
// Timings: ./timing.ts (derived from the final voice takes). Captions, lip sync, sound: ./parts.tsx, ./sfx.ts.
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { colors, fonts, palette } from "../../../theme";
import { CampusBack, CampusBranch, CL, LampPost } from "../../../sets/CampusLawn";
import { NightOffice, SET } from "../../../sets/NightOffice";
import { Camera } from "../../../camera/Camera";
import { MrSure } from "../../../rigs/MrSure";
import { Proof } from "../../../rigs/Proof";
import { Crow, crowHead } from "../../../rigs/guests/Crow";
import { CrowChick } from "../../../rigs/guests/CrowChick";
import { Dave, DAVE_ARMS, DAVE_EXPR, DAVE_LOOK, daveHead, daveHeadTop, daveToScene, PeanutBag } from "../../../rigs/guests/Dave";
import { CavemanMask, MASK_HOLES } from "../../../props/CavemanMask";
import { CaseFolder } from "../../../props/CaseFolder";
import { Polaroid } from "../../../props/TownProps";
import { GuessCloud } from "../../../text/GuessCloud";
import { FactCaption } from "../../E001v2/sb";
import { Head, INK, type Arms, type Expr, type Pt } from "../../../sketch/kit";
import {
  BAND, Boss, Burst, Feather, FlashbackTint, Notes, onBranch, Paper, Rays, ResearchPhotoScene, Sfx, SpeedArcs, SureAt, WINDOW,
} from "../Storyboard";
import type { MouthShape } from "../../../lib/lipsync";
import { K, SHOTS, TOTAL } from "./timing";
import {
  Captions, clamp01, cropMix, flapPose, FlyingCrow, idleTilt, keysExpr, keysN, LandingNet, lerp, mixArms, openness, pop, ramp,
  screamBeak, shake, Sound, talk, View, withBlink, type CropK,
} from "./parts";

export const EPISODE005_FRAMES = TOTAL;
const FULL: CropK = [540, 806, 1080];

const rnd = (k: number) => {
  const v = Math.sin(k * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

/** A sky full of crows, flapping and drifting (deterministic). `k` 0..1 brings them in from above. */
const LiveFlock: React.FC<{ f: number; n: number; x0: number; x1: number; y0: number; y1: number; seed: number; s0?: number; s1?: number; k?: number; avoid?: [number, number, number][] }> = ({ f, n, x0, x1, y0, y1, seed, s0 = 0.28, s1 = 0.55, k = 1, avoid = [] }) => {
  const birds: React.ReactNode[] = [];
  for (let i = 0; birds.length < n && i < n * 6; i++) {
    const bx = x0 + rnd(seed + i * 3.1) * (x1 - x0);
    const by = y0 + rnd(seed + i * 7.7) * (y1 - y0);
    if (avoid.some(([ax, ay, ar]) => Math.hypot(bx - ax, by - ay) < ar)) continue;
    const s = s0 + rnd(seed + i * 5.3) * (s1 - s0);
    const far = s < s0 + (s1 - s0) * 0.35;
    const dir = rnd(seed + i) > 0.5 ? 1 : -1;
    const drift = dir * f * (0.6 + rnd(seed + i * 2.2) * 1.2);
    const enter = (1 - k) * (-500 - rnd(seed + i * 4.4) * 400);
    const bob = Math.sin((f + i * 7) * 0.25) * 6;
    birds.push(
      <Crow key={i} x={bx + drift} y={by + enter + bob} scale={s} facing={dir as 1 | -1} pose={flapPose(f, i * 2, 3 + (i % 3))} flat={far ? "#3D4558" : undefined} beak={0.8} brow={1} rotate={(rnd(seed + i * 9) - 0.5) * 20} />,
    );
  }
  return <g>{birds}</g>;
};

/** Dave's "hands over the face" mask swap (6 frames of hands, motion lines). */
const COVER: Arms = { frontElbow: [130, -330], frontHand: [70, -470], backElbow: [-80, -340], backHand: [10, -490] };

// ======================================================================================== 1 HOOK
const Shot1: React.FC<{ f: number }> = ({ f }) => {
  const dave = { x: 540, y: 1840, scale: 1.65, facing: 1 as const };
  const top = daveHeadTop(dave);
  const arms: Arms = { frontElbow: [96, -250], frontHand: [140, -330], backElbow: [-110, -330], backHand: [-150, -410] };
  const hand = daveToScene(dave, arms.frontHand);
  const boardTop: Pt = [hand[0] + 30 * dave.scale, hand[1] - 32 * dave.scale];
  const head = daveHead(dave);
  // v1.1 opening: the villain close-up. He raises the caveman mask, pauses, pulls it down (rubber stretch), it snaps on
  // as the narrator says "mask"; his eyes narrow in the eyeholes, one brow lifts; then daylight and the hook.
  const villain = f < K.daylight;
  const masked = f >= K.maskOn;
  const raise = ramp(f, 0, 10, Easing.out(Easing.cubic));
  const down = ramp(f, K.maskOn - 12, K.maskOn, Easing.in(Easing.quad));
  const maskY = masked ? 0 : lerp(lerp(-190, -235, raise), 0, down);
  const stretch = masked ? 1 - 0.08 * Math.sin(clamp01((f - K.maskOn) / 4) * Math.PI) : 1 + 0.2 * Math.sin(down * Math.PI);
  const handsAway = ramp(f, K.maskOn + 2, K.maskOn + 9, Easing.in(Easing.quad));
  const villainExpr: Expr = !masked
    ? { lid: 0.3, eyeScale: 1, pupilScale: 0.85, look: [0.2, -0.7], brows: [[-0.45, 0.35], [-0.45, 0.35]], mouth: "smirk", tilt: -4 }
    : f < K.maskOn + 8
      ? { lid: 0.55, eyeScale: 1, pupilScale: 0.8, look: [0.7, 0], brows: [[-0.5, 0.3], [-0.5, 0.3]], mouth: "smirk", tilt: -6 }
      : { lid: 0.55, eyeScale: 1, pupilScale: 0.8, look: [0.85, 0.05], brows: [[-0.5, 0.3], [0.75, 1.0]], mouth: "smirk", tilt: -6 };
  const heldMask = !masked || handsAway < 1 ? (
    <g>
      {!masked ? (
        <g transform={`translate(0 ${maskY}) scale(1 ${stretch})`}>
          <CavemanMask empty brows={[[0.2, 0.2], [0.2, 0.2]]} />
        </g>
      ) : null}
      {/* his hands on the mask's sides, sleeves running down out of frame */}
      {[[-128, 1], [150, -1]].map(([hx, d], i) => {
        const hy = maskY + 20 + handsAway * 420;
        return (
          <g key={i}>
            <path d={`M ${hx} ${hy + 10} L ${hx + (d as number) * -30} ${hy + 520}`} stroke={INK} strokeWidth={64} strokeLinecap="round" />
            <path d={`M ${hx} ${hy + 10} L ${hx + (d as number) * -30} ${hy + 520}`} stroke={DAVE_LOOK.sleeve} strokeWidth={54} strokeLinecap="round" />
            <circle cx={hx as number} cy={hy} r={30} fill={DAVE_LOOK.skin} stroke={INK} strokeWidth={5} />
            <path d={`M ${(hx as number) + (d as number) * 6} ${hy - 22} q ${(d as number) * 14} 8 ${(d as number) * 10} 26`} stroke={INK} strokeWidth={4} fill="none" />
          </g>
        );
      })}
      {masked && f < K.maskOn + 5 ? <path d="M -150 -40 l -40 -20 M -150 20 l -46 0 M 160 -40 l 40 -20 M 160 20 l 46 0" stroke={INK} strokeWidth={7} strokeLinecap="round" /> : null}
    </g>
  ) : null;
  // eyes: frozen up at the crow, dart left, right, up again; swallow
  const look: Pt = f < K.dart ? [0.15, -1] : f < K.dart + 5 ? [-1, -0.1] : f < K.dart + 11 ? [1, -0.1] : [0.15, -1];
  const hookExpr: Expr = f < K.land1 ? { ...villainExpr, lid: 0.45 } : { ...DAVE_EXPR.frozenUp, look, mouth: f >= K.gulp && f < K.gulp + 8 ? "wavy" : "tiny" };
  const expr = villain ? villainExpr : hookExpr;
  const gulpY = f >= K.gulp && f < K.gulp + 10 ? Math.sin(((f - K.gulp) / 10) * Math.PI) * 14 : 0;
  // crow 1 drops onto his head; crow 2 lands on the clipboard
  const land1 = ramp(f, K.land1 - 7, K.land1, Easing.out(Easing.quad));
  const c1y = lerp(top[1] - 260, top[1] + 6, land1);
  const c2 = ramp(f, K.land2 - 9, K.land2, Easing.out(Easing.quad));
  const pull = ramp(f, K.pull, SHOTS.s1.to - 2, Easing.inOut(Easing.cubic));
  const CLOSE: CropK = [head[0] + 30, head[1] - 170, 620];
  const MID: CropK = [560, 780, 780];
  const v = villain
    ? cropMix(CLOSE, [head[0] + 30, head[1] - 40, 470], ramp(f, 0, K.maskOn + 4, Easing.inOut(Easing.cubic)))
    : f < K.pull ? cropMix([head[0] + 30, head[1] - 40, 470], MID, ramp(f, K.daylight, K.daylight + 9, Easing.out(Easing.cubic))) : cropMix(MID, FULL, pull);
  return (
    <View v={v}>
      <CampusBack />
      <LiveFlock f={f} n={46} x0={-40} x1={1120} y0={230} y1={760} seed={11} k={0.25 + 0.75 * pull} avoid={[[540, 380, 250], [top[0], top[1] - 120, 200]]} />
      {CL.perches.leftLimb.map(([x, y], i) => <Crow key={`l${i}`} x={x} y={y} scale={0.5} facing={1} pose={i === 1 && f > K.pull ? "scream" : "perch"} headTilt={idleTilt(f, i * 5)} look={[1, 0.6]} brow={0.9} />)}
      {CL.perches.rightLimb.map(([x, y], i) => <Crow key={`r${i}`} x={x} y={y} scale={0.5} facing={-1} pose={i === 2 && f > K.pull + 8 ? "scream" : "perch"} headTilt={idleTilt(f, i * 9)} look={[1, 0.6]} brow={0.9} />)}
      <Crow x={CL.perches.lampL[0]} y={CL.perches.lampL[1]} scale={0.55} facing={1} pose="perch" headTilt={idleTilt(f, 3)} look={[1, 0.5]} brow={0.9} />
      <Dave {...dave} mask={masked ? "caveman" : "none"} expr={expr} arms={arms} items={[{ kind: "clipboard", hand: "front", angle: -6, offset: [30, 170] }]} overlay={heldMask} />
      {gulpY > 0 ? (
        <g>
          <path d={`M ${head[0] - 40} ${head[1] + 205 + gulpY} q 10 10 0 20 M ${head[0] + 60} ${head[1] + 205 + gulpY} q -10 10 0 20`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
          <Sfx x={head[0] - 240} y={head[1] + 60} text="gulp" size={52} rot={-8} />
        </g>
      ) : null}
      {f >= K.gulp - 1 ? <path d={`M ${head[0] + 120} ${head[1] - 40} q 8 14 0 22`} stroke="#7FB3D5" strokeWidth={8} fill="none" strokeLinecap="round" opacity={f >= K.gulp + 10 ? 1 : 0} /> : null}
      {/* crow on his head, peering down over his forehead */}
      {f >= K.land1 - 7 ? <Crow x={top[0] - 20} y={c1y} scale={1.05} facing={1} pose={land1 < 1 ? flapPose(f, 0, 2) : "perch"} headTilt={land1 < 1 ? 0 : 30 + Math.sin(f * 0.15) * 6} look={[0.2, 1]} brow={0.7} lid={0.25} /> : null}
      {/* crow on the clipboard, leaning in to his face */}
      {f >= K.land2 - 9 ? (
        <Crow x={lerp(boardTop[0] + 360, boardTop[0] + 60, c2)} y={lerp(boardTop[1] - 220, boardTop[1], c2)} scale={0.95} facing={-1} pose={c2 < 1 ? flapPose(f, 1, 2) : "perch"} headTilt={c2 < 1 ? 0 : 10 + idleTilt(f, 2, 8)} look={[1, -0.3]} brow={0.8} lid={0.3} />
      ) : null}
    </View>
  );
};
/** v1.1: the villain lighting for the mask-on close-up (screen space): dim, hard key light on his face, dark
 * vignette, a light sweep across the eyes; snaps back to daylight (one white flash frame) at K.daylight. */
const VillainLight: React.FC<{ f: number }> = ({ f }) => {
  if (f >= K.daylight + 2) return null;
  if (f >= K.daylight) return <rect x={0} y={0} width={1080} height={1920} fill="#FFFFFF" opacity={f === K.daylight ? 0.55 : 0.2} />;
  const sweep = (a: number, b: number) => {
    const k = clamp01((f - a) / (b - a));
    if (k <= 0 || k >= 1) return null;
    const x = lerp(-500, 1500, k);
    return <path d={`M ${x - 90} 0 L ${x + 90} 0 L ${x - 560} 1920 L ${x - 740} 1920 Z`} fill="#FFF4D6" opacity={0.28 * Math.sin(k * Math.PI)} style={{ mixBlendMode: "screen" }} />;
  };
  return (
    <g>
      <defs>
        <radialGradient id="vkey" cx="0.55" cy="0.47" r="0.6">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="0.42" stopColor="#05070F" stopOpacity="0.05" />
          <stop offset="0.78" stopColor="#05070F" stopOpacity="0.8" />
          <stop offset="1" stopColor="#05070F" stopOpacity="0.95" />
        </radialGradient>
        <radialGradient id="vwarm" cx="0.6" cy="0.42" r="0.35">
          <stop offset="0" stopColor="#FFD9A0" stopOpacity="0.35" />
          <stop offset="1" stopColor="#FFD9A0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x={0} y={0} width={1080} height={1920} fill="#1A2140" opacity={0.3} style={{ mixBlendMode: "multiply" }} />
      <rect x={0} y={0} width={1080} height={1920} fill="url(#vwarm)" style={{ mixBlendMode: "screen" }} />
      <rect x={0} y={0} width={1080} height={1920} fill="url(#vkey)" />
      {sweep(3, 15)}
      {sweep(K.maskOn + 1, K.maskOn + 11)}
    </g>
  );
};
const HookTitle: React.FC<{ f: number }> = ({ f }) => (
  f < K.daylight ? null :
  <g transform={`translate(520 380) scale(${pop(f, K.daylight, 7)}) translate(-520 -380) rotate(${-3 + Math.sin(f * 0.12) * 0.6} 520 380)`}>
    <rect x={170} y={282} width={700} height={190} rx={22} fill={colors.paper} stroke={INK} strokeWidth={7} />
    <text x={520} y={366} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={80} fill={INK}>THE CROWS</text>
    <text x={520} y={448} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={80} fill={colors.stamp} stroke={INK} strokeWidth={3} paintOrder="stroke">NEVER FORGOT</text>
  </g>
);

// ======================================================================================== 2 MR. SURE
const Shot2: React.FC<{ f: number }> = ({ f }) => {
  const sure = { x: 370, y: 1700, s: 1.45 };
  const crow = { x: 790, y: 1062, scale: 1.55 };
  const s2 = SHOTS.s2.from;
  const inK = pop(f, s2, 7);
  const turned = f >= K.turn2 + 8;
  const caw = f >= K.caw2;
  const caught = f >= K.caw2 + 2;
  const sh = shake(f, [K.caw2], 16);
  return (
    <View v={cropMix(FULL, [560, 806, 1020], ramp(f, s2, SHOTS.s2.to), sh)}>
      <CampusBack />
      <LampPost x={crow.x} base={2000} top={1076} />
      <Burst x={sure.x} y={sure.y - 600} r={430 * inK} n={14} fill="#FFF3CF" />
      <g transform={`translate(${sure.x} ${sure.y}) scale(${inK}) translate(${-sure.x} ${-sure.y})`}>
        <SureAt
          x={sure.x} y={sure.y} s={sure.s} pose={caught ? "caughtOut" : "armsFolded"} brows={caught ? "worried" : "smug"} eyes={caught ? "wide" : "half"}
          mouth={(talk(f, "sure") as MouthShape | undefined) ?? (caught ? "F" : "X")} lookAt={caught ? { x: 1, y: -0.3 } : { x: 1, y: 0 }} curlProud={caught ? 0 : 1} curlWilt={caught ? 50 : 0} blinkSeed="e5s2"
        />
      </g>
      <Crow
        x={crow.x} y={crow.y} scale={crow.scale} facing={1} pose={caw ? "scream" : "perch"} headTurn={turned ? -1 : 1}
        beak={caw ? screamBeak(f) : 0} look={turned ? [1, 0.1] : [0.6, 0]} lid={turned ? (caw ? 0 : 0.5) : keysN(f, [[K.turn2, 0.1], [K.turn2 + 8, 0.4]])}
        brow={caw ? 1 : turned ? 0.7 : 0} headTilt={caw ? -6 : 0} ruffle={caw}
      />
      {f >= K.turn2 + 8 && f < K.turn2 + 14 ? <SpeedArcs x={crow.x - 20} y={crow.y - 220} r={110} a0={200} a1={250} n={2} gap={28} /> : null}
      {caw ? (
        <g transform={`translate(${crow.x + 130} ${crow.y - 330}) scale(${pop(f, K.caw2, 5)})`}>
          <Burst x={0} y={0} r={120} n={12} rot={8} />
          <Sfx x={0} y={24} text="CAW!" size={76} rot={8} fill={colors.stamp} />
        </g>
      ) : null}
    </View>
  );
};
const Shot2Html: React.FC<{ f: number }> = ({ f }) => {
  const deflate = 0.7 * ramp(f, K.buzz, K.buzz + 10);
  return (
    <AbsoluteFill>
      <GuessCloud text="FIVE SECONDS" x={470} y={400} w={480} fontSize={64} tailTo={{ x: 390, y: 640 }} at={K.guess} tilt={-3 + deflate * 6} deflate={deflate} />
      {f >= K.buzz ? (
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <g transform={`translate(470 400) scale(${pop(f, K.buzz, 5)}) rotate(-8)`} opacity={0.92}>
            <path d="M -150 -90 L 150 90 M 150 -90 L -150 90" stroke={INK} strokeWidth={34} strokeLinecap="round" />
            <path d="M -150 -90 L 150 90 M 150 -90 L -150 90" stroke={colors.stamp} strokeWidth={22} strokeLinecap="round" />
          </g>
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};

// ======================================================================================== 3a THE NET (flashback)
const Shot3a: React.FC<{ f: number }> = ({ f }) => {
  const s = SHOTS.s3a.from;
  const sneak = ramp(f, s, K.net - 2, Easing.inOut(Easing.sin));
  const step = Math.abs(Math.sin((f - s) * 0.32)) * 14 * (1 - ramp(f, K.net - 4, K.net));
  const dave = { x: lerp(40, 200, sneak), y: 1760 - step, scale: 1.35, facing: 1 as const, lean: lerp(8, 14, sneak) };
  const armsUp: Arms = { frontElbow: [120, -360], frontHand: [150, -470], backElbow: [60, -340], backHand: [100, -440] };
  const armsDown: Arms = { frontElbow: [150, -270], frontHand: [240, -320], backElbow: [90, -260], backHand: [180, -290] };
  const swing = ramp(f, K.net, K.netLand, Easing.in(Easing.quad));
  const arms = mixArms(armsUp, armsDown, swing);
  const hand = daveToScene(dave, arms.frontHand);
  const crow = { x: 820, y: 1730, scale: 1.75 };
  const landed = f >= K.netLand;
  // hoop: up and behind him (in flight), swinging down to lie flat over the crow
  const hoopUp: Pt = [hand[0] + 60, hand[1] - 420];
  const hoopDown: Pt = [crow.x + 10, crow.y - 6];
  const ang = lerp(-Math.PI / 2, 0, swing);
  const R = Math.hypot(hoopDown[0] - hand[0], hoopDown[1] - hand[1]);
  const base = Math.atan2(hoopDown[1] - hand[1], hoopDown[0] - hand[0]);
  const hoop: Pt = swing <= 0 ? hoopUp : [hand[0] + R * Math.cos(base + ang), hand[1] + R * Math.sin(base + ang)];
  const rim: Pt = [hoop[0] - 150, hoop[1]];
  // cut-in on the band: close on the crow's leg under the net
  const bandCut = f >= K.band - 10;
  const v = bandCut ? cropMix([830, 1620, 560], [830, 1630, 520], ramp(f, K.band - 10, SHOTS.s3a.to)) : cropMix([460, 1390, 1000], [560, 1420, 920], ramp(f, s, K.band - 10), shake(f, [K.netLand], 12));
  const struggle = landed ? Math.sin(f * 1.3) : 0;
  return (
    <View v={v}>
      <CampusBack />
      <Dave {...dave} sink={12} expr={landed ? { ...DAVE_EXPR.cheerful, lid: 0.6 } : DAVE_EXPR.sneaky} arms={arms} />
      {/* pole from his hands to the hoop rim */}
      <path d={`M ${hand[0] - 40} ${hand[1] + 14} L ${rim[0]} ${rim[1]}`} stroke={INK} strokeWidth={20} strokeLinecap="round" />
      <path d={`M ${hand[0] - 40} ${hand[1] + 14} L ${rim[0]} ${rim[1]}`} stroke="#C99A5B" strokeWidth={10} strokeLinecap="round" />
      <circle cx={hand[0]} cy={hand[1]} r={21 * dave.scale} fill={DAVE_LOOK.skin} stroke={INK} strokeWidth={6} />
      <Crow
        x={crow.x + struggle * 6} y={crow.y} scale={crow.scale} facing={-1} pose={landed ? (Math.floor(f / 3) % 2 ? "scream" : "perch") : "perch"}
        look={landed ? [-0.2, -1] : [1, 0.6]} eyeScale={landed ? 1.35 : 1} pupilScale={landed ? 0.55 : 1} brow={landed ? 1 : 0.1} browRaise={landed ? 0 : 0}
        beak={landed ? screamBeak(f) : 0} headTilt={landed ? 0 : 24 + Math.sin(f * 0.6) * 10} ruffle={landed} band={f >= K.band ? BAND : undefined}
        snack={landed ? undefined : undefined}
      />
      <LandingNet id="n3" f={f} hoop={hoop} rx={170} ry={lerp(170, 52, swing)} rot={lerp(-70, -6, swing)} drape={landed ? 1 : 0} bulge={330} wiggle={landed ? 8 : 0} />
      {f >= K.net && f < K.netLand + 4 ? <SpeedArcs x={hand[0]} y={hand[1]} r={480} a0={-80} a1={-20} n={3} gap={40} /> : null}
      {f >= K.net && f < K.band - 10 ? <Sfx x={hoopDown[0] - 80} y={hoopDown[1] - 470} text="WHOOSH!" size={96} rot={10} /> : null}
      {bandCut ? (
        <g>
          {/* his fingers clicking the tiny band on */}
          <circle cx={crow.x + 120} cy={crow.y - 20} r={30} fill={DAVE_LOOK.skin} stroke={INK} strokeWidth={6} />
          <circle cx={crow.x + 90} cy={crow.y + 6} r={24} fill={DAVE_LOOK.skin} stroke={INK} strokeWidth={6} />
          {f >= K.band ? (
            <g transform={`translate(${crow.x + 40} ${crow.y - 70}) scale(${pop(f, K.band, 5)})`}>
              <Rays x={0} y={0} r0={28} r1={58} n={6} from={-170} to={-10} color={palette.lamp} w={6} />
              <Sfx x={60} y={-80} text="click" size={46} rot={-8} />
            </g>
          ) : null}
        </g>
      ) : null}
    </View>
  );
};

// ======================================================================================== 3b RELEASE, STARE, CLICK
const B3: [number, number, number, number] = [1240, 1060, 560, 1000];
const Shot3b: React.FC<{ f: number }> = ({ f }) => {
  const s = SHOTS.s3b.from;
  const perch: Pt = [800, onBranch(B3, 800)];
  const dave = { x: 260, y: 1660, scale: 1.15, facing: 1 as const };
  const waving = f < K.stop3 + 6;
  const wa = Math.sin((f - s) * 0.5);
  const arms: Arms = waving ? { ...DAVE_ARMS.wave, frontHand: [250 + wa * 40, -560], frontElbow: [190, -400] } : DAVE_ARMS.down;
  const looked = f >= K.stop3 + 8; // head turns back over the shoulder
  const faced = f >= K.stop3 + 16; // the whole bird turns to stare at him
  const flash = f >= K.click3 && f < K.click3 + 3;
  const ch = crowHead({ x: perch[0], y: perch[1], scale: 2.1, facing: -1 });
  const v = cropMix(FULL, [700, 760, 820], ramp(f, K.stop3 + 4, K.click3 + 2, Easing.inOut(Easing.cubic)));
  const daveE = f < K.stop3 ? DAVE_EXPR.cheerful : keysExpr(f, [[K.stop3, DAVE_EXPR.cheerful], [K.click3 + 4, DAVE_EXPR.cheerful], [K.click3 + 10, { ...DAVE_EXPR.awkward, look: [1, -0.4] }]]);
  return (
    <View v={v}>
      <CampusBack />
      <Dave {...dave} expr={withBlink(daveE, f, "d3b")} mouth={talk(f, "dave")} arms={arms} />
      <CampusBranch x0={1240} y0={1060} x1={560} y1={1000} w={60} />
      {f < K.perch3 ? (
        <FlyingCrow f={f} t0={s} t1={K.perch3} a={[420, 1300]} b={perch} arc={260} scale={2.1} facing={1} boss band={BAND} look={[1, 0]} lid={0.3} brow={0.4} />
      ) : (
        <Boss
          x={perch[0]} y={perch[1]} scale={2.1} facing={faced ? -1 : 1} pose="perch" headTurn={looked && !faced ? -1 : 1}
          look={looked ? [1, 0.3] : [1, 0]} lid={faced ? 0.38 : looked ? 0.3 : 0.2} brow={faced ? 1 : looked ? 0.6 : 0.2} headTilt={faced ? 0 : idleTilt(f, 4, 4)}
          bandGlint={f >= K.perch3 + 2 && f < K.perch3 + 16 ? Math.sin(((f - K.perch3 - 2) / 14) * Math.PI) : 0}
        />
      )}
      {looked && f < K.stop3 + 14 ? <SpeedArcs x={ch[0] + 20} y={ch[1] - 30} r={120} a0={-150} a1={-100} n={2} gap={26} /> : null}
      {f >= K.click3 ? (
        <g>
          <Rays x={ch[0] - 30} y={ch[1] - 10} r0={120} r1={170} n={5} from={-200} to={-120} />
          <Sfx x={ch[0] - 230} y={ch[1] - 120} text="CLICK" size={74} rot={-10} />
          <g transform={`translate(800 470) rotate(7) scale(${pop(f, K.click3 + 2, 7)})`}>
            <rect x={-130} y={-150} width={260} height={300} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
            <rect x={-110} y={-130} width={220} height={210} fill="#BFD3D9" stroke={INK} strokeWidth={4} />
            <clipPath id="mug5r"><rect x={-110} y={-130} width={220} height={210} /></clipPath>
            <g clipPath="url(#mug5r)">
              <g transform="translate(-20 -10) scale(0.72)"><Head look={DAVE_LOOK} expr={{ ...DAVE_EXPR.cheerful, tilt: 0 }} overlay={<CavemanMask brows={DAVE_EXPR.cheerful.brows} />} /></g>
            </g>
            <text x={0} y={128} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={40} fill={colors.stamp}>THIS GUY.</text>
          </g>
        </g>
      ) : null}
      {flash ? <rect x={-600} y={-200} width={2400} height={2800} fill="#FFFFFF" opacity={0.75} /> : null}
    </View>
  );
};

// ======================================================================================== 4 TWO YEARS LATER
const B4: [number, number, number, number] = [1240, 1110, 560, 1046];
const Shot4: React.FC<{ f: number }> = ({ f }) => {
  const s = SHOTS.s4.from;
  const crow = { x: 820, y: onBranch(B4, 820), scale: 2.2, facing: -1 as const };
  const ch = crowHead(crow);
  const walk = ramp(f, s, K.caw4, (t) => t);
  const bob = Math.abs(Math.sin((f - s) * 0.35)) * 12;
  const stopped = f >= K.caw4 - 2;
  const dave = { x: lerp(160, 330, walk), y: 1720 - (stopped ? 0 : bob), scale: 1.25, facing: 1 as const };
  const dh = daveHead(dave);
  const spotted = f >= K.spot4;
  const beak = f < K.open4 ? 0 : f < K.caw4 ? 0.45 * ramp(f, K.open4, K.caw4 - 1, (t) => t) : screamBeak(f);
  const caw = f >= K.caw4;
  const eyeS = spotted ? lerp(1, 1.4, ramp(f, K.spot4, K.spot4 + 5, Easing.out(Easing.back(2)))) : 1;
  const daveE = caw ? { ...DAVE_EXPR.frozenSide, look: [1, -0.6] as Pt } : DAVE_EXPR.humming;
  const sh = shake(f, [K.caw4], 18);
  const v = cropMix(FULL, [640, 800, 960], ramp(f, K.spot4, K.caw4, Easing.inOut(Easing.cubic)), sh);
  return (
    <View v={v}>
      <CampusBack />
      {[[150, 640, -20, "14"], [300, 560, 15, "3"], [470, 680, -8, "27"], [80, 820, 25, "9"], [620, 600, 12, "31"], [900, 700, -16, "8"]].map(([x, y, r, d], i) => {
        const k = ramp(f, s + i * 2, s + 22 + i * 2, Easing.in(Easing.quad));
        if (k >= 1) return null;
        const px = (x as number) + (i % 2 ? 1 : -1) * k * 500;
        const py = (y as number) - k * 700;
        return (
          <g key={i} transform={`translate(${px} ${py}) rotate(${(r as number) + k * 200 * (i % 2 ? 1 : -1)})`}>
            <rect x={-50} y={-60} width={100} height={120} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
            <rect x={-50} y={-60} width={100} height={26} rx={6} fill={colors.stamp} stroke={INK} strokeWidth={4} />
            <text x={0} y={36} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={52} fill={INK}>{d}</text>
          </g>
        );
      })}
      <Dave {...dave} expr={withBlink(daveE, f, "d4")} mouth={talk(f, "dave") ?? (caw ? "o" : undefined)} arms={DAVE_ARMS.clipboard} items={[{ kind: "clipboard", hand: "front", angle: 14, offset: [10, 150] }]} />
      {!caw && !talk(f, "dave") ? <g transform={`translate(0 ${-((f - s) % 30)})`} opacity={0.9}><Notes x={dh[0] + 160} y={dh[1] - 140} /></g> : null}
      <CampusBranch x0={1240} y0={1110} x1={560} y1={1046} w={60} />
      <Crow
        x={crow.x} y={crow.y} scale={crow.scale} facing={-1} pose={caw ? "scream" : "perch"} look={spotted ? [1, 0.45] : [0.2, -0.2]} eyeScale={eyeS}
        pupilScale={spotted ? 0.5 : 1} lid={spotted ? 0 : 0.35} brow={caw ? 1 : spotted ? 0 : 0.1} browRaise={spotted && !caw ? 0.9 : 0} beak={beak}
        headTilt={spotted ? 0 : idleTilt(f, 7, 8)} ruffle={caw} band={BAND}
      />
      {spotted && !caw ? <Rays x={ch[0]} y={ch[1] - 20} r0={130} r1={190} n={5} from={-150} to={-40} /> : null}
      {caw ? (
        <g transform={`translate(${ch[0] - 280} ${ch[1] - 170}) scale(${pop(f, K.caw4, 5)})`}>
          <Burst x={0} y={0} r={150} n={14} rot={4} />
          <Sfx x={0} y={30} text="CAW!" size={96} rot={-8} fill={colors.stamp} />
        </g>
      ) : null}
    </View>
  );
};
const Shot4Card: React.FC<{ f: number }> = ({ f }) => {
  const s = SHOTS.s4.from;
  if (f > K.spot4) return null;
  return (
    <g transform={`translate(540 350) scale(${pop(f, s, 6)}) rotate(-4) translate(-540 -350)`}>
      <rect x={300} y={290} width={480} height={110} rx={14} fill={INK} />
      <text x={540} y={368} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={70} fill={colors.lamp}>2 YEARS LATER</text>
    </g>
  );
};

// ======================================================================================== 5 THE MOB
// v2 arms (note 6): both forearms stay outside and above the head, nowhere near the chin
const DUCK: Arms = { frontElbow: [310, -560], frontHand: [170, -740], backElbow: [-220, -560], backHand: [-70, -740] };
const Shot5: React.FC<{ f: number }> = ({ f }) => {
  const s = SHOTS.s5.from;
  const storm = f >= K.storm5;
  const dave = { x: 540, y: 1800, scale: 1.4, facing: 1 as const };
  const wa = Math.sin((f - s) * 0.45);
  const waveArms: Arms = { ...DAVE_ARMS.wave, frontHand: [250 + wa * 30, -560] };
  const arms = storm ? mixArms(waveArms, DUCK, ramp(f, K.storm5, K.storm5 + 5)) : waveArms;
  const expr = storm ? DAVE_EXPR.panic : DAVE_EXPR.awkward;
  const fiveSet: Pt[] = [CL.perches.lampL, CL.perches.lampR, CL.perches.leftLimb[1], CL.perches.rightLimb[1]];
  const rest: [Pt, 1 | -1][] = [
    ...CL.perches.leftLimb.filter((_, i) => i !== 1).map((p) => [p, 1] as [Pt, 1]),
    ...CL.perches.leftHigh.map((p) => [p, 1] as [Pt, 1]),
    ...CL.perches.rightLimb.filter((_, i) => i !== 1).map((p) => [p, -1] as [Pt, -1]),
    ...CL.perches.rightHigh.map((p) => [p, -1] as [Pt, -1]),
  ];
  const bird = (p: Pt, dir: 1 | -1, i: number, at: number, sc: number) => {
    if (f < at) return null;
    const k = ramp(f, at, at + 6, Easing.out(Easing.quad));
    const y = lerp(p[1] - 300, p[1], k);
    return (
      <Crow key={`${i}-${at}`} x={p[0] + (1 - k) * dir * -200} y={y} scale={sc} facing={dir} pose={k < 1 ? flapPose(f, i, 2) : storm ? "scream" : "perch"}
        look={[0.6, 0.8]} brow={storm ? 1 : 0.8} lid={storm ? 0 : 0.3} beak={storm ? screamBeak(f, i * 3) : 0} headTilt={storm ? 0 : idleTilt(f, i * 4, 6)} />
    );
  };
  const sh = shake(f, [K.storm5, K.storm5 + 20], 14);
  const v = cropMix([540, 900, 900], FULL, ramp(f, s, K.storm5 - 2, Easing.inOut(Easing.cubic)), sh);
  // two crows scream PAST him (never touching): left-to-right and right-to-left, well above his head
  const swoopA = storm ? <FlyingCrow f={f} t0={K.storm5 + 12} t1={K.storm5 + 30} a={[-200, 1120]} b={[1300, 980]} arc={-80} scale={1.1} facing={1} beak={1} brow={1} /> : null;
  const swoopB = storm ? <FlyingCrow f={f} t0={K.storm5 + 32} t1={K.storm5 + 50} a={[1300, 1250]} b={[-220, 1130]} arc={-60} scale={1.1} facing={-1} beak={1} brow={1} /> : null;
  const fly = (k0: number, x0: number, y0: number, dx: number, dy: number, rot: number) => {
    const k = clamp01((f - K.storm5 - k0) / 50);
    return { x: x0 + dx * k + Math.sin(f * 0.3 + k0) * 20, y: y0 + dy * k, r: rot + k * 300 };
  };
  return (
    <View v={v}>
      <CampusBack />
      {f >= K.twenty5 ? <LiveFlock f={f} n={14} x0={-40} x1={1120} y0={260} y1={560} seed={51} s0={0.3} s1={0.5} k={ramp(f, K.twenty5, K.twenty5 + 10)} /> : null}
      {fiveSet.map((p, i) => bird(p, p[0] < 540 ? 1 : -1, i, K.five5 + i * 2, p === CL.perches.lampL || p === CL.perches.lampR ? 0.9 : 0.75))}
      {rest.map(([p, d], i) => bird(p, d, i + 10, K.twenty5 + i, 0.75))}
      <CampusBranch x0={-80} y0={800} x1={760} y1={740} w={56} leaves={false} />
      <Boss x={560} y={onBranch([-80, 800, 760, 740], 560)} scale={1.7} facing={1} pose={storm && f % 40 < 14 ? "scream" : "perch"} look={[0, 1]} lid={storm && f % 40 < 14 ? 0.2 : 0.45} brow={1} toothpick={!(storm && f % 40 < 14)} beak={storm && f % 40 < 14 ? 0.8 : 0} headTilt={storm ? 0 : Math.sin(f * 0.08) * 4} />
      <Dave {...dave} sink={storm ? 24 : 0} expr={withBlink(expr, f, "d5")} mouth={talk(f, "dave")} arms={arms} />
      {swoopA}
      {swoopB}
      {storm ? (
        <g>
          {[[0, 300, 880, 120, 500, 30, 1], [6, 800, 860, -160, 560, -40, 0.9], [3, 240, 1100, 200, 400, 70, 0.8], [9, 880, 1020, -120, 480, -20, 1.1], [12, 420, 680, 60, 600, 20, 0.8], [15, 700, 1000, -60, 420, 50, 0.9]].map(([k0, x, y, dx, dy, r, sc], i) => {
            const p = fly(k0, x, y, dx, dy, r);
            return <Feather key={i} x={p.x} y={p.y} rot={p.r} s={sc} />;
          })}
          {[[2, 600, 1150, -380, -520, -25, 1.2], [5, 640, 1180, 320, -300, 30, 1.1], [8, 560, 1160, 220, -640, 12, 0.9]].map(([k0, x, y, dx, dy, r, sc], i) => {
            const p = fly(k0, x, y, dx, dy, r * 0.3);
            return <Paper key={i} x={p.x} y={p.y} rot={p.r * 0.3} s={sc} />;
          })}
          <g transform={`translate(180 640) scale(${pop(f, K.storm5, 5)})`}><Sfx x={0} y={0} text="CAW!" size={76} rot={-12} /></g>
          <g transform={`translate(900 600) scale(${pop(f, K.storm5 + 4, 5)})`}><Sfx x={0} y={0} text="CAW!" size={76} rot={10} /></g>
          {f >= K.storm5 + 20 ? <g transform={`translate(560 520) scale(${pop(f, K.storm5 + 20, 5)})`}><Sfx x={0} y={0} text="CAW CAW!" size={64} rot={-4} /></g> : null}
        </g>
      ) : null}
    </View>
  );
};

// ======================================================================================== 6 THE MASK TEST
const B6: [number, number, number, number] = [1240, 1150, 700, 1090];
const B6u: [number, number, number, number] = [1240, 760, 640, 700];
// note 2: the trunk is ~15% of the frame (162 px of 1080)
const Trunk: React.FC<{ x0: number; x1: number }> = ({ x0, x1 }) => (
  <g>
    <path d={`M ${x0} 2000 C ${x0 + 14} 1500 ${x0 - 8} 900 ${x0 + 20} 200 L ${x1 - 14} 200 C ${x1 + 8} 900 ${x1 - 14} 1500 ${x1} 2000 Z`} fill="#8C6B52" stroke="#5E4634" strokeWidth={4} strokeLinejoin="round" />
    <path d={`M ${x0 + 40} 1700 q 10 -90 0 -180 M ${x1 - 46} 1300 q 10 -80 0 -160 M ${x0 + 60} 900 q 8 -70 0 -140`} fill="none" stroke="#6F5440" strokeWidth={4} strokeLinecap="round" />
  </g>
);
const Shot6: React.FC<{ f: number }> = ({ f }) => {
  const s = SHOTS.s6.from;
  const maskAt = (t: number) => (t < K.swap1 + 4 ? "caveman" : t < K.swap2 + 4 ? "plain" : t < K.swap3 + 4 ? "caveman" : "plain");
  const mask = maskAt(f) as "caveman" | "plain";
  const cover = [K.swap1, K.swap2, K.swap3].some((a) => f >= a && f < a + 8);
  const coverK = Math.max(...[K.swap1, K.swap2, K.swap3].map((a) => (f >= a && f < a + 8 ? Math.sin(((f - a) / 8) * Math.PI) : 0)));
  const angry = f >= K.snap6 && f < K.swap3 + 4; // every crow staring / screaming
  const storm = f >= K.storm6 && f < K.swap3 + 4;
  const dave = { x: 610, y: 1800, scale: 1.45, facing: 1 as const, lean: f >= K.aD05 - 6 && f < K.swap2 ? 6 : 0 };
  const hold: Arms = { frontElbow: [-20, -290], frontHand: [-92, -360], backElbow: [60, -260], backHand: [40, -200], backHidden: true };
  const arms = mixArms(hold, COVER, coverK);
  const grip = daveToScene(dave, hold.frontHand);
  let expr: Expr;
  if (mask === "plain" && f < K.swap2 + 4) expr = f >= K.aD05 - 8 ? DAVE_EXPR.smugPeek : { ...DAVE_EXPR.awkward, look: [1, -0.2], sweat: false };
  else if (mask === "caveman" && f >= K.swap2) expr = f < K.snap6 + 2 ? { ...DAVE_EXPR.smugPeek, lid: 0.3 } : DAVE_EXPR.horrified;
  else if (f >= K.swap3 + 4) expr = { ...DAVE_EXPR.awkward, look: [1, 0.1], lid: 0.2 };
  else expr = DAVE_EXPR.panic;
  const m = talk(f, "dave");
  const scratchK = Math.sin(f * 1.6);
  const fryFall = ramp(f, K.snap6 + 2, K.snap6 + 12, Easing.in(Easing.quad));
  const sh = shake(f, [K.storm6], 12);
  const v = cropMix([600, 860, 960], [580, 840, 900], ramp(f, s, SHOTS.s6.to), sh);
  const calmCrow = (x: number, branch: typeof B6, sc: number, i: number) => {
    const y = onBranch(branch, x);
    if (angry) return <Crow key={i} x={x} y={y} scale={sc} facing={-1} pose={storm ? "scream" : "perch"} look={[1, 0.4]} eyeScale={1.35} lid={0} pupilScale={0.55} brow={1} beak={storm ? screamBeak(f, i * 5) : 0} ruffle={storm} />;
    return i === 0 ? (
      <Crow key={i} x={x} y={y} scale={sc} facing={-1} pose="scratch" look={[-0.4, -0.5]} headTilt={scratchK * 6} />
    ) : i === 1 ? (
      <Crow key={i} x={x} y={y} scale={sc} facing={-1} pose="perch" headTurn={-1} lid={0.9} brow={-0.1} />
    ) : (
      <Crow key={i} x={x} y={y} scale={sc} facing={i === 2 ? -1 : 1} pose="perch" look={[0.5, 0.6]} lid={0.5} brow={0} headTilt={idleTilt(f, i * 3, 10)} snack={i === 2 && f < K.snap6 + 2 ? "fry" : undefined} />
    );
  };
  return (
    <View v={v}>
      <CampusBack />
      <CampusBranch x0={1240} y0={1150} x1={700} y1={1090} w={58} />
      <CampusBranch x0={1240} y0={760} x1={640} y1={700} w={48} leaves={false} />
      {calmCrow(930, B6, 1.6, 0)}
      {calmCrow(1060, B6, 1.2, 1)}
      {calmCrow(730, B6u, 1.25, 2)}
      {calmCrow(900, B6u, 1.25, 3)}
      {/* the fry it dropped */}
      {f >= K.snap6 + 2 ? (
        <g transform={`translate(${lerp(800, 760, fryFall)} ${lerp(680, 1180, fryFall)}) rotate(${lerp(0, 160, fryFall)})`}><rect x={-40} y={-8} width={80} height={16} rx={3} fill="#F2C14E" stroke={INK} strokeWidth={4} /></g>
      ) : null}
      {f >= K.snap6 + 12 && f < K.storm6 + 6 ? <Sfx x={700} y={1250} text="plip" size={40} rot={-10} /> : null}
      {f >= K.swap1 + 14 && f < K.aD05 - 4 && !angry ? <Sfx x={850} y={660} text="scritch scritch..." size={44} rot={-6} /> : null}
      {f >= K.swap3 + 14 ? <Sfx x={850} y={660} text="scritch..." size={44} rot={-6} /> : null}
      {f >= K.snap6 && f < K.storm6 ? (
        <g>
          <Rays x={760} y={600} r0={50} r1={90} n={3} from={-160} to={-110} />
          <Rays x={950} y={630} r0={50} r1={90} n={3} from={-70} to={-20} />
          <Rays x={860} y={870} r0={110} r1={160} n={4} from={-170} to={-100} />
          <Sfx x={960} y={1290} text="!!!" size={80} rot={8} />
        </g>
      ) : null}
      {storm ? (
        <g>
          <g transform={`translate(800 520) scale(${pop(f, K.storm6, 5)})`}><Sfx x={0} y={0} text="CAW CAW CAW!" size={64} rot={6} fill={colors.stamp} /></g>
        </g>
      ) : null}
      <Dave {...dave} mask={mask} maskJaw={mask === "plain" ? openness(m) : 0} expr={withBlink(expr, f, "d6")} mouth={m} arms={arms} />
      {cover ? (
        <g>
          <path d={`M ${grip[0] + 260} ${grip[1] - 260} l 60 -20 M ${grip[0] + 270} ${grip[1] - 200} l 70 0 M ${grip[0] + 260} ${grip[1] - 140} l 60 20`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <Sfx x={grip[0] + 360} y={grip[1] - 300} text="fwip" size={50} rot={8} />
        </g>
      ) : null}
      <Trunk x0={330} x1={492} />
      <circle cx={grip[0]} cy={grip[1]} r={21 * dave.scale} fill={DAVE_LOOK.skin} stroke={INK} strokeWidth={7} />
      <path d={`M ${grip[0] - 18} ${grip[1] - 10} q 10 -6 18 2`} stroke={INK} strokeWidth={4} fill="none" />
      {f >= K.swap3 + 6 ? <Sfx x={700} y={430} text="...silence." size={46} rot={-4} /> : null}
    </View>
  );
};

// ======================================================================================== 7 PASSING IT ON
const B7: [number, number, number, number] = [1240, 930, 380, 866];
const Shot7: React.FC<{ f: number }> = ({ f }) => {
  const s = SHOTS.s7.from;
  const dave = { x: 330, y: 1840, scale: 1.5, facing: 1 as const };
  const arms: Arms = f >= K.aD07 ? { frontElbow: [150, -330], frontHand: [250, -400], backElbow: [-110, -280], backHand: [-180, -330] } : { frontElbow: [120, -260], frontHand: [40, -330], backElbow: [-110, -280], backHand: [-180, -330] };
  const spot = f >= s + 6;
  const toChicks = f >= s + 14 && f < K.point7;
  const pointing = f >= K.point7;
  const screaming = f >= K.scream7 && f < K.scream7 + 22;
  const tilt = keysN(f, [[K.tilt7, 0], [K.tilt7 + 16, 20]], Easing.out(Easing.cubic));
  const dE = f < K.point7 ? { ...DAVE_EXPR.awkward, look: [1, -0.6] as Pt } : f < K.aD07 ? DAVE_EXPR.horrified : DAVE_EXPR.offended;
  const v = cropMix([700, 760, 820], FULL, ramp(f, K.point7, K.scream7 + 6, Easing.inOut(Easing.cubic)), shake(f, [K.scream7], 10));
  return (
    <View v={v}>
      <CampusBack />
      <CampusBranch x0={1240} y0={930} x1={380} y1={866} w={62} />
      {[360, 500, 640].map((x, i) => (
        <CrowChick
          key={x} x={x} y={onBranch(B7, x) - 4} scale={1.45} facing={-1} pose={screaming ? "scream" : "sit"}
          look={pointing ? [1, 0.7] : toChicks ? [-1, -0.3] : [0.3, 0]} beak={screaming ? screamBeak(f, i * 4) : 0} tilt={(i - 1) * 6 + (screaming ? Math.sin(f + i) * 4 : 0)}
        />
      ))}
      <Boss
        x={1000} y={onBranch(B7, 1000) - 2} scale={1.55} facing={-1} pose={pointing ? "point" : "perch"} look={toChicks ? [0.7, 1] : spot ? [1, 0.55] : [0.2, 0]}
        lid={pointing && f >= K.tilt7 ? 0.62 : 0.45} brow={1} headTilt={toChicks ? 26 : pointing ? 14 + tilt : 0} rotate={toChicks ? 8 : 0} toothpick
      />
      {toChicks ? <Sfx x={860} y={640} text="psst." size={44} rot={-6} /> : null}
      {screaming ? <g transform={`translate(520 600) scale(${pop(f, K.scream7, 5)})`}><Sfx x={0} y={0} text="SCREEE!" size={80} rot={-6} /></g> : null}
      <Dave {...dave} expr={withBlink(dE, f, "d7")} mouth={talk(f, "dave")} arms={arms} />
    </View>
  );
};

// ======================================================================================== 8 THE PEACE TREATY + HOLD
const Shot8: React.FC<{ f: number }> = ({ f }) => {
  const s = SHOTS.s8.from;
  const dave = { x: 470, y: 1930, scale: 1.75, facing: 1 as const };
  const grabbed = f >= K.grab8 + 10;
  const fly = ramp(f, K.grab8 + 10, K.grab8 + 34, Easing.in(Easing.quad));
  const hand = daveToScene(dave, DAVE_ARMS.offer.frontHand);
  const bagAt: Pt = [hand[0] + 10, hand[1] + 40];
  // the boss swoops in from the top right, takes the WHOLE bag, flies off
  const swoopIn = ramp(f, K.grab8, K.grab8 + 10, Easing.out(Easing.quad));
  const bossPos: Pt = !grabbed ? [lerp(1250, bagAt[0] + 80, swoopIn), lerp(150, bagAt[1] - 380, swoopIn)] : [lerp(bagAt[0] + 80, 1350, fly), lerp(bagAt[1] - 380, -100, fly)];
  const smile = keysExpr(f, [
    [s, DAVE_EXPR.hopeful],
    [K.grab8 + 10, DAVE_EXPR.hopeful],
    [K.grab8 + 16, { ...DAVE_EXPR.hopeful, look: [0.6, -1], eyeScale: 1.2 }],
    [K.grab8 + 34, { ...DAVE_EXPR.hopeful, look: [0.6, -1], mouth: "wavy", brows: [[0.6, 0.1], [0.6, 0.1]], sweat: false }],
  ]);
  const crossed: Expr = { lid: 0.08, eyeScale: 1.32, pupilScale: 1.55, look: [1, -1], lookFront: [-1, -1], brows: [[0.75, -0.1], [0.75, -0.1]], mouth: "wavy", tilt: 3 };
  const expr = f >= K.caw8 + 2 ? crossed : withBlink(smile, f, "d8");
  // the chick: flies in, lands on his head (head space), leans over the forehead, screams DOWN into the eyehole
  const land = ramp(f, K.landChick - 10, K.landChick, Easing.out(Easing.quad));
  const lean = keysN(f, [[K.landChick, 0], [K.caw8 - 2, 62], [K.caw8, 74]], Easing.inOut(Easing.cubic));
  const screaming = f >= K.caw8;
  const chick = (
    <g transform={`translate(${lerp(-180, 22, land)} ${lerp(-420, -110, land)}) rotate(${lean})`}>
      <CrowChick x={0} y={0} scale={0.95} facing={1} pose={screaming ? "scream" : land < 1 ? "cling" : "sit"} look={screaming ? [1, 0.2] : [0.7, 0.4]} beak={screaming ? (f < K.hold8 ? 1 : 1) : 0} />
    </g>
  );
  // the cross-eyes, drawn big in head space (the kit pupils alone read too subtly through the eyeholes): both pupils
  // jammed into the inner-top corners, staring up at the chick
  const H = MASK_HOLES;
  const crossEyes = f >= K.caw8 + 2 ? (
    <g>
      {[[H.back, 1], [H.front, -1]].map(([h, dir], i) => {
        const e = h as typeof H.back;
        const d = dir as number;
        return (
          <g key={i}>
            <ellipse cx={e.cx} cy={e.cy} rx={e.rx * 0.95} ry={e.ry * 0.95} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
            <circle cx={e.cx + d * e.rx * 0.5} cy={e.cy - e.ry * 0.42} r={e.rx * 0.48} fill={INK} />
            <circle cx={e.cx + d * e.rx * 0.5 + 4} cy={e.cy - e.ry * 0.42 - 5} r={4} fill="#FFFFFF" />
          </g>
        );
      })}
    </g>
  ) : null;
  const hold = f >= K.hold8;
  // the punch-in on the eyes and the chick (snaps on the CAW, then the frame is perfectly still for the hold)
  const head = daveHead(dave);
  const punch = ramp(f, K.caw8 + 1, K.caw8 + 5, Easing.out(Easing.cubic));
  const v = cropMix(FULL, [head[0] + 60, head[1] + 120, 700], punch, hold ? [0, 0] : shake(f, [K.caw8], 10));
  return (
    <View v={v}>
      <CampusBack />
      {f >= K.grab8 ? (
        <g>
          {grabbed ? <g transform={`translate(${bossPos[0] - 10} ${bossPos[1] + 240}) rotate(-8) scale(0.5)`}><PeanutBag /></g> : null}
          <Boss x={bossPos[0]} y={bossPos[1]} scale={1.05} facing={grabbed ? 1 : -1} pose={grabbed ? flapPose(f, 0, 3) : "swoop"} look={[1, 0.3]} lid={0.5} brow={0.6} />
          {grabbed && fly < 1 ? <path d={`M ${bossPos[0] - 240} ${bossPos[1] + 10} L ${bossPos[0] - 140} ${bossPos[1] + 20} M ${bossPos[0] - 260} ${bossPos[1] + 70} L ${bossPos[0] - 150} ${bossPos[1] + 75}`} stroke={INK} strokeWidth={6} strokeLinecap="round" /> : null}
        </g>
      ) : null}
      <Dave
        {...dave} expr={expr} mouth={talk(f, "dave")} arms={grabbed ? DAVE_ARMS.emptyOffer : DAVE_ARMS.offer}
        items={grabbed ? [{ kind: "bagCorner", hand: "front", angle: -10, size: 1.2, offset: [10, -16] }] : [{ kind: "peanuts", hand: "front", angle: -4, size: 0.62, offset: [30, 60] }]}
        overlay={f >= K.landChick - 10 ? <>{crossEyes}{chick}</> : undefined}
      />
      {screaming && !hold ? (
        <g transform={`translate(${head[0] + 270} ${head[1] - 300}) scale(${pop(f, K.caw8, 4)})`}>
          <Burst x={0} y={0} r={120} n={12} rot={8} />
          <Sfx x={0} y={24} text="CAW!" size={76} rot={-6} fill={colors.stamp} />
        </g>
      ) : null}
      {f >= K.grab8 + 10 && f < K.landChick - 10 ? <Sfx x={hand[0] + 40} y={hand[1] - 120} text="...oh." size={52} rot={-6} /> : null}
    </View>
  );
};

// ======================================================================================== 9 THE OFFICE
const OFFICE_A = { zoom: 1.27, origin: [540, 2087] as [number, number] };
// note 5: 9b fills the frame: a closer camera anchored low, so the desk, the folder and Proof fill the bottom third
const OFFICE_B = { zoom: 1.42, origin: [560, 1700] as [number, number] };
const OfficeWindowLive: React.FC<{ f: number }> = ({ f }) => {
  const land = ramp(f, K.winLand - 10, K.winLand, Easing.out(Easing.quad));
  const show = f >= K.winLand - 10;
  const flash = f >= K.click9 && f < K.click9 + 3;
  const bx = WINDOW.x + 130;
  const by = WINDOW.y + WINDOW.h - 6;
  return (
    <g>
      <rect x={WINDOW.x - 14} y={WINDOW.y - 14} width={WINDOW.w + 28} height={WINDOW.h + 28} rx={8} fill={palette.paper} stroke={INK} strokeWidth={5} />
      <rect x={WINDOW.x} y={WINDOW.y} width={WINDOW.w} height={WINDOW.h} fill="#123038" stroke={INK} strokeWidth={4} />
      <circle cx={WINDOW.x + 170} cy={WINDOW.y + 56} r={26} fill="#F3E7B8" />
      <circle cx={WINDOW.x + 182} cy={WINDOW.y + 48} r={22} fill="#123038" />
      {[[30, 40], [90, 24], [130, 110], [40, 150]].map(([dx, dy], i) => <circle key={i} cx={WINDOW.x + dx} cy={WINDOW.y + dy} r={3} fill="#F3E7B8" />)}
      <clipPath id="win9"><rect x={WINDOW.x} y={WINDOW.y} width={WINDOW.w} height={WINDOW.h} /></clipPath>
      {show ? (
        <g clipPath="url(#win9)">
          <ellipse cx={WINDOW.x + WINDOW.w / 2} cy={WINDOW.y + 130} rx={110} ry={100} fill="#2C5A61" opacity={land} />
          <Boss x={lerp(bx + 260, bx, land)} y={lerp(by - 160, by, land)} scale={0.92} facing={-1} pose={land < 1 ? flapPose(f, 0, 2) : "perch"} look={[1, 0.25]} lid={0.4} brow={1} />
        </g>
      ) : null}
      {flash ? <rect x={WINDOW.x} y={WINDOW.y} width={WINDOW.w} height={WINDOW.h} fill="#FFFFFF" opacity={0.85} /> : null}
      <rect x={WINDOW.x - 24} y={WINDOW.y + WINDOW.h} width={WINDOW.w + 48} height={18} rx={4} fill={palette.paper} stroke={INK} strokeWidth={5} />
    </g>
  );
};
const Shot9: React.FC<{ f: number }> = ({ f }) => {
  const b = f >= K.click9;
  const cam = b ? OFFICE_B : OFFICE_A;
  const photoK = ramp(f, K.photo, K.photo + 12, Easing.out(Easing.cubic));
  const leanIn = ramp(f, K.photo + 8, K.photo + 18);
  const drain = ramp(f, K.aP01 + 30, K.winLand);
  const turn = ramp(f, K.click9 + 4, K.aS02 - 2, Easing.inOut(Easing.sin));
  const walkX = lerp(560, 1230, ramp(f, K.walk + 10, TOTAL, (t) => t));
  const sureMouth = talk(f, "sure") as MouthShape | undefined;
  const proofMouth = talk(f, "proof");
  return (
    <AbsoluteFill>
      <Camera drift={b ? 0 : 6} zoom={cam.zoom} zoomOrigin={cam.origin}>
        <NightOffice
          tally={{ sure: 0, proof: 4 }}
          shelf={["feather", "caveman", "jar"]}
          hide={b ? ["mug", "stamp", "tray", "lamp"] : ["mug", "stamp", "tray"]}
          wallExtra={<OfficeWindowLive f={f} />}
          behindDesk={
            !b ? (
              <MrSure
                x={300} y={SET.standY} scale={1.1} pose="resting" lean={9 * leanIn} brows={drain > 0.5 ? "worried" : leanIn > 0.5 ? "raised" : "smug"} eyes={leanIn > 0.5 ? "wide" : "half"}
                mouth={sureMouth ?? (drain > 0.4 ? "F" : leanIn > 0.5 ? "E" : "X")} lookAt={{ x: 0.9, y: 0.7 }} curlProud={leanIn > 0 ? 0 : 0.8} curlWilt={60 * drain} breathe={false} blinkSeed="e5-9a"
              />
            ) : (
              <MrSure
                x={300} y={SET.standY} scale={1.1} pose="caughtOut" brows="worried" eyes="wide" mouth={sureMouth ?? "F"} lookAt={{ x: lerp(0.9, 1, turn), y: lerp(0.7, -0.6, turn) }}
                lean={lerp(9, -4, turn)} curlWilt={60} breathe={false} sweatAt={K.aS02 + 4} blinkSeed="e5-9b"
              />
            )
          }
          onDesk={
            <>
              {b ? <CaseFolder caseNumber={5} label="FILE #005" nextLabel="NEXT FILE" tease="He couldn't wait." x={390} y={1262} width={330} rotate={-3} cardOn="tab" at={K.click9 - 30} /> : null}
              {!b ? (
                <Proof
                  x={830} y={SET.deskY} scale={0.85} facing={-1}
                  poseKeys={[{ at: 0, value: "sit" }, { at: K.photo - 6, value: "pawPush" }, { at: K.photo + 16, value: "sit" }]}
                  lookAt={{ x: 0.6, y: 0.3 }} lid={0.65} faceCamera={proofMouth ? 0.5 : 0.2} mouth={proofMouth} blinkSeed="e5-p" breathe={false}
                />
              ) : (
                f < K.walk ? (
                  <Proof x={830} y={SET.deskY} scale={0.85} facing={1} pose="sit" lookAt={{ x: 0.6, y: 0 }} lid={0.65} mouth={proofMouth} blinkSeed="e5-p2" breathe={false} />
                ) : null
              )}
            </>
          }
        />
        {!b && photoK > 0 ? (
          <div style={{ position: "absolute", left: 0, top: 0, translate: `${lerp(420, 0, photoK)}px 0px` }}>
            <Polaroid x={400} y={1080} w={300} rotate={-4} crop={{ x: 120, y: 560, w: 840, h: 760 }}>
              <ResearchPhotoScene />
            </Polaroid>
          </div>
        ) : null}
      </Camera>
      {/* note 5: in 9b Proof hops off the desk and walks out LOW across the front of the frame (fills the bottom third) */}
      {b && f >= K.walk ? (() => {
        const deskScr = OFFICE_B.origin[1] + (SET.deskY - OFFICE_B.origin[1]) * OFFICE_B.zoom;
        const deskX = OFFICE_B.origin[0] + (830 - OFFICE_B.origin[0]) * OFFICE_B.zoom;
        const hop = ramp(f, K.walk, K.walk + 10, (t) => t);
        const x = f < K.walk + 10 ? lerp(deskX, 560, hop) : walkX;
        const y = f < K.walk + 10 ? lerp(deskScr, 1760, hop) - Math.sin(hop * Math.PI) * 120 : 1760;
        return (
          <Proof x={x} y={y} scale={lerp(0.85 * OFFICE_B.zoom, 1.45, hop)} facing={hop < 1 ? -1 : 1} pose="walkOut" walking={hop >= 1}
            lookAt={{ x: 0.6, y: 0 }} lid={0.65} mouth={proofMouth} blinkSeed="e5-p2" breathe={false} />
        );
      })() : null}
      {!b && f >= K.pill ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, scale: String(0.8 + 0.2 * pop(f, K.pill, 6)), transformOrigin: "540px 330px" }}>
          <FactCaption text="2.7 YEARS" y={330} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
/** Office comic overlays in screen space (they need the camera maths). */
const Shot9Over: React.FC<{ f: number }> = ({ f }) => {
  const b = f >= K.click9;
  const cam = b ? OFFICE_B : OFFICE_A;
  const scr = (x: number, y: number): Pt => [cam.origin[0] + (x - cam.origin[0]) * cam.zoom, cam.origin[1] + (y - cam.origin[1]) * cam.zoom];
  if (!b) {
    if (f < K.photo + 14 || f > K.photo + 40) return null;
    const p = scr(330, 870);
    return <Sfx x={p[0]} y={p[1]} text="!" size={110} rot={8} />;
  }
  const w = scr(WINDOW.x + 115, WINDOW.y + 90);
  const folder = scr(390, 1262);
  const stampK = f >= K.stamp9 ? ramp(f, K.stamp9 - 4, K.stamp9, Easing.in(Easing.quad)) : 0;
  return (
    <g>
      {f < K.click9 + 16 ? (
        <g>
          <Rays x={w[0]} y={w[1]} r0={200} r1={250} n={5} from={-170} to={-100} color={colors.paper} w={8} />
          <Sfx x={w[0] - 120} y={w[1] - 170} text="CLICK" size={70} rot={-10} />
        </g>
      ) : null}
      {f >= K.stamp9 - 4 ? (
        <g transform={`translate(${folder[0] + 300} ${folder[1] + 110}) rotate(-12) scale(${lerp(1.8, 1, stampK)})`} opacity={stampK}>
          <rect x={-120} y={-38} width={240} height={76} rx={10} fill="none" stroke={INK} strokeWidth={11} />
          <rect x={-120} y={-38} width={240} height={76} rx={10} fill="none" stroke={colors.stamp} strokeWidth={6} />
          <text x={0} y={16} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={40} fill={colors.stamp} stroke={INK} strokeWidth={3} paintOrder="stroke">FUN FACT</text>
        </g>
      ) : null}
    </g>
  );
};

// ======================================================================================== the reel
export const Episode005: React.FC<{ noCaptions?: boolean; coverTitle?: string[] }> = ({ noCaptions, coverTitle }) => {
  const f = useCurrentFrame();
  const S = SHOTS;
  let svgShot: React.ReactNode = null;
  let flashback = false;
  let html: React.ReactNode = null;
  let over: React.ReactNode = null;
  if (f < S.s2.from) {
    svgShot = <><Shot1 f={f} /><VillainLight f={f} /></>;
    over = <HookTitle f={f} />;
  } else if (f < S.s3a.from) {
    svgShot = <Shot2 f={f} />;
    html = <Shot2Html f={f} />;
  } else if (f < S.s3b.from) {
    svgShot = <Shot3a f={f} />;
    flashback = true;
  } else if (f < S.s4.from) {
    svgShot = <Shot3b f={f} />;
    flashback = true;
  } else if (f < S.s5.from) {
    svgShot = <Shot4 f={f} />;
    over = <Shot4Card f={f} />;
  } else if (f < S.s6.from) svgShot = <Shot5 f={f} />;
  else if (f < S.s7.from) svgShot = <Shot6 f={f} />;
  else if (f < S.s8.from) svgShot = <Shot7 f={f} />;
  else if (f < S.s9a.from) svgShot = <Shot8 f={f} />;
  else {
    html = <Shot9 f={f} />;
    over = <Shot9Over f={f} />;
  }
  return (
    <AbsoluteFill style={{ background: "#141414" }}>
      <Sound />
      {svgShot ? (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          {svgShot}
          {flashback ? <FlashbackTint view="0 0 1080 1920" /> : null}
        </svg>
      ) : null}
      {html}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        {over}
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
