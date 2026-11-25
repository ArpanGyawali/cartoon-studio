// F01 storyboard, Act 3: stuck (SB32-SB43).
import React from "react";
import { INK, inked } from "../../../sketch/kit";
import { Cam, DaysMissing, Glow, Marks, SignText, periodFont, newsFont } from "../../../sets/f01/common";
import { PeruggiaRoom } from "../../../sets/f01/PeruggiaRoom";
import { PeriodOffice } from "../../../sets/f01/PeriodOffice";
import { FlorenceHotel } from "../../../sets/f01/FlorenceHotel";
import { SalonCarre } from "../../../sets/f01/SalonCarre";
import { ParisStreet } from "../../../sets/f01/ParisStreet";
import { Panel } from "../../../sets/f01/Inserts";
import { Castiglione, MonaLisa } from "../../../sets/f01/Paintings";
import { Person, ARMS, X, xp } from "../cast/Person";
import { Stache } from "../cast/costume";
import { DINER, BUTLER, DUVEEN, GERI, HOTEL_CLERK, ITALIAN_POLICE, ITALIAN_POLICE_B, LADY, PERUGGIA, PERUGGIA_SHIRT, PERUGGIA_SUIT, POGGI, SMOCKMAN, WORKMAN, KAFKA, GENT, CHIEF } from "../cast/cast";
import { Cuffs, Finger, Letter, Lire, Magnifier, Mandolin, Pen, Phone1911, Postcards, Twang, WhiteCase } from "../props";
import { Chair, FgTable, st } from "./helpers";

const Saw: React.FC<{ a?: number }> = ({ a = 0 }) => (
  <g transform={`rotate(${a})`}>
    <rect x={-40} y={-24} width={50} height={48} rx={12} {...inked("#8A5A36", 4)} />
    <path d="M 10 -20 L 230 -10 L 230 22 L 10 24 Z" {...inked("#C9CED4", 4)} />
    <path d="M 20 24 l 10 10 l 10 -10 l 10 10 l 10 -10 l 10 10 l 10 -10 l 10 10 l 10 -10 l 10 10 l 10 -10 l 10 10 l 10 -10 l 10 10 l 10 -10 l 10 10 l 10 -10 l 10 10 l 10 -10 l 10 10 l 10 -10" {...st(3)} />
  </g>
);

// SB32 · row 45: two years go by; he builds her a white wooden case with a false bottom.
const SB32: React.FC = () => (
  <g>
    <Cam cx={1000} cy={540} zoom={1.25}><PeruggiaRoom view="snow" table={false} /></Cam>
    <g transform="translate(1420 140) rotate(4)">
      <rect x={0} y={0} width={220} height={250} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={4} />
      <text x={110} y={90} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={60} fill="#9A2E2A">1912</text>
      {[[30, -60, -20], [150, -90, 25], [-60, 40, -35]].map(([x, y, r], i) => <rect key={i} x={x} y={y} width={90} height={100} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={3} transform={`rotate(${r} ${x} ${y})`} />)}
    </g>
    <WhiteCase x={1100} y={1010} s={1.05} open />
    <g transform="translate(1100 760) rotate(-24)"><MonaLisa cx={0} cy={0} w={180} frame="none" look={[-1, 0.2]} /></g>
    <Person c={PERUGGIA_SHIRT} x={560} y={1220} s={1.6} f={1} lean={20} sink={10} e={xp(X.smile, { look: [1, 0.6], lid: 0.4, blush: true })}
      arms={{ frontElbow: [230, -300], frontHand: [330, -330], backElbow: [130, -320], backHand: [300, -380] }} />
    <rect x={300} y={1000} width={420} height={40} fill="#F1EDE3" stroke={INK} strokeWidth={4} transform="rotate(-6 500 1020)" />
    <g transform="translate(420 1060)"><Saw a={-10} /></g>
    <SignText x={1360} y={640} size={48} color={INK} weight={900}>click!</SignText>
  </g>
);

