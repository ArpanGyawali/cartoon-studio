// Case #001 v2 storyboard, story world part B: scenes 10, 11, 12, 13, 15, 16.
// Honesty: every shot misses, scatters or jams; no emu is shown being shot or hurt. The Parliament
// official is generic (no real MP depicted). Reported claims carry the REPORTED stamp (11, 12).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { colors, palette } from "../../theme";
import { WheatField1932 } from "../../sets/WheatField1932";
import { ParliamentChamber } from "../../sets/Interior1932";
import { Emu, type EmuAction } from "../../rigs/guests/Emu";
import { GenericSoldier } from "../../rigs/guests/GenericSoldier";
import { Official } from "../../rigs/guests/Official";
import { LewisGun, TruckDrive } from "../../props/ArmyTruck1932";
import { CalendarTile } from "../../props/Case001Props";
import { DustPuff, Onomatopoeia, SmokePuff, SpeedLines } from "../../props/FarmProps";
import { Bush, Lectern } from "../../props/StageProps";
import { Stamp } from "../../text/Stamp";
import { EmuField } from "../E001/StoryWorld";
import { Gutter, Huh, Layer, Lift, Panel, Sweat, Zoom } from "./sb";

// ---------------------------------------------------------------- 10. Day one: they split up
type Runner = { x: number; y: number; s: number; f: 1 | -1; dir: number };
const RUNNERS: Runner[] = [
  // far groups, heading for the hills
  { x: 170, y: 1000, s: 0.17, f: -1, dir: 200 },
  { x: 250, y: 1010, s: 0.17, f: -1, dir: 200 },
  { x: 860, y: 990, s: 0.17, f: 1, dir: -20 },
  { x: 940, y: 1004, s: 0.17, f: 1, dir: -20 },
  { x: 560, y: 960, s: 0.14, f: 1, dir: -90 },
  // near groups, heading out of frame
  { x: 60, y: 1180, s: 0.3, f: -1, dir: 180 },
  { x: 1010, y: 1190, s: 0.3, f: 1, dir: 0 },
  { x: 150, y: 1440, s: 0.42, f: -1, dir: 160 },
  { x: 900, y: 1450, s: 0.42, f: 1, dir: 20 },
  { x: 1000, y: 1470, s: 0.4, f: 1, dir: 20 },
];

/** The soldiers line up with ceremony... the emus split every which way; two soldiers end up aiming at each other. */
export const S10DayOne: React.FC = () => {
  const row = (y0: number, y1: number) =>
    RUNNERS.filter((r) => r.y >= y0 && r.y < y1).map((r, i) => (
      <React.Fragment key={`${y0}-${i}`}>
        <Layer>
          <SpeedLines x={r.x - r.f * 120 * r.s * 2} y={r.y - 300 * r.s} len={Math.min(200, 260 * r.s * 2)} count={3} gap={60 * r.s} angle={r.f === 1 ? 0 : 180} width={Math.max(3, 10 * r.s)} />
          <DustPuff x={r.x - r.f * 120 * r.s} y={r.y - 10} r={70 * r.s} />
        </Layer>
        <Emu x={r.x} y={r.y} scale={r.s} facing={r.f} action="run" seed={`d1-${y0}-${i}`} rim={r.s > 0.25} />
      </React.Fragment>
    ));
  return (
    <Lift dy={200}>
    <Zoom k={1.12} x={540} y={1150}>
    <WheatField1932
      frontWheat={130}
      tree={false}
      rows={[
        { y: 1060, wheat: 26, content: <>{row(0, 1060)}</> },
        { y: 1200, wheat: 30, content: <>{row(1060, 1300)}</> },
        {
          y: 1120,
          wheat: 20,
          content: (
            <>
              <GenericSoldier x={170} y={1120} scale={0.55} pose="shrug" facing={-1} seed="s3" />
              <Layer>
                <Huh x={170} y={850} s={0.8} rotate={12} />
              </Layer>
            </>
          ),
        },
        {
          y: 1360,
          wheat: 30,
          content: (
            <>
              <GenericSoldier x={290} y={1360} scale={0.98} pose="aim" seed="s1" />
              <GenericSoldier x={800} y={1360} scale={0.98} pose="aim" facing={-1} seed="s2" />
              <Layer>
                <Sweat x={262} y={968} s={1.3} />
                <Sweat x={830} y={968} s={1.3} />
              </Layer>
            </>
          ),
        },
        { y: 1480, wheat: 40, content: <>{row(1300, 1500)}</> },
      ]}
    />
    </Zoom>
    </Lift>
  );
};

