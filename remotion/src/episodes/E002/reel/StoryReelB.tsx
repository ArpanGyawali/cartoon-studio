// Case #002 reel (v2.1), story world part B: beats 09, 11, 12a, 12b, 13 (punchline).
// The singer is a GENERIC big-haired rocker (no real likeness); the band are dark rim-lit figures.
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { colors, fonts, palette } from "../../../theme";
import { pt } from "../../../lib/geometry";
import { inked } from "../../../rigs/RigFrame";
import { Person, type PersonLook } from "../../../rigs/guests/Person";
import { Stagehand, Torch } from "../../../rigs/guests/Stagehand";
import { GenericRocker, Guitar } from "../../../rigs/guests/GenericRocker";
import { Candy, CandyJar } from "../../../props/Candy";
import { GreenTick, RiderIcon } from "../../../props/RiderDoc";
import {
  ChainHoist,
  Extinguisher,
  FeatherBurst,
  HardHat,
  LasagnaSlide,
  PowerDistro,
  RoadCaseOpen,
  RockPoster,
  SignPlate,
  StageTruss,
  WarningBeams,
} from "../../../props/ConcertProps";
import { Onomatopoeia } from "../../../props/FarmProps";
import { BackstageWall, ConcertStage, DressingRoom, DressingRoomDoor, GymDoors, LampPool } from "../../../sets/Venue1980";
import { Stamp } from "../../../text/Stamp";
import { ArchiveStamp } from "../../../text/ArchiveStamp";
import { Layer } from "../../E001v2/sb";
import { B } from "./timing";
import { ip, lin, mix, mixPt, Pop, Shot, sp } from "./kit";
import { Proof } from "../../../rigs/Proof";

// ---------------------------------------------------------------- 09. Food fight
/** The band as dark figures with a warm rim light: arms and big hair stay readable, faces do not exist. */
const BAND_LOOK: PersonLook = { skin: "#221922", skinShade: "#221922", hair: "#2E2230", hairStyle: "big", top: "#3A2A3C", trousers: "#221922", shoes: "#221922" };
const BandMember: React.FC<{ x: number; y: number; scale: number; facing?: 1 | -1; phase: number }> = ({ x, y, scale, facing = 1, phase }) => {
  const f = useCurrentFrame();
  // wind up, throw, recover: an 18-frame loop per member
  const u = ((f + phase) % 18) / 18;
  const wind = u < 0.45 ? Easing.out(Easing.quad)(u / 0.45) : 0;
  const thrown = u >= 0.45 ? Easing.out(Easing.cubic)((u - 0.45) / 0.3 > 1 ? 1 : (u - 0.45) / 0.3) : 0;
  const back = u < 0.45 ? mixPt(pt(80, -60), pt(-20, -186), wind) : mixPt(pt(-20, -186), pt(184, -96), thrown);
  return (
    <Person
      look={BAND_LOOK}
      x={x}
      y={y + Math.abs(Math.sin(((f + phase) / 9) * Math.PI)) * -10}
      scale={scale}
      facing={facing}
      rimColor="#F6D98A"
      back={back}
      backBend={u < 0.45 ? 1 : -1}
      front={pt(-70 + 30 * thrown, -60 + 40 * wind)}
      frontBend={-1}
      lean={u < 0.45 ? -12 * wind : 16 * thrown}
      eyes="closed"
      brows="none"
      blinks={false}
      seed={`band${phase}`}
    />
  );
};
const Bread: React.FC<{ from: number; x0: number; x1: number; y: number }> = ({ from, x0, x1, y }) => {
  const f = useCurrentFrame();
  const u = (f - from) / 16;
  if (u < 0 || u > 1) return null;
  return (
    <g transform={`translate(${mix(x0, x1, u)} ${y - Math.sin(u * Math.PI) * 170}) rotate(${f * 22})`}>
      <path d="M -50 0 C -50 -34 50 -34 50 0 C 50 30 -50 30 -50 0 Z" {...inked("#E0B46A")} />
      <path d="M -24 -14 L -14 -4 M 0 -18 L 6 -6 M 24 -12 L 30 -2" stroke={palette.ink} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
};
export const R09FoodFight: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b09;
  const FLOOR = 1400;
  // the lasagna: thrown in, splat, then one slow, perfect slide
  const inFlight = f < T.splat;
  const slabY = inFlight ? mix(1050, 420, ip(f, 0, T.splat, 0, 1, Easing.out(Easing.quad))) : lin(f, T.splat, T.close, 420, 830);
  const slabX = inFlight ? mix(250, 540, ip(f, 0, T.splat, 0, 1)) : 540;
  const burst = f >= T.burst ? sp(f, T.burst, "pop") : 0;
  const open = 0.66 * (ip(f, T.open, T.open + 9, 0, 1, Easing.out(Easing.cubic)) - ip(f, T.close, T.click, 0, 1, Easing.inOut(Easing.quad)));
  const blink = f >= T.blink && f < T.blink + 12 ? Math.sin(((f - T.blink) / 12) * Math.PI) : 0;
  return (
    <Shot len={T.len} k0={1} k1={1.03} origin={[860, 950]} punches={[{ at: T.open + 4, add: 0.32 }]} shakes={[T.splat]} amp={10}>
      <AbsoluteFill>
        <Layer>
          <DressingRoom floorY={FLOOR} doorTop={640} />
          {inFlight ? (
            <g transform={`translate(${slabX} ${slabY}) rotate(${f * 20})`}>
              <rect x={-110} y={-40} width={220} height={80} rx={12} {...inked("#F2D48A")} />
              <rect x={-104} y={-12} width={208} height={24} rx={8} {...inked("#C9432B", 3.5)} />
            </g>
          ) : (
            <LasagnaSlide x={540} y={slabY} fromY={360} w={230} />
          )}
          {burst > 0 ? (
            <g transform={`translate(0 ${(f - T.burst) * 1.1})`} opacity={1 - ip(f, T.burst + 50, T.burst + 80, 0, 0.7)}>
              <FeatherBurst x={230} y={740} r={60 + 150 * burst + (f - T.burst) * 0.8} seed="cushion" />
            </g>
          ) : null}
          <Bread from={22} x0={200} x1={700} y={1000} />
          <Bread from={T.burst + 14} x0={620} x1={120} y={960} />
          <Bread from={T.open - 6} x0={160} x1={660} y={1040} />
        </Layer>
        <BandMember x={120} y={1640} scale={0.82} phase={0} />
        <BandMember x={350} y={1700} scale={0.86} phase={7} />
        <BandMember x={590} y={1690} scale={0.78} facing={-1} phase={13} />
        {/* the stagehand opens the door, takes it in with one slow blink, and quietly closes it */}
        {open > 0.01 ? (
          <Stagehand x={884} y={FLOOR + 6} scale={1.12} facing={-1} front={pt(90, 30)} back={pt(10, 160)} loupeLook={{ x: 0.5, y: 0.1 }} loupeLid={Math.max(0.46, blink)} eyes={blink > 0.6 ? "closed" : "half"} lookAt={{ x: 0.9, y: 0.1 }} blinks={false} seed="r9" />
        ) : null}
        <Layer>
          <DressingRoomDoor floorY={FLOOR} doorTop={640} open={Math.max(0, open)} />
        </Layer>
      </AbsoluteFill>
    </Shot>
  );
};

