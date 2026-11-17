// Case #002 reel (v2), story world part A: beats 01, 02, 02b, 03a, 03b, 04a, 04b, 06, 07, 08. Each beat is a
// full-frame shot; frames are beat-local (the enclosing <Sequence> starts at M[beat]); marks come
// from ./timing (B.<beat>). Same drawing rules as the storyboard: plain candy, 1980 colours, generic
// rider, generic people. No candy has a face.
import React from "react";
import { AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame } from "remotion";
import { MrSure } from "../../../rigs/MrSure";
import { GuessCloud } from "../../../text/GuessCloud";
import { mouthAtFrame, type MouthCue, type MouthShape } from "../../../lib/lipsync";
import S01 from "../../../../public/episodes/002/lipsync_v2/S01.json";
import S02 from "../../../../public/episodes/002/lipsync_v2/S02.json";
import { colors, fonts, palette } from "../../../theme";
import { pt } from "../../../lib/geometry";
import { inked } from "../../../rigs/RigFrame";
import { personHand } from "../../../rigs/guests/Person";
import { Stagehand, Tweezers } from "../../../rigs/guests/Stagehand";
import { Caterer, Promoter, StudentCrew } from "../../../rigs/guests/Folk1980";
import { Candy, CandyBowl, CandyMountain, CandyTin, SwatchCard, CANDY_MIX } from "../../../props/Candy";
import { FillerLines, GuiltyFork, PageTab, PaperSheet, RiderBook, RiderSection } from "../../../props/RiderDoc";
import { SemiTruck } from "../../../props/Truck1980";
import { PaperPlane, WasteBin } from "../../../props/ConcertProps";
import { DeskLamp } from "../../../props/OfficeProps";
import { Onomatopoeia, SpeedLines } from "../../../props/FarmProps";
import { BackstageWall, GymDoors, GymInterior, PromoterOffice, RoadCaseBench } from "../../../sets/Venue1980";
import { ArchiveStamp } from "../../../text/ArchiveStamp";
import { QuestionCard } from "../../../text/QuestionCard";
import { Stamp } from "../../../text/Stamp";
import { Huh, Layer } from "../../E001v2/sb";
import { B, FPS } from "./timing";
import { clamp01, ip, lin, mix, mixPt, Pop, ProofPaw, Shot, sp } from "./kit";

/** Mouth shape while a line plays (file starts at beat-local frame `start`), else undefined. */
export const talk = (f: number, start: number, data: { mouthCues: MouthCue[]; metadata: { duration: number } }): MouthShape | undefined =>
  f >= start && f < start + data.metadata.duration * FPS ? mouthAtFrame(data.mouthCues, f, FPS, start) : undefined;

