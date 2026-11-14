// Case #001 v2 reel, story world part B: scenes 10, 11, 12, 13 (three full-frame beats), 15, 16.
// Honesty: every shot misses, scatters or jams; no emu is shot or hurt. The official is generic.
import React from "react";
import { AbsoluteFill, Easing, random, useCurrentFrame } from "remotion";
import { colors, palette } from "../../../theme";
import { WheatField1932 } from "../../../sets/WheatField1932";
import { ParliamentChamber } from "../../../sets/Interior1932";
import { Emu, type EmuAction } from "../../../rigs/guests/Emu";
import { GenericSoldier } from "../../../rigs/guests/GenericSoldier";
import { Official } from "../../../rigs/guests/Official";
import { ArmyTruck1932, LewisGun, TruckDrive, type DriveKey } from "../../../props/ArmyTruck1932";
import { CalendarTile } from "../../../props/Case001Props";
import { DustPuff, Onomatopoeia, SmokePuff, SpeedLines, TyreTracks } from "../../../props/FarmProps";
import { Bush, Lectern } from "../../../props/StageProps";
import { Stamp } from "../../../text/Stamp";
import { impactSquash } from "../../../lib/springs";
import { Huh, Layer, Lift, Sweat, Zoom } from "../sb";
import { G, M } from "./timing";
import { ip, lin, sp } from "./anim";

// ---------------------------------------------------------------- 10. Day one: they split up
type Runner = { x: number; y: number; s: number; f: 1 | -1 };
const RUNNERS: Runner[] = [
  { x: 120, y: 1010, s: 0.17, f: -1 },
  { x: 230, y: 1020, s: 0.17, f: -1 },
  { x: 880, y: 1000, s: 0.17, f: 1 },
  { x: 980, y: 1014, s: 0.17, f: 1 },
  { x: 560, y: 960, s: 0.14, f: 1 },
  { x: -60, y: 1200, s: 0.3, f: -1 },
  { x: 1150, y: 1210, s: 0.3, f: 1 },
  { x: 60, y: 1460, s: 0.42, f: -1 },
  { x: 1060, y: 1470, s: 0.42, f: 1 },
  { x: 1200, y: 1490, s: 0.4, f: 1 },
];
export const R10DayOne: React.FC = () => {
  const f = useCurrentFrame();
  const o = M.s10;
  const sp0 = G.split - o;
  const t = ip(f, sp0, sp0 + 18, 0, 1, Easing.out(Easing.quad));
  const beyond = Math.max(0, f - sp0 - 18) * 7;
  const sheep = G.sheepish - o;
  const realise = G.swivel - o;
  const runner = (r: Runner, i: number) => {
    const cx = 450 + (i % 5) * 45;
    const cy = 1300 + (i % 3) * 14;
    const x = cx + (r.x - cx) * t + r.f * beyond;
    const y = cy + (r.y - cy) * t;
    const s = 0.3 + (r.s - 0.3) * t;
    return (
      <React.Fragment key={i}>
        {t > 0.05 ? (
          <Layer>
            <SpeedLines x={x - r.f * 90 * s * 2} y={y - 300 * s} len={Math.min(180, 220 * s * 2)} count={3} gap={60 * s} angle={r.f === 1 ? 0 : 180} width={Math.max(3, 10 * s)} />
            <DustPuff x={x - r.f * 120 * s} y={y - 10} r={70 * s} />
          </Layer>
        ) : null}
        <Emu x={x} y={y} scale={s} facing={t > 0 ? r.f : i % 2 ? 1 : -1} action={t > 0 ? "run" : "peck"} seed={`d1-${i}`} rim={s > 0.25} />
      </React.Fragment>
    );
  };
  const aimKeys = [
    { at: 0, value: "stand" as const },
    { at: G.ceremony - o + 4, value: "salute" as const },
    { at: G.ceremony - o + 16, value: "aim" as const },
    { at: sheep, value: "stand" as const },
  ];
  return (
    <Lift dy={200}>
      <Zoom k={1.12} x={540} y={1150}>
        <WheatField1932
          frontWheat={130}
          tree={false}
          rows={[
            { y: 1060, wheat: 20, content: <>{RUNNERS.map((r, i) => (r.y < 1060 ? runner(r, i) : null))}</> },
            {
              y: 1120,
              wheat: 20,
              content: (
                <>
                  <GenericSoldier x={170} y={1120} scale={0.55} pose="shrug" facing={f > sp0 && Math.floor((f - sp0) / 6) % 2 ? 1 : -1} seed="s3" />
                  <Layer>{f > sp0 + 6 ? <Huh x={170} y={850} s={0.8} rotate={12} /> : null}</Layer>
                </>
              ),
            },
            { y: 1250, wheat: 24, content: <>{RUNNERS.map((r, i) => (r.y >= 1060 && r.y < 1300 ? runner(r, i) : null))}</> },
            {
              y: 1360,
              wheat: 30,
              content: (
                <>
                  <GenericSoldier x={290} y={1360} scale={0.98} poseKeys={aimKeys} seed="s1" />
                  <GenericSoldier x={800} y={1360} scale={0.98} poseKeys={aimKeys} facing={-1} seed="s2" />
                  <Layer>
                    {f > realise ? <Sweat x={262} y={968 - lin(f, realise, realise + 20, 0, 14)} s={1.3} /> : null}
                    {f > realise + 4 ? <Sweat x={830} y={968 - lin(f, realise + 4, realise + 24, 0, 14)} s={1.3} /> : null}
                    {f > realise && f < sheep ? <path d="M 528 990 l 22 -14 M 532 1010 l 26 0 M 528 1030 l 22 14" stroke={palette.ink} strokeWidth={6} strokeLinecap="round" /> : null}
                  </Layer>
                </>
              ),
            },
            { y: 1480, wheat: 40, content: <>{RUNNERS.map((r, i) => (r.y >= 1300 ? runner(r, i) : null))}</> },
          ]}
        />
      </Zoom>
    </Lift>
  );
};