// SB33 · row 46: the Raphael in her spot, deeply uncomfortable.
const SB33: React.FC = () => (
  <g>
    <Cam cx={960} cy={470} zoom={2.1}><SalonCarre spot="raphael" /></Cam>
    <Person c={WORKMAN} x={260} y={1240} s={1.35} f={1} e={xp(X.focused, { look: [1, -0.6] })} arms={{ frontElbow: [150, -420], frontHand: [230, -530], backElbow: [-46, -282], backHand: [-56, -198] }} />
    <Person c={SMOCKMAN} x={1680} y={1240} s={1.35} f={-1} e={xp(X.neutral, { look: [1, -0.6], mouth: "flat" })} arms={{ frontElbow: [150, -420], frontHand: [230, -530], backElbow: [-46, -282], backHand: [-56, -198] }} />
    <SignText x={960} y={1040} size={34} color="#F3EAD3">Raphael · Portrait of Baldassare Castiglione · December 1912</SignText>
  </g>
);

// SB34 · row 47: London; he tells Duveen everything; Duveen points firmly back towards Paris.
const SB34: React.FC = () => (
  <g>
    <Cam cx={960} cy={520} zoom={1.15}><PeriodOffice dress="duveen" desk={false} /></Cam>
    <Person c={PERUGGIA_SUIT} x={1260} y={1240} s={1.7} f={-1} noHat e={xp(X.triumph, { look: [1, -0.2], mouth: "cheer" })}
      arms={{ frontElbow: [160, -400], frontHand: [230, -520], backElbow: [-130, -400], backHand: [-170, -520] }} lean={-6} />
    <Person c={DUVEEN} x={640} y={1260} s={1.55} f={-1} e={xp(X.stern, { look: [-1, 0] })}
      arms={{ frontElbow: [170, -420], frontHand: [300, -450], backElbow: [-46, -282], backHand: [-56, -198] }} frontProp={<Finger />} propOver lean={-4} />
    <g transform="translate(60 330)">
      <rect x={0} y={0} width={260} height={90} rx={8} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={4} />
      <text x={130} y={62} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={50} fill="#3A2E26">← PARIS</text>
    </g>
    <SignText x={1540} y={1040} size={34} color="#F3EAD3">London, July 1913</SignText>
  </g>
);