// ---------------------------------------------------------------- 01. Hook
/** The hook's shot. b02 keeps it running (Mr. Sure pops into this frame), so the push spans both beats. */
export const HookScene: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b01;
  const BENCH = 1300;
  const UP = pt(113, -44);
  const TIN = pt(113, -14);
  const HEAP = pt(172, -18);
  // glare at it -> tip it into the tin -> reach for the next one -> back to the loupe
  const toTin = ip(f, T.drop, T.tink - 2, 0, 1);
  const toHeap = ip(f, T.tink + 6, T.pick, 0, 1);
  const back = ip(f, T.pick + 2, T.back, 0, 1);
  const hand = back > 0 ? mixPt(HEAP, UP, back) : toHeap > 0 ? mixPt(TIN, HEAP, toHeap) : mixPt(UP, TIN, toTin);
  const angle = back > 0 ? mix(84, 15, back) : toHeap > 0 ? mix(168, 84, toHeap) : mix(15, 168, toTin);
  const holding = f < T.tink || f >= T.pick;
  const lid = f >= T.back ? lin(f, T.back, T.back + 16, 0.12, 0.4) : f >= T.drop ? 0.16 : lin(f, 4, 40, 0.12, 0.42);
  const wobble = Math.sin(f / 5) * 1.5;
  const fall = f >= T.tink && f < T.tink + 5 ? f - T.tink : -1;
  return (
    <Shot len={T.len + B.b02.len} k0={1} k1={1.07} origin={[450, 900]}>
      <Layer>
        <BackstageWall pool={{ cx: 420, cy: 930, r: 440 }} />
        {/* frame 0: the pour is already landing on the peak */}
        {Array.from({ length: 11 }).map((_, i) => {
          const u = (f * 0.034 + i / 11) % 1;
          return <Candy key={i} x={1040 - u * 190 + Math.sin(i * 2.3) * 34} y={300 + u * u * 370} r={30} color={CANDY_MIX[i % 5]} rotate={f * 9 + i * 50} />;
        })}
        <CandyMountain x={810} y={BENCH + 12} w={700} h={640} r={30} seed="hook" />
        {/* the newest arrivals bounce on the peak */}
        {[0, 1, 2].map((i) => {
          const u = ((f + i * 9) % 27) / 27;
          return <Candy key={i} x={800 + i * 34 - 30} y={668 - Math.sin(u * Math.PI) * 26} r={30} color={CANDY_MIX[(i * 2 + 1) % 5]} rotate={i * 40 + f * 4} />;
        })}
      </Layer>
      <Stagehand
        x={300}
        y={BENCH + 321}
        scale={1.5}
        back={hand}
        backBend={1}
        front={pt(15, 158)}
        backItem={<Tweezers angle={angle + wobble} holding={holding ? "brown" : undefined} />}
        loupeLook={toHeap > 0 && back < 1 ? { x: 1, y: 0.3 } : toTin > 0 ? { x: 0.8, y: 0.8 } : { x: 0.85, y: -0.1 }}
        loupeLid={lid}
        brows="cross"
        lookAt={{ x: 1, y: 0 }}
        blinks={false}
        seed="r1"
      />
      <Layer>
        <RoadCaseBench y={BENCH} />
        <DeskLamp x={84} y={BENCH + 4} mirror />
        {fall >= 0 ? <Candy x={562} y={1196 + fall * 8} r={30} color="brown" rotate={fall * 30} /> : null}
        <g transform={`translate(0 ${f >= T.tink + 4 && f < T.tink + 10 ? Math.sin((f - T.tink - 4) * 1.1) * 5 : 0})`}>
          <CandyTin x={560} y={BENCH + 6} w={200} count={f >= T.tink + 4 ? 5 : 4} />
        </g>
        {f >= T.tink + 3 && f < T.tink + 12 ? <path d="M 470 1180 L 440 1160 M 652 1180 L 684 1160 M 560 1150 L 560 1118" stroke={palette.paper} strokeWidth={7} strokeLinecap="round" /> : null}
      </Layer>
    </Shot>
  );
};
export const R01Hook: React.FC = () => (
  <AbsoluteFill>
    <HookScene />
    <ArchiveStamp text="USA · EARLY 1980s" x={770} y={1215} size={36} rotate={-4} />
    <QuestionCard text={"Brown M&M's banned.\nFor SAFETY?"} fontSize={84} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------- 02. Mr. Sure pops into the story frame
const SURE2 = { x: 190, y: 1660, s: 1.25 };
/** Rig point -> screen for the b02 Mr. Sure (no lean), used to aim the cloud tail and the paw. */
const sure2 = (rx: number, ry: number) => ({ x: SURE2.x + rx * SURE2.s, y: SURE2.y + ry * SURE2.s });
export const R02Guess: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b02;
  const inn = ip(f, 0, 7, 0, 1, Easing.out(Easing.back(1.6)));
  const pan = ip(f, 0, 8, 0, 1, Easing.out(Easing.cubic));
  const shadesDown = ip(f, T.shades, T.shades + 4, 0, 1, Easing.in(Easing.quad));
  const knocked = f >= T.tap ? ip(f, T.tap, T.tap + 14, 0, 1, Easing.out(Easing.quad)) : 0;
  const pawK = ip(f, T.pawIn, T.tap, 0, 1, Easing.out(Easing.cubic)) - ip(f, T.tap + 4, T.tap + 12, 0, 1, Easing.in(Easing.quad));
  const glasses = sure2(80, -490);
  const head = sure2(60, -560);
  const pawTo = { x: mix(1240, glasses.x + 120, pawK), y: mix(1060, glasses.y - 10, pawK) };
  return (
    <AbsoluteFill>
      {/* the hook keeps running; the frame slides right to make room for him */}
      {/* the wall and bench continue under the slide, so no edge shows */}
      <Layer>
        <BackstageWall />
        <RoadCaseBench y={1300} />
      </Layer>
      <AbsoluteFill style={{ translate: `${pan * 300}px 0px` }}>
        <Sequence from={-B.b01.len} name="hook continues">
          <HookScene />
        </Sequence>
      </AbsoluteFill>
      <AbsoluteFill style={{ translate: `${(1 - inn) * -620}px 0px` }}>
        <MrSure
          x={SURE2.x}
          y={SURE2.y}
          scale={SURE2.s}
          lean={8}
          poseKeys={[
            { at: 0, value: "point" },
            { at: T.cloud + 6, value: "catchphrase" },
            { at: T.tap + 2, value: "caughtOut" },
          ]}
          shades={shadesDown}
          shadesOff={knocked}
          brows={f >= T.tap + 2 ? "worried" : "smug"}
          curlProud={f < T.tap ? sp(f, T.cloud, "pop") : 0}
          curlWilt={f >= T.tap ? lin(f, T.tap, T.tap + 10, 0, 50) : 0}
          mouth={talk(f, T.s01, S01)}
          lookAt={f >= T.tap ? { x: 1, y: -0.3 } : { x: 1, y: 0.1 }}
          eyes={f >= T.tap ? "wide" : undefined}
          hits={[T.tap]}
          blinkSeed="r2"
        />
      </AbsoluteFill>
      <GuessCloud text="Diva. Obviously." x={330} y={520} w={540} tailTo={{ x: head.x + 30, y: head.y - 60 }} at={T.cloud} tilt={-3} />
      {pawK > 0.01 ? (
        <Layer>
          <ProofPaw from={{ x: 1200, y: 1180 }} to={pawTo} width={62} />
        </Layer>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 02b. The DANGER tin
export const R02bDanger: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b02b;
  const BENCH = 1330;
  const s = 1.7;
  // arm's length, like a live grenade; lowered (slowly) into the DANGER tin on "safety"
  const lower = ip(f, 6, T.drop, 0, 1, Easing.inOut(Easing.sin));
  const hand = mixPt(pt(196, -70), pt(184, 4), lower);
  const angle = mix(92, 150, lower);
  const dropped = f >= T.drop;
  const fall = dropped && f < T.drop + 5 ? f - T.drop : -1;
  const relief = f >= T.drop + 4;
  return (
    <Shot len={T.len} k0={1.02} k1={1.08} origin={[600, 1000]}>
      <Layer>
        <BackstageWall pool={{ cx: 560, cy: 960, r: 470 }} />
        <CandyMountain x={-120} y={BENCH + 12} w={420} h={520} r={30} seed="danger" />
      </Layer>
      <Stagehand
        x={250}
        y={BENCH + 214 * s}
        scale={s}
        lean={-12}
        back={hand}
        backBend={1}
        front={relief ? pt(70, 60) : pt(40, -150)}
        frontBend={-1}
        backItem={<Tweezers angle={angle + (relief ? 0 : Math.sin(f * 1.9) * 2.5)} holding={dropped ? undefined : "brown"} len={150} />}
        loupeLook={{ x: 0.9, y: 0.5 }}
        loupeLid={0.1}
        eyes={relief ? "closed" : "wide"}
        mouth={relief ? "smile" : "wobble"}
        brows="worried"
        sweat
        lookAt={{ x: 1, y: 0.4 }}
        blinks={false}
        seed="r2b"
      />
      <Layer>
        <RoadCaseBench y={BENCH} />
        {fall >= 0 ? <Candy x={780} y={1180 + fall * 9} r={30} color="brown" rotate={fall * 30} /> : null}
        <g transform={`translate(0 ${f >= T.drop + 4 && f < T.drop + 10 ? Math.sin((f - T.drop - 4) * 1.1) * 5 : 0})`}>
          <CandyTin x={780} y={BENCH + 6} w={250} count={f >= T.drop + 4 ? 1 : 0} label="DANGER" />
        </g>
        {f >= T.drop + 3 && f < T.drop + 12 ? <path d="M 670 1180 L 640 1160 M 890 1180 L 922 1160 M 780 1150 L 780 1118" stroke={palette.paper} strokeWidth={7} strokeLinecap="round" /> : null}
      </Layer>
    </Shot>
  );
};

// ---------------------------------------------------------------- 03a. The convoy
const SKY = "#4A3A63";
export const R03aConvoy: React.FC = () => {
  const f = useCurrentFrame();
  const x0 = -260 + f * 25;
  return (
    <Shot len={B.b03a.len} k0={1.04} k1={1} origin={[540, 1100]} bg="#2A2238">
      <Layer style={{ translate: "0px -230px" }}>
        <rect x={0} y={-300} width={1080} height={400} fill={SKY} />
        <rect x={0} y={0} width={1080} height={1920} fill={SKY} />
        {Array.from({ length: 16 }).map((_, i) => (
          <circle key={i} cx={(i * 263 + 90) % 1080} cy={280 + ((i * 157) % 560)} r={i % 3 === 0 ? 6 : 4} fill={colors.paper} opacity={0.5 + 0.5 * Math.abs(Math.sin(f / 9 + i))} />
        ))}
        <circle cx={860} cy={470} r={74} fill={palette.lampPale} />
        <path d="M 0 1010 C 200 930 420 980 600 950 C 800 910 960 960 1080 930 L 1080 1920 L 0 1920 Z" fill="#33284A" />
        {/* far lane: more of them, small, slower */}
        {[0, 1, 2].map((i) => (
          <SemiTruck key={i} x={-380 + f * 9 + i * 420} y={1118 + Math.sin(f * 0.7 + i) * 1.5} scale={0.42} cab={i % 2 ? "#3E7C74" : "#B5562B"} />
        ))}
        <rect x={0} y={1150} width={1080} height={380} fill="#6A5A7A" />
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={i} x={((((i * 220 - f * 25) % 1540) + 1540) % 1540) - 240} y={1332} width={120} height={14} rx={6} fill={colors.paper} opacity={0.6} />
        ))}
        <rect x={0} y={1530} width={1080} height={700} fill="#2A2238" />
        {/* a regular band's little van, pulled over to gawp */}
        <g transform={`translate(150 ${1700 + Math.sin(f * 0.5) * 2})`}>
          <rect x={0} y={-150} width={300} height={130} rx={18} {...inked("#E0892B", 5)} />
          <path d="M 190 -138 L 270 -138 Q 288 -138 288 -110 L 288 -84 L 190 -84 Z" {...inked("#BFE3F2", 4)} />
          <circle cx={236} cy={-98} r={22} {...inked("#EFC09A", 4)} />
          <circle cx={244} cy={-104} r={7} fill={colors.paper} stroke={palette.ink} strokeWidth={3} />
          <ellipse cx={250} cy={-88} rx={5} ry={7} fill={palette.ink} />
          <rect x={30} y={-178} width={150} height={30} rx={8} {...inked("#3A3F47", 4)} />
          <circle cx={66} cy={-16} r={30} {...inked(palette.ink)} />
          <circle cx={236} cy={-16} r={30} {...inked(palette.ink)} />
        </g>
        {/* near lane: lit like a Christmas tree */}
        {[0, 1, 2].map((i) => (
          <SemiTruck key={i} x={x0 - i * 830} y={1420 + Math.sin(f * 0.9 + i * 2) * 3} scale={1.28} cab={i % 2 ? "#3E7C74" : "#B5562B"} />
        ))}
      </Layer>
    </Shot>
  );
};