// ---------------------------------------------------------------- 11. The dam ambush
const DAM = { cx: 430, cy: 1150, rx: 380, ry: 110 };
type Drinker = { x: number; y: number; s: number; f: 1 | -1 };
const CROWD: Drinker[] = [
  ...Array.from({ length: 26 }, (_, i) => ({ x: 40 + i * 34 + (i % 2) * 10, y: 1012 + (i % 3) * 8, s: 0.1, f: (i % 4 === 0 ? -1 : 1) as 1 | -1 })),
  ...Array.from({ length: 16 }, (_, i) => ({ x: 50 + i * 52, y: 1050 + (i % 2) * 10, s: 0.14, f: (i % 3 === 0 ? -1 : 1) as 1 | -1 })),
];
const FRONT: Drinker[] = [70, 190, 310].map((x, i) => ({ x, y: 1300 + (i % 2) * 20, s: 0.34, f: 1 }));
export const R11Dam: React.FC = () => {
  const f = useCurrentFrame();
  const o = M.s11;
  const looked = f >= G.lookUp - o;
  const strolling = f >= G.stroll - o;
  const gunIn = ip(f, G.gunOut - o, G.gunOut - o + 10, 120, 0, Easing.out(Easing.back(1.4)));
  const jammed = f >= G.clunk - o;
  const droop = jammed ? ip(f, G.clunk - o, G.clunk - o + 12, 0, 22, Easing.out(Easing.back(2))) : 0;
  const flash = (f >= G.rata - o && f < G.rata - o + 3) || (f >= G.rata - o + 4 && f < G.rata - o + 7);
  const drinkerAction = (): EmuAction => (strolling ? "walk" : looked ? "look" : "peck");
  return (
    <Lift dy={200} bg="#D9A86A">
      <Zoom k={1.18} x={560} y={1100}>
        <WheatField1932 frontWheat={0} rows={[]} tree={false} />
        <Layer>
          <rect x={-20} y={940} width={1120} height={1000} fill="#D9A86A" />
          <path d="M -20 940 Q 540 910 1100 940" fill="#C99A5E" />
          <ellipse cx={DAM.cx} cy={DAM.cy + 18} rx={DAM.rx + 40} ry={DAM.ry + 30} fill="#B9864E" />
          <ellipse cx={DAM.cx} cy={DAM.cy} rx={DAM.rx} ry={DAM.ry} fill="#7FB7C9" stroke={palette.ink} strokeWidth={5} />
          <path d={`M ${DAM.cx - 200} ${DAM.cy - 20} q 40 -14 80 0 M ${DAM.cx + 60} ${DAM.cy + 30} q 40 -14 80 0`} fill="none" stroke="#B9DDE6" strokeWidth={6} strokeLinecap="round" />
        </Layer>
        {CROWD.map((d, i) => (
          <Emu key={i} x={d.x - (strolling ? (f - (G.stroll - o)) * 3 : 0)} y={d.y} scale={d.s} facing={strolling ? -1 : d.f} action={drinkerAction()} lookAt={{ x: 1, y: 0 }} seed={`dam${i}`} rim={false} lid={0.5} />
        ))}
        {FRONT.map((d, i) => {
          const walkIn = ip(f, i * 6, i * 6 + 46, -420, 0, Easing.out(Easing.quad));
          const away = strolling ? -(f - (G.stroll - o) - i * 3) * 9 : 0;
          const moving = f < i * 6 + 44 || strolling;
          return <Emu key={i} x={d.x + walkIn + Math.min(0, away)} y={d.y} scale={d.s} facing={strolling && away < 0 ? -1 : 1} action={moving ? "walk" : looked ? "look" : "peck"} lookAt={{ x: 1, y: -0.1 }} seed={`damf${i}`} rim lid={0.5} />;
        })}
        <Layer>
          <g transform={`translate(${660 + gunIn} 1262) scale(-0.9 0.9) rotate(${10 - droop})`}>
            <LewisGun x={0} y={0} scale={1} />
          </g>
          {flash ? <path transform="translate(500 1240)" d="M 0 -40 L 10 -10 L 44 0 L 10 10 L 0 40 L -10 10 L -44 0 L -10 -10 Z" fill={colors.lamp} stroke={palette.ink} strokeWidth={4} /> : null}
          {jammed ? (
            <g opacity={lin(f, G.clunk - o + 30, G.clunk - o + 50, 1, 0)}>
              <SmokePuff x={470 - lin(f, G.clunk - o, G.clunk - o + 40, 0, 20)} y={1250 - lin(f, G.clunk - o, G.clunk - o + 40, 0, 60)} scale={0.5 + 0.35 * sp(f, G.clunk - o)} />
            </g>
          ) : null}
          <Bush x={860} y={1470} w={480} h={410} front />
          {[690, 795, 900].map((x, i) => (
            <g key={i} transform={`translate(${x} ${1090 + (i % 2) * 18 + (jammed ? 0 : Math.sin(f / 9 + i) * 3)}) rotate(${(i - 1) * 6})`}>
              <path d="M -8 -40 L -30 -110 M -20 -86 L -44 -96 M -14 -66 L 4 -84" stroke="#5E4A2E" strokeWidth={7} strokeLinecap="round" />
              <circle cx={-44} cy={-96} r={9} fill="#7FA34A" stroke={palette.ink} strokeWidth={3} />
              <circle cx={4} cy={-86} r={8} fill="#7FA34A" stroke={palette.ink} strokeWidth={3} />
              <path d="M -36 -10 C -38 -50 -10 -58 4 -58 C 24 -58 42 -46 40 -10 Z" fill="#7C6B4A" stroke={palette.ink} strokeWidth={4} />
              <rect x={-38} y={-22} width={80} height={12} fill="#4F4430" stroke={palette.ink} strokeWidth={3} />
              <ellipse cx={2} cy={-8} rx={70} ry={11} fill="#7C6B4A" stroke={palette.ink} strokeWidth={4} />
              <ellipse cx={-14} cy={12} rx={9} ry={11} fill={colors.paper} stroke={palette.ink} strokeWidth={3} />
              <ellipse cx={14} cy={12} rx={9} ry={11} fill={colors.paper} stroke={palette.ink} strokeWidth={3} />
              <circle cx={(jammed ? -20 : -14) + (looked ? -2 : 0)} cy={jammed ? 18 : 14} r={4.5} fill={palette.ink} />
              <circle cx={(jammed ? 8 : 14) + (looked ? -2 : 0)} cy={jammed ? 18 : 14} r={4.5} fill={palette.ink} />
            </g>
          ))}
          {f >= G.rata - o && f < G.clunk - o ? <Onomatopoeia x={430} y={1080} text="RAT-A-" size={50} rotate={-6} badge={false} /> : null}
          {jammed ? (
            <g transform={`translate(500 890) scale(${sp(f, G.clunk - o)})`}>
              <Onomatopoeia x={0} y={0} text="CLUNK" size={74} rotate={-8} fill={colors.paper} />
            </g>
          ) : null}
        </Layer>
        <Stamp variant="reported" at={G.reported11 - o} x={800} y={1450} rotate={8} size={0.5} />
      </Zoom>
    </Lift>
  );
};