// ---------------------------------------------------------------- 11. Banned
export const R11Banned: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b11;
  const playing = f < T.stamp;
  const lower = ip(f, T.lower, T.lower + 14, 0, 1);
  const behind = ip(f, T.lower + 16, T.lower + 22, 0, 1);
  const rock = playing ? Math.sin(f * 0.8) * 7 : 0;
  const pins = f >= T.stamp ? Math.sin((f - T.stamp) * 1.2) * Math.exp(-(f - T.stamp) / 5) * 10 : 0;
  // guitar: up across the body while playing -> lowered to the floor -> left there
  const gAngle = playing ? 62 + rock : mix(62, 10, lower);
  const fHand = playing ? pt(96 + rock, -6) : behind > 0 ? mixPt(pt(40, 118), pt(-40, 120), behind) : mixPt(pt(96, -6), pt(40, 118), lower);
  return (
    <Shot len={T.len} k0={1} k1={1.05} origin={[560, 900]} shakes={[T.stamp]} amp={20}>
      <Layer>
        <GymDoors top={430} bottom={1520} />
        <g transform={`translate(0 ${pins})`}>
          <RockPoster x={540} y={872} w={600} h={864} rotate={0} />
        </g>
        {behind > 0 ? (
          <g transform="translate(644 1262) scale(0.46)">
            <Guitar angle={4} scale={0.95} />
          </g>
        ) : null}
      </Layer>
      <GenericRocker
        x={690}
        y={1280 + pins}
        scale={0.46}
        facing={-1}
        rim={false}
        lean={playing ? -6 + rock * 0.6 : mix(-6, 14, lower) * (1 - behind)}
        front={fHand}
        back={playing ? pt(60 + rock * 2, 70) : mixPt(pt(60, 70), pt(-30, 150), lower)}
        frontItem={behind > 0 ? undefined : <Guitar angle={gAngle} scale={0.95} />}
        eyes={playing ? "happy" : "wide"}
        mouth={playing ? "grin" : "wobble"}
        brows={playing ? "up" : "worried"}
        lookAt={f >= T.lookUp ? { x: 0.3, y: -1 } : { x: 0.6, y: 0 }}
        sweat={f >= T.lookUp}
        blinks={false}
        seed="r11"
      />
      <Layer>
        {f >= T.stamp && f < T.stamp + 8 ? <path d="M 300 930 L 240 950 M 330 1010 L 280 1050 M 880 800 L 940 780 M 860 740 L 910 700" stroke={palette.ink} strokeWidth={9} strokeLinecap="round" /> : null}
        {playing
          ? [0, 1].map((i) => {
              const u = ((f + i * 14) % 28) / 28;
              return (
                <text key={i} x={470 - u * 60 + i * 40} y={1080 - u * 110} fontFamily={fonts.display} fontWeight={800} fontSize={64} fill={colors.ink} opacity={1 - u}>
                  ♪
                </text>
              );
            })
          : null}
      </Layer>
      {/* time marker (v2.2): DAYS LATER, from the first frame of the beat */}
      <AbsoluteFill style={{ scale: String(0.7 + 0.3 * sp(f, 0, "pop")), transformOrigin: "770px 405px" }}>
        <ArchiveStamp text="DAYS LATER" x={770} y={405} size={44} rotate={-4} />
      </AbsoluteFill>
      <Stamp variant="banned" at={T.stamp} x={580} y={862} rotate={-12} size={1.12} />
    </Shot>
  );
};

