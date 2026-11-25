// F01 storyboard, cold open + Act 1 (SB01-SB19).
import React from "react";
import { Cam, DaysMissing, Marks, SignText, periodFont } from "../../../sets/f01/common";
import { ParisStreet } from "../../../sets/f01/ParisStreet";
import { PeriodOffice } from "../../../sets/f01/PeriodOffice";
import { Panel } from "../../../sets/f01/Inserts";
import { Canvas, MonaLisa } from "../../../sets/f01/Paintings";
import { Head, INK, inked } from "../../../sketch/kit";
import { Stache } from "../cast/costume";
import { COWORKER_A, COWORKER_B, OFFICIAL, SUPERVISOR, SMOCKMAN, PHOTOGRAPHER, CHIEF, PERUGGIA_SHIRT, GENT, CLEANER, BEROUD, GUARD_PALE, CURATOR, CLERK_PARIS } from "../cast/cast";
import { Brush, Clipboard, Duster, Newspaper, Pen, Postcards, WineGlass, Paintbucket } from "../props";
import { st } from "./helpers";
import { ServiceStair } from "../../../sets/f01/ServiceStair";
import { SalonCarre } from "../../../sets/f01/SalonCarre";
import { TitleCard } from "../../../sets/f01/Inserts";
import { Person, ARMS, X, xp } from "../cast/Person";
import { PERUGGIA, PLUMBER, GUARD } from "../cast/cast";
import { BrassHandle, Bundle, Palm, ThumbFist, Toolbag } from "../props";

// SB01 · rows 1-2: the handle comes off in his hand; his sweating face in the brass.
const SB01: React.FC = () => (
  <g>
    <Cam cx={1260} cy={560} zoom={1.7}><ServiceStair handle={false} /></Cam>
    <Person c={PERUGGIA} x={700} y={1240} s={1.9} f={1} e={xp(X.panic, { look: [1, -0.1], mouth: "wavy", tremble: false })}
      arms={{ frontElbow: [150, -330], frontHand: [210, -470], backElbow: [-40, -300], backHand: [-30, -250], backHidden: true }}
      between={<g transform="translate(-60 -220) rotate(-8)"><Bundle w={180} h={260} /></g>}
      frontProp={<g transform="scale(1.7)"><BrassHandle a={-10} face /></g>} propOver={false} />
    <Marks x={1150} y={400} s={1.1} rot={30} />
  </g>
);

// SB02 · rows 3-4: on his "break"; the friendly plumber rounds the turn.
const SB02: React.FC = () => (
  <g>
    <Cam cx={900} cy={620} zoom={1.25}><ServiceStair handle={false} /></Cam>
    <Person c={PLUMBER} x={430} y={1010} s={1.2} f={1} e={xp(X.kind, { look: [1, 0.4] })} arms={{ ...ARMS.down, backHand: [-60, -200] }} backProp={<Toolbag />} lean={4} />
    <Person c={PERUGGIA} x={980} y={1160} s={1.45} f={-1} stance="sit" e={xp(X.casual, { look: [1, -0.1] })}
      arms={{ frontElbow: [120, -330], frontHand: [170, -300], backElbow: [60, -300], backHand: [150, -290], backHidden: true }}
      between={<g transform="translate(130 -290) rotate(-78)"><Bundle w={150} h={220} /></g>}
      frontProp={<BrassHandle a={-30} />} propOver />
    <rect x={720} y={860} width={640} height={260} fill="#B5AA96" stroke="#8F846F" strokeWidth={4} />
  </g>
);

