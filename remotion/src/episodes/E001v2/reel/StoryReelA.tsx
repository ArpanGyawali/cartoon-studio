// Case #001 v2 reel, story world part A: scenes 1, 3, 4, 5, 6, 7 (two full-frame shots), 8.
// Every component runs on its own Sequence-local frame; gag frames come from timing.ts (G, M).
// Honesty: no emu is shot or hurt (the rifle shot only scatters them); the Minister is generic.
import React from "react";
import { AbsoluteFill, Easing, random, Sequence, useCurrentFrame } from "remotion";
import { colors, palette } from "../../../theme";
import { WheatField1932 } from "../../../sets/WheatField1932";
import { MinistryOffice } from "../../../sets/Interior1932";
import { Emu } from "../../../rigs/guests/Emu";
import { EmuFlop } from "../../../rigs/guests/EmuFlop";
import { Farmer, CrayonGun, InvoiceSheet } from "../../../rigs/guests/Farmer";
import { GenericSoldier } from "../../../rigs/guests/GenericSoldier";
import { Official } from "../../../rigs/guests/Official";
import { Rabbit } from "../../../rigs/guests/Rabbit";
import { ArmyTruck1932, LewisGun, TruckDrive } from "../../../props/ArmyTruck1932";
import { Crate1932, MapTag } from "../../../props/Case001Props";
import { DustPuff, Fence, FencePanel, FenceSign, FlattenedWheat, GrowMoreWheatPoster, Letterbox, Moth, Onomatopoeia, SackStack, SpeedLines, WheatSack } from "../../../props/FarmProps";
import { Bunting, MinisterDesk, PartyHorn, Spotlight, TheatreCurtains } from "../../../props/StageProps";
import { Stamp } from "../../../text/Stamp";
import { stampShake } from "../../../camera/Camera";
import { impactSquash } from "../../../lib/springs";
import { Layer, Lift, Zoom } from "../sb";
import { G, M } from "./timing";
import { along, hop, ip, lin, sp } from "./anim";

// ---------------------------------------------------------------- 1. Hook
/** The emu leans in, sniffs the barrel... and plugs it with its wheat stalk. Slow blink at camera. */
export const R01Hook: React.FC = () => {
  const f = useCurrentFrame();
  const lean = ip(f, G.sniff - 8, G.sniff + 4, 0, 1) - ip(f, G.droop + 2, G.droop + 12, 0, 0.6);
  const dx = -40 + 60 * lean;
  const plugged = f >= G.droop;
  const bend = ip(f, G.droop, G.droop + 10, 0, 1, Easing.out(Easing.back(2)));
  const MZ = { x: 486, y: 1163 };
  return (
    <WheatField1932
      frontWheat={300}
      rows={[
        {
          y: 1760,
          wheat: 150,
          content: (
            // recoil-jiggle on the gun-cock click (f0-8)
            <AbsoluteFill style={{ translate: `${f < 9 ? Math.sin(f * 2.4) * 9 * (1 - f / 9) : 0}px ${f < 9 ? -Math.abs(Math.sin(f * 2.4)) * 4 * (1 - f / 9) : 0}px` }}>
              <TruckDrive keys={[{ at: 0, x: 1180 }]} y={1760} scale={2.4} facing={1} dust={false} crew={1} gunReverse />
            </AbsoluteFill>
          ),
        },
        {
          y: 1800,
          wheat: 260,
          content: (
            <AbsoluteFill style={{ translate: `${dx}px 0px`, rotate: `${5 * lean}deg`, transformOrigin: "214px 1800px" }}>
              {/* offset 7 frames into its own clock: frame 0 is already mid-chew and starting a slow blink */}
              <Sequence from={-7} layout="none">
                <Emu x={214} y={1800} scale={1.05} facing={1} action="chew" stalk={!plugged} lookAt={plugged ? { x: -0.2, y: 0.25 } : { x: 0.9, y: 0.1 }} seed="standoff" lid={0.55} slowBlinks={[5, G.droop + 17]} />
              </Sequence>
            </AbsoluteFill>
          ),
        },
      ]}
      overlay={
        <Layer>
          {/* sniff, sniff */}
          {f >= G.sniff - 2 && f < G.droop
            ? [0, 1].map((k) => {
                const on = Math.floor((f - G.sniff) / 5) % 2 === k;
                return on ? <path key={k} d={`M ${470 + dx} ${1150 - k * 22} q 14 -10 28 0`} fill="none" stroke={palette.ink} strokeWidth={6} strokeLinecap="round" /> : null;
              })
            : null}
          {/* the stalk, now stuck in the barrel and drooping */}
          {plugged ? (
            <g>
              <path d={`M ${MZ.x + 6} ${MZ.y} Q ${MZ.x - 40} ${MZ.y - 8 + 30 * bend} ${MZ.x - 70 + 20 * bend} ${MZ.y + 10 + 70 * bend}`} fill="none" stroke={palette.ink} strokeWidth={9} strokeLinecap="round" />
              <path d={`M ${MZ.x + 6} ${MZ.y} Q ${MZ.x - 40} ${MZ.y - 8 + 30 * bend} ${MZ.x - 70 + 20 * bend} ${MZ.y + 10 + 70 * bend}`} fill="none" stroke="#E3B54F" strokeWidth={4.5} strokeLinecap="round" />
              <g transform={`translate(${MZ.x - 70 + 20 * bend} ${MZ.y + 10 + 70 * bend}) rotate(${100 + 20 * (1 - bend)})`}>
                {[0, 1, 2, 3].map((k) => (
                  <g key={k}>
                    <ellipse cx={8 + k * 12} cy={-5} rx={8} ry={5} transform={`rotate(-28 ${8 + k * 12} -5)`} fill="#E3B54F" stroke={palette.ink} strokeWidth={3} />
                    <ellipse cx={8 + k * 12} cy={5} rx={8} ry={5} transform={`rotate(28 ${8 + k * 12} 5)`} fill="#D9A33A" stroke={palette.ink} strokeWidth={3} />
                  </g>
                ))}
              </g>
            </g>
          ) : null}
        </Layer>
      }
    />
  );
};

