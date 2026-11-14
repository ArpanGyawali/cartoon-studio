// Case #001 v2 storyboard, story world part A: scenes 1, 3, 4, 5, 6, 7, 8.
// Every scene is a full-frame 1080x1920 key frame. Captions are added by Storyboard.tsx from
// storyboard.json; scene-specific text (stamps, signs, sound words) lives here.
// Honesty: no emu is shot or hurt anywhere; real people are not shown (the Minister is generic).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { palette } from "../../theme";
import { WheatField1932 } from "../../sets/WheatField1932";
import { MinistryOffice } from "../../sets/Interior1932";
import { Emu } from "../../rigs/guests/Emu";
import { EmuFlop } from "../../rigs/guests/EmuFlop";
import { Farmer, CrayonGun, InvoiceSheet } from "../../rigs/guests/Farmer";
import { GenericSoldier } from "../../rigs/guests/GenericSoldier";
import { Official } from "../../rigs/guests/Official";
import { Rabbit } from "../../rigs/guests/Rabbit";
import { ArmyTruck1932, LewisGun, TruckDrive } from "../../props/ArmyTruck1932";
import { Crate1932, MapTag } from "../../props/Case001Props";
import {
  DustPuff,
  Fence,
  FencePanel,
  FenceSign,
  FlattenedWheat,
  GrowMoreWheatPoster,
  Letterbox,
  Moth,
  Onomatopoeia,
  SackStack,
  SpeedLines,
} from "../../props/FarmProps";
import { Bunting, MinisterDesk, PartyHorn, Spotlight, TheatreCurtains } from "../../props/StageProps";
import { Stamp } from "../../text/Stamp";
import { Gutter, Layer, Lift, Panel } from "./sb";

// ---------------------------------------------------------------- 1. Hook
/** An emu nose to nose with a Lewis gun, chewing, staring at the viewer. */
export const S01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <WheatField1932
      frontWheat={300}
      rows={[
        {
          y: 1760,
          wheat: 150,
          content: <TruckDrive keys={[{ at: 0, x: 1180 }]} y={1760} scale={2.4} facing={1} dust={false} crew={1} gunReverse />,
        },
        {
          y: 1800,
          wheat: 260,
          content: (
            <Emu x={214} y={1800} scale={1.05} facing={1} action="chew" lookAt={{ x: -0.15, y: 0.2 + Math.sin(frame / 20) * 0.03 }} seed="standoff" lid={0.55} slowBlinks={[52]} />
          ),
        },
      ]}
    />
  );
};

// ---------------------------------------------------------------- 3. Ex-soldiers, wheat farms
/** The veteran farmer, medals on his overalls, hoe at "present arms"; the poster is about to slap him. */
export const S03Farmer: React.FC = () => (
  <Lift dy={240}>
    <WheatField1932
      frontWheat={150}
      tree={false}
      rows={[
        {
          y: 1830,
          wheat: 190,
          content: <Farmer x={300} y={1830} scale={1.45} pose="proud" seed="farmer-a" />,
        },
      ]}
      overlay={
        <>
          <MapTag x={50} y={520} at={-30} scale={0.82} rotate={-3} />
          <Layer>
            <SpeedLines x={930} y={880} len={190} count={5} gap={44} angle={198} width={7} />
            <GrowMoreWheatPoster x={790} y={880} w={290} rotate={-16} curl={0.6} />
          </Layer>
        </>
      }
    />
  </Lift>
);

