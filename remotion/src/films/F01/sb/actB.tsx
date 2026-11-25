// F01 storyboard, Act 2: the hunt (SB20-SB31).
import React from "react";
import { INK, inked } from "../../../sketch/kit";
import { Cam, DaysMissing, Marks, SignText, periodFont, newsFont } from "../../../sets/f01/common";
import { ParisStreet } from "../../../sets/f01/ParisStreet";
import { PeriodOffice } from "../../../sets/f01/PeriodOffice";
import { PeruggiaRoom, RoomExterior, ROOM } from "../../../sets/f01/PeruggiaRoom";
import { SalonCarre } from "../../../sets/f01/SalonCarre";
import { CabaretStage, Leaflet, Newsreel, Panel, WorldMap } from "../../../sets/f01/Inserts";
import { MonaLisa } from "../../../sets/f01/Paintings";
import { Person, ARMS, X, xp } from "../cast/Person";
import { APOLLINAIRE, BERTILLON, DETECTIVE, DETECTIVE_B, GENT, KAFKA, LADY, MAGISTRATE, MORGAN, NEWSBOY, PERUGGIA, PICASSO, POLICE, SINGER, SPY, SureAt, SMOCKMAN } from "../cast/cast";
import { Bouquet, CoffeePot, Cup, Letter, Magnifier, Newspaper, Notebook, Pen, SoupBowl, Spoon, Suitcase, Tweezers, Candle1911 } from "../props";
import { Bubble, Chair, CoveredPainting, FgTable, st } from "./helpers";

/** A Mona Lisa mask over a face (head space overlay). */
export const MonaMask: React.FC = () => (
  <g>
    <clipPath id="monamask"><ellipse cx={20} cy={0} rx={128} ry={150} /></clipPath>
    <g clipPath="url(#monamask)"><MonaLisa cx={20} cy={30.5 * 9.6} w={960} frame="none" look={[0.3, 0]} /></g>
    <ellipse cx={20} cy={0} rx={128} ry={150} {...st(5)} />
    <path d="M -108 -20 L -150 -30 M 148 -20 L 180 -30" {...st(4)} />
  </g>
);

// SB20 · row 27: newsreel: a border guard opens a trunk; leaflets flutter down.
const SB20: React.FC = () => (
  <Newsreel caption="ACTUALITÉS · AOÛT 1911">
    <rect width={1920} height={1080} fill="#D9CDB4" />
    <rect x={0} y={760} width={1920} height={320} fill="#B8AA90" />
    <rect x={150} y={360} width={1640} height={40} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={4} />
    {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={150 + i * 164} y={360} width={82} height={40} fill="#B83A3A" />)}
    <SignText x={1500} y={300} size={60} color="#3A2E26" weight={900}>FRONTIÈRE</SignText>
    <Suitcase x={900} y={980} s={1.6} color="#8A6A48" />
    <path d="M 660 800 L 700 560 L 1140 560 L 1180 800 Z" fill="#6E4A30" stroke={INK} strokeWidth={5} />
    {[[760, 760, "#C9C2B2"], [880, 750, "#9AA58A"], [1000, 760, "#C8A0A0"]].map(([x, y, c], i) => <ellipse key={i} cx={x as number} cy={y as number} rx={80} ry={30} fill={c as string} stroke={INK} strokeWidth={4} />)}
    <Person c={POLICE} x={1380} y={1260} s={1.5} f={-1} e={xp(X.focused, { look: [1, 0.8], lid: 0.2 })}
      arms={{ frontElbow: [160, -260], frontHand: [260, -230], backElbow: [100, -280], backHand: [220, -250] }} lean={14} />
    <Person c={SMOCKMAN} x={420} y={1260} s={1.4} f={1} e={xp(X.panic, { look: [1, 0.3] })} arms={ARMS.shrug} />
    {[[380, 140, -18], [700, 240, 12], [1180, 180, -8], [1640, 470, 16], [260, 560, 8]].map(([x, y, r], i) => <Leaflet key={i} x={x} y={y} rot={r} s={1.1} />)}
    <DaysMissing n={8} x={1500} y={850} s={0.9} />
  </Newsreel>
);