// SB35 · rows 48 / 49b: signing "Leonard V." with an enormous flourish; the second letter to ROME.
const SB35: React.FC = () => (
  <g>
    <Cam cx={1100} cy={520} zoom={1.3}><PeruggiaRoom light="day" table={false} /></Cam>
    <Chair x={380} y={790} s={1.1} />
    <Person c={PERUGGIA} x={430} y={1080} s={1.55} f={1} stance="sit" e={xp(X.proud, { look: [1, 0.5], lid: 0.45 })}
      arms={{ frontElbow: [200, -300], frontHand: [320, -360], backElbow: [100, -300], backHand: [230, -300] }} frontProp={<Pen a={30} />} />
    <FgTable x={560} y={720} w={1320} h={400} />
    <g transform="translate(980 600)">
      <rect x={-200} y={-200} width={400} height={300} fill="#F6F0DE" stroke={INK} strokeWidth={5} transform="rotate(-3)" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M -170 ${-160 + i * 34} L ${150 - (i % 2) * 40} ${-160 + i * 34}`} {...st(5, "#8A8070")} />)}
      <text x={-20} y={60} textAnchor="middle" fontFamily={periodFont} fontStyle="italic" fontWeight={900} fontSize={84} fill="#2E3A55">Leonard V.</text>
      <path d="M -220 80 C -100 140 160 40 250 120 C 330 190 120 230 40 180 C -20 140 200 -10 330 10" {...st(7, "#2E3A55")} />
    </g>
    <g transform="translate(1500 680) rotate(4)">
      <rect x={-150} y={-90} width={300} height={170} fill="#EFE6CC" stroke={INK} strokeWidth={5} />
      <path d="M -150 -90 L 0 10 L 150 -90" {...st(4)} />
      <text x={0} y={60} textAnchor="middle" fontFamily={newsFont} fontWeight={700} fontSize={44} fill="#9A2E2A">ROMA</text>
    </g>
    <g transform="translate(1200 330) rotate(-6)">
      <rect x={0} y={0} width={360} height={110} fill="#EFE6CC" stroke="#3A2E26" strokeWidth={3} />
      <text x={180} y={44} textAnchor="middle" fontFamily={newsFont} fontWeight={700} fontSize={30} fill="#2A211B">Antiques bought.</text>
      <text x={180} y={86} textAnchor="middle" fontFamily={newsFont} fontWeight={700} fontSize={30} fill="#2A211B">A. GERI, FLORENCE</text>
    </g>
    <SignText x={1300} y={300} size={40} color={INK} weight={900} anchor="start">ta-daa!</SignText>
  </g>
);

// SB36 · row 49: Geri's eyebrow climbs off his face; Poggi opens his folder of Louvre photos.
const SB36: React.FC = () => (
  <g>
    <Cam cx={1000} cy={520} zoom={1.2}><PeriodOffice dress="uffizi" desk={false} /></Cam>
    <Person c={GERI} x={540} y={1250} s={1.6} f={1} e={X.eyebrow}
      arms={{ frontElbow: [140, -330], frontHand: [200, -400], backElbow: [-46, -282], backHand: [-56, -198] }} frontProp={<Letter a={6} text="Leonard V." />} />
    <path d="M 640 200 l 14 -40 M 600 210 l -10 -40" {...st(5)} />
    <Person c={POGGI} x={1340} y={1260} s={1.45} f={-1} lean={7} e={xp(X.polite, { look: [1, 0.3], lid: 0.3, mouth: "o" })}
      arms={{ frontElbow: [130, -300], frontHand: [210, -360], backElbow: [80, -300], backHand: [200, -370] }}
      between={<g transform="translate(230 -380)">
        <path d="M -150 -100 L 0 -110 L 150 -100 L 150 100 L 0 110 L -150 100 Z" fill="#C9A86A" stroke={INK} strokeWidth={5} />
        <rect x={-130} y={-80} width={110} height={160} fill="#F6F0DE" stroke={INK} strokeWidth={3} />
        <MonaLisa cx={-75} cy={0} w={80} frame="none" sepia />
        <rect x={20} y={-80} width={110} height={160} fill="#F6F0DE" stroke={INK} strokeWidth={3} />
        <g transform="translate(75 0) scale(0.9)"><path d="M -30 -40 L 30 -40 L 30 40 L -30 40 Z" fill="#D8CCAE" /><path d="M -20 -20 l 20 30 l 14 -20" {...st(3, "#6B5A4C")} /></g>
      </g>} />
  </g>
);

// SB37 · rows 50-51: Geri's shop, blinds down. "Five hundred thousand lire." Geri doesn't blink.
const SB37: React.FC = () => (
  <g>
    <Cam cx={900} cy={520} zoom={1.15}><PeriodOffice dress="shop" blinds desk={false} /></Cam>
    <Person c={PERUGGIA_SUIT} x={560} y={1250} s={1.6} f={1} noHat e={xp(X.proud, { look: [1, 0], lid: 0.4, mouth: "smile" })}
      arms={{ frontElbow: [120, -300], frontHand: [60, -330], backElbow: [-46, -282], backHand: [-56, -198] }} />
    <Lire x={760} y={420} s={1.1} a={-6} />
    <Person c={GERI} x={1350} y={1250} s={1.6} f={-1} e={xp(X.unblinking, { lid: 0.45 })} arms={ARMS.behindBack} />
    <DaysMissing n={842} />
  </g>
);

// SB38 · row 53 ★ the trunk: a mandolin mid-air; Geri's and Poggi's faces sinking.
const SB38: React.FC = () => (
  <g>
    <Cam cx={900} cy={560} zoom={1.05}><FlorenceHotel v="room" /></Cam>
    <Person c={POGGI} x={260} y={1010} s={1.15} f={1} stance="sit" e={xp(X.sinking, { look: [1, -0.5] })} arms={{ frontElbow: [130, -320], frontHand: [170, -280], backElbow: [60, -300], backHand: [150, -290] }} />
    <Person c={GERI} x={620} y={990} s={1.2} f={1} stance="sit" e={xp(X.sinking, { look: [1, -0.6] })} arms={{ frontElbow: [130, -320], frontHand: [170, -280], backElbow: [60, -300], backHand: [150, -290] }} />
    <WhiteCase x={1250} y={1040} s={0.9} open />
    <Person c={PERUGGIA_SUIT} x={1580} y={1120} s={1.25} f={-1} noHat lean={-12} e={xp(X.triumph, { look: [-0.4, -1], mouth: "grin" })}
      arms={{ frontElbow: [120, -460], frontHand: [140, -600], backElbow: [-46, -282], backHand: [-56, -198] }} />
    <Mandolin x={1120} y={290} s={0.9} a={-30} />
    <Twang x={1120} y={300} />
    {/* what came out first: shoes, a mangled hat, pliers, plastering tools, brushes */}
    <g>
      <ellipse cx={880} cy={1000} rx={60} ry={24} {...inked("#5A3A26")} />
      <ellipse cx={960} cy={1030} rx={60} ry={24} {...inked("#5A3A26")} />
      <path d="M 1360 1040 Q 1380 980 1440 990 Q 1500 980 1490 1040 Z" {...inked("#4A4644")} />
      <path d="M 1100 1060 L 1180 1040 M 1110 1076 L 1190 1060" {...st(9, "#8A9098")} />
      <rect x={1010} y={1050} width={90} height={18} rx={4} {...inked("#B9BFC6", 3.5)} transform="rotate(12 1050 1060)" />
    </g>
  </g>
);

// SB39 · row 54 ★ the reveal, played straight: red silk, her face in warm light, two men lean in.
// Peruggia presents her, proud as if he had painted her himself.
const SB39: React.FC = () => (
  <g>
    <Cam cx={900} cy={540} zoom={1.2}><FlorenceHotel v="room" /></Cam>
    <rect width={1920} height={1080} fill="#2A1E1A" opacity={0.42} />
    <Glow id="reveal" cx={1130} cy={430} r={520} color="#FFD27A" o={0.7} />
    <WhiteCase x={1130} y={1060} s={0.85} open />
    <path d="M 960 230 Q 1130 170 1300 230 L 1330 760 Q 1220 830 1130 760 Q 1040 830 930 760 Z" fill="#B8323A" stroke={INK} strokeWidth={5} />
    <path d="M 1130 760 Q 1120 900 1060 990 M 930 760 Q 900 880 940 990" {...st(5, "#8A2028")} />
    <MonaLisa cx={1130} cy={470} w={250} frame="none" look={[-0.4, 0.1]} />
    <Person c={GERI} x={250} y={1250} s={1.6} f={1} lean={10} e={xp(X.wonder, { look: [1, -0.2], lid: 0.3 })}
      arms={{ frontElbow: [120, -330], frontHand: [150, -420], backElbow: [-46, -282], backHand: [-56, -198] }} />
    <Person c={POGGI} x={1640} y={1260} s={1.45} f={-1} lean={18} e={xp(X.wonder, { look: [1, 0.1], sparkle: 0.6 })}
      arms={{ frontElbow: [120, -300], frontHand: [110, -380], backElbow: [-46, -282], backHand: [-56, -198] }} />
    <Person c={PERUGGIA_SUIT} x={720} y={1250} s={1.6} f={1} noHat e={xp(X.proud, { look: [0.8, -0.3], lid: 0.55, mouth: "beam", blush: true, tilt: -12 })}
      arms={{ frontElbow: [220, -360], frontHand: [300, -440], backElbow: [60, -290], backHand: [70, -360] }} />
  </g>
);

// SB40 · rows 55-56: he hands her over, hand on heart / the clerk vaults the counter.
const SB40: React.FC = () => (
  <g>
    <rect width={1920} height={1080} fill="#2A2420" />
    <Panel id="hand" x={30} y={30} w={915} h={1020} vb="300 0 1200 1340">
      <FlorenceHotel v="room" />
      <Person c={PERUGGIA_SUIT} x={620} y={1330} s={1.5} f={1} noHat e={X.dreamy} arms={{ frontElbow: [100, -260], frontHand: [56, -330], backElbow: [-46, -282], backHand: [-56, -198] }} />
      <Person c={POGGI} x={1180} y={1340} s={1.35} f={-1} e={xp(X.polite, { look: [1, 0.2] })}
        arms={{ frontElbow: [130, -300], frontHand: [200, -360], backElbow: [80, -300], backHand: [190, -360] }}
        between={<g transform="translate(200 -380) rotate(-4)"><rect x={-120} y={-160} width={240} height={320} rx={18} fill="#B8323A" stroke={INK} strokeWidth={5} /></g>} />
      <SignText x={900} y={180} size={46} color={INK} weight={900}>"What a patriot."</SignText>
    </Panel>
    <Panel id="vault" x={975} y={30} w={915} h={1020} vb="300 0 1300 1450">
      <FlorenceHotel v="lobby" />
      <Person c={HOTEL_CLERK} x={1050} y={860} s={1.2} f={-1} rot={-22} e={xp(X.shocked, { look: [1, 0.2] })}
        arms={{ frontElbow: [160, -380], frontHand: [260, -440], backElbow: [-120, -300], backHand: [-180, -260] }} />
      <Person c={GERI} x={560} y={1400} s={1.3} f={-1} e={xp(X.sidelong, { look: [-1, -0.3] })} arms={{ frontElbow: [110, -280], frontHand: [60, -300], backElbow: [-46, -282], backHand: [-56, -198] }}
        between={<g transform="translate(-40 -300)"><rect x={-110} y={-150} width={220} height={300} rx={18} fill="#B8323A" stroke={INK} strokeWidth={5} /></g>} />
      <Person c={POGGI} x={860} y={1420} s={1.15} f={-1} e={xp(X.pale, { look: [-1, -0.3] })} arms={ARMS.down} />
      <SignText x={950} y={110} size={50} color={INK} weight={900}>"Is that hotel property?"</SignText>
    </Panel>
  </g>
);

// SB41 · rows 57 / 57b: the cracks match under the magnifier / a curator hangs up at dinner.
const SB41: React.FC = () => (
  <g>
    <rect width={1920} height={1080} fill="#2A2420" />
    <Panel id="crack" x={30} y={30} w={915} h={1020} vb="0 0 1200 1340">
      <rect width={1200} height={1340} fill="#B6A080" />
      <g transform="translate(330 560)">
        <rect x={-260} y={-380} width={520} height={760} fill="#8E9D84" stroke={INK} strokeWidth={5} />
        <path d="M -200 -200 L -80 -120 L -20 -160 L 80 -40 L 200 -80 M -80 -120 L -60 20" {...st(4, "#3A2A1E")} />
      </g>
      <g transform="translate(900 560)">
        <rect x={-240} y={-330} width={480} height={660} fill="#E8DCC0" stroke={INK} strokeWidth={5} />
        <rect x={-200} y={-290} width={400} height={540} fill="#B8AC90" />
        <path d="M -180 -150 L -60 -70 L 0 -110 L 100 10 L 180 -30 M -60 -70 L -40 70" {...st(4, "#3A2A1E")} />
        <text x={0} y={300} textAnchor="middle" fontFamily={newsFont} fontWeight={700} fontSize={30} fill="#3A2E26">MUSÉE DU LOUVRE · photo</text>
      </g>
      <g transform="translate(560 940)"><Magnifier a={-30} r={130} /></g>
      <Person c={POGGI} x={600} y={1700} s={1.2} f={1} e={xp(X.focused, { look: [0.6, -0.8], lid: 0.2, mouth: "o" })} arms={ARMS.down} />
      <SignText x={600} y={140} size={70} color={INK} weight={900}>click.</SignText>
    </Panel>
    <Panel id="dinner" x={975} y={30} w={915} h={1020} vb="300 0 1300 1450">
      <PeriodOffice dress="dinner" desk={false} />
      <Person c={DINER} x={760} y={1500} s={1.5} f={1} stance="sit" e={X.chuckle} arms={{ frontElbow: [120, -380], frontHand: [80, -520], backElbow: [-46, -282], backHand: [-56, -198] }} frontProp={<Phone1911 a={180} />} propOver />
      <FgTable x={300} y={1100} w={1300} h={400} cloth="#F4F1EA" />
      <Person c={BUTLER} x={1360} y={1460} s={1.4} f={-1} e={xp(X.bored, { look: [1, 0] })} arms={{ frontElbow: [120, -330], frontHand: [200, -360], backElbow: [-46, -282], backHand: [-56, -198] }}
        frontProp={<ellipse cx={20} cy={-10} rx={120} ry={22} {...inked("#C9CED4", 4)} />} />
      <rect x={600} y={290} width={700} height={100} rx={20} fill="#F3EAD3" stroke={INK} strokeWidth={5} /><SignText x={950} y={360} size={56} color={INK} weight={900}>"Impossible!" *click*</SignText>
    </Panel>
  </g>
);

// SB42 · row 58: "Me?" Italian law disagreed: moustache droops one side; the cuffs.
const SB42: React.FC = () => (
  <g>
    <Cam cx={1000} cy={540} zoom={1.15}><FlorenceHotel v="room" /></Cam>
    <Person c={{ ...PERUGGIA_SUIT, stache: undefined }} x={680} y={1250} s={1.6} f={1} noHat e={xp(X.shocked, { look: [1, 0], mouth: "o", sweat: true })}
      headOverlay={<Stache kind="waxed" color="#2A1C14" droop={1} />}
      arms={{ frontElbow: [110, -270], frontHand: [56, -330], backElbow: [-90, -300], backHand: [-150, -380] }} backProp={<Postcards a={-30} />} />
    <Person c={ITALIAN_POLICE} x={1320} y={1250} s={1.5} f={-1} e={xp(X.stern, { look: [1, 0] })}
      arms={{ frontElbow: [150, -320], frontHand: [230, -360], backElbow: [-46, -282], backHand: [-56, -198] }} />
    <Cuffs x={1020} y={700} s={1.4} />
    <Person c={ITALIAN_POLICE_B} x={1700} y={1250} s={1.45} f={-1} e={xp(X.stern, { look: [1, 0.1] })} arms={ARMS.behindBack} />
    <SignText x={300} y={150} size={46} color={INK} weight={900}>"Me?"</SignText>
  </g>
);

// SB43 · rows 59-60: the Raphael carried off, still uncomfortable / the queue round the block. DAYS MISSING stops at 867.
const SB43: React.FC = () => (
  <g>
    <rect width={1920} height={1080} fill="#2A2420" />
    <Panel id="raph" x={30} y={30} w={915} h={1020} vb="200 0 1300 1450">
      <SalonCarre spot="mona" monaLook={[0.6, 0]} />
      <Person c={WORKMAN} x={500} y={1460} s={1.3} f={1} e={xp(X.strain, { lid: 0.5 })} arms={{ frontElbow: [140, -400], frontHand: [230, -470], backElbow: [-46, -282], backHand: [-56, -198] }} />
      <Castiglione cx={850} cy={900} w={300} frame="gilt" rot={-10} panic={1} />
      <Person c={SMOCKMAN} x={1200} y={1460} s={1.3} f={-1} e={xp(X.strain, { lid: 0.5 })} arms={{ frontElbow: [140, -400], frontHand: [220, -470], backElbow: [-46, -282], backHand: [-56, -198] }} />
      <DaysMissing n={867} x={1150} y={120} s={1.3} stopped />
    </Panel>
    <Panel id="queue2" x={975} y={30} w={915} h={1020} vb="200 0 1300 1450">
      <ParisStreet v="louvre" />
      {Array.from({ length: 16 }).map((_, i) => {
        const t = i / 15;
        const x = 1500 - t * 1250;
        const y = 1160 + Math.sin(t * 9) * 60 - t * 80;
        const c = [LADY, GENT, KAFKA, CHIEF, SMOCKMAN][i % 5];
        return <Person key={i} c={c} x={x} y={y + 300} s={0.55 + (1 - t) * 0.45} f={-1} e={xp(X.smile, { look: [1, -0.2] })} arms={ARMS.down} />;
      })}
      <SignText x={850} y={160} size={56} color={INK} weight={900}>100,000 in two days</SignText>
    </Panel>
  </g>
);

export const SCENES_C: Record<string, React.FC> = { SB32, SB33, SB34, SB35, SB36, SB37, SB38, SB39, SB40, SB41, SB42, SB43 };
void Marks;