// ---------------------------------------------------------------- 3. Ex-soldiers, wheat farms
export const R03Farmer: React.FC = () => {
  const f = useCurrentFrame();
  const o = M.s3;
  const sepia = ip(f, G.titleOut - o, G.titleOut - o + 14, 1, 0);
  const tagK = ip(f, G.titleOut - o, G.titleOut - o + 14, 0, 1);
  const medalZoom = 1 + 0.14 * (sp(f, G.medals - o, "settle", 10) - sp(f, G.posterIn - o - 8, "settle", 10));
  const pin = G.posterIn - o;
  const slap = G.posterSlap - o;
  const flyT = ip(f, pin, slap, 0, 1, Easing.in(Easing.quad));
  const landed = f >= slap;
  const px = landed ? 380 : 1260 + (380 - 1260) * flyT;
  const py = landed ? 962 : 760 + (962 - 760) * flyT - Math.sin(flyT * Math.PI) * 120;
  const pr = landed ? -8 : 40 - 48 * flyT + Math.sin(f / 2) * 8;
  const flap = landed ? 1 : 0.75 + 0.25 * Math.sin(f / 1.6);
  const sq = impactSquash(f, slap, { depth: 0.12 });
  const glint = ip(f, G.medals - o, G.medals - o + 10, 0, 1) * (1 - ip(f, G.medals - o + 12, G.medals - o + 20, 0, 1));
  return (
    <Lift dy={240}>
      <AbsoluteFill style={{ filter: sepia > 0.01 ? `sepia(${sepia}) saturate(${1 - 0.4 * sepia})` : undefined }}>
        <Zoom k={medalZoom} x={360} y={1220}>
          <WheatField1932
            frontWheat={150}
            tree={false}
            rows={[
              {
                y: 1830,
                wheat: 190,
                content: <Farmer x={300} y={1830} scale={1.45} pose="proud" seed="farmer-a" style={{ scale: `${1 / sq} ${sq}`, transformOrigin: "50% 100%" }} eyes={landed ? "closed" : "happy"} />,
              },
            ]}
            overlay={
              <Layer>
                {glint > 0.01
                  ? [
                      [303, 1222],
                      [352, 1228],
                      [401, 1222],
                    ].map(([x, y], i) => (
                      <path key={i} transform={`translate(${x} ${y}) scale(${glint * (0.8 + 0.3 * Math.sin(f + i))})`} d="M 0 -30 L 6 -6 L 30 0 L 6 6 L 0 30 L -6 6 L -30 0 L -6 -6 Z" fill="#FFFFFF" stroke={palette.ink} strokeWidth={2.5} />
                    ))
                  : null}
                {f >= pin ? (
                  <g>
                    {!landed ? <SpeedLines x={px + 160} y={py} len={200} count={4} gap={50} angle={190} width={7} /> : null}
                    <g transform={`translate(${px} ${py}) scale(${flap} 1) translate(${-px} ${-py})`}>
                      <GrowMoreWheatPoster x={px} y={py} w={300} rotate={pr} curl={landed ? 0.3 : 0.6} />
                    </g>
                  </g>
                ) : null}
                {landed && f < slap + 14 ? <Onomatopoeia x={640} y={760} text="SLAP!" size={70} rotate={10} /> : null}
              </Layer>
            }
          />
        </Zoom>
      </AbsoluteFill>
      {/* the sepia title card, then it shrinks to a corner tab */}
      <MapTag x={110 + (50 - 110) * tagK} y={560 + (520 - 560) * tagK} at={2} scale={1.55 + (0.82 - 1.55) * tagK} rotate={-3} />
    </Lift>
  );
};