// SB21 · row 28: the newsboy on his crate; a gentleman offended at "insane lover".
const SB21: React.FC = () => (
  <g>
    <Cam cx={960} cy={520} zoom={1.2}><ParisStreet v="kerb" /></Cam>
    <rect x={480} y={960} width={300} height={140} fill="#B08A5A" stroke={INK} strokeWidth={5} />
    <path d="M 480 1010 L 780 1010 M 480 1055 L 780 1055" {...st(4, "#7A5A3A")} />
    <Person c={NEWSBOY} x={620} y={970} s={1.35} f={1} e={xp(X.laugh, { lid: 0.2, look: [0.8, -0.4], mouth: "whoop", eyeScale: 1.1 })}
      arms={{ frontElbow: [140, -400], frontHand: [190, -470], backElbow: [-110, -330], backHand: [-130, -420] }} frontProp={<Newspaper a={-6} headline="LA JOCONDE VOLÉE!" w={360} />} propOver />
    <Person c={GENT} x={1420} y={1240} s={1.6} f={-1} e={X.offended} lean={8}
      arms={{ frontElbow: [80, -280], frontHand: [40, -330], backElbow: [-46, -282], backHand: [-56, -198] }} />
    <rect x={1000} y={975} width={820} height={90} rx={20} fill="#F3EAD3" stroke={INK} strokeWidth={5} /><SignText x={1410} y={1037} size={46} color={INK} weight={900} font={periodFont}>"...what INSANE LOVER...?!"</SignText>
  </g>
);

// SB22 · rows 29-30: Bertillon's thumbprint; the drawer that slides out into the distance.
const SB22: React.FC = () => (
  <g>
    <Cam cx={1000} cy={520} zoom={1.2}><PeriodOffice dress="lab" desk={false} /></Cam>
    {/* the drawer: out of the cabinet, and out, and out, to a vanishing point */}
    <path d="M 880 520 L 1900 640 L 1900 700 L 880 660 Z" fill="#8E765E" stroke={INK} strokeWidth={5} />
    <path d="M 880 520 L 1900 600 L 1900 640 L 880 520 Z" fill="#6E5A44" stroke={INK} strokeWidth={4} />
    {Array.from({ length: 26 }).map((_, i) => {
      const t = i / 26;
      const x = 900 + t * 990;
      const h = 70 - t * 30;
      return <rect key={i} x={x} y={530 + t * 80 - h * 0.6} width={14 - t * 6} height={h} fill="#F6F0DE" stroke="#6B5A4C" strokeWidth={2} />;
    })}
    <Person c={BERTILLON} x={560} y={1250} s={1.6} f={1} e={xp(X.deflated, { look: [1, -0.2], mouth: "o" })}
      arms={{ frontElbow: [150, -360], frontHand: [230, -460], backElbow: [100, -330], backHand: [190, -380] }}
      frontProp={<Tweezers a={-20} card />} backProp={<Magnifier a={-10} r={50} />} />
    <SignText x={1400} y={900} size={46} color={INK} font={periodFont} weight={900}>...and out... and out...</SignText>
  </g>
);

// SB23 · rows 31-32 ★ café rumours; Mr. Sure in a 1911 boater at the next table.
const Yacht: React.FC = () => (
  <g transform="scale(0.9)">
    <path d="M -110 20 L 110 20 L 80 60 L -80 60 Z" {...inked("#F4F1EA")} />
    <path d="M 0 20 L 0 -110 L 80 10 Z" {...inked("#F4F1EA", 4)} />
    <path d="M -130 70 q 20 -10 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0" {...st(4, "#5E7E9A")} />
    <text x={-60} y={46} fontFamily={newsFont} fontWeight={700} fontSize={28} fill={INK}>$</text>
  </g>
);
const SB23: React.FC = () => (
  <g>
    <Cam cx={960} cy={500} zoom={1.15}><ParisStreet v="cafe" /></Cam>
    <Person c={DETECTIVE} x={330} y={1240} s={1.3} f={1} stance="sit" e={xp(X.wonder, { look: [0.4, -0.7], sparkle: 0 })} noHat
      arms={{ frontElbow: [140, -330], frontHand: [200, -380], backElbow: [80, -320], backHand: [190, -390] }} frontProp={<Newspaper a={-4} headline="LE MATIN" />} />
    <Bubble x={420} y={250} w={330} h={240} tail={[360, 520]}><Yacht /></Bubble>
    <Bubble x={820} y={170} w={300} h={220} tail={[600, 560]}>
      <g transform="translate(0 30) scale(0.36)"><Person c={MORGAN} x={0} y={500} s={1} f={1} e={xp(X.stern, { look: [0, 0] })} arms={{ ...ARMS.shrug }} /></g>
      <path d="M -120 -60 l -20 -10 M 120 -60 l 20 -10" {...st(4)} />
    </Bubble>
    <Bubble x={1160} y={250} w={300} h={240} tail={[760, 560]}>
      <g transform="translate(0 40) scale(0.38)"><Person c={SPY} x={0} y={500} s={1} f={1} e={xp(X.smug, { look: [1, 0] })} arms={ARMS.down} /></g>
    </Bubble>
    <Bubble x={640} y={460} w={340} h={220} tail={[500, 600]}>
      <g transform="translate(-170 -110) scale(0.19)"><WorldMap pins={[{ x: 600, y: 650, label: "BRAZIL" }, { x: 1300, y: 300, label: "RUSSIA" }, { x: 1600, y: 380, label: "JAPAN" }]} /></g>
    </Bubble>
    <rect x={1000} y={880} width={420} height={30} rx={8} fill="#E9E2D2" stroke={INK} strokeWidth={5} />
    <path d="M 1210 910 L 1210 1080" {...st(16)} />
    <SureAt x={1470} y={1300} s={1.15} boater facing={1} pose="tieAdjust" brows="sure" eyes="half" mouth="C" lookAt={{ x: -0.8, y: 0 }} curlProud={0.6} />
  </g>
);