// ---------------------------------------------------------------- 12a. "It was a test."
const SourceTag: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: 250,
      top: 1262,
      padding: "6px 18px",
      background: colors.ink,
      color: colors.paper,
      fontFamily: fonts.mono,
      fontWeight: 800,
      fontSize: 30,
      borderRadius: 10,
      rotate: "-2deg",
      boxShadow: `0 0 0 5px ${colors.paper}`,
    }}
  >
    THE BAND&apos;S ACCOUNT (ROTH, 1997)
  </div>
);
export const R12aTest: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b12a;
  const s = 1.7;
  const siren = f >= T.siren;
  const on = siren ? sp(f, T.siren, "pop") : 0;
  const turn = Math.sin(f / 7) * 14;
  const lift = sp(f, 2, "snap");
  const hand = mixPt(pt(120, 60), pt(165, -86), lift);
  const candy = { x: 800, y: 790 + (1 - lift) * 250 };
  const flash = siren ? Math.floor((f - T.siren) / 5) % 2 : 0;
  return (
    <Shot len={T.len} k0={1} k1={1.06} origin={[620, 800]} punches={[{ at: T.siren, add: 0.06 }]}>
      <Layer>
        <ConcertStage stageY={1560} />
        {siren ? (
          <g transform={`translate(${candy.x} ${candy.y}) scale(${on}) translate(${-candy.x} ${-candy.y})`} opacity={flash ? 1 : 0.82}>
            <WarningBeams x={candy.x} y={candy.y} r={236 + flash * 14} spin={(f - T.siren) * 9} />
          </g>
        ) : null}
      </Layer>
      <GenericRocker x={360} y={1700} scale={s} back={hand} backBend={-1} front={pt(-30, 150)} lookAt={{ x: 1, y: -0.1 }} headTilt={-4 + (siren ? Math.sin(f * 0.6) * 1.5 : 0)} eyes={siren ? "wide" : "open"} blinks={false} seed="r12" />
      <Layer>
        <Candy x={candy.x} y={candy.y} r={62} color="brown" rotate={-8 + turn} ink={5} />
        <Pop at={T.siren + 2} x={780} y={500}>
          <g transform={`rotate(${Math.sin(f * 0.7) * 4} 780 500)`}>
            <Onomatopoeia x={780} y={500} text="WHOOP" size={66} rotate={-8} />
          </g>
        </Pop>
      </Layer>
      {f >= T.tag ? <SourceTag /> : null}
    </Shot>
  );
};