// ---------------------------------------------------------------- 11. The dam ambush
const DAM = { cx: 430, cy: 1150, rx: 380, ry: 110 };

/** About a thousand emus come to drink. Soldiers in a bush, twigs on their hats. The gun jams. */
export const S11Dam: React.FC = () => {
  const drinkers: { x: number; y: number; s: number; f: 1 | -1; a: EmuAction }[] = [];
  // the far bank: a crowd (implies the thousand)
  for (let i = 0; i < 26; i++) drinkers.push({ x: 40 + i * 34 + (i % 2) * 10, y: 1012 + (i % 3) * 8, s: 0.1, f: i % 4 === 0 ? -1 : 1, a: "look" });
  for (let i = 0; i < 16; i++) drinkers.push({ x: 50 + i * 52, y: 1050 + (i % 2) * 10, s: 0.14, f: i % 3 === 0 ? -1 : 1, a: "look" });
  // the near bank: bigger, every head turned to the bush
  [70, 190, 310].forEach((x, i) => drinkers.push({ x, y: 1300 + (i % 2) * 20, s: 0.34, f: 1, a: "look" }));
  return (
    <Lift dy={200} bg="#D9A86A">
      <Zoom k={1.18} x={560} y={1100}>
      <WheatField1932 frontWheat={0} rows={[]} tree={false} />
      <Layer>
        {/* dry red-earth paddock around the dam */}
        <rect x={-20} y={940} width={1120} height={1000} fill="#D9A86A" />
        <path d="M -20 940 Q 540 910 1100 940" fill="#C99A5E" />
        <ellipse cx={DAM.cx} cy={DAM.cy + 18} rx={DAM.rx + 40} ry={DAM.ry + 30} fill="#B9864E" />
        <ellipse cx={DAM.cx} cy={DAM.cy} rx={DAM.rx} ry={DAM.ry} fill="#7FB7C9" stroke={palette.ink} strokeWidth={5} />
        <path d={`M ${DAM.cx - 200} ${DAM.cy - 20} q 40 -14 80 0 M ${DAM.cx + 60} ${DAM.cy + 30} q 40 -14 80 0`} fill="none" stroke="#B9DDE6" strokeWidth={6} strokeLinecap="round" />
      </Layer>
      {drinkers.map((d, i) => (
        <Emu key={i} x={d.x} y={d.y} scale={d.s} facing={d.f} action={d.a} lookAt={{ x: d.f === 1 ? 1 : -1, y: 0 }} seed={`dam${i}`} rim={d.s > 0.2} lid={0.5} />
      ))}
      <Layer>
        {/* the gun barrel poking out of the bush, a sad puff, CLUNK */}
        <g transform="translate(660 1262) scale(-0.9 0.9) rotate(10)">
          <LewisGun x={0} y={0} scale={1} />
        </g>
        <SmokePuff x={470} y={1250} scale={0.75} />
        <Bush x={860} y={1470} w={480} h={410} front />
        {/* three slouch hats with twigs, eyes peeking under the brims */}
        {[690, 795, 900].map((x, i) => (
          <g key={i} transform={`translate(${x} ${1090 + (i % 2) * 18}) rotate(${(i - 1) * 6})`}>
            <path d="M -8 -40 L -30 -110 M -20 -86 L -44 -96 M -14 -66 L 4 -84" stroke="#5E4A2E" strokeWidth={7} strokeLinecap="round" />
            <circle cx={-44} cy={-96} r={9} fill="#7FA34A" stroke={palette.ink} strokeWidth={3} />
            <circle cx={4} cy={-86} r={8} fill="#7FA34A" stroke={palette.ink} strokeWidth={3} />
            <path d="M -36 -10 C -38 -50 -10 -58 4 -58 C 24 -58 42 -46 40 -10 Z" fill="#7C6B4A" stroke={palette.ink} strokeWidth={4} />
            <rect x={-38} y={-22} width={80} height={12} fill="#4F4430" stroke={palette.ink} strokeWidth={3} />
            <ellipse cx={2} cy={-8} rx={70} ry={11} fill="#7C6B4A" stroke={palette.ink} strokeWidth={4} />
            <ellipse cx={-14} cy={12} rx={9} ry={11} fill={colors.paper} stroke={palette.ink} strokeWidth={3} />
            <ellipse cx={14} cy={12} rx={9} ry={11} fill={colors.paper} stroke={palette.ink} strokeWidth={3} />
            <circle cx={-18} cy={14} r={4.5} fill={palette.ink} />
            <circle cx={10} cy={14} r={4.5} fill={palette.ink} />
          </g>
        ))}
        <Onomatopoeia x={500} y={890} text="CLUNK" size={70} rotate={-8} fill={colors.paper} />
      </Layer>
      <Stamp variant="reported" at={0} x={800} y={1450} rotate={8} size={0.5} />
      </Zoom>
    </Lift>
  );
};

