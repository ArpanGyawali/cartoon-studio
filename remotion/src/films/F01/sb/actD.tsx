// F01 storyboard, Act 4 + payoff (SB44-SB49) and the two thumbnail roughs (T1, T2).
import React from "react";
import { INK, inked } from "../../../sketch/kit";
import { Cam, Glow, SignText, SpeedLines, periodFont, newsFont } from "../../../sets/f01/common";
import { FlorenceCourt, CageFront, COURT } from "../../../sets/f01/FlorenceCourt";
import { FlorenceHotel, HOTEL } from "../../../sets/f01/FlorenceHotel";
import { SalonCarre } from "../../../sets/f01/SalonCarre";
import { ParisStreet } from "../../../sets/f01/ParisStreet";
import { NewspaperPage, Panel } from "../../../sets/f01/Inserts";
import { FrancisI, Hooks, MonaLisa } from "../../../sets/f01/Paintings";
import { Person, ARMS, X, xp } from "../cast/Person";
import { GUARD, HOTEL_CLERK, JUDGE, LAWYER, PERUGGIA, PERUGGIA_SUIT, PLUMBER, PROSECUTOR, GENT, LADY, DETECTIVE, ProofAt } from "../cast/cast";
import { Bundle, Gavel, Hanky, Letter, Lire, Palm, Suitcase, ThumbFist } from "../props";
import { st } from "./helpers";