// ---------------------------------------------------------------- 12b. Re-checked
export const R12bRecheck: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b12b;
  const STAGE = 1130;
  const [t1, t2, t3] = T.ticks;
  // torch: at the plug (power), down-right to the WEIGHT LIMIT sign (weight), up to the chain (everything)
  const PLUG = { hand: pt(-10, 40), angle: -112, look: { x: -0.8, y: 0.5 } };
  const SIGN = { hand: pt(150, 20), angle: 138, look: { x: 0.8, y: 0.8 } };
  const CHAIN = { hand: pt(96, -128), angle: 24, look: { x: 0.6, y: -0.8 } };
  const a = ip(f, Math.max(t1 + 2, t2 - 12), t2 - 2, 0, 1);
  const b = ip(f, Math.max(t2 + 2, t3 - 12), t3 - 2, 0, 1);
  const hand = b > 0 ? mixPt(SIGN.hand, CHAIN.hand, b) : mixPt(PLUG.hand, SIGN.hand, a);
  const angle = b > 0 ? mix(SIGN.angle, CHAIN.angle, b) : mix(PLUG.angle, SIGN.angle, a);
  const look = b > 0.5 ? CHAIN.look : a > 0.5 ? SIGN.look : PLUG.look;
  const check = (at: number, kind: "power" | "rigging" | "weight", x: number, y: number) =>
    f >= at - 8 ? (
      <g>
        <Pop at={at - 8} x={x} y={y}>
          <RiderIcon kind={kind} x={x} y={y} r={58} />
        </Pop>
        <Pop at={at} x={x + 66} y={y + 60}>
          <GreenTick x={x + 66} y={y + 60} r={38} />
        </Pop>
      </g>
    ) : null;
  return (
    <Shot len={T.len} k0={1} k1={1.05} origin={[540, 800]}>
      <Layer>
        <ConcertStage stageY={STAGE} beams={false} />
        <LampPool cx={470} cy={800} r={330} />
        <StageTruss x0={30} x1={1050} y={300} h={84} />
        <g transform={`rotate(${Math.sin(f / 11) * 2.5} 730 384)`}>
          <ChainHoist x={730} y0={384} y1={610} />
        </g>
        <PowerDistro x={50} y={STAGE} w={200} h={180} />
        <SignPlate x={690} y={980} lines={["WEIGHT", "LIMIT"]} size={54} rotate={-2} />
      </Layer>
      <Stagehand x={430} y={STAGE + 4} scale={1.0} back={hand} backBend={b > 0 ? -1 : 1} front={pt(-20, 160)} backItem={<Torch angle={angle} beam={300} beamWidth={230} />} loupeLook={look} loupeLid={0.3} lookAt={look} headTilt={b > 0.5 ? -12 : 4} blinks={false} seed="r12b" />
      <Layer>
        {check(t1, "power", 170, 840)}
        {check(t2, "weight", 880, 860)}
        {check(t3, "rigging", 860, 520)}
      </Layer>
    </Shot>
  );
};

// ---------------------------------------------------------------- 13. Punchline (silent hold): Proof's evidence
export const R13SafetyJar: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b13;
  const open = ip(f, 0, T.open, 0, 1, Easing.out(Easing.cubic));
  // she noses the doors open (head down over the front edge), sits up, then looks at the camera
  const nose = 1 - ip(f, T.open, T.open + 6, 0, 1);
  const look = ip(f, T.open + 2, T.open + 8, 0, 1);
  return (
    <Shot len={T.len} k0={1} k1={1.04} origin={[540, 1100]}>
      <Layer>
        <BackstageWall />
        <rect x={-10} y={1560} width={1100} height={380} {...inked("#2A2028", 5)} />
        <g transform="translate(-70 330) scale(0.84)">
          <RoadCaseOpen x={150} y={400} w={780} h={1060}>
            <circle cx={470} cy={1130} r={270} fill={colors.lamp} opacity={0.55} />
            <circle cx={470} cy={1130} r={200} fill={palette.lampPale} opacity={0.7} />
            <rect x={180} y={800} width={300} height={22} {...inked("#B89C6C", 4)} />
            <HardHat x={330} y={780} scale={0.95} rotate={-4} />
            <Extinguisher x={786} y={1384} scale={1.16} />
            <CandyJar x={470} y={1384} w={370} h={470} label={["SAFETY", "EQUIPMENT"]} labelSize={54} seed="safety" />
            {open < 1 ? (
              <g>
                <rect x={180} y={500} width={360 * (1 - open)} height={910} {...inked("#2F3138", 5)} />
                <rect x={900 - 360 * (1 - open)} y={500} width={360 * (1 - open)} height={910} {...inked("#2F3138", 5)} />
              </g>
            ) : null}
          </RoadCaseOpen>
        </g>
      </Layer>
      {/* Proof, about twice the v2 size, sits beside the case: she noses the right door open, then faces the camera */}
      <Proof
        x={835}
        y={1566}
        scale={1.6}
        facing={-1}
        pose={nose > 0.5 ? "pawPush" : "sit"}
        headTilt={16 * nose}
        lookAt={look > 0.5 ? { x: 0, y: 0 } : { x: -0.8, y: 0.4 }}
        faceCamera={look}
        lid={0.5}
        slowBlinkAt={T.open + 22}
        blinkSeed="r13p"
      />
    </Shot>
  );
};