// ---------------------------------------------------------------- 4. The help never came
/** Proud sacks behind; he peers into the empty letterbox; a moth flutters out. */
export const S04Letterbox: React.FC = () => (
  <Lift dy={240}>
    <WheatField1932
      frontWheat={150}
      tree={false}
      rows={[
        {
          y: 1500,
          wheat: 40,
          content: (
            <Layer>
              <SackStack x={180} y={1510} scale={0.95} rows={3} />
            </Layer>
          ),
        },
        {
          y: 1860,
          wheat: 170,
          content: (
            <>
              <Farmer x={340} y={1860} scale={1.3} pose="peer" seed="farmer-a" lookAt={{ x: 1, y: 0.4 }} />
              <Layer>
                <Letterbox x={890} y={1860} scale={1.2} />
              </Layer>
            </>
          ),
        },
      ]}
      overlay={
        <Layer>
          <Moth x={700} y={1090} scale={1.15} flap={0.3} trail="M 760 1262 C 700 1240 820 1200 770 1170 C 730 1150 690 1170 700 1130" />
        </Layer>
      }
    />
  </Lift>
);

// ---------------------------------------------------------------- 5. About 20,000 emus
const HORDE_RANKS = [
  { y: 975, s: 0.15, n: 26, ridge: "#D9A84A" },
  { y: 1090, s: 0.24, n: 16, ridge: "#DEAE4C" },
  { y: 1250, s: 0.36, n: 10, ridge: "#E3B54F" },
];

/** Rank after rank of deadpan emus over the rise; the farmer's tea ripples. */
const Horde: React.FC = () => (
  <>
    {HORDE_RANKS.map((r, ri) => {
      const crest = r.y - 250 * r.s;
      return (
        <React.Fragment key={ri}>
          {ri === 0 ? (
            <Layer>
              {[60, 260, 470, 690, 900, 1060].map((x, i) => (
                <DustPuff key={i} x={x} y={crest - 30 - (i % 2) * 16} r={40} color="#EBD6A6" opacity={0.75} />
              ))}
            </Layer>
          ) : null}
          {Array.from({ length: r.n }).map((_, i) => {
            const x = -30 + ((i + (ri % 2) * 0.5) * 1150) / r.n;
            return <Emu key={i} x={x} y={r.y + (i % 2) * 6} scale={r.s} facing={i % 3 === 0 ? -1 : 1} action="stand" lookAt={{ x: 0, y: 0.3 }} seed={`h${ri}-${i}`} rim={ri === 2} lid={0.55} />;
          })}
          <Layer>
            <path
              d={`M -20 ${crest} ${Array.from({ length: 8 })
                .map((_, k) => `Q ${-20 + (k + 0.5) * 140} ${crest - 14 + (k % 2) * 22} ${-20 + (k + 1) * 140} ${crest}`)
                .join(" ")} L 1120 ${r.y + 300} L -20 ${r.y + 300} Z`}
              fill={r.ridge}
              stroke="#B5832A"
              strokeWidth={4}
            />
          </Layer>
        </React.Fragment>
      );
    })}
  </>
);

export const S05Horde: React.FC = () => (
  <Lift dy={240}>
    <WheatField1932
      frontWheat={150}
      tree={false}
      rows={[
        { y: 1880, wheat: 0, content: <Horde /> },
        {
          y: 1900,
          wheat: 170,
          content: <Farmer x={250} y={1900} scale={1.35} pose="tea" seed="farmer-a" rattle={1} lookAt={{ x: 1, y: -0.5 }} />,
        },
      ]}
    />
  </Lift>
);

// ---------------------------------------------------------------- 6. Crops flattened, fences down
const RABBITS: { x: number; y: number; s: number; pose: "hop" | "wave" }[] = [
  { x: 900, y: 1196, s: 0.3, pose: "hop" },
  { x: 770, y: 1222, s: 0.34, pose: "hop" },
  { x: 640, y: 1262, s: 0.4, pose: "hop" },
  { x: 540, y: 1310, s: 0.46, pose: "hop" },
  { x: 440, y: 1362, s: 0.52, pose: "hop" },
  { x: 320, y: 1420, s: 0.6, pose: "wave" },
];