// ---------------------------------------------------------------- 4. The help never came
const MOTH_PATH: [number, number][] = [
  [752, 1262],
  [810, 1190],
  [700, 1150],
  [640, 1120],
  [600, 1040],
  [690, 960],
  [820, 880],
];
export const R04Letterbox: React.FC = () => {
  const f = useCurrentFrame();
  const o = M.s4;
  const drop = sp(f, G.sackDrop - o, "pop");
  const openT = sp(f, G.boxOpen - o, "pop");
  const mu = lin(f, G.mothOut - o, G.mothOut - o + 50, 0, 1);
  const [mx, my] = along(MOTH_PATH, mu);
  const trailPts = MOTH_PATH.slice(0, Math.max(2, Math.ceil(mu * (MOTH_PATH.length - 1)) + 1));
  return (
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
                <SackStack x={180} y={1510} scale={0.95} rows={2} />
                <g transform={`translate(0 ${(1 - drop) * -500})`}>
                  <WheatSack x={180} y={1510 - 2 * 132 * 0.95} scale={0.95 * (1 / impactSquash(f, G.sackDrop - o + 6, { depth: 0.2 }))} rotate={-2} />
                </g>
              </Layer>
            ),
          },
          {
            y: 1860,
            wheat: 170,
            content: (
              <>
                <Farmer x={340} y={1860} scale={1.3} pose="peer" seed="farmer-a" lookAt={mu > 0 ? { x: 0.6, y: -0.5 } : { x: 1, y: 0.4 }} eyes={mu > 0.2 ? "wide" : "open"} mouth={mu > 0.2 ? "o" : "flat"} />
                <Layer>
                  <Letterbox x={890} y={1860} scale={1.2} openT={openT} />
                </Layer>
              </>
            ),
          },
        ]}
        overlay={
          mu > 0 ? (
            <Layer>
              <Moth x={mx} y={my} scale={1.15} flap={(Math.sin(f * 1.4) + 1) / 2} trail={`M ${trailPts.map((p) => p.join(" ")).join(" L ")}`} />
            </Layer>
          ) : null
        }
      />
    </Lift>
  );
};