// SB03 · rows 5-6 ★ the cold-open image: the plumber holds the door open for the thief and waves him through.
const SB03: React.FC = () => (
  <g>
    <Cam cx={1560} cy={600} zoom={1.3}><ServiceStair door="open" /></Cam>
    <Person c={PERUGGIA} x={880} y={1130} s={1.5} f={1} e={xp(X.casual, { look: [1, -0.25] })}
      arms={{ frontElbow: [70, -230], frontHand: [-20, -170], backElbow: [-46, -282], backHand: [-56, -198], backHidden: true }}
      between={<g transform="translate(-40 -215) rotate(-6)"><Bundle w={190} h={270} peek look={[-0.2, 0.1]} /></g>} lean={-4} />
    <g transform="translate(1480 1062) scale(1.5)"><Toolbag /></g>
    <Person c={PLUMBER} x={1610} y={1120} s={1.5} f={-1} e={xp(X.beam, { lid: 0.9, blush: true })}
      arms={{ frontElbow: [100, -330], frontHand: [184, -314], backElbow: [-150, -250], backHand: [-152, -385] }}
      backProp={<Palm a={-15} skin="#EDB48C" />} backPropOver lean={-6} />
    {/* his fingers wrap round the door's edge: he is holding it open */}
    <path d="M 1298 60 L 1298 1030" stroke="#5E4630" strokeWidth={12} />
    {[596, 616, 636, 654].map((y, i) => <rect key={y} x={1270 + (i === 3 ? 6 : 0)} y={y - 9} width={40} height={18} rx={9} fill="#EDB48C" stroke={INK} strokeWidth={4} />)}
    <path d="M 1880 420 q 18 18 18 46 M 1800 420 q -18 18 -18 46" {...st(5)} />
  </g>
);

// SB04 · row 8 ★ the empty wall; the guard's confident thumb.
const SB04: React.FC = () => (
  <g>
    <Cam cx={1080} cy={500} zoom={1.25}><SalonCarre spot="empty" /></Cam>
    <Person c={GUARD} x={1380} y={1170} s={1.55} f={1} e={xp(X.smug, { look: [-0.3, 0.1], mouth: "smirk" })}
      arms={{ frontElbow: [128, -300], frontHand: [76, -236], backElbow: [-175, -300], backHand: [-150, -440] }}
      backProp={<g transform="scale(1.3)"><ThumbFist a={-40} /></g>} backPropOver lean={-4} />
  </g>
);

// SB05 · row 9: title card over the hooks.
const SB05: React.FC = () => (
  <g>
    <Cam cx={960} cy={420} zoom={1.6}><SalonCarre spot="empty" /></Cam>
    <TitleCard title="THE MONA LISA JOB" sub="PARIS · 1911" />
    <DaysMissing n={1} x={-999} />
  </g>
);

// ---------- small scene props ----------
const Ladder: React.FC<{ x0: number; y0: number; x1: number; y1: number }> = ({ x0, y0, x1, y1 }) => {
  const n = 9;
  return (
    <g>
      {[-40, 40].map((o) => <path key={o} d={`M ${x0 + o} ${y0} L ${x1 + o} ${y1}`} {...st(16)} />)}
      {[-40, 40].map((o) => <path key={`c${o}`} d={`M ${x0 + o} ${y0} L ${x1 + o} ${y1}`} {...st(8, "#B08A5A")} />)}
      {Array.from({ length: n }).map((_, i) => {
        const t = (i + 0.5) / n;
        const x = x0 + (x1 - x0) * t;
        const y = y0 + (y1 - y0) * t;
        return <path key={i} d={`M ${x - 40} ${y} L ${x + 40} ${y}`} {...st(9, "#9A7650")} />;
      })}
    </g>
  );
};
export const TimeCard: React.FC<{ text: string; x?: number; y?: number }> = ({ text, x = 60, y = 110 }) => (
  <g transform={`translate(${x} ${y}) rotate(-2)`}>
    <rect x={0} y={0} width={text.length * 30 + 60} height={84} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={4} />
    <text x={30} y={60} fontFamily={periodFont} fontWeight={900} fontSize={52} fill="#2A211B">{text}</text>
  </g>
);
export const WallClock: React.FC<{ x: number; y: number; r?: number; h: number; m: number }> = ({ x, y, r = 60, h, m }) => {
  const ma = (m / 60) * 360;
  const ha = ((h % 12) / 12) * 360 + m / 2;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r + 10} {...inked("#8A6040", 4)} />
      <circle r={r} {...inked("#F6F0DE", 3)} />
      {[0, 90, 180, 270].map((a) => <path key={a} d={`M 0 ${-r + 6} L 0 ${-r + 16}`} transform={`rotate(${a})`} {...st(4)} />)}
      <path d={`M 0 0 L 0 ${-r * 0.5}`} transform={`rotate(${ha})`} {...st(7)} />
      <path d={`M 0 0 L 0 ${-r * 0.8}`} transform={`rotate(${ma})`} {...st(5)} />
    </g>
  );
};
const Easel: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 0 L -20 -560 M 110 0 L 20 -560 M 0 -540 L 60 0" {...st(16)} />
    <path d="M -110 0 L -20 -560 M 110 0 L 20 -560 M 0 -540 L 60 0" {...st(8, "#9A7650")} />
    <rect x={-150} y={-500} width={300} height={360} {...inked("#F6F2E6")} />
    <path d="M -130 -150 L 130 -150" {...st(14)} />
  </g>
);