// SB24 · row 33 ★ smash cut: one tiny room; soup; the cloth corner lifts: her eyes.
const SB24: React.FC = () => (
  <g>
    <Cam cx={1100} cy={520} zoom={1.3}><PeruggiaRoom light="day" table={false} /></Cam>
    <Chair x={420} y={790} s={1.1} />
    <Person c={PERUGGIA} x={470} y={1080} s={1.55} f={1} stance="sit" e={xp(X.neutral, { lid: 0.35, look: [0.6, 0.6], mouth: "o" })}
      arms={{ frontElbow: [150, -330], frontHand: [130, -430], backElbow: [80, -300], backHand: [190, -330] }} frontProp={<Spoon a={200} soup />} />
    <FgTable x={600} y={720} w={1280} h={400} />
    <SoupBowl x={790} y={732} s={0.9} />
    <CoveredPainting cx={1330} cy={690} w={420} fore={0.5} reveal={0.42} look={[-1, 0.2]} />
    <SignText x={1380} y={1040} size={34} color="#3A2E26" font={periodFont}>the story goes she lay on his kitchen table</SignText>
  </g>
);

// SB25 · rows 34-35: Apollinaire marched out; sepia inset: little stone heads sold to Picasso.
const IberianHead: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -36 50 L -40 -20 Q -36 -60 0 -62 Q 36 -60 40 -20 L 36 50 Z" {...inked("#C9B48E")} />
    <path d="M -24 -18 L -8 -18 M 8 -18 L 24 -18 M 0 -14 L -4 14 L 4 14 M -12 30 L 12 30" {...st(4)} />
  </g>
);
const SB25: React.FC = () => (
  <g>
    <Cam cx={1100} cy={520} zoom={1.2}><PeriodOffice dress="flat" desk={false} /></Cam>
    <Person c={POLICE} x={400} y={1250} s={1.5} f={1} e={xp(X.stern, { look: [1, 0] })} arms={{ frontElbow: [150, -330], frontHand: [250, -350], backElbow: [-46, -282], backHand: [-56, -198] }} />
    <Person c={APOLLINAIRE} x={820} y={1260} s={1.45} f={1} e={xp(X.panic, { look: [-1, 0], tremble: false })} lean={-6}
      arms={{ frontElbow: [120, -300], frontHand: [110, -230], backElbow: [-120, -330], backHand: [-160, -360] }} />
    <Person c={DETECTIVE} x={1150} y={1260} s={1.5} f={-1} e={xp(X.stern, { look: [1, 0.1] })} arms={{ frontElbow: [130, -320], frontHand: [210, -340], backElbow: [-46, -282], backHand: [-56, -198] }} />
    <Panel id="iber" x={1260} y={70} w={600} h={420} sepia>
      <rect width={1920} height={1080} fill="#C9B48E" />
      <rect x={0} y={860} width={1920} height={220} fill="#A8946E" />
      <Person c={SMOCKMAN} x={620} y={1250} s={1.6} f={1} e={xp(X.sidelong, { look: [1, 0], mouth: "smirk" })} arms={{ frontElbow: [160, -330], frontHand: [260, -380], backElbow: [-46, -282], backHand: [-56, -198] }} />
      <IberianHead x={1000} y={560} s={1.8} />
      <Person c={PICASSO} x={1420} y={1250} s={1.6} f={-1} e={xp(X.focused, { look: [1, 0.2], lid: 0.05, eyeScale: 1.1, pupilScale: 1.55, mouth: "o" })} arms={{ frontElbow: [130, -330], frontHand: [230, -380], backElbow: [-46, -282], backHand: [-56, -198] }} />
      <SignText x={1000} y={360} size={70} color="#3A2E26" weight={900}>IBERIAN</SignText>
    </Panel>
    <DaysMissing n={17} x={1640} y={590} s={0.85} />
  </g>
);