// ---------------------------------------------------------------- 03b. The rider lands
export const R03bRider: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b03b;
  const FLOOR = 1420;
  const W = T.whump;
  const bow = f < W ? 0 : sp(f, W, "jiggle");
  const up = f < W ? 0 : sp(f, W, "pop");
  // the book: in through the window, slam, one squash
  const fly = ip(f, W - 9, W, 0, 1, Easing.in(Easing.quad));
  const bx = mix(330, 0, fly);
  const by = mix(-640, 0, fly);
  const brot = mix(-38, 0, fly);
  const sq = f >= W && f < W + 6 ? 1 - 0.1 * Math.sin(((f - W) / 6) * Math.PI) : 1;
  // the coffee: out of the cup in formation, hangs, drops back in
  const t = f - W;
  const ch = t < 0 ? 0 : t < 6 ? 118 * Easing.out(Easing.cubic)(t / 6) : t < 16 ? 118 : t < 22 ? 118 * (1 - Easing.in(Easing.quad)((t - 16) / 6)) : 0;
  const deskY = 66 * bow;
  const knee = 62 * bow;
  const leg = (x: number, s: 1 | -1) => `M ${x} ${1210 + deskY * 0.2} L ${x - s * knee} 1310 L ${x + s * 6 * bow} 1420`;
  return (
    <Shot len={T.len} k0={1} k1={1.06} origin={[560, 1000]} shakes={[W]} amp={22}>
      <Layer>
        <PromoterOffice win={{ x: 110, y: 290, w: 860, h: 400 }} floorY={FLOOR}>
          {[
            [180, 330],
            [420, 350],
            [660, 318],
            [300, 400],
            [860, 340],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={5} fill={colors.paper} />
          ))}
          <path d="M 110 560 C 300 520 600 540 970 500 L 970 700 L 110 700 Z" fill="#33284A" />
          <path d="M 110 596 C 400 590 700 620 970 700 L 970 640 C 700 590 400 566 110 572 Z" fill="#6A5A7A" />
          <SemiTruck x={150 + f * 0.5} y={590} scale={0.17} />
          <SemiTruck x={278 + f * 0.7} y={598} scale={0.24} cab="#3E7C74" />
          <SemiTruck x={452 + f} y={616} scale={0.34} />
          <SemiTruck x={690} y={700} scale={0.62} cab="#3E7C74" tilt={lin(f, 0, W - 6, -3, -13)} doorsOpen />
        </PromoterOffice>
      </Layer>
      <Promoter
        x={172}
        y={FLOOR}
        scale={1.15}
        front={mixPt(pt(-10, 170), pt(-52, -168), up)}
        back={mixPt(pt(60, 60), pt(84, -164), up)}
        frontBend={-1}
        backBend={1}
        lean={-5 * up}
        eyes={f < W ? "half" : "wide"}
        mouth={f < W ? "flat" : "o"}
        brows={f < W ? "flat" : "up"}
        lookAt={f < W ? { x: 0.6, y: 0.7 } : { x: 0.9, y: 0.4 }}
        blinks={false}
        seed="r3"
      />
      <Layer>
        {[170, 930].map((x, i) => (
          <g key={x}>
            <path d={leg(x, i === 0 ? 1 : -1)} fill="none" stroke={palette.ink} strokeWidth={42} strokeLinecap="round" strokeLinejoin="round" />
            <path d={leg(x, i === 0 ? 1 : -1)} fill="none" stroke={palette.desk} strokeWidth={32} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
        <path d={`M 40 1150 Q 560 ${1150 + deskY} 1050 1150 L 1050 1200 Q 560 ${1200 + deskY + 2} 40 1200 Z`} {...inked(palette.deskTop, 5)} />
        {bow > 0.5 ? <path d="M 500 1236 L 524 1252 L 548 1238 L 580 1256 L 610 1240" fill="none" stroke={palette.ink} strokeWidth={5} strokeLinejoin="round" /> : null}
        {f >= W - 9 ? (
          <g transform={`translate(${bx} ${by + deskY * 0.45}) rotate(${brot} 580 1196) translate(580 1196) scale(${1 / sq} ${sq}) translate(-580 -1196)`}>
            <RiderBook x={380} y={1196} w={400} h={470} depth={84} rotate={-5} lines={["ALL PROVISIONS", "MUST BE ADHERED", "TO STRICTLY"]} />
          </g>
        ) : null}
        {f >= W && f < W + 8 ? <path d="M 330 1150 L 262 1116 M 340 1100 L 284 1044 M 880 1130 L 936 1086" stroke={palette.ink} strokeWidth={9} strokeLinecap="round" /> : null}
        <Pop at={W} until={W + 30} x={850} y={740}>
          <Onomatopoeia x={850} y={740} text="WHUMP" size={58} rotate={8} />
        </Pop>
        <g transform={`translate(948 ${1168 + deskY * 0.12})`}>
          <path d="M 30 -56 C 58 -56 58 -20 30 -22" fill="none" stroke={palette.ink} strokeWidth={15} />
          <path d="M 30 -56 C 58 -56 58 -20 30 -22" fill="none" stroke={colors.paper} strokeWidth={7} />
          <path d="M -34 -78 L 34 -78 L 30 -4 Q 0 4 -30 -4 Z" {...inked(colors.paper)} />
          <ellipse cx={0} cy={-78} rx={34} ry={8} {...inked(ch > 6 ? "#D9D2C0" : "#6B4226")} />
          {ch > 6 ? (
            <g transform={`translate(0 ${-ch})`}>
              <path d="M -30 -78 L 30 -78 L 26 -16 Q 0 -8 -26 -16 Z" {...inked("#6B4226")} />
              <ellipse cx={0} cy={-78} rx={30} ry={8} {...inked("#8A5A36")} />
              <circle cx={-44} cy={-32} r={8} {...inked("#6B4226", 3.5)} />
              <circle cx={46} cy={-58} r={6} {...inked("#6B4226", 3.5)} />
            </g>
          ) : null}
        </g>
      </Layer>
    </Shot>
  );
};

// ---------------------------------------------------------------- 04a. The serious pages, then the silly ones
const DESK_WOOD = "#7A4A32";
const typed = { fontFamily: fonts.mono, fontWeight: 800, fill: colors.ink } as const;
/** Scroll stops (page y) for POWER, RIGGING, WEIGHT and the forks; each arrives just before its word. */
const STOPS = [0, 800, 1600, 2330];
const scrollKeys = () => {
  const F: number[] = [0];
  const Y: number[] = [0];
  B.b04a.heads.forEach((h, i) => {
    if (i === 0) return;
    const a = Math.max(F[F.length - 1] + 1, h - 8);
    F.push(a, Math.max(a + 3, h - 1));
    Y.push(STOPS[i - 1], STOPS[i]);
  });
  return { F, Y };
};
export const R04aHeadings: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b04a;
  const { F: SCROLL_F, Y: SCROLL_Y } = scrollKeys();
  const y = interpolate(f, SCROLL_F, SCROLL_Y, { easing: Easing.inOut(Easing.quad), extrapolateRight: "clamp" });
  const y1 = interpolate(f + 1, SCROLL_F, SCROLL_Y, { easing: Easing.inOut(Easing.quad), extrapolateRight: "clamp" });
  const speed = Math.abs(y1 - y);
  const sneak = Math.max(0, f - T.fork);
  return (
    <AbsoluteFill style={{ backgroundColor: DESK_WOOD }}>
      <Layer>
        <PaperSheet x={70} y={-80} w={940} h={2100} holes={false} />
        {speed > 4
          ? [92, 118, 968, 990].map((x, i) => <rect key={x} x={x} y={260 + i * 90} width={7} height={700} rx={3} fill={colors.ink} opacity={0.18} />)
          : null}
        <g transform={`translate(0 ${-y})`}>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <circle key={i} cx={104} cy={300 + i * 620} r={11} fill="#5C3524" stroke={palette.ink} strokeWidth={3} />
          ))}
          <RiderSection kind="power" text="POWER" x={130} y={720} w={760} smear={0} />
          <FillerLines x={130} y={860} w={760} n={5} gap={44} h={14} />
          <RiderSection kind="rigging" text="RIGGING" x={130} y={1520} w={760} smear={0} />
          <FillerLines x={130} y={1660} w={760} n={5} gap={44} h={14} />
          <RiderSection kind="weight" text="WEIGHT" x={130} y={2320} w={760} smear={0} />
          <FillerLines x={130} y={2460} w={760} n={5} gap={44} h={14} />
          <text x={130} y={2990} fontSize={60} {...typed}>
            Forks must have
          </text>
          <text x={130} y={3064} fontSize={60} {...typed}>
            four prongs.
          </text>
          <path d="M 130 3082 L 566 3082" stroke={colors.ink} strokeWidth={5} />
          <g transform={`translate(${sneak * 17} ${-Math.abs(Math.sin(sneak * 0.7)) * 16})`}>
            <GuiltyFork x={800} y={3060} scale={1.05} rotate={10 + Math.sin(sneak * 0.7) * 5} look={sneak > 0 ? 1 : -1} />
          </g>
          <FillerLines x={130} y={3180} w={560} n={3} gap={44} h={14} />
        </g>
        {f >= T.fork + 2 && f < T.fork + 16 ? <SpeedLines x={1010} y={700} len={90} count={3} gap={40} angle={180} width={6} /> : null}
      </Layer>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 04b. Page 40