/** Emus rolling on the crop like dogs on a lawn; the fence lies flat; the rabbits conga through. */
export const S06Fence: React.FC = () => (
  <Lift dy={240}>
    <WheatField1932
      frontWheat={140}
      tree={false}
      rows={[
        {
          y: 1240,
          wheat: 30,
          content: (
            <>
              <Layer>
                <Fence x0={-60} x1={1140} y={1240} postH={190} spacing={140} skip={[440, 770]} />
              </Layer>
              <Emu x={860} y={1242} scale={0.5} facing={-1} action="stand" lookAt={{ x: -0.2, y: 0.2 }} seed="leaner" lid={0.55} style={{ rotate: "-12deg", transformOrigin: "50% 100%" }} />
              <Layer>
                <FenceSign x={300} y={1100} text="RABBIT FENCE" size={34} rotate={-5} />
              </Layer>
            </>
          ),
        },
        {
          y: 1900,
          wheat: 0,
          content: (
            <>
              <Layer>
                <FencePanel x={445} y={1240} w={320} h={190} fall={1} />
                <FlattenedWheat cx={250} cy={1520} rx={230} ry={60} />
                <FlattenedWheat cx={790} cy={1430} rx={240} ry={64} />
              </Layer>
              <EmuFlop x={720} y={1440} scale={0.62} seed="flop-a" />
              {RABBITS.map((r, i) => (
                <Rabbit key={i} x={r.x} y={r.y} scale={r.s} facing={-1} pose={r.pose} seed={`rb${i}`} />
              ))}
              <EmuFlop x={180} y={1540} scale={0.5} seed="flop-b" />
            </>
          ),
        },
      ]}
    />
  </Lift>
);

// ---------------------------------------------------------------- 7. Rifles useless -> machine guns
const BURST_C = { x: 700, y: 1010 };

/** 7a: one rifle shot and the flock bursts like a firework (every bird runs off unharmed). */
const S07aFirework: React.FC = () => {
  const n = 16;
  return (
    <WheatField1932
      frontWheat={0}
      tree={false}
      rows={[
        {
          y: 1330,
          wheat: 60,
          content: (
            <>
              <Layer>
                {/* firework streamers from the burst point */}
                {Array.from({ length: n }).map((_, i) => {
                  const a = (i / n) * Math.PI * 2 + 0.2;
                  const r1 = 300 + (i % 3) * 30;
                  const ex = BURST_C.x + Math.cos(a) * r1;
                  const ey = BURST_C.y + Math.sin(a) * r1 * 0.55;
                  const cx = BURST_C.x + Math.cos(a) * r1 * 0.5;
                  const cy = BURST_C.y + Math.sin(a) * r1 * 0.3 - 60;
                  return <path key={i} d={`M ${BURST_C.x} ${BURST_C.y} Q ${cx} ${cy} ${ex} ${ey}`} fill="none" stroke={i % 2 ? palette.stamp : palette.lampDeep} strokeWidth={6} strokeDasharray="2 18" strokeLinecap="round" />;
                })}
                {Array.from({ length: 10 }).map((_, i) => {
                  const a = (i / 10) * Math.PI * 2;
                  return <path key={i} d={`M ${BURST_C.x + Math.cos(a) * 40} ${BURST_C.y + Math.sin(a) * 30} L ${BURST_C.x + Math.cos(a) * 100} ${BURST_C.y + Math.sin(a) * 70}`} stroke={palette.ink} strokeWidth={8} strokeLinecap="round" />;
                })}
              </Layer>
              {Array.from({ length: n }).map((_, i) => {
                const a = (i / n) * Math.PI * 2 + 0.2;
                const r1 = 300 + (i % 3) * 30;
                const ex = BURST_C.x + Math.cos(a) * r1;
                const ey = BURST_C.y + Math.sin(a) * r1 * 0.55;
                const s = 0.13 + (Math.sin(a) + 1) * 0.05;
                return <Emu key={i} x={ex} y={ey + 70 * s * 6} scale={s} facing={Math.cos(a) >= 0 ? 1 : -1} action="scatter" seed={`fw${i}`} rim={false} />;
              })}
            </>
          ),
        },
        {
          y: 1520,
          wheat: 120,
          content: (
            <>
              <Farmer x={200} y={1520} scale={0.95} pose="aim" seed="farmer-a" />
              <Layer>
                <Onomatopoeia x={640} y={980} text="BANG" size={64} rotate={-10} />
              </Layer>
            </>
          ),
        },
      ]}
    />
  );
};

