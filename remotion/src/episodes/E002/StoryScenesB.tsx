// Case #002 storyboard, story world part B: scenes 9, 10b (the dent), 11, 12 (a: the test, b: the
// re-check), 13 (punchline), 14. Same drawing rules as part A. The singer is a GENERIC big-haired
// rocker (GenericRocker), not a caricature of any real person; the band are flat silhouettes.
import React from "react";
import { AbsoluteFill } from "remotion";
import { colors, fonts, palette } from "../../theme";
import { pt } from "../../lib/geometry";
import { inked } from "../../rigs/RigFrame";
import { Stagehand, Torch } from "../../rigs/guests/Stagehand";
import { GenericRocker, Guitar } from "../../rigs/guests/GenericRocker";
import { Caretaker, Ruler } from "../../rigs/guests/Folk1980";
import { Candy, CandyJar } from "../../props/Candy";
import { GreenTick, RiderIcon } from "../../props/RiderDoc";
import {
  BalanceScales,
  ChainHoist,
  Extinguisher,
  FeatherBurst,
  HardHat,
  RubberChicken,
  LasagnaSlide,
  PowerDistro,
  RoadCaseOpen,
  RockPoster,
  SignPlate,
  StageTruss,
  WarningBeams,
} from "../../props/ConcertProps";
import { Onomatopoeia, SpeedLines } from "../../props/FarmProps";
import { BackstageWall, ConcertStage, DressingRoom, DressingRoomDoor, GymDoors, GymInterior, LampPool } from "../../sets/Venue1980";
import { Stamp } from "../../text/Stamp";
import { Layer } from "../E001v2/sb";