export const R04bPage40: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b04b;
  // the page whips up on "Then" and slams to a stop (SKRRT) on "page forty"
  const slide = interpolate(f, [Math.min(0, T.skrrt - 6), Math.max(1, T.skrrt - 1), Math.max(2, T.skrrt + 3), Math.max(3, T.skrrt + 6)], [620, -30, 8, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const glow = ip(f, T.glow, T.glow + 10, 0, 1);
  const line = ip(f, T.underline, T.underline + 9, 0, 1);
  return (
    <Shot len={T.len} k0={1} k1={1.07} origin={[520, 1000]} bg={DESK_WOOD}>
      <Layer>
        <PaperSheet x={70} y={-80} w={940} h={2100} />
        <g transform={`translate(0 ${slide})`}>
          <PageTab text="PAGE 40 · MUNCHIES" x={112} y={292} size={40} rotate={-2} />
          <text x={130} y={540} fontSize={124} letterSpacing={-3} {...typed}>
            MUNCHIES
          </text>
          <path d="M 130 566 L 730 566 M 130 584 L 730 584" stroke={colors.ink} strokeWidth={6} />
          {["Potato chips", "Nuts", "Pretzels"].map((t, i) => (
            <g key={t}>
              <circle cx={150} cy={672 + i * 88} r={9} fill={colors.ink} />
              <text x={186} y={692 + i * 88} fontSize={60} {...typed}>
                {t}
              </text>
            </g>
          ))}
          <g transform="rotate(-1 520 1090)">
            {glow > 0 ? (
              <g>
                <rect x={104} y={916} width={842 * glow} height={356} rx={22} fill={palette.lampDeep} />
                <rect x={116} y={928} width={Math.max(0, 842 * glow - 24)} height={332} rx={16} fill={colors.lamp} />
              </g>
            ) : null}
            <circle cx={152} cy={988} r={10} fill={colors.ink} />
            <text x={186} y={1022} fontSize={100} letterSpacing={-2} {...typed}>
              M&amp;M&apos;s
            </text>
            <text x={150} y={1112} fontSize={52} {...typed}>
              (WARNING: ABSOLUTELY
            </text>
            <text x={150} y={1206} fontSize={86} letterSpacing={-2} {...typed}>
              NO BROWN ONES)
            </text>
            {line > 0 ? (
              <g>
                <path d={`M 150 1228 L ${150 + 746 * line} 1228`} stroke={colors.ink} strokeWidth={16} strokeLinecap="round" />
                <path d={`M 150 1228 L ${150 + 746 * line} 1228`} stroke={colors.stamp} strokeWidth={9} strokeLinecap="round" />
              </g>
            ) : null}
          </g>
          <FillerLines x={150} y={1560} w={700} n={3} gap={40} h={14} />
        </g>
        <Pop at={T.skrrt} until={T.skrrt + 34} x={800} y={420}>
          <Onomatopoeia x={800} y={420} text="SKRRT" size={56} rotate={9} />
        </Pop>
      </Layer>
    </Shot>
  );
};

// ---------------------------------------------------------------- 06. The tan one
export const R06TanPanic: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b06;
  const BENCH = 1330;
  const s = 2.1;
  const X = 470;
  const Y = BENCH + 214 * s;
  const LOW = pt(128, 44);
  const UP = pt(100, -120);
  const HOVER = pt(162, -4);
  const lift = ip(f, 4, 20, 0, 1);
  const hover = ip(f, T.hover, T.hover + 9, 0, 1);
  const ret = ip(f, T.back, T.back + 7, 0, 1);
  const k = hover - ret; // 0 at the lamp, 1 over the BROWN tin
  const hand = k > 0 ? mixPt(UP, HOVER, k) : mixPt(LOW, UP, lift);
  const angle = k > 0 ? mix(20, 172, k) : mix(70, 20, lift);
  const frozen = f >= T.freeze;
  const cardUp = sp(f, T.card, "pop");
  const fTarget = mixPt(pt(60, 150), pt(150, 26), cardUp);
  const fh = personHand("front", fTarget, 1);
  const card = { x: X + fh.x * s + 92, y: Y + fh.y * s + 96 };
  const flick = f >= T.card + 10 && k <= 0.05 ? Math.floor((f - T.card - 10) / 11) % 2 : 0;
  const look = k > 0.05 ? { x: 0.8, y: 0.8 } : flick ? { x: 0.5, y: 0.85 } : { x: 0.7, y: -0.75 };
  const tremble = frozen && k <= 0.05 ? Math.sin(f * 1.7) * 1.2 : 0;
  return (
    <Shot len={T.len} k0={1} k1={1.05} origin={[620, 760]} punches={[{ at: T.freeze, add: 0.07 }]}>
      <Layer>
        <BackstageWall pool={{ cx: 700, cy: 760, r: 450 }} />
        <CandyMountain x={30} y={BENCH + 12} w={840} h={1300} r={34} seed="tan" power={0.85} />
      </Layer>
      <Stagehand
        x={X}
        y={Y}
        scale={s}
        back={hand}
        backBend={-1}
        front={fTarget}
        frontBend={1}
        backItem={<Tweezers angle={angle + tremble} holding="tan" len={112} />}
        loupeLook={look}
        loupeLid={frozen ? 0.06 : 0.36}
        brows={frozen ? "worried" : "flat"}
        mouth={frozen ? "wobble" : "flat"}
        eyes={frozen ? "wide" : "half"}
        lookAt={frozen ? { x: 0.8, y: look.y } : { x: 0.8, y: 0.2 }}
        sweat={f >= T.sweat}
        blinks={false}
        seed="r6"
      />
      <Layer>
        {cardUp > 0.02 ? (
          <g>
            <SwatchCard x={card.x} y={card.y} w={236} rotate={7 + (1 - cardUp) * 20} />
            <ellipse cx={card.x - 92} cy={card.y - 90} rx={30} ry={22} {...inked("#D9A074")} />
          </g>
        ) : null}
        <Pop at={T.freeze + 6} until={T.hover} x={760} y={430}>
          <Huh x={760} y={430} s={1.5} rotate={-10} />
        </Pop>
        <Pop at={T.back + 4} x={800} y={420}>
          <Huh x={740} y={440} s={1.2} rotate={-14} />
          <Huh x={840} y={400} s={1.5} rotate={10} />
        </Pop>
        <RoadCaseBench y={BENCH} />
        <CandyTin x={930} y={BENCH + 6} w={170} count={3} />
      </Layer>
    </Shot>
  );
};