// SB26 · row 36: midnight, the Seine: frozen mid-swing, they look at each other.
const SB26: React.FC = () => (
  <g>
    <Cam cx={960} cy={560} zoom={1.1}><ParisStreet v="seine" /></Cam>
    <Person c={PICASSO} x={620} y={1220} s={1.45} f={1} e={xp(X.pale, { look: [1, -0.2], pupilScale: 1.4 })} lean={10}
      arms={{ frontElbow: [170, -360], frontHand: [270, -430], backElbow: [100, -360], backHand: [250, -440] }} />
    <Person c={APOLLINAIRE} x={1360} y={1230} s={1.45} f={-1} e={xp(X.pale, { look: [1, -0.1] })} lean={10}
      arms={{ frontElbow: [170, -360], frontHand: [250, -440], backElbow: [100, -360], backHand: [230, -450] }} />
    <Suitcase x={990} y={560} s={1.1} a={-6} color="#6E4A30" />
    <path d="M 900 420 Q 990 360 1080 420" {...st(5)} strokeDasharray="10 12" />
    <SignText x={1760} y={980} size={40} color="#F2E8C8" weight={900} anchor="end">woof!</SignText>
  </g>
);

// SB27 · row 37 ★ "I have never seen this man." Apollinaire's jaw drops.
const SB27: React.FC = () => (
  <g>
    <Cam cx={1100} cy={520} zoom={1.2}><PeriodOffice dress="magistrate" desk={false} /></Cam>
    <Person c={MAGISTRATE} x={1620} y={1150} s={1.3} f={-1} stance="sit" e={xp(X.stern, { look: [1, 0], lid: 0.5 })}
      arms={{ frontElbow: [140, -320], frontHand: [210, -340], backElbow: [80, -320], backHand: [190, -340] }} />
    <FgTable x={1300} y={760} w={700} h={400} color="#5E3E28" />
    <Person c={APOLLINAIRE} x={430} y={1230} s={1.5} f={1} e={X.jawDrop} arms={{ frontElbow: [130, -300], frontHand: [200, -260], backElbow: [-46, -282], backHand: [-56, -198] }} />
    <Person c={PICASSO} x={1000} y={1250} s={1.5} f={-1} e={xp(X.evasive, { pupilScale: 1.45 })} arms={ARMS.behindBack} lean={-4} />
    <Marks x={1060} y={230} s={0.8} />
  </g>
);

// SB28 · row 39: the queue at the empty wall (flowers, Kafka) / the cabaret chorus in Mona Lisa masks.
const SB28: React.FC = () => (
  <g>
    <rect width={1920} height={1080} fill="#2A2420" />
    <Panel id="queue" x={30} y={30} w={915} h={1020} vb="380 0 1160 1290">
      <SalonCarre spot="empty" flowers />
      <Person c={LADY} x={760} y={1300} s={1.3} f={1} e={xp(X.hurt, { look: [1, -0.4], mouth: "frown" })} arms={{ frontElbow: [130, -300], frontHand: [200, -260], backElbow: [-46, -282], backHand: [-56, -198] }} frontProp={<Bouquet a={70} />} lean={10} />
      <Person c={KAFKA} x={1300} y={1300} s={1.3} f={-1} e={xp(X.focused, { look: [1, 0.6], lid: 0.3 })} arms={{ frontElbow: [120, -330], frontHand: [170, -390], backElbow: [60, -320], backHand: [160, -420] }} frontProp={<Pen a={30} />} backProp={<Notebook a={10} />} />
      <rect x={1180} y={240} width={240} height={64} rx={14} fill="#F3EAD3" stroke={INK} strokeWidth={4} /><SignText x={1300} y={284} size={36} color="#2A211B">F. KAFKA</SignText>
    </Panel>
    <Panel id="cab" x={975} y={30} w={915} h={1020} vb="380 0 1160 1290">
      <CabaretStage />
      {[600, 960, 1320].map((x, i) => (
        <Person key={x} c={SINGER} x={x} y={1200} s={1.15} f={1} e={X.smile} headOverlay={<MonaMask />}
          arms={{ frontElbow: [130, -380], frontHand: [150, -500], backElbow: [-110, -380], backHand: [-150, -500] }} lean={i % 2 ? 6 : -6} />
      ))}
      <SignText x={960} y={260} size={56} color="#FFE9A0" weight={900}>"...except on MONDAYS!"</SignText>
    </Panel>
  </g>
);