// ---------------------------------------------------------------- 9. Food fight
/** Lasagna slides down the wall in one slow, perfect slide. The stagehand opens the door, sees it... */
export const S09FoodFight: React.FC = () => {
  const FLOOR = 1400;
  return (
    <AbsoluteFill>
      <Layer>
        <DressingRoom floorY={FLOOR} doorTop={640} />
        <LasagnaSlide x={540} y={800} fromY={360} w={230} />
        <FeatherBurst x={230} y={740} r={170} seed="cushion" />
        {/* airborne catering */}
        <SpeedLines x={330} y={1000} len={80} count={3} gap={24} angle={160} width={6} />
        <g transform="translate(420 960) rotate(-20)">
          <path d="M -50 0 C -50 -34 50 -34 50 0 C 50 30 -50 30 -50 0 Z" {...inked("#E0B46A")} />
          <path d="M -24 -14 L -14 -4 M 0 -18 L 6 -6 M 24 -12 L 30 -2" stroke={palette.ink} strokeWidth={4} strokeLinecap="round" />
        </g>
      </Layer>
      {/* the band: flat big-haired silhouettes in the foreground, mid-throw */}
      <AbsoluteFill style={{ opacity: 0.86 }}>
      <GenericRocker x={110} y={1640} scale={0.82} mode="silhouette" rim={false} back={pt(70, -168)} backBend={1} front={pt(-60, -120)} lean={-8} blinks={false} seed="sb9a" />
      <GenericRocker x={340} y={1700} scale={0.86} mode="silhouette" rim={false} back={pt(150, -60)} backBend={-1} front={pt(100, 40)} lean={14} blinks={false} seed="sb9b" />
      <GenericRocker x={590} y={1690} scale={0.78} facing={-1} mode="silhouette" rim={false} back={pt(110, -150)} backBend={1} front={pt(60, 60)} lean={-4} blinks={false} seed="sb9c" />
      </AbsoluteFill>
      {/* the stagehand in the doorway, already closing it again */}
      <Stagehand x={884} y={FLOOR + 6} scale={1.12} facing={-1} front={pt(90, 30)} back={pt(10, 160)} loupeLook={{ x: 0.5, y: 0.1 }} loupeLid={0.46} lookAt={{ x: 0.9, y: 0.1 }} seed="sb9" />
      <Layer>
        <DressingRoomDoor floorY={FLOOR} doorTop={640} open={0.66} />
      </Layer>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 10b. Floor: dented
/** The gym floor with one modest dent. The caretaker has measured it. He shrugs. */
export const S10bDent: React.FC = () => (
  <AbsoluteFill>
    <Layer>
      <GymInterior floorY={900} hoop={null} />
      {/* the dent: small, shallow, carefully labelled */}
      <ellipse cx={700} cy={1300} rx={170} ry={56} fill="none" stroke={colors.paper} strokeWidth={8} strokeDasharray="22 14" />
      <ellipse cx={700} cy={1300} rx={86} ry={22} {...inked("#B07A3A")} />
      <path d="M 640 1296 Q 700 1312 760 1296" fill="none" stroke={palette.ink} strokeWidth={4} strokeLinecap="round" />
      <path d="M 786 1290 L 820 1276 M 614 1292 L 584 1280" stroke={palette.ink} strokeWidth={4} strokeLinecap="round" />
      <path d="M 880 1300 L 880 1120" stroke={palette.ink} strokeWidth={9} strokeLinecap="round" />
      <SignPlate x={800} y={1090} lines={["THE DENT"]} size={50} rotate={-3} fill={colors.paper} />
      <path d="M 770 1150 L 730 1230 M 730 1230 L 728 1196 M 730 1230 L 760 1214" fill="none" stroke={palette.ink} strokeWidth={8} strokeLinecap="round" />
    </Layer>
    <Caretaker x={270} y={1420} scale={1.5} front={pt(-120, -20)} frontBend={-1} back={pt(124, -30)} backBend={1} headTilt={9} lookAt={{ x: 0.9, y: 0.5 }} backItem={<Ruler angle={24} len={210} />} seed="sb10" />
    <Stamp variant="reported" at={0} x={740} y={470} rotate={7} size={0.7} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------- 11. Banned
/** BANNED slams onto the poster. The guitarist drawn on it quietly puts his guitar down. */
export const S11Banned: React.FC = () => (
  <AbsoluteFill>
    <Layer>
      <GymDoors top={430} bottom={1520} />
      <RockPoster x={540} y={872} w={600} h={864} rotate={0} />
    </Layer>
    <GenericRocker
      x={690}
      y={1280}
      scale={0.46}
      facing={-1}
      rim={false}
      lean={14}
      front={pt(40, 118)}
      back={pt(-30, 150)}
      frontItem={<Guitar angle={10} scale={0.95} />}
      eyes="wide"
      mouth="wobble"
      brows="worried"
      lookAt={{ x: 0.3, y: -1 }}
      sweat
      seed="sb11"
    />
    <Layer>
      {/* stamp impact */}
      <path d="M 300 930 L 240 950 M 330 1010 L 280 1050 M 880 800 L 940 780 M 860 740 L 910 700" stroke={palette.ink} strokeWidth={9} strokeLinecap="round" />
    </Layer>
    <Stamp variant="banned" at={0} x={580} y={862} rotate={-12} size={1.12} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------- 12a. "It was a test."
/** The singer holds a brown candy up like a jeweller. It is going off like a warning light. */
export const S12aTest: React.FC = () => {
  const s = 1.7;
  const X = 360;
  const Y = 1700;
  const candy = { x: 800, y: 790 };
  return (
    <AbsoluteFill>
      <Layer>
        <ConcertStage stageY={1560} />
        <WarningBeams x={candy.x} y={candy.y} r={236} spin={10} />
      </Layer>
      <GenericRocker x={X} y={Y} scale={s} back={pt(165, -86)} backBend={-1} front={pt(-30, 150)} lookAt={{ x: 1, y: -0.1 }} headTilt={-4} seed="sb12" />
      <Layer>
        <Candy x={candy.x} y={candy.y} r={62} color="brown" rotate={-8} ink={5} />
        <Onomatopoeia x={780} y={500} text="WHOOP" size={66} rotate={-8} />
      </Layer>
      {/* whose claim this is */}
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
        SOURCE: THE SINGER&apos;S 1997 MEMOIR
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 12b. "So they re-checked everything."
/** The callback: the three icons from the rider, each checked by torchlight and ticked green. */
export const S12bRecheck: React.FC = () => {
  const STAGE = 1130;
  return (
    <AbsoluteFill>
      <Layer>
        <ConcertStage stageY={STAGE} beams={false} />
        <LampPool cx={470} cy={800} r={330} />
        <StageTruss x0={30} x1={1050} y={300} h={84} />
        <ChainHoist x={730} y0={384} y1={610} />
        <PowerDistro x={50} y={STAGE} w={200} h={180} />
        <SignPlate x={770} y={1250} lines={["WEIGHT", "LIMIT"]} size={54} rotate={-2} />
      </Layer>
      <Stagehand x={430} y={STAGE + 4} scale={1.0} back={pt(96, -128)} backBend={-1} front={pt(-20, 160)} headTilt={-12} backItem={<Torch angle={24} beam={300} beamWidth={230} />} loupeLook={{ x: 0.6, y: -0.8 }} loupeLid={0.3} lookAt={{ x: 0.7, y: -0.8 }} seed="sb12b" />
      <Layer>
        <RiderIcon kind="power" x={170} y={840} r={58} />
        <GreenTick x={240} y={900} r={36} />
        <RiderIcon kind="rigging" x={860} y={520} r={58} />
        <GreenTick x={924} y={582} r={36} />
        <RiderIcon kind="weight" x={548} y={1236} r={58} />
        <GreenTick x={612} y={1298} r={36} />
      </Layer>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 13. Punchline
/** Silent hold. The crew's road case: a hard hat, a fire extinguisher, and... the jar. */
export const S13SafetyJar: React.FC = () => (
  <AbsoluteFill>
    <Layer>
      <BackstageWall />
      <rect x={-10} y={1470} width={1100} height={460} {...inked("#2A2028", 5)} />
      <RoadCaseOpen x={150} y={400} w={780} h={1060}>
        {/* a warm glow behind the jar */}
        <circle cx={470} cy={1130} r={270} fill={colors.lamp} opacity={0.55} />
        <circle cx={470} cy={1130} r={200} fill={palette.lampPale} opacity={0.7} />
        <rect x={180} y={800} width={300} height={22} {...inked("#B89C6C", 4)} />
        <HardHat x={330} y={780} scale={0.95} rotate={-4} />
        <Extinguisher x={786} y={1384} scale={1.16} />
        <CandyJar x={470} y={1384} w={370} h={470} label={["SAFETY", "EQUIPMENT"]} labelSize={54} seed="safety" />
      </RoadCaseOpen>
    </Layer>
  </AbsoluteFill>
);

// ---------------------------------------------------------------- 14. Or just a joke?
/** Old scales: TEST on one side, JOKE on the other. They settle dead level. Ding. */
export const S14Scales: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#E9DFC9" }}>
    <Layer>
      <circle cx={520} cy={880} r={520} fill="#F2D99A" />
      <circle cx={520} cy={880} r={400} fill={palette.lampPale} />
      <rect x={-10} y={1330} width={1100} height={600} {...inked("#7A4A32", 5)} />
      <rect x={-10} y={1330} width={1100} height={30} {...inked("#9A6142", 5)} />
      <BalanceScales
        x={520}
        y={1332}
        beam={640}
        height={770}
        leftLabel="TEST"
        rightLabel="JOKE"
        left={
          <g>
            {/* a clipboard with every box ticked */}
            <rect x={-66} y={-190} width={132} height={186} rx={8} {...inked("#B89C6C")} />
            <rect x={-54} y={-170} width={108} height={156} {...inked(colors.paper, 3.5)} />
            <rect x={-26} y={-204} width={52} height={28} rx={6} {...inked("#8C949A")} />
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <path d={`M -40 ${-138 + i * 44} l 10 12 l 18 -24`} fill="none" stroke="#57A64A" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
                <path d={`M 0 ${-134 + i * 44} L 40 ${-134 + i * 44}`} stroke="#B9B09A" strokeWidth={8} strokeLinecap="round" />
              </g>
            ))}
          </g>
        }
        right={<RubberChicken x={-10} y={-4} scale={0.92} />}
      />
      {/* ding */}
      <path d="M 520 432 L 520 392 M 472 446 L 446 414 M 568 446 L 594 414" stroke={palette.ink} strokeWidth={8} strokeLinecap="round" />
      <text x={520} y={366} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={76} fill={colors.lamp} stroke={colors.ink} strokeWidth={11} paintOrder="stroke">
        ding!
      </text>
    </Layer>
  </AbsoluteFill>
);