// SB06 · row 10: the salted wine fizzes; his moustache springs straight.
const SB06: React.FC = () => (
  <g>
    <Cam cx={900} cy={480} zoom={1.15}><ParisStreet v="site" /></Cam>
    <Ladder x0={560} y0={1180} x1={760} y1={-40} />
    <Person c={{ ...PERUGGIA, stache: "sprung" }} x={640} y={960} s={1.5} f={1} e={xp(X.shocked, { look: [0.3, -0.4], mouth: "o", sweat: true })}
      arms={{ frontElbow: [130, -380], frontHand: [110, -470], backElbow: [-60, -330], backHand: [-90, -420] }}
      frontProp={<WineGlass fizz a={-20} />} backProp={<Brush a={-120} />} />
    <Paintbucket x={860} y={900} s={1.1} />
    <Person c={COWORKER_A} x={1290} y={1260} s={1.45} f={-1} e={xp(X.chuckle, { lid: 0.5, look: [1, -0.8], mouth: "smirk" })} arms={ARMS.armsFolded} />
    <Person c={COWORKER_B} x={1690} y={1300} s={1.45} f={-1} e={xp(X.smug, { look: [1, -0.9] })} arms={{ ...ARMS.down, frontElbow: [140, -320], frontHand: [210, -360] }}
      frontProp={<g transform="rotate(-20)"><rect x={-18} y={-50} width={36} height={60} rx={6} {...inked("#F4F1EA", 4)} /><text x={0} y={-10} textAnchor="middle" fontSize={22} fontWeight={800} fill={INK}>S</text></g>} propOver />
  </g>
);

// SB07 · row 11: "The best paintings? Italian." Co-worker laughs; his ears go red.
const RedEars = <ellipse cx={-94} cy={9} rx={20} ry={26} fill="#E0564A" stroke={INK} strokeWidth={5} />;
const SB07: React.FC = () => (
  <g>
    <Cam cx={960} cy={560} zoom={1.25}><ParisStreet v="kerb" /></Cam>
    <Person c={PERUGGIA} x={560} y={1240} s={1.5} f={1} stance="sit" e={xp(X.hurt, { look: [0.8, 0.2], mouth: "flat" })}
      arms={{ frontElbow: [130, -320], frontHand: [170, -390], backElbow: [60, -300], backHand: [150, -300] }} headOverlay={RedEars}
      frontProp={<g transform="rotate(-30)"><rect x={-10} y={-20} width={150} height={40} rx={20} {...inked("#E0B070", 4)} /><path d="M 20 -12 l 10 20 M 60 -14 l 10 20 M 100 -12 l 10 20" {...st(3, "#B8803A")} /></g>} />
    <Person c={COWORKER_A} x={1320} y={1240} s={1.5} f={-1} stance="sit" e={X.laugh}
      arms={{ frontElbow: [120, -340], frontHand: [130, -440], backElbow: [40, -300], backHand: [20, -330] }} frontProp={<Postcards a={-10} />} lean={-8} />
    <Marks x={1150} y={300} s={0.9} rot={30} />
  </g>
);