// ---------------------------------------------------------------- 12. The truck chase
const TRUCK_X = 430;
const TRUCK_Y = 1450;
export const R12Chase: React.FC = () => {
  const f = useCurrentFrame();
  const o = M.s12;
  const c0 = G.chaseStart - o;
  const moving = f >= c0;
  const dist = moving ? Math.max(0, (f - c0) * 24 - 144) : 0;
  const pan = -(dist % 260); // wraps seamlessly: fence posts repeat every 130 px on the 0.5x plane
  const wheel = (dist / 54) * (180 / Math.PI);
  const bounce = moving ? Math.abs(Math.sin(f / 3.2)) * -12 : 0;
  const pitch = moving ? Math.sin(f / 4) * 2.5 : 0;
  // the gunner's bounce: 16-frame hops, launched by the truck, landing late with a squash
  const P = 16;
  const ph = moving ? ((f - c0) % P) / P : 0;
  const air = moving ? Math.sin(ph * Math.PI) * 190 : 0;
  const landF = moving ? (f - c0) % P : 99;
  const sq = moving && landF < 4 ? 1 - 0.25 * (1 - landF / 4) : moving ? 1 + 0.12 * Math.sin(ph * Math.PI) : 1;
  // the emu: catches up, runs alongside, glances at camera, overtakes without looking back
  const g0 = G.glance - o;
  const ot = G.overtake - o;
  const emuX = !moving ? -400 : f < g0 - 6 ? ip(f, c0 + 6, g0 - 6, -300, TRUCK_X + 40) : f < ot ? TRUCK_X + 40 + Math.sin(f / 5) * 10 : TRUCK_X + 40 + (f - ot) * (f - ot) * 1.6;
  const glancing = f >= g0 && f < ot - 2;
  // dust trail from the rear wheel
  const puffs: React.ReactNode[] = [];
  if (moving) {
    for (let e = Math.max(c0, f - 30); e <= f; e += 2) {
      const age = (f - e) / 30;
      const r0 = random(`dt${e}`);
      puffs.push(<circle key={e} cx={TRUCK_X - 230 - (f - e) * 26 * 0.6} cy={TRUCK_Y - 20 - age * 80 - r0 * 20} r={24 + age * 70} fill={r0 > 0.5 ? "#E6CFA0" : "#D2B67F"} opacity={(1 - age) * 0.9} />);
    }
  }
  return (
    <Lift dy={200}>
      <WheatField1932
        frontWheat={0}
        tree={false}
        pan={pan}
        panFar={false}
        rows={[
          {
            y: TRUCK_Y,
            wheat: 24,
            content: (
              <>
                <ArmyTruck1932
                  x={TRUCK_X}
                  y={TRUCK_Y}
                  scale={1.0}
                  facing={1}
                  crew={0}
                  rim={false}
                  wheelAngle={wheel}
                  bounce={bounce}
                  pitch={pitch}
                  style={{ translate: `${-pan * 0.55}px 0px`, scale: `1 ${1 / impactSquash(f, G.bolt - o, { depth: 0.08 })}`, transformOrigin: "50% 100%" }}
                />
              </>
            ),
            over: (
              <AbsoluteFill style={{ translate: `${-pan * 0.55}px 0px` }}>
                <Layer>{puffs}</Layer>
                {f >= G.bolt - o && f < G.bolt - o + 12 ? (
                  <Layer>
                    <Onomatopoeia x={TRUCK_X - 90} y={1120} text="CLANG" size={54} rotate={-6} />
                  </Layer>
                ) : null}
                <GenericSoldier
                  x={TRUCK_X - 120}
                  y={TRUCK_Y - 176 + bounce - air}
                  scale={0.8}
                  pose={air > 30 ? "shrug" : "stand"}
                  seed="gunner"
                  style={{ scale: `${1 / sq} ${sq}`, transformOrigin: "50% 100%", rotate: `${air > 30 ? Math.sin(f / 3) * 14 : 0}deg` }}
                />
                {moving ? (
                  <Layer>
                    <path d={`M ${TRUCK_X - 200} ${TRUCK_Y - 200 - air * 0.4} q 14 30 0 60 M ${TRUCK_X - 60} ${TRUCK_Y - 210 - air * 0.4} q 14 30 0 60`} fill="none" stroke={palette.ink} strokeWidth={6} strokeLinecap="round" opacity={air > 60 ? 1 : 0} />
                    <SpeedLines x={TRUCK_X - 340} y={TRUCK_Y - 120} len={200} count={3} gap={40} angle={0} width={7} />
                  </Layer>
                ) : null}
              </AbsoluteFill>
            ),
          },
          {
            y: 1560,
            wheat: 0,
            content: (
              <AbsoluteFill style={{ translate: `${-pan * 0.75}px 0px` }}>
                {moving ? (
                  <Layer>
                    <SpeedLines x={emuX - 120} y={1360} len={f >= ot ? 320 : 200} count={4} gap={36} angle={0} width={8} />
                    <DustPuff x={emuX - 90} y={1550} r={30} opacity={0.8} />
                  </Layer>
                ) : null}
                <Emu x={emuX} y={1560} scale={0.72} facing={1} action="run" lookAt={glancing ? { x: -0.5, y: 0.45 } : { x: 1, y: 0 }} seed="overtaker" lid={glancing ? 0.45 : 0.6} />
              </AbsoluteFill>
            ),
          },
        ]}
      />
      <Stamp variant="reported" at={G.reported12 - o} x={270} y={1500} rotate={-7} size={0.55} />
    </Lift>
  );
};