// ---------------------------------------------------------------- 07. Pueblo, 1980
const FLIGHT: [number, number][] = [
  [690, 1000],
  [700, 820],
  [660, 710],
  [580, 680],
  [480, 640],
  [440, 560],
  [470, 490],
  [545, 458],
  [615, 500],
  [620, 580],
  [550, 660],
  [420, 730],
  [290, 840],
  [170, 1010],
  [96, 1236],
];
const flightAt = (u: number) => {
  const seg = FLIGHT.length - 1;
  const x = clamp01(u) * seg * 0.9999;
  const i = Math.floor(x);
  const k = x - i;
  const a = FLIGHT[i];
  const b = FLIGHT[i + 1];
  return { x: mix(a[0], b[0], k), y: mix(a[1], b[1], k), rot: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI, i, k };
};
const GymInside: React.FC = () => {
  const f = useCurrentFrame(); // local to the inside part
  const T = B.b07;
  const o = T.inside;
  const pass = T.pass.map((p) => p - o);
  const thrown = T.thrown - o;
  const bin = T.bin - o;
  const G = 1390;
  const s = 0.72;
  const XS = [236, 428, 622, 830];
  const laughing = (i: number) => f >= pass[i] + 5;
  const bounce = (i: number) => (laughing(i) ? Math.abs(Math.sin((f - pass[i]) * 0.55 + i)) * 12 : 0);
  // the page, hand to hand
  let px = XS[0] - 60;
  for (let i = 0; i < 3; i++) px = mix(px, XS[i + 1] - 50, ip(f, pass[i] + 8, pass[i + 1], 0, 1));
  const u = lin(f, thrown, bin, 0, 1);
  const p = flightAt(u);
  const trail = FLIGHT.slice(0, p.i + 1).map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`).join(" ") + (u > 0 ? ` L ${p.x} ${p.y}` : "");
  const wind = ip(f, thrown - 8, thrown - 1, 0, 1) - ip(f, thrown - 1, thrown + 3, 0, 1);
  const flung = ip(f, thrown - 1, thrown + 3, 0, 1);
  const binHit = f >= bin ? Math.sin((f - bin) * 0.9) * Math.exp(-(f - bin) / 6) : 0;
  const common = (i: number) =>
    ({
      eyes: laughing(i) ? ("happy" as const) : ("open" as const),
      mouth: laughing(i) ? ("laugh" as const) : f >= pass[i] ? ("o" as const) : ("smile" as const),
      brows: "up" as const,
      tears: laughing(i) && f >= pass[i] + 24,
      blinks: false,
    });
  return (
    <Shot len={T.len - o} k0={1} k1={1.06} origin={[520, 1000]}>
      <Layer>
        <GymInterior floorY={1170} hoop={{ x: 850, y: 560 }} />
        <g transform={`translate(84 ${G + 8}) scale(${1 + binHit * 0.08} ${1 - binHit * 0.1}) translate(-84 ${-(G + 8)})`}>
          <WasteBin x={84} y={G + 8} scale={1.05} />
        </g>
        {u > 0 && u < 1 ? <path d={trail} fill="none" stroke={colors.ink} strokeWidth={7} strokeDasharray="20 16" strokeLinecap="round" opacity={0.85} /> : null}
        {u > 0 && u < 1 ? <PaperPlane x={p.x} y={p.y} rotate={p.rot} scale={1.05} /> : null}
        {f >= bin && f < bin + 8 ? <path d="M 20 1210 L -4 1180 M 150 1210 L 176 1180 M 84 1190 L 84 1150" stroke={colors.ink} strokeWidth={7} strokeLinecap="round" /> : null}
      </Layer>
      <StudentCrew variant={0} x={XS[0]} y={G - bounce(0)} scale={s} facing={-1} back={u > 0 && u < 1 ? pt(64, -160) : pt(40, 110)} backBend={1} front={pt(-20, 150)} lookAt={u > 0 ? { x: 0.7, y: -0.8 } : { x: -0.6, y: 0.6 }} seed="r7a" {...common(0)} />
      <StudentCrew variant={1} x={XS[1]} y={G - bounce(1)} scale={s} headTilt={laughing(1) ? -14 : 0} lean={laughing(1) ? -6 : 0} front={pt(60, 96)} back={pt(30, 104)} backBend={1} lookAt={{ x: -0.6, y: 0.5 }} seed="r7b" {...common(1)} />
      <StudentCrew variant={2} x={XS[2]} y={G - bounce(2)} scale={s} facing={-1} lean={laughing(2) ? 16 : 0} headTilt={-4} front={pt(40, 150)} back={pt(70, 120)} backBend={1} lookAt={{ x: 0.6, y: 0.5 }} seed="r7c" {...common(2)} />
      <Caterer
        x={XS[3]}
        y={G - bounce(3) * 0.6}
        scale={s}
        facing={-1}
        back={mixPt(mixPt(pt(60, 60), pt(-40, -120), wind), pt(124, -108), flung)}
        backBend={1}
        front={f >= pass[3] && f < thrown - 8 ? pt(70, 70) : pt(-20, 150)}
        lean={6 * flung - 8 * wind}
        seed="r7d"
        {...common(3)}
        mouth={laughing(3) ? "grin" : "smile"}
      />
      <Layer>
        {/* the candy line, on its way down the row */}
        {f < thrown - 8 ? (
          <g transform={`translate(${px} ${1190 - Math.abs(Math.sin(f * 0.5)) * 6}) rotate(${Math.sin(f * 0.4) * 6}) scale(${f >= pass[3] + 6 ? mix(1, 0.5, ip(f, pass[3] + 6, thrown - 8, 0, 1)) : 1})`}>
            <rect x={-44} y={-58} width={88} height={116} rx={4} {...inked(colors.paper)} />
            <path d="M -30 -36 L 30 -36 M -30 -18 L 30 -18 M -30 0 L 22 0" stroke="#B9B09A" strokeWidth={6} strokeLinecap="round" />
            <path d="M -30 22 L 30 22" stroke={colors.stamp} strokeWidth={7} strokeLinecap="round" />
          </g>
        ) : null}
      </Layer>
      <ArchiveStamp text="PUEBLO, COLORADO · 1980" x={330} y={322} size={34} rotate={-3} />
      <Stamp variant="reported" at={T.reported - o} x={300} y={452} rotate={7} size={0.5} />
    </Shot>
  );
};
export const R07Pueblo: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b07;
  const k = f < T.stamp ? 0 : 0.6 + 0.4 * sp(f, T.stamp, "pop");
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={T.inside} name="gym exterior">
        <Shot len={T.inside} k0={1.12} k1={1.2} origin={[540, 700]}>
          <Layer>
            <GymDoors top={560} bottom={1560} />
          </Layer>
          <AbsoluteFill style={{ backgroundColor: "rgba(160, 110, 50, 0.22)" }} />
        </Shot>
        {k > 0 ? (
          <AbsoluteFill style={{ scale: String(k), transformOrigin: "540px 900px" }}>
            <ArchiveStamp text="PUEBLO, COLORADO · 1980" x={500} y={760} size={50} rotate={-4} />
          </AbsoluteFill>
        ) : null}
        {/* "...got the contract": the rider sails in and slaps onto the gym door */}
        {f >= T.contract - 7 ? (
          <Layer>
            <g transform={`translate(${mix(900, 0, ip(f, T.contract - 7, T.contract, 0, 1, Easing.in(Easing.quad)))} ${mix(-500, 0, ip(f, T.contract - 7, T.contract, 0, 1, Easing.out(Easing.quad)))}) rotate(${mix(40, 0, ip(f, T.contract - 7, T.contract, 0, 1))} 540 1180)`}>
              <RiderBook x={390} y={1180} w={300} h={350} depth={40} rotate={-4} lines={["RIDER", "(CONTRACT)"]} />
            </g>
            {f >= T.contract && f < T.contract + 7 ? <path d="M 350 1050 L 300 1020 M 740 1060 L 790 1030 M 360 1260 L 310 1290" stroke={colors.ink} strokeWidth={9} strokeLinecap="round" /> : null}
          </Layer>
        ) : null}
      </Sequence>
      <Sequence from={T.inside} durationInFrames={T.len - T.inside} name="gym interior">
        <GymInside />
      </Sequence>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 08b. The one interruption (v2.1)
/** Mr. Sure pops in beside the bowl and waves it off: "Relax. They'll just eat them." Hard cut after. */
const SURE8 = { x: 150, y: 1720, s: 1.15 };
export const R08bSure: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b08b;
  const inn = ip(f, 0, 6, 0, 1, Easing.out(Easing.back(1.6)));
  const head = { x: SURE8.x + 60 * SURE8.s, y: SURE8.y - 560 * SURE8.s };
  return (
    <AbsoluteFill>
      <Sequence from={-B.b08.len} name="bowl continues">
        <R08Bowl />
      </Sequence>
      <AbsoluteFill style={{ translate: `${(1 - inn) * -560}px 0px` }}>
        <MrSure
          x={SURE8.x}
          y={SURE8.y}
          scale={SURE8.s}
          lean={6}
          poseKeys={[
            { at: 0, value: "point" },
            { at: Math.max(2, T.wave - 4), value: "shrug" },
          ]}
          brows="smug"
          eyes="half"
          curlProud={sp(f, T.cloud, "pop") * 0.8}
          mouth={talk(f, T.s02, S02)}
          lookAt={{ x: 1, y: -0.1 }}
          blinkSeed="r8b"
        />
      </AbsoluteFill>
      <GuessCloud text="They'll just eat them." x={620} y={560} w={560} tailTo={{ x: head.x + 60, y: head.y - 60 }} at={T.cloud} tilt={3} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 08. The brown ones stayed
export const R08Bowl: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b08;
  const on = f >= T.spot;
  const flick = f >= T.spot && f < T.spot + 3 ? 0.6 : 1;
  const notice = ip(f, T.glint, T.glint + 6, 0, 1);
  return (
    <Shot len={T.len} k0={1} k1={1.13} origin={[540, 780]} bg="#2B2230">
      <Layer>
        <rect x={0} y={0} width={1080} height={1920} fill="#2B2230" />
        {[120, 380, 640, 900].map((x) => (
          <rect key={x} x={x} y={0} width={10} height={1400} fill="#3B2C35" />
        ))}
        {on ? (
          <g opacity={flick}>
            <path d="M 470 400 L 610 400 L 1040 1420 L 40 1420 Z" fill="#FFF3C4" opacity={0.2} />
            <path d="M 490 400 L 590 400 L 860 1420 L 220 1420 Z" fill="#FFF3C4" opacity={0.22} />
          </g>
        ) : null}
        <path d="M 440 250 L 640 250 L 620 400 L 460 400 Z" {...inked("#55627A", 5)} />
        <ellipse cx={540} cy={400} rx={82} ry={16} {...inked(on ? palette.lampPale : "#3A3F47", 4)} />
        <rect x={520} y={170} width={40} height={90} {...inked("#3A3F47", 4)} />
        <rect x={-10} y={1400} width={1100} height={540} {...inked("#5C3524", 5)} />
        <rect x={-10} y={1400} width={1100} height={30} {...inked("#7A4A32", 5)} />
        {on ? <ellipse cx={540} cy={1416} rx={470} ry={34} fill="#FFF3C4" opacity={0.35} /> : null}
        <CandyBowl x={540} y={1416} w={880} h={330} r={56} heap={360} seed="bowl8">
          <g transform={`translate(540 726) rotate(${-5 + notice * 5}) scale(${1 + notice * 0.05}) translate(-540 -726)`}>
            <Candy x={540} y={726} r={150} color="brown" glints={on} glintDx={notice * 14} ink={6} />
          </g>
        </CandyBowl>
        {f >= T.spot && f < T.spot + 10 ? <path d="M 330 610 L 280 570 M 750 610 L 800 570 M 540 540 L 540 480" stroke={palette.lampPale} strokeWidth={9} strokeLinecap="round" /> : null}
      </Layer>
      {on ? null : <AbsoluteFill style={{ backgroundColor: "rgba(20, 14, 26, 0.62)" }} />}
    </Shot>
  );
};