// SB08 · row 12: on the new glass cases; his reflection over a masterpiece's face.
const SB08: React.FC = () => (
  <g>
    <Cam cx={1250} cy={520} zoom={1.35}><SalonCarre spot="none" /></Cam>
    <g transform="translate(1040 140)">
      <Canvas x={0} y={0} w={560} h={700} kind="figure" />
      <rect x={-90} y={-90} width={740} height={880} fill="#DDEEF2" opacity={0.35} stroke="#7E9AA2" strokeWidth={6} />
      <g opacity={0.42} transform="translate(290 260) scale(0.9)"><Head look={{ ...PERUGGIA.look }} expr={xp(X.admire, { look: [-0.6, 0] })} overlay={<Stache kind="waxed" color="#2A1C14" />} /></g>
      <path d="M -60 -40 L 100 -60 M -40 0 L 40 -10" {...st(10, "#FFFFFF")} opacity={0.7} />
    </g>
    <Person c={PERUGGIA} x={620} y={1200} s={1.6} f={1} e={xp(X.admire, { look: [1, -0.1] })}
      arms={{ frontElbow: [170, -360], frontHand: [300, -440], backElbow: [-46, -282], backHand: [-56, -198] }}
      frontProp={<path d="M -30 -30 Q 20 -50 40 0 Q 20 40 -30 30 Z" {...inked("#E9E2D2", 4)} />} propOver />
  </g>
);

// SB09 · row 13: the quick-cut list as a 2x2 grid.
const SB09: React.FC = () => (
  <g>
    <rect width={1920} height={1080} fill="#2A2420" />
    <Panel id="g1" x={30} y={30} w={915} h={500}>
      <ParisStreet v="louvre" />
      <g transform="translate(960 620) scale(1.7)">
        <rect x={-300} y={-120} width={600} height={240} rx={8} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={8} />
        <SignText x={0} y={-20} size={84} color="#9A2E2A" weight={900}>FERMÉ LE LUNDI</SignText>
        <SignText x={0} y={70} size={54} color="#2A211B">CLOSED MONDAYS</SignText>
      </g>
    </Panel>
    <Panel id="g2" x={975} y={30} w={915} h={500}>
      <SalonCarre spot="none" />
      {[200, 470, 740, 1010, 1280].map((x) => <Person key={x} c={SMOCKMAN} x={x} y={1200} s={1.2} f={-1} e={xp(X.neutral, { look: [0.6, 0], mouth: "smile" })} arms={ARMS.down} />)}
      <Person c={SUPERVISOR} x={1640} y={1220} s={1.45} f={-1} e={xp(X.confused, { sweat: true })} arms={{ frontElbow: [120, -300], frontHand: [130, -400], backElbow: [-46, -282], backHand: [-56, -198] }} frontProp={<Clipboard tally />} />
    </Panel>
    <Panel id="g3" x={30} y={560} w={915} h={500}>
      <rect width={1920} height={1080} fill="#B0624F" />
      <path d="M 0 0 L 860 440 L 1060 440 L 1920 0 Z" fill="#E4D3AE" />
      <path d="M 0 1080 L 860 600 L 1060 600 L 1920 1080 Z" fill="#C4935F" />
      <rect x={860} y={440} width={200} height={160} fill="#9A5444" />
      {[0.15, 0.35, 0.55, 0.72].map((t, i) => <rect key={i} x={860 * t - 20} y={300 + 250 * t - 60} width={120 * (1 - t)} height={160 * (1 - t)} fill="#C9A04A" stroke="#6B5A4C" strokeWidth={3} />)}
      <Person c={GUARD} x={960} y={600} s={0.2} f={1} stance="sit" e={X.bored} arms={ARMS.down} />
      <Marks x={960} y={460} s={0.5} />
    </Panel>
    <Panel id="g4" x={975} y={560} w={915} h={500}>
      <SalonCarre spot="none" />
      <Person c={PHOTOGRAPHER} x={800} y={1240} s={1.5} f={1} e={xp(X.smile, { look: [1, 0], lid: 0.5 })}
        arms={{ frontElbow: [80, -260], frontHand: [40, -230], backElbow: [-46, -282], backHand: [-56, -198], backHidden: true }}
        between={<g transform="translate(-120 -250) rotate(-10)"><Canvas x={-120} y={-90} w={240} h={180} kind="landscape" /></g>} />
      <Person c={GUARD} x={1600} y={1300} s={1.4} f={-1} stance="sit" e={xp(X.bored, { look: [0.2, 0.9], lid: 0.7 })} arms={{ frontElbow: [130, -330], frontHand: [170, -380], backElbow: [60, -330], backHand: [150, -390] }} frontProp={<Newspaper a={-10} headline="LE MATIN" />} />
    </Panel>
  </g>
);