// ---------------------------------------------------------------- 5. About 20,000 emus
const RANKS = [
  { y: 1080, s: 0.3, n: 16, ridge: "#D9A84A" },
  { y: 1250, s: 0.44, n: 10, ridge: "#DEAE4C" },
  { y: 1450, s: 0.62, n: 6, ridge: "#E3B54F" },
];
/** When each horde emu pops over the rise: one, then ten, then hundreds. */
const popFrame = (ri: number, i: number, n: number) => {
  const o = M.s5;
  if (ri === 2 && i === 3) return G.head1 - o;
  const first10 = (ri === 2 && i % 2 === 1) || (ri === 1 && i % 3 === 0);
  if (first10) return G.head10 - o + Math.floor(random(`p10-${ri}-${i}`) * 8);
  return G.head100 - o + Math.floor(random(`p100-${ri}-${i}`) * 12) + (2 - ri) * 2 + Math.floor((i / n) * 3);
};
export const R05Horde: React.FC = () => {
  const f = useCurrentFrame();
  const o = M.s5;
  const rattle = f < G.head1 - o + 4 ? 0 : f < G.head10 - o ? 0.3 : f < G.head100 - o ? 0.65 : 1;
  const push = ip(f, 0, 140, 1, 1.07, (t) => t);
  return (
    <Lift dy={240}>
      <Zoom k={push} x={540} y={1200}>
        <WheatField1932
          frontWheat={150}
          tree={false}
          rows={[
            {
              y: 1880,
              wheat: 0,
              content: (
                <>
                  {RANKS.map((r, ri) => {
                    const crest = r.y - 250 * r.s;
                    return (
                      <React.Fragment key={ri}>
                        {ri === 0 && f > G.head100 - o ? (
                          <Layer>
                            {[60, 260, 470, 690, 900, 1060].map((x, i) => (
                              <DustPuff key={i} x={x} y={crest - 40 - (i % 2) * 16 - lin(f, G.head100 - o, G.head100 - o + 60, 0, 30)} r={44} color="#EBD6A6" opacity={lin(f, G.head100 - o, G.head100 - o + 10, 0, 0.75)} />
                            ))}
                          </Layer>
                        ) : null}
                        {Array.from({ length: r.n }).map((_, i) => {
                          const x = -30 + ((i + (ri % 2) * 0.5) * 1150) / r.n;
                          return <Emu key={i} x={x} y={r.y + (i % 2) * 6} scale={r.s} facing={i % 3 === 0 ? -1 : 1} action="stand" lookAt={{ x: 0, y: 0.3 }} seed={`h${ri}-${i}`} rim={ri === 2} lid={0.55} popUp={popFrame(ri, i, r.n)} />;
                        })}
                        <Layer>
                          <path
                            d={`M -20 ${crest} ${Array.from({ length: 8 })
                              .map((_, k) => `Q ${-20 + (k + 0.5) * 140} ${crest - 14 + (k % 2) * 22} ${-20 + (k + 1) * 140} ${crest}`)
                              .join(" ")} L 1120 ${r.y + 400} L -20 ${r.y + 400} Z`}
                            fill={r.ridge}
                            stroke="#B5832A"
                            strokeWidth={4}
                          />
                        </Layer>
                      </React.Fragment>
                    );
                  })}
                </>
              ),
            },
            {
              y: 1900,
              wheat: 170,
              content: (
                <Farmer
                  x={150}
                  y={1900}
                  scale={1.15}
                  pose="tea"
                  seed="farmer-a"
                  rattle={rattle}
                  lookAt={{ x: 1, y: -0.5 }}
                  eyes={f < G.head10 - o ? "open" : "wide"}
                  mouth={f < G.head100 - o ? "flat" : "worried"}
                  sweat={f > G.head100 - o + 6}
                  style={{ translate: `${rattle * Math.sin(f * 2.1) * 2}px 0px` }}
                />
              ),
            },
          ]}
        />
      </Zoom>
    </Lift>
  );
};