const Balloon: React.FC<{ x: number; y: number; s?: number; deflate?: number }> = ({ x, y, s = 1, deflate = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${deflate * 30})`}>
    <clipPath id="ballc"><ellipse cx={0} cy={0} rx={90 - deflate * 30} ry={110 - deflate * 50} /></clipPath>
    <g clipPath="url(#ballc)">
      <rect x={-100} y={-120} width={67} height={240} fill="#3E8A4A" />
      <rect x={-33} y={-120} width={66} height={240} fill="#F4F1EA" />
      <rect x={33} y={-120} width={67} height={240} fill="#C8323B" />
    </g>
    <ellipse cx={0} cy={0} rx={90 - deflate * 30} ry={110 - deflate * 50} {...st(5)} />
    <path d={`M 0 ${110 - deflate * 50} q -10 40 10 80 t -10 80`} {...st(4)} />
    {deflate > 0 ? <path d="M -60 -100 q -20 -20 -40 -10 M 60 -110 q 20 -20 40 -10" {...st(4)} /> : null}
  </g>
);

// SB44 · rows 63-64: the prosecutor raises Francis I; the patriotic balloon deflates.
const SB44: React.FC = () => (
  <g>
    <Cam cx={760} cy={560} zoom={1.15}><FlorenceCourt crowd={false} /></Cam>
    <Person c={PERUGGIA_SUIT} x={440} y={1000} s={1.5} f={1} noHat e={xp(X.blank, { look: [1, -0.3], mouth: "flat" })}
      arms={{ frontElbow: [100, -260], frontHand: [56, -330], backElbow: [-46, -282], backHand: [-56, -198] }} />
    <Cam cx={760} cy={560} zoom={1.15}><CageFront from={0} to={3} /><CageFront from={5} to={8} /></Cam>
    <Balloon x={640} y={200} s={0.9} deflate={0.7} />
    <Person c={PROSECUTOR} x={1450} y={1250} s={1.5} f={-1} e={xp(X.smug, { look: [1, 0] })}
      arms={{ frontElbow: [190, -440], frontHand: [270, -560], backElbow: [110, -460], backHand: [200, -600] }} />
    <FrancisI cx={1020} cy={300} w={260} frame="gilt" />
  </g>
);

// SB45 · row 65: the courtroom laughs; Peruggia doesn't get why.
const SB45: React.FC = () => (
  <g>
    <Cam cx={900} cy={540} zoom={1.05}><FlorenceCourt /></Cam>
    <Person c={PERUGGIA_SUIT} x={340} y={980} s={1.3} f={1} noHat e={xp(X.confused, { look: [1, 0] })} arms={ARMS.shrug} />
    <Cam cx={900} cy={540} zoom={1.05}><CageFront from={0} to={3} /><CageFront from={5} to={8} /></Cam>
    {[[1000, GENT], [1300, LADY], [1600, DETECTIVE], [1850, GENT]].map(([x, c], i) => (
      <Person key={i} c={c as typeof GENT} x={x as number} y={1330} s={1.15} f={-1} e={i % 2 ? X.laugh : X.chuckle} lean={i % 2 ? -10 : 8} arms={{ frontElbow: [80, -300], frontHand: [20, -260], backElbow: [-46, -282], backHand: [-56, -198] }} />
    ))}
    <Person c={JUDGE} x={1000} y={700} s={1.0} f={-1} e={xp(X.chuckle, { look: [1, 0.2] })} arms={{ frontElbow: [110, -330], frontHand: [70, -440], backElbow: [-46, -282], backHand: [-56, -198] }} />
    <Cam cx={900} cy={540} zoom={1.05}>
      <rect x={560} y={360} width={800} height={220} fill="#7A5236" stroke="#6B5A4C" strokeWidth={3} />
      <rect x={530} y={340} width={860} height={30} rx={6} fill="#5E3E28" stroke="#6B5A4C" strokeWidth={3} />
    </Cam>
    <SignText x={1600} y={170} size={64} color={INK} weight={900}>HA HA HA</SignText>
  </g>
);

// SB46 · row 67 (played straight): two Peruggias, two letters; they look at each other and shrug.
const SB46: React.FC = () => (
  <g>
    <rect x={0} y={0} width={960} height={1080} fill="#C9D6C0" />
    <rect x={960} y={0} width={960} height={1080} fill="#E8D3A0" />
    <rect x={0} y={0} width={320} height={60} fill="#3E8A4A" opacity={0.5} /><rect x={320} y={0} width={320} height={60} fill="#F4F1EA" opacity={0.5} /><rect x={640} y={0} width={320} height={60} fill="#C8323B" opacity={0.5} />
    <Person c={PERUGGIA_SUIT} x={420} y={1220} s={1.75} f={1} noHat e={xp(X.hurt, { look: [1, 0], mouth: "flat", blush: false })}
      arms={{ frontElbow: [140, -330], frontHand: [200, -400], backElbow: [-120, -330], backHand: [-170, -410] }} frontProp={<Letter a={8} text="…belongs to Italy" w={200} />} />
    <Person c={PERUGGIA_SUIT} x={1500} y={1220} s={1.75} f={-1} noHat e={xp(X.hurt, { look: [1, 0], mouth: "flat", blush: false })}
      arms={{ frontElbow: [140, -330], frontHand: [200, -400], backElbow: [-120, -330], backHand: [-170, -410] }} frontProp={<Letter a={-8} text="…my fortune" w={200} />} />
    <Lire x={1560} y={300} s={0.8} a={10} />
    <rect x={954} y={0} width={12} height={1080} fill={INK} />
    <MonaLisa cx={960} cy={200} w={110} frame="wood" look={[-1, 0]} />
    <rect x={150} y={990} width={660} height={70} rx={16} fill="#F3EAD3" stroke={INK} strokeWidth={4} /><SignText x={480} y={1038} size={36} color="#2A211B">To Florence: "It belongs to Italy."</SignText>
    <rect x={1110} y={990} width={660} height={70} rx={16} fill="#F3EAD3" stroke={INK} strokeWidth={4} /><SignText x={1440} y={1038} size={36} color="#2A211B">To his father: "My fortune."</SignText>
  </g>
);

// SB47 · rows 68 / 68b: the sentence stamped down / his photo blown into the gutter under SARAJEVO.
const SB47: React.FC = () => (
  <g>
    <rect width={1920} height={1080} fill="#2A2420" />
    <Panel id="stamp" x={30} y={30} w={915} h={1020} vb="0 0 1200 1340">
      <rect width={1200} height={1340} fill="#C9A27A" />
      <g transform="translate(600 420) rotate(-2)">
        <rect x={-460} y={-180} width={920} height={360} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={6} />
        <text x={0} y={-50} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={78} fill="#2A211B">ONE YEAR,</text>
        <text x={0} y={60} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={78} fill="#2A211B">FIFTEEN DAYS</text>
      </g>
      <g transform="translate(600 760) rotate(-10)">
        <rect x={-380} y={-90} width={760} height={180} rx={14} fill="none" stroke="#C8323B" strokeWidth={14} />
        <text x={0} y={40} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={104} fill="#C8323B" letterSpacing={4}>7 MONTHS</text>
      </g>
      <Person c={PERUGGIA_SUIT} x={960} y={1620} s={1.15} f={1} lean={22} e={xp(X.triumph, { look: [1, 0], mouth: "grin" })}
        arms={{ frontElbow: [160, -360], frontHand: [240, -300], backElbow: [-140, -320], backHand: [-220, -260] }} />
      <SpeedLines x={720} y={980} len={300} n={4} gap={40} />
      <g transform="translate(260 1180)"><Gavel a={-40} /></g>
    </Panel>
    <Panel id="gutter" x={975} y={30} w={915} h={1020} vb="0 0 1200 1340">
      <rect width={1200} height={1340} fill="#B8B0A2" />
      <rect x={0} y={900} width={1200} height={440} fill="#8C857A" />
      <rect x={0} y={880} width={1200} height={30} fill="#A9A196" />
      <g transform="translate(260 1080) rotate(-14)">
        <rect x={-200} y={-140} width={400} height={280} fill="#EFE6CC" stroke="#3A2E26" strokeWidth={4} />
        <text x={0} y={-90} textAnchor="middle" fontFamily={newsFont} fontWeight={700} fontSize={40} fill="#2A211B">PERUGGIA FREE</text>
        <g transform="translate(-100 40) scale(0.36)"><Person c={PERUGGIA_SUIT} x={0} y={300} s={1} f={1} noHat e={X.smile} arms={ARMS.down} /></g>
      </g>
      <g transform="translate(-60 -40) scale(0.66)">
        <NewspaperPage masthead="CORRIERE" headline="ARCHDUKE SHOT AT SARAJEVO" sub="28 June 1914" tilt={6} x={300} y={80}>
          <rect x={160} y={350} width={580} height={520} fill="#B8AC90" />
        </NewspaperPage>
      </g>
      <path d="M 100 700 q 80 -40 160 0 t 160 0 M 160 760 q 60 -30 120 0" {...st(5, "#F4F1EA")} />
    </Panel>
  </g>
);

// SB48 · row 69 ★ HOTEL LA GIOCONDA: the clerk folds his arms; two tiny lawyers pop in at the edge.
const SB48: React.FC = () => (
  <g>
    <Cam cx={900} cy={560} zoom={1.05}><FlorenceHotel v="front" sign="GIOCONDA" /></Cam>
    <Person c={HOTEL_CLERK} x={720} y={1180} s={1.5} f={1} e={xp(X.stern, { look: [1, 0], lid: 0.55 })} arms={ARMS.armsFolded} />
    <Person c={PERUGGIA_SUIT} x={1240} y={1180} s={1.5} f={-1} e={xp(X.hurt, { look: [1, -0.4], mouth: "o", blush: false })}
      arms={{ frontElbow: [60, -280], frontHand: [80, -196], backElbow: [-46, -282], backHand: [-56, -198] }} />
    <Suitcase x={1150} y={1050} s={0.6} />
    <Person c={LAWYER} x={1790} y={1120} s={0.62} f={-1} e={xp(X.smile, { look: [1, 0], mouth: "open" })} arms={{ ...ARMS.wave }} />
    <Person c={LAWYER} x={1880} y={1130} s={0.58} f={-1} e={xp(X.kind, { look: [1, 0] })} arms={{ ...ARMS.pointUp }} />
  </g>
);

// SB49 · row 70: the postcard in the window; Proof on the sill nudges it flat.
const SB49: React.FC = () => {
  const w = HOTEL.shopWin;
  return (
    <g>
      <Cam cx={w.x + w.w / 2} cy={w.y + w.h / 2 + 60} zoom={2.2}><FlorenceHotel v="front" sign="GIOCONDA" /></Cam>
      <g transform="translate(960 470) rotate(-8)">
        <rect x={-150} y={-200} width={300} height={400} fill="#EFE6CC" stroke={INK} strokeWidth={5} />
        <MonaLisa cx={0} cy={-10} w={220} frame="none" look={[0.1, 0.1]} />
      </g>
      <ProofAt x={1250} y={880} s={1.05} facing={-1} pose="pawPush" lookAt={{ x: 1, y: 0.3 }} />
      <SignText x={960} y={110} size={44} color="#2A211B" spacing={8}>HOTEL LA GIOCONDA</SignText>
    </g>
  );
};

// T1 · thumbnail A rough: the plumber holds the door for the thief with a big innocent smile and a little wave;
// Peruggia trying hard to belong; her eyes at us.
const T1: React.FC = () => (
  <g>
    <rect width={1920} height={1080} fill="#E9C98A" />
    <Glow id="t1g" cx={980} cy={420} r={900} color="#FFF3D0" o={0.85} />
    <g transform="translate(930 600) scale(0.76) translate(-960 -540)">
      <rect x={720} y={-200} width={520} height={1500} fill="#FFF3D6" stroke="#B8975A" strokeWidth={8} />
      <path d="M 1240 -200 L 1420 -240 L 1420 1340 L 1240 1300 Z" fill="#8A6A48" stroke="#6B5A4C" strokeWidth={6} />
      <Person c={PERUGGIA} x={760} y={1380} s={2.1} f={1} e={xp(X.casual, { look: [1, -0.3], eyeScale: 1.2 })}
        arms={{ frontElbow: [70, -230], frontHand: [-20, -170], backElbow: [-46, -282], backHand: [-56, -198], backHidden: true }}
        between={<g transform="translate(-40 -215) rotate(-6)"><Bundle w={190} h={270} peek look={[-0.2, 0.15]} /></g>} lean={-6} />
      <Person c={PLUMBER} x={1740} y={1500} s={1.95} f={-1} e={xp(X.beam, { lid: 0.9, blush: true })}
        arms={{ frontElbow: [100, -360], frontHand: [146, -358], backElbow: [-140, -270], backHand: [-138, -405] }}
        backProp={<Palm a={-15} skin="#EDB48C" />} backPropOver lean={-6} />
      <path d="M 1420 -240 L 1420 1340" stroke="#5E4630" strokeWidth={14} />
      {[722, 746, 770, 792].map((y, i) => <rect key={y} x={1382 + (i === 3 ? 8 : 0)} y={y - 11} width={50} height={22} rx={11} fill="#EDB48C" stroke={INK} strokeWidth={5} />)}
    </g>
  </g>
);

// T2 · thumbnail B rough: the empty wall; the guard's total-confidence shrug.
const T2: React.FC = () => (
  <g>
    <Cam cx={900} cy={480} zoom={1.7}><SalonCarre spot="none" /></Cam>
    <rect width={1920} height={1080} fill="#9A3E36" opacity={0.35} />
    <Hooks cx={640} y={250} spread={500} s={2.2} pale={{ w: 620, h: 720 }} />
    <Person c={GUARD} x={1380} y={1500} s={2.3} f={1} e={xp(X.smug, { look: [-0.2, 0.1], lid: 0.55 })}
      arms={{ frontElbow: [128, -300], frontHand: [76, -236], backElbow: [-175, -300], backHand: [-150, -440] }} backProp={<g transform="scale(1.3)"><ThumbFist a={-40} /></g>} backPropOver lean={-4} />
  </g>
);

export const SCENES_D: Record<string, React.FC> = { SB44, SB45, SB46, SB47, SB48, SB49, T1, T2 };
void COURT; void PERUGGIA; void Hanky; void inked; void ParisStreet;