// ---------------------------------------------------------------- 13. Withdrawn. Back. Withdrawn.
const Watchers: React.FC<{ blink?: number }> = ({ blink }) => (
  <>
    {[
      [200, 1],
      [380, 1],
      [880, -1],
    ].map(([x, fc], i) => (
      <Emu key={i} x={x} y={1210} scale={0.42} facing={fc as 1 | -1} action="look" lookAt={{ x: 0.7, y: 0.3 }} seed={`w${i}`} lid={0.55} slowBlinks={blink !== undefined && i === 1 ? [blink] : []} />
    ))}
  </>
);
const BeatField: React.FC<{ truck: DriveKey[]; face: 1 | -1; blink?: number; children?: React.ReactNode }> = ({ truck, face, blink, children }) => (
  <Lift dy={160}>
    <WheatField1932
      frontWheat={160}
      tree={false}
      rows={[
        { y: 1210, wheat: 30, content: <Watchers blink={blink} /> },
        {
          y: 1440,
          wheat: 34,
          content: <TruckDrive keys={truck} y={1440} scale={0.9} facing={face} crew={2} dust={false} />,
          over: <TruckDrive keys={truck} y={1440} scale={0.9} facing={face} layer="dust" />,
        },
      ]}
      overlay={children}
    />
  </Lift>
);
export const R13aWithdrawn: React.FC = () => {
  const w = G.withdrawn1 - M.s13;
  return (
    <AbsoluteFill>
      <BeatField truck={[{ at: 0, x: 600 }, { at: w + 6, x: 600 }, { at: w + 40, x: -560 }]} face={-1} />
      <CalendarTile x={70} y={290} scale={1.25} pages={[{ at: 0, top: "NOV", big: "8" }]} />
      <Stamp variant="withdrawn" at={w} x={600} y={620} rotate={-7} size={0.95} />
    </AbsoluteFill>
  );
};
export const R13bBack: React.FC = () => {
  const f = useCurrentFrame();
  // three-point turn of shame: reverse in, forward a bit, reverse again (nose always pointing left)
  const keys: DriveKey[] = [
    { at: 0, x: -560 },
    { at: 20, x: 680 },
    { at: 30, x: 460 },
    { at: 42, x: 600 },
  ];
  return (
    <AbsoluteFill>
      <BeatField truck={keys} face={-1}>
        <Layer>
          {f > 6 && f < 44 ? <path d="M 920 1290 l 30 -20 M 920 1320 l 40 0 M 920 1350 l 30 20" stroke={palette.ink} strokeWidth={7} strokeLinecap="round" /> : null}
          {f > 26 ? <Sweat x={640} y={1180 - lin(f, 26, 50, 0, 20)} s={1.4} /> : null}
        </Layer>
      </BeatField>
      <CalendarTile x={70} y={290} scale={1.25} pages={[{ at: -20, top: "NOV", big: "8" }, { at: 0, top: "NOV", big: "13" }]} />
    </AbsoluteFill>
  );
};
export const R13cAgain: React.FC = () => {
  const w = G.withdrawn2 - M.s13c;
  return (
    <AbsoluteFill>
      <BeatField truck={[{ at: 0, x: 600 }, { at: w + 4, x: 600 }, { at: w + 28, x: -600 }]} face={-1} blink={w + 30} />
      <CalendarTile x={70} y={290} scale={1.25} pages={[{ at: -20, top: "NOV", big: "13" }, { at: 0, top: "DEC", big: "10" }]} />
      <Stamp variant="withdrawn" at={w} x={600} y={620} rotate={6} size={0.95} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 15. Parliament
export const R15Parliament: React.FC = () => {
  const f = useCurrentFrame();
  const o = M.s15;
  const w0 = G.windowEmus - o;
  const li = G.lookIn - o;
  const e1 = ip(f, w0, w0 + 46, 40, 1100, (t) => t);
  const e2 = f < li ? ip(f, w0 + 6, li, -160, 610, Easing.out(Easing.quad)) : 610;
  const e3 = ip(f, w0 + 16, w0 + 70, -200, 900, (t) => t);
  const nod = f >= G.no - o ? Math.sin(Math.min(1, (f - (G.no - o)) / 10) * Math.PI) * 6 : 0;
  const push = 1 + 0.22 * (sp(f, 24, "settle", 10) - sp(f, w0 - 16, "settle", 10));
  return (
    <AbsoluteFill style={{ scale: String(push), transformOrigin: "420px 960px" }}>
      <ParliamentChamber
        floorY={1520}
        view={
          <>
            <Emu x={e3} y={1160} scale={0.68} facing={1} action="walk" seed="win3" rim={false} />
            <Emu x={e2} y={1150} scale={0.7} facing={1} action={f < li ? "walk" : "look"} lookAt={f < li ? { x: 1, y: 0 } : { x: -0.2, y: 0.35 }} seed="win2" rim={false} lid={0.55} slowBlinks={[li + 12]} />
            <Emu x={e1} y={1140} scale={0.68} facing={1} action="walk" seed="win1" rim={false} />
          </>
        }
      />
      <Official x={400} y={1322} scale={0.76} pose="lectern" mouth={f >= G.no - o && f < G.no - o + 14 ? "no" : "smug"} lid={0.45} lookAt={{ x: 0.2, y: 0 }} style={{ rotate: `${nod}deg`, transformOrigin: "50% 80%" }} />
      <Layer>
        <Lectern x={420} y={1530} scale={1.0} plate="GOVERNMENT" micX={-100} />
      </Layer>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 16. Punchline: the pop-back (36-frame silent hold)
const BACK_EMUS: { x: number; y: number; s: number; f: 1 | -1; d: number }[] = [
  { x: 640, y: 1250, s: 0.42, f: -1, d: 2 },
  { x: 900, y: 1300, s: 0.5, f: -1, d: 4 },
  { x: 150, y: 1180, s: 0.34, f: 1, d: 5 },
  { x: 430, y: 1160, s: 0.3, f: 1, d: 7 },
  { x: 800, y: 1150, s: 0.3, f: -1, d: 8 },
  { x: 1000, y: 1180, s: 0.34, f: -1, d: 10 },
  { x: 270, y: 1300, s: 0.46, f: 1, d: 11 },
];
export const R16PopBack: React.FC = () => {
  const f = useCurrentFrame();
  const o = M.s16;
  const p0 = G.popStart - o;
  const blinkAt = G.holdStart - o + 9;
  return (
    <WheatField1932
      frontWheat={0}
      tree={false}
      rows={[
        {
          y: 1320,
          wheat: 70,
          content: (
            <>
              <Layer>
                <TyreTracks x0={-40} y0={1335} x1={1120} y1={1300} />
                <DustPuff x={1050} y={1290} r={50} opacity={lin(f, 0, 40, 0.8, 0.3)} />
              </Layer>
              {BACK_EMUS.map((e, i) => (
                <Emu key={i} x={e.x} y={e.y} scale={e.s} facing={e.f} action="stand" lookAt={{ x: 0, y: 0.3 }} seed={`pb${i}`} popUp={p0 + e.d} lid={0.55} />
              ))}
            </>
          ),
        },
        {
          y: 1920,
          wheat: 330,
          content: <Emu x={300} y={1920} scale={1.3} facing={1} action="chew" stalk lookAt={{ x: -0.15, y: 0.25 }} seed="chewer" popUp={p0} lid={0.5} slowBlinks={[blinkAt]} />,
        },
      ]}
    />
  );
};