// ---------------------------------------------------------------- 6. Crops flattened, fences down
const CONGA: [number, number][] = [
  [1180, 1170],
  [880, 1200],
  [610, 1240],
  [450, 1320],
  [300, 1420],
];
export const R06Fence: React.FC = () => {
  const f = useCurrentFrame();
  const o = M.s6;
  const lean = sp(f, G.fenceLean - o, "snap");
  const fall = sp(f, G.fenceFall - o, "pop");
  const r0 = G.rabbits - o - 10;
  return (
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
                <Emu x={860} y={1242} scale={0.5} facing={-1} action="stand" lookAt={{ x: -0.2, y: 0.25 }} seed="leaner" lid={0.55} style={{ rotate: `${-14 * lean}deg`, transformOrigin: "50% 100%" }} />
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
                  <FencePanel x={445} y={1240} w={320} h={190} fall={Math.min(1.05, fall)} />
                  {f > G.fenceFall - o + 6 && f < G.fenceFall - o + 30
                    ? [470, 600, 730].map((x, i) => <DustPuff key={i} x={x} y={1300} r={30 + (f - (G.fenceFall - o)) * 1.2} opacity={lin(f, G.fenceFall - o + 6, G.fenceFall - o + 30, 0.9, 0)} />)
                    : null}
                  <FlattenedWheat cx={250} cy={1520} rx={230} ry={60} />
                  <FlattenedWheat cx={790} cy={1430} rx={240} ry={64} />
                </Layer>
                <EmuFlop x={720} y={1440} scale={0.62} seed="flop-a" />
                {Array.from({ length: 6 }).map((_, i) => {
                  const u = lin(f, r0 + i * 7, r0 + i * 7 + 44, 0, 1);
                  if (u <= 0) return null;
                  const [x, y] = along(CONGA, u);
                  const s = 0.28 + 0.34 * ((y - 1170) / 250);
                  const done = u >= 1;
                  const lead = i === 0;
                  return <Rabbit key={i} x={x - (done ? 0 : 0)} y={y - (done ? 0 : hop(f, 7, i * 3) * 40 * s * 2)} scale={s} facing={-1} pose={done && lead ? "wave" : done ? "sit" : "hop"} seed={`rb${i}`} />;
                })}
                <EmuFlop x={180} y={1540} scale={0.5} seed="flop-b" />
              </>
            ),
          },
        ]}
      />
    </Lift>
  );
};

// ---------------------------------------------------------------- 7a. One shot: the flock bursts like a firework
const BURST = { x: 690, y: 1150 };
export const R07aFirework: React.FC = () => {
  const f = useCurrentFrame();
  const o = M.s7;
  const b = G.bang - o;
  const t = ip(f, b, b + 14, 0, 1, Easing.out(Easing.cubic));
  const run = Math.max(0, f - b - 14) * 9;
  const n = 18;
  const recoil = f >= b && f < b + 6 ? -14 * (1 - (f - b) / 6) : 0;
  return (
    <Lift dy={200}>
      <WheatField1932
        frontWheat={0}
        tree={false}
        rows={[
          {
            y: 1900,
            wheat: 0,
            content: (
              <>
                <Layer>
                  {t > 0
                    ? Array.from({ length: n }).map((_, i) => {
                        const a = (i / n) * Math.PI * 2 + 0.2;
                        const r1 = (300 + (i % 3) * 40) * t + run;
                        const ex = BURST.x + Math.cos(a) * r1;
                        const ey = BURST.y + Math.sin(a) * r1 * 0.5;
                        return <path key={i} d={`M ${BURST.x} ${BURST.y} Q ${BURST.x + Math.cos(a) * r1 * 0.5} ${BURST.y + Math.sin(a) * r1 * 0.25 - 60 * t} ${ex} ${ey}`} fill="none" stroke={i % 2 ? palette.stamp : palette.lampDeep} strokeWidth={6} strokeDasharray="2 18" strokeLinecap="round" />;
                      })
                    : null}
                  {f >= b && f < b + 8
                    ? Array.from({ length: 12 }).map((_, i) => {
                        const a = (i / 12) * Math.PI * 2;
                        const k = (f - b) / 8;
                        return <path key={i} d={`M ${BURST.x + Math.cos(a) * (40 + 60 * k)} ${BURST.y + Math.sin(a) * (30 + 40 * k)} L ${BURST.x + Math.cos(a) * (110 + 60 * k)} ${BURST.y + Math.sin(a) * (80 + 40 * k)}`} stroke={palette.ink} strokeWidth={10 * (1 - k) + 2} strokeLinecap="round" />;
                      })
                    : null}
                </Layer>
                {Array.from({ length: n }).map((_, i) => {
                  const a = (i / n) * Math.PI * 2 + 0.2;
                  const r1 = (300 + (i % 3) * 40) * t + run;
                  const jx = (random(`c${i}`) - 0.5) * 200;
                  const jy = (random(`d${i}`) - 0.5) * 70;
                  const ex = t > 0 ? BURST.x + Math.cos(a) * r1 : BURST.x + jx;
                  const ey = t > 0 ? BURST.y + Math.sin(a) * r1 * 0.5 : BURST.y + jy;
                  const s = 0.26 + (Math.sin(a) + 1) * 0.07;
                  return <Emu key={i} x={ex} y={ey + 120} scale={s} facing={t > 0 ? (Math.cos(a) >= 0 ? 1 : -1) : i % 2 ? 1 : -1} action={t > 0 ? "scatter" : "peck"} seed={`fw${i}`} rim={false} />;
                })}
                <Farmer x={190 + recoil} y={1700} scale={1.05} poseKeys={[{ at: 0, value: "aim" }, { at: b + 26, value: "worried" }]} seed="farmer-a" />
                <Layer>{f >= b && f < b + 16 ? <Onomatopoeia x={640} y={1010} text="BANG" size={72} rotate={-10} /> : null}</Layer>
              </>
            ),
          },
        ]}
      />
    </Lift>
  );
};