// SB10 · row 14: "You might as well steal the towers of Notre-Dame!" (they're right behind him)
const SB10: React.FC = () => (
  <g>
    <Cam cx={1180} cy={520} zoom={1.3}><ParisStreet v="louvre" /></Cam>
    <Person c={OFFICIAL} x={760} y={1300} s={1.75} f={1} e={xp(X.proud, { mouth: "open", lid: 0.6 })} arms={{ ...ARMS.hips, frontElbow: [170, -320], frontHand: [270, -390] }} lean={-8} />
    <Marks x={1610} y={300} s={0.9} />
    <SignText x={1610} y={190} size={46} color={INK} weight={900} font={periodFont} spacing={6}>DONG</SignText>
  </g>
);

// SB11 · row 15: two versions side by side (closet overnight / walked in at dawn).
const SB11: React.FC = () => (
  <g>
    <rect width={1920} height={1080} fill="#2A2420" />
    <Panel id="v1" x={30} y={110} w={915} h={860}>
      <rect width={1920} height={1080} fill="#2E3450" />
      <rect x={560} y={60} width={800} height={1020} fill="#4A4060" stroke="#2A2440" strokeWidth={6} />
      <rect x={640} y={140} width={640} height={940} fill="#1E1A2C" />
      {[720, 800, 1180].map((x) => <path key={x} d={`M ${x} 140 L ${x + 30} 900`} stroke="#7A6450" strokeWidth={16} />)}
      <Person c={PERUGGIA} x={980} y={1280} s={1.55} f={1} e={xp(X.sidelong, { look: [1, 0], lid: 0.2 })} arms={ARMS.down} />
      <WallClock x={1450} y={300} r={60} h={23} m={0} />
    </Panel>
    <Panel id="v2" x={975} y={110} w={915} h={860}>
      <rect width={1920} height={1080} fill="#F2D6A8" />
      <rect x={0} y={700} width={1920} height={380} fill="#CDBFA6" />
      <rect x={300} y={80} width={1320} height={620} fill="#E4D9C0" stroke="#6B5A4C" strokeWidth={4} />
      <rect x={760} y={260} width={400} height={440} fill="#6E7A86" stroke="#6B5A4C" strokeWidth={4} />
      <SignText x={960} y={210} size={50} color="#6B5A4C">ENTRÉE DU PERSONNEL</SignText>
      <Person c={PERUGGIA} x={700} y={1290} s={1.55} f={1} e={xp(X.smile, { look: [1, -0.2], lid: 0.45 })} arms={{ ...ARMS.wave }} />
      <circle cx={1650} cy={170} r={70} fill="#FFE3A0" />
    </Panel>
    <rect x={30} y={20} width={915} height={80} fill="none" />
    <SignText x={487} y={80} size={52} color="#F3EAD3">VERSION 1: THE CLOSET</SignText>
    <SignText x={1432} y={80} size={52} color="#F3EAD3">VERSION 2: HE WALKED IN</SignText>
    <circle cx={960} cy={540} r={64} fill="#E4572E" stroke={INK} strokeWidth={6} />
    <SignText x={960} y={560} size={52} color="#F7F3E9" weight={900}>OR</SignText>
  </g>
);

// SB12 · row 16: 7:20 a.m., the chief admires her.
const SB12: React.FC = () => (
  <g>
    <Cam cx={1100} cy={520} zoom={1.35}><SalonCarre light="dawn" monaLook={[0.9, 0.1]} /></Cam>
    <Person c={CHIEF} x={1430} y={1260} s={1.6} f={-1} e={xp(X.admire, { look: [1, -0.5] })} arms={ARMS.behindBack} lean={-6} />
    <TimeCard text="7:20 a.m." />
  </g>
);