// SB29 · rows 40-42 ★ (played straight) the police in the tiny room; a hand on the storeroom latch.
const SB29: React.FC = () => (
  <g>
    <Cam cx={900} cy={540} zoom={1.25}><PeruggiaRoom light="day" table={false} smallDoor /></Cam>
    <Person c={DETECTIVE_B} x={1130} y={1230} s={1.35} f={1} e={xp(X.neutral, { look: [1, 0.3], lid: 0.4, mouth: "o" })}
      arms={{ frontElbow: [120, -330], frontHand: [170, -400], backElbow: [-120, -330], backHand: [-150, -400] }} frontProp={<Notebook a={8} />} />
    <Person c={DETECTIVE} x={790} y={1230} s={1.4} f={-1} e={xp(X.focused, { look: [1, 0.1], lid: 0.35 })}
      arms={{ frontElbow: [170, -290], frontHand: [271, -333], backElbow: [-46, -282], backHand: [-56, -198] }} />
    {/* the latch: drawn over his hand so it reads as gripped */}
    {/* the storeroom latch, over his fingers: she is behind this door */}
    <rect x={358} y={718} width={68} height={19} rx={6} fill="#3A3634" stroke={INK} strokeWidth={3} />
    <circle cx={368} cy={727} r={7} fill="#6A6660" />
    <FgTable x={1180} y={760} w={760} h={400} />
    <Person c={PERUGGIA} x={1620} y={1180} s={1.45} f={-1} e={xp(X.sidelong, { look: [1, 0.1], lid: 0.15, sweat: true, mouth: "flat" })}
      arms={{ frontElbow: [140, -360], frontHand: [210, -430], backElbow: [100, -300], backHand: [200, -320] }} frontProp={<CoffeePot pour a={0} />} />
    <g transform="translate(1310 760)"><Cup rattle /></g>
  </g>
);

// SB30 · row 43: candlelight; the letter to his father. DAYS MISSING: 123.
const SB30: React.FC = () => (
  <g>
    <Cam cx={1100} cy={520} zoom={1.3}><PeruggiaRoom light="candle" table={false} /></Cam>
    <Chair x={480} y={790} s={1.1} />
    <Person c={PERUGGIA} x={540} y={1080} s={1.55} f={1} stance="sit" e={xp(X.dreamy, { mouth: "smile" })}
      arms={{ frontElbow: [170, -300], frontHand: [250, -330], backElbow: [100, -300], backHand: [230, -310] }} frontProp={<Pen a={20} />} />
    <FgTable x={640} y={720} w={1240} h={400} />
    <g transform="translate(980 720) scale(1 0.5)"><rect x={-120} y={-200} width={240} height={190} fill="#F6F0DE" stroke={INK} strokeWidth={6} /></g>
    <Candle1911 x={1180} y={736} s={1.1} />
    <CoveredPainting cx={1520} cy={690} w={360} fore={0.5} reveal={0} />
    <Bubble x={820} y={170} w={340} h={200} tail={[700, 340]}>
      {[[-80, 30], [-20, 30], [40, 30], [-50, -10], [10, -10], [-20, -50]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={34} ry={14} {...inked("#E8C14A", 4)} />)}
    </Bubble>
    <DaysMissing n={123} />
  </g>
);

// SB31 · row 44 ★ MIDPOINT: one man, one painting, a tiny room; outside, her face on every wall.
const SB31: React.FC = () => {
  const win = { x: 600, y: 190, w: 720, h: 600 };
  return (
    <g>
      <RoomExterior win={win}>
        <rect x={win.x} y={win.y} width={win.w} height={win.h} fill="#9AA486" />
        <rect x={win.x} y={win.y} width={win.w} height={win.h} fill="#FFB85A" opacity={0.28} />
        <rect x={win.x} y={win.y + 470} width={win.w} height={130} fill="#8E6440" />
        <MonaLisa cx={win.x + 520} cy={win.y + 330} w={150} frame="none" look={[-0.8, 0.3]} />
        <Person c={PERUGGIA} x={win.x + 240} y={win.y + 820} s={1.15} f={1} stance="sit" e={xp(X.deflated, { look: [1, -0.1] })}
          arms={{ frontElbow: [150, -300], frontHand: [110, -420], backElbow: [80, -290], backHand: [170, -310] }} />
        <rect x={win.x} y={win.y + 520} width={win.w} height={30} fill="#7A5236" stroke={INK} strokeWidth={4} />
      </RoomExterior>
    </g>
  );
};

export const SCENES_B: Record<string, React.FC> = { SB20, SB21, SB22, SB23, SB24, SB25, SB26, SB27, SB28, SB29, SB30, SB31 };
void ROOM;
void Letter;
void Marks;