// ---------------------------------------------------------------- 12. The truck chase
/** The truck bounces, the gunner bounces higher; an emu jogs past and overtakes without looking. */
export const S12Chase: React.FC = () => {
  const keys = [
    { at: 0, x: 230 },
    { at: 50, x: 570 },
  ];
  return (
    <AbsoluteFill>
      <Lift dy={200}>
        <WheatField1932
          frontWheat={140}
          tree={false}
          rows={[
            {
              y: 1450,
              wheat: 26,
              content: <TruckDrive keys={keys} y={1450} scale={1.0} facing={1} crew={0} rough={2.4} dust={false} />,
              over: (
                <>
                  <TruckDrive keys={keys} y={1450} scale={1.0} facing={1} layer="dust" />
                  <GenericSoldier x={300} y={1120} scale={0.8} pose="shrug" seed="gunner" style={{ rotate: "-14deg", transformOrigin: "50% 100%" }} />
                  <Layer>
                    {/* bounce marks under the gunner and the wheels */}
                    <path d="M 246 1140 Q 266 1170 246 1200 M 370 1134 Q 390 1164 370 1194" fill="none" stroke={palette.ink} strokeWidth={7} strokeLinecap="round" />
                    <path d="M 40 1470 l 24 -34 M 760 1470 l -24 -34" stroke={palette.ink} strokeWidth={7} strokeLinecap="round" />
                    <SpeedLines x={720} y={1250} len={200} count={4} gap={38} angle={0} width={8} />
                  </Layer>
                  <Emu x={790} y={1456} scale={0.68} facing={1} action="run" lookAt={{ x: 1, y: 0 }} seed="overtaker" lid={0.55} />
                </>
              ),
            },
          ]}
        />
      </Lift>
      <Stamp variant="reported" at={0} x={270} y={1300} rotate={-7} size={0.55} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 13. Withdrawn. Back. Withdrawn.
const P13 = [
  { y: 268, top: "NOV", big: "8", truck: [{ at: 0, x: 560 }, { at: 40, x: -240 }], face: -1 as const, stamp: true },
  { y: 628, top: "NOV", big: "13", truck: [{ at: 0, x: 300 }, { at: 40, x: 760 }], face: -1 as const, stamp: false },
  { y: 988, top: "DEC", big: "10", truck: [{ at: 0, x: 560 }, { at: 40, x: -240 }], face: -1 as const, stamp: true },
];

/** One strip of the triptych: three deadpan emus watch the truck come and go. */
const TruckStrip: React.FC<{ truck: { at: number; x: number }[]; face: 1 | -1 }> = ({ truck, face }) => (
  <WheatField1932
    frontWheat={0}
    tree={false}
    rows={[
      {
        y: 1150,
        wheat: 30,
        content: (
          <>
            {[
              [230, 1],
              [400, 1],
              [880, -1],
            ].map(([x, f], i) => (
              <Emu key={i} x={x} y={1150} scale={0.32} facing={f as 1 | -1} action="look" lookAt={{ x: 0.8, y: 0.2 }} seed={`strip${i}`} lid={0.55} />
            ))}
          </>
        ),
      },
      {
        y: 1262,
        wheat: 30,
        content: <TruckDrive keys={truck} y={1262} scale={0.62} facing={face} crew={2} dust={false} />,
        over: <TruckDrive keys={truck} y={1262} scale={0.62} facing={face} layer="dust" />,
      },
    ]}
  />
);

/** A triptych: the truck leaves (WITHDRAWN), reverses back in sheepishly, leaves again (WITHDRAWN). */
export const S13Withdrawn: React.FC = () => (
  <AbsoluteFill>
    <Gutter />
    {P13.map((p, i) => (
      <React.Fragment key={i}>
        <Panel rect={{ x: 50, y: p.y, w: 890, h: 330 }} focus={[540, 1085]} zoom={0.78} tilt={i === 1 ? 0.6 : -0.4}>
          <TruckStrip truck={p.truck} face={p.face} />
        </Panel>
        <CalendarTile x={74} y={p.y + 22} scale={0.55} pages={[{ at: 0, top: p.top, big: p.big }]} />
        {p.stamp ? <Stamp variant="withdrawn" at={0} x={640} y={p.y + 86} rotate={i === 0 ? -7 : 6} size={0.55} /> : null}
        {i === 1 ? (
          <Layer>
            {/* reversing: sheepish back-up lines */}
            <path d={`M 610 ${p.y + 200} l 30 -20 M 610 ${p.y + 230} l 40 0 M 610 ${p.y + 260} l 30 20`} stroke={palette.ink} strokeWidth={7} strokeLinecap="round" />
            <Sweat x={470} y={p.y + 150} s={1.2} />
          </Layer>
        ) : null}
      </React.Fragment>
    ))}
  </AbsoluteFill>
);

// ---------------------------------------------------------------- 15. Parliament
/** "Was it an expensive failure?" A tiny official at a huge lectern: "No." Emus stroll past the window. */
export const S15Parliament: React.FC = () => (
  <AbsoluteFill>
    <ParliamentChamber
      floorY={1520}
      view={
        <>
          <Emu x={330} y={1010} scale={0.36} facing={1} action="walk" seed="win1" rim={false} />
          <Emu x={470} y={1018} scale={0.36} facing={1} action="walk" seed="win2" rim={false} />
          <Emu x={690} y={1006} scale={0.36} facing={1} action="look" lookAt={{ x: -1, y: 0.2 }} seed="win3" rim={false} lid={0.55} />
        </>
      }
    />
    <Official x={520} y={1214} scale={0.56} pose="lectern" mouth="no" lid={0.45} lookAt={{ x: 0.2, y: 0 }} />
    <Layer>
      <Lectern x={540} y={1530} scale={1.16} plate="GOVERNMENT" micX={110} />
    </Layer>
  </AbsoluteFill>
);

// ---------------------------------------------------------------- 16. Punchline: the pop-back
/** Silent hold: the truck is gone (tracks, settling dust); every emu has popped back up in its spot. */
export const S16PopBack: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ transformOrigin: "540px 1300px", scale: "1.18" }}>
      <EmuField popAt={-80} chewer="e7" chewerBlinks={[frame - 2]} />
      <Layer>
        {/* the truck's dust trail, thinning out past the right edge */}
        <DustPuff x={1050} y={1270} r={52} opacity={0.8} />
        <DustPuff x={960} y={1300} r={32} opacity={0.55} />
        <DustPuff x={890} y={1316} r={20} opacity={0.35} />
      </Layer>
    </AbsoluteFill>
  );
};