// SB13 · row 18 ★ tiny Peruggia folding in half under the huge glass box.
const SB13: React.FC = () => (
  <g>
    <Cam cx={960} cy={480} zoom={1.2}><SalonCarre spot="empty" /></Cam>
    <Person c={PERUGGIA} x={960} y={1180} s={1.6} f={1} squash={0.8} e={xp(X.strain, { lid: 0, eyeScale: 1.45, pupilScale: 0.38, look: [0.5, 0], mouth: "grimace", tilt: 0, sweat: true, tremble: true })}
      arms={{ frontElbow: [210, -330], frontHand: [150, -490], backElbow: [-200, -330], backHand: [-140, -490] }} />
    <g transform="rotate(-3 960 240)"><MonaLisa cx={960} cy={240} w={340} frame="box" look={[0, 1]} /></g>
    <Marks x={860} y={1110} s={0.7} rot={-60} />
    <Marks x={1060} y={1110} s={0.7} rot={60} />
    <SignText x={1640} y={1010} size={56} color={INK} weight={900} font={periodFont}>creak...</SignText>
  </g>
);

// SB14 · row 19: the tidy pile on the steps; he wraps the small panel in his smock.
const SB14: React.FC = () => (
  <g>
    <Cam cx={760} cy={720} zoom={1.4}><ServiceStair pile handle={false} /></Cam>
    <Person c={PERUGGIA_SHIRT} x={1220} y={1250} s={1.75} f={-1} e={xp(X.smile, { look: [-0.2, 0.7], lid: 0.5, blush: true })}
      arms={{ frontElbow: [120, -280], frontHand: [170, -330], backElbow: [70, -300], backHand: [160, -420] }}
      between={<g transform="translate(180 -400)">
        <MonaLisa cx={0} cy={0} w={170} frame="none" look={[0.6, 0.3]} />
        <path d="M -110 10 Q 0 -20 110 30 L 120 150 L -120 150 Z" {...inked("#F3F0E8")} />
        <path d="M -60 40 Q 0 30 60 60" {...st(3.5, "#C9C2B2")} />
      </g>} />
  </g>
);

// SB15 · row 21: out by the Porte Jean Goujon; the handle bounces into the ditch; the witness looks up.
const SB15: React.FC = () => (
  <g>
    <Cam cx={900} cy={640} zoom={1.15}><ParisStreet v="quai" /></Cam>
    <Person c={PERUGGIA} x={560} y={1080} s={1.15} f={1} e={xp(X.proud, { look: [1, 0.3] })}
      arms={{ frontElbow: [130, -300], frontHand: [210, -260], backElbow: [-46, -282], backHand: [-56, -198], backHidden: true }}
      between={<g transform="translate(-50 -230) rotate(-6)"><Bundle w={180} h={260} /></g>} />
    <path d="M 800 820 Q 880 700 940 860 Q 980 780 1010 880 Q 1030 840 1050 900" {...st(5)} strokeDasharray="14 14" />
    <g transform="translate(1050 900) scale(0.9)"><BrassHandle a={60} /></g>
    <SignText x={980} y={700} size={44} color={INK} weight={900}>boing</SignText>
    <Person c={GENT} x={1560} y={1300} s={1.5} f={-1} stance="sit" e={xp(X.focused, { look: [1, 0.3], lid: 0.2 })}
      arms={{ frontElbow: [140, -320], frontHand: [200, -360], backElbow: [80, -310], backHand: [190, -370] }}
      frontProp={<g transform="translate(-30 110)"><Newspaper a={-6} headline="LE TEMPS" w={260} /></g>} />
  </g>
);

// SB16 · row 23: 8:35, the chief laughs at the gap.
const SB16: React.FC = () => (
  <g>
    <Cam cx={1080} cy={520} zoom={1.3}><SalonCarre spot="empty" /></Cam>
    <Person c={CHIEF} x={1420} y={1250} s={1.6} f={-1} e={X.laugh} lean={-10}
      arms={{ frontElbow: [150, -330], frontHand: [250, -380], backElbow: [-40, -290], backHand: [40, -260] }} />
    <TimeCard text="8:35 a.m." />
    <SignText x={1820} y={300} size={52} color={INK} weight={900} anchor="end">HA! HA!</SignText>
  </g>
);