/** 7b: farmers in their best suits, a crayon drawing of a machine gun, and the Minister's stamp. */
const S07bMinister: React.FC = () => (
  <AbsoluteFill>
    <MinistryOffice floorY={1500} />
    <Official x={690} y={1500} scale={1.0} facing={-1} pose="stamp" mouth="smile" lid={0.3} lookAt={{ x: 1, y: 0.3 }} />
    <Layer>
      <MinisterDesk x={470} y={1210} w={620} plate="MINISTER" />
    </Layer>
    <Farmer x={150} y={1560} scale={0.92} pose="holdPaper" outfit="suit" seed="farmer-a" paperContent={<CrayonGun />} lookAt={{ x: 1, y: 0 }} />
    <Farmer x={-40} y={1580} scale={0.86} pose="worried" outfit="suit" seed="farmer-b" eyes="open" mouth="grin" brows="proud" lookAt={{ x: 1, y: 0 }} />
    <Stamp variant="approved" at={0} x={455} y={1228} rotate={-10} size={0.42} />
  </AbsoluteFill>
);

export const S07Minister: React.FC = () => (
  <AbsoluteFill>
    <Gutter />
    <Panel rect={{ x: 50, y: 272, w: 890, h: 520 }} focus={[560, 1080]} zoom={0.82} tilt={-0.6}>
      <S07aFirework />
    </Panel>
    <Panel rect={{ x: 70, y: 826, w: 890, h: 500 }} focus={[470, 1150]} zoom={0.86} tilt={0.5}>
      <S07bMinister />
    </Panel>
  </AbsoluteFill>
);

// ---------------------------------------------------------------- 8. The grand reveal
/** Curtains, spotlight, bunting... three soldiers, two guns, one truck. The invoice lands on the farmer. */
export const S08Reveal: React.FC = () => (
  <Lift dy={120}>
    <WheatField1932
      frontWheat={0}
      tree={false}
      rows={[
        {
          y: 1180,
          wheat: 30,
          content: (
            <>
              <Layer>
                <Spotlight x={680} y={420} w={720} h={900} opacity={0.4} />
              </Layer>
              <ArmyTruck1932 x={720} y={1182} scale={0.78} crew={0} rim={false} />
            </>
          ),
        },
        {
          y: 1900,
          wheat: 0,
          content: (
            <>
              <GenericSoldier x={570} y={1380} scale={0.8} pose="salute" seed="s1" />
              <GenericSoldier x={705} y={1380} scale={0.8} pose="stand" seed="s2" />
              <GenericSoldier x={840} y={1380} scale={0.8} pose="stand" seed="s3" />
              <Layer>
                <PartyHorn x={729} y={1110} scale={0.8} droop={1} />
                <g transform="translate(640 1420) rotate(-3)">
                  <LewisGun x={0} y={0} scale={0.55} />
                </g>
                <g transform="translate(820 1426) rotate(3)">
                  <LewisGun x={0} y={0} scale={0.55} />
                </g>
              </Layer>
              <Crate1932 x={900} y={1440} scale={0.34} rounds={10000} at={-30} />
              <Farmer x={190} y={1760} scale={0.98} pose="holdPaper" seed="farmer-a" paperContent={<InvoiceSheet />} eyes="wide" brows="worried" mouth="o" lookAt={{ x: 0.7, y: 0.8 }} />
            </>
          ),
        },
      ]}
      overlay={
        <Layer>
          <TheatreCurtains open={1} top={370} />
          <Bunting x0={140} x1={940} y={550} sag={30} />
        </Layer>
      }
    />
  </Lift>
);