// ---------------------------------------------------------------- 7b. The Minister approves a crayon drawing
export const R07bMinister: React.FC = () => {
  const f = useCurrentFrame();
  const o = M.s7b;
  const st = G.stamp - o;
  const sh = stampShake(f, st, 16);
  const joy = f > st + 3 ? hop(f - st - 3, 6) * (f < st + 22 ? 30 : 0) : 0;
  const present = ip(f, 0, 12, 60, 0, Easing.out(Easing.back(1.6)));
  return (
    <AbsoluteFill style={{ translate: `${sh.x}px ${sh.y}px` }}>
      <Zoom k={1.32} x={500} y={1160}>
        <Zoom k={1 + 0.22 * (sp(f, 34, "settle", 10) - sp(f, st - 12, "settle", 8))} x={380} y={1160}>
        <MinistryOffice floorY={1500} />
        <Official x={690} y={1500} scale={1.0} facing={-1} poseKeys={[{ at: 0, value: "stand" }, { at: st - 8, value: "stamp" }]} mouth={f > st ? "smile" : "flat"} lid={f > st ? 0.2 : 0.45} lookAt={{ x: 1, y: 0.4 }} />
        <Layer>
          <MinisterDesk x={470} y={1210} w={620} plate="MINISTER" />
        </Layer>
        <Farmer x={150} y={1560 - joy + present} scale={0.92} pose="holdPaper" outfit="suit" seed="farmer-a" paperContent={<CrayonGun />} lookAt={{ x: 1, y: 0 }} />
        <Farmer x={-40} y={1580 - (f > st + 6 ? hop(f - st - 6, 6) * (f < st + 24 ? 30 : 0) : 0)} scale={0.86} pose="worried" outfit="suit" seed="farmer-b" eyes={f > st ? "happy" : "open"} mouth="grin" brows="proud" lookAt={{ x: 1, y: 0 }} />
        <Stamp variant="approved" at={st} x={455} y={1228} rotate={-10} size={0.42} />
        </Zoom>
      </Zoom>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 8. The grand reveal
export const R08Reveal: React.FC = () => {
  const f = useCurrentFrame();
  const o = M.s8;
  const open = ip(f, G.curtains - o, G.curtains - o + 16, 0, 1, Easing.out(Easing.cubic));
  const smoke = ip(f, G.curtains - o + 6, G.curtains - o + 40, 1, 0);
  const droop = ip(f, G.deflate - o, G.deflate - o + 20, 0, 1, Easing.out(Easing.quad));
  const fallU = ip(f, G.invoice - o, G.invoiceLand - o, 0, 1, (t) => t);
  const landed = f >= G.invoiceLand - o;
  const hornBlow = f >= G.fanfare - o ? 1 : 0;
  const gunsK = sp(f, G.guns8 - o, "pop");
  const crateOn = f >= G.bullets8 - o;
  const pGuns = sp(f, G.guns8 - o, "settle", 8) - sp(f, G.bullets8 - o, "settle", 8);
  const pCrate = sp(f, G.bullets8 - o, "settle", 8) - sp(f, G.deflate - o - 10, "settle", 8);
  const pSold = sp(f, G.deflate - o - 10, "settle", 8) - sp(f, G.invoice - o, "settle", 8);
  const pz = pGuns + pCrate + pSold;
  const k = 1 + 0.2 * pGuns + 0.2 * pCrate + 0.16 * pSold;
  const zx = pz > 0.001 ? (730 * pGuns + 880 * pCrate + 705 * pSold) / pz : 700;
  const zy = pz > 0.001 ? (1420 * pGuns + 1430 * pCrate + 1180 * pSold) / pz : 1300;
  return (
    <Lift dy={120}>
      <Zoom k={k} x={zx} y={zy}>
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
                  <Spotlight x={680} y={420} w={720} h={900} opacity={0.4 * open} />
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
                <GenericSoldier x={570} y={1380} scale={0.8} poseKeys={[{ at: 0, value: "stand" }, { at: G.fanfare - o + 6, value: "salute" }]} seed="s1" />
                <GenericSoldier x={705} y={1380} scale={0.8} pose="stand" seed="s2" />
                <GenericSoldier x={840} y={1380} scale={0.8} poseKeys={[{ at: 0, value: "stand" }, { at: G.deflate - o + 18, value: "shrug" }]} seed="s3" />
                <Layer>
                  {hornBlow ? <PartyHorn x={729} y={1110} scale={0.8} droop={droop} /> : null}
                  {gunsK > 0.01 ? (
                    <>
                      <g transform={`translate(640 1420) rotate(-3) scale(${gunsK})`}>
                        <LewisGun x={0} y={0} scale={0.55} />
                      </g>
                      <g transform={`translate(820 1426) rotate(3) scale(${sp(f, G.guns8 - o + 5, "pop")})`}>
                        <LewisGun x={0} y={0} scale={0.55} />
                      </g>
                    </>
                  ) : null}
                  {smoke > 0.01 ? [560, 700, 840, 640, 780].map((x, i) => <DustPuff key={i} x={x} y={1200 + (i % 2) * 90} r={90} color="#F2EFE6" opacity={smoke} />) : null}
                </Layer>
                {crateOn ? <Crate1932 x={900} y={1440} scale={0.34} rounds={10000} at={G.bullets8 - o} /> : null}
                <Farmer
                  x={190}
                  y={1760}
                  scale={0.98}
                  poseKeys={[{ at: 0, value: "proud" }, { at: G.invoiceLand - o, value: "holdPaper" }]}
                  seed="farmer-a"
                  holding={landed ? "paper" : "hoe"}
                  paperContent={<InvoiceSheet />}
                  eyes={landed ? "wide" : "happy"}
                  brows={landed ? "worried" : "proud"}
                  mouth={landed ? "o" : "grin"}
                  lookAt={landed ? { x: 0.7, y: 0.8 } : { x: 1, y: 0 }}
                />
                <Layer>
                  {f >= G.invoice - o && !landed ? (
                    <g transform={`translate(${380 + Math.sin(fallU * 9) * 90} ${300 + fallU * 1000}) rotate(${Math.sin(fallU * 9 + 1) * 30})`}>
                      <rect x={-110} y={-85} width={220} height={170} rx={6} fill={colors.paper} stroke={palette.ink} strokeWidth={4} />
                      <g transform="scale(0.85)">
                        <InvoiceSheet />
                      </g>
                    </g>
                  ) : null}
                </Layer>
              </>
            ),
          },
        ]}
        overlay={
          <Layer>
            <TheatreCurtains open={open} top={370} />
            <Bunting x0={140} x1={940} y={550} sag={30} />
            {hornBlow && f < G.fanfare - o + 20
              ? Array.from({ length: 14 }).map((_, i) => {
                  const k = (f - (G.fanfare - o)) / 20;
                  const a = (i / 14) * Math.PI * 2;
                  return <rect key={i} x={729 + Math.cos(a) * 200 * k} y={980 + Math.sin(a) * 140 * k + 200 * k * k} width={14} height={8} fill={[palette.stamp, colors.lamp, "#5FA3C9"][i % 3]} transform={`rotate(${i * 40 + f * 20} ${729 + Math.cos(a) * 200 * k} ${980 + Math.sin(a) * 140 * k})`} />;
                })
              : null}
          </Layer>
        }
      />
      </Zoom>
    </Lift>
  );
};