// SB17 · row 24: time-lapse; a cleaner carefully dusts the four empty hooks. DAYS MISSING: 1.
const SB17: React.FC = () => (
  <g>
    <Cam cx={960} cy={420} zoom={1.55}><SalonCarre spot="empty" light="evening" /></Cam>
    <g opacity={0.14}>
      <Person c={GUARD} x={150} y={1400} s={1.2} f={1} e={X.bored} arms={ARMS.down} />
      <Person c={GUARD} x={1820} y={1400} s={1.2} f={-1} e={X.bored} arms={ARMS.down} />
    </g>
    <path d="M 120 140 Q 960 -40 1800 140" {...st(5, "#FFF0C0")} strokeDasharray="4 26" opacity={0.6} />
    <Person c={CLEANER} x={1180} y={1240} s={1.5} f={-1} e={xp(X.focused, { look: [1, -0.9], lid: 0.3, mouth: "tiny" })}
      arms={{ frontElbow: [130, -440], frontHand: [200, -560], backElbow: [-46, -282], backHand: [-56, -198] }} frontProp={<Duster a={-110} />} />
    <DaysMissing n={1} />
  </g>
);

// SB18 · rows 25-26: Béroud's easel faces four hooks; the guard comes back pale.
const SB18: React.FC = () => (
  <g>
    <Cam cx={1100} cy={520} zoom={1.3}><SalonCarre spot="empty" /></Cam>
    <WallClock x={1700} y={120} r={56} h={11} m={0} />
    <Easel x={640} y={1150} s={1.1} />
    <Person c={BEROUD} x={980} y={1280} s={1.55} f={-1} e={xp(X.confused, { look: [-1, 0] })}
      arms={{ frontElbow: [110, -330], frontHand: [160, -430], backElbow: [-46, -282], backHand: [-56, -198] }} frontProp={<Brush a={-80} paint="#7A8A5A" />} />
    <Person c={GUARD_PALE} x={1580} y={1280} s={1.55} f={-1} e={xp(X.pale, { look: [1, 0], mouth: "o" })}
      arms={{ frontElbow: [110, -270], frontHand: [50, -320], backElbow: [80, -280], backHand: [70, -330] }} />
  </g>
);

// SB19 · row 26b: the acting head's pen falls, and keeps falling, a long way past the desk.
const SB19: React.FC = () => (
  <g>
    <Cam cx={1100} cy={520} zoom={1.2}><PeriodOffice dress="curator" /></Cam>
    <Person c={CURATOR} x={1080} y={1100} s={1.5} f={-1} stance="sit" e={xp(X.blank, { eyeScale: 1.35, pupilScale: 0.3, look: [0.2, 0], mouth: "o" })}
      arms={{ frontElbow: [150, -330], frontHand: [230, -360], backElbow: [60, -320], backHand: [160, -350] }} />
    <Person c={CLERK_PARIS} x={1420} y={1160} s={1.35} f={-1} e={xp(X.sidelong, { look: [1, 0.2], mouth: "o" })}
      arms={{ frontElbow: [120, -380], frontHand: [150, -480], backElbow: [-46, -282], backHand: [-56, -198] }} lean={-14} />
    <rect x={400} y={720} width={1000} height={44} rx={6} fill="#5E3E28" stroke={INK} strokeWidth={4} />
    <rect x={430} y={764} width={940} height={400} fill="#6E4A30" stroke={INK} strokeWidth={4} />
    <path d="M 730 560 L 730 980" {...st(5)} strokeDasharray="4 22" />
    <path d="M 700 860 L 700 990 M 760 860 L 760 990" {...st(5)} />
    <g transform="translate(730 1050) rotate(180)"><Pen /></g>
    <SignText x={800} y={1040} size={44} color="#F3EAD3" anchor="start" weight={900}>still falling...</SignText>
  </g>
);

export const SCENES_A: Record<string, React.FC> = { SB01, SB02, SB03, SB04, SB05, SB06, SB07, SB08, SB09, SB10, SB11, SB12, SB13, SB14, SB15, SB16, SB17, SB18, SB19 };
