// Act 3, rows 45-47: two years as roommates; the uncomfortable Raphael; Duveen's advice.
import React from "react";
import { Sequence } from "remotion";
import { useFilmOffset } from "../../anim/clock";
import { sureMouth } from "../act2/kit";
import { INK, inked } from "../../../../sketch/kit";
import { Cam, SignText, periodFont } from "../../../../sets/f01/common";
import { PeruggiaRoom, type RoomWindow } from "../../../../sets/f01/PeruggiaRoom";
import { PeriodOffice } from "../../../../sets/f01/PeriodOffice";
import { SalonCarre } from "../../../../sets/f01/SalonCarre";
import { Castiglione, MonaLisa } from "../../../../sets/f01/Paintings";
import { bump, cut, dip, env, freeze, headTilt, lerp, nod, pop, push, punchIn, punchlineHold, ramp, shrug, shake, sweatDrop, doubleTake, tremble, wobble, A, lineOff, lineOn, rowFrom, rowTo, useFilmFrame } from "./api";
import { ARMS, X, xp } from "../../cast/Person";
import { SureAt, COWORKER_B, DUVEEN, PERUGGIA_SHIRT, PERUGGIA_SUIT, SMOCKMAN, WORKMAN } from "../../cast/cast";
import { Hat } from "../../cast/costume";
import { BrassHandle, Bundle, Cup, Finger } from "../../props";
import { Chair, FgTable } from "../../sb/helpers";
import { reachFront } from "../../anim/ik";
import { Performer } from "../../anim/Performer";
import { Shot } from "../../anim/Shot";
import { aim, chatter, Cloud, Hammer, headOf, headShake, LandMarks, Saw, st, TrunkBack, TrunkFront, type Pt } from "./parts";

const NA = "r045_narrator_a";
const NB = "r045_narrator_b";
const NC = "r045_narrator_c";

// =============== ROW 45 ===============
const R45 = rowFrom("45");
const ROOMMATE = A("45", { line: NB, word: "roommate" });
const SAMEROOM = lineOn(NB) - 3;
export const DAMP = lineOn(NC) - 6;
export const DRIP = A("45", { line: NC, word: "damp" }) + 4;
const WIPE = A("45", { line: NC, word: "worried" }) + 4;
const FRIEND = A("45", { line: NC, word: "so" }) - 2;
const TAKES = A("45", { line: NC, word: "friend" });
const SHUT = A("45", { line: NC, word: "kept" });
export const BACK = A("45", { line: NC, word: "her", n: 0 });
const THEN = A("45", { line: NC, word: "then" }) - 4;
export const HAMMER0 = A("45", { line: NC, word: "wooden" });
const WITH = A("45", { line: NC, word: "with" }) - 5;
const FALSE_ = A("45", { line: NC, word: "false" });
export const BOTTOM = A("45", { line: NC, word: "bottom", off: 0.1 }); // the click (rough-cut cue)
const E45 = rowTo("45");
export const R45_MARKS = { R45, BACK, SHUT, THEN };

// the seasons outside the window, with matching accessories for both roommates
const SEASON: [number, RoomWindow, "scarf" | "boater" | "none"][] = [
  [R45, "snow", "scarf"],
  [R45 + 30, "spring", "boater"],
  [R45 + 44, "snow", "scarf"],
  [SAMEROOM, "spring", "boater"],
  [ROOMMATE - 4, "snow", "scarf"],
];
const seasonAt = (f: number) => [...SEASON].reverse().find((s) => f >= s[0]) ?? SEASON[0];

const Scarf: React.FC<{ w: number; k: number }> = ({ w, k }) => (
  <g transform={`scale(${k} ${k})`}>
    <path d={`M ${-w} -16 Q 0 26 ${w} -16 L ${w + 4} 26 Q 0 66 ${-w - 4} 26 Z`} {...inked("#C8463A", 4.5)} />
    <path d={`M ${w * 0.45} 30 L ${w * 0.35} 150 L ${w * 0.8} 156 L ${w * 0.82} 24 Z`} {...inked("#C8463A", 4.5)} />
    <path d={`M ${w * 0.38} 110 L ${w * 0.81} 116 M ${-w * 0.6} -4 L ${-w * 0.64} 36 M 0 8 L 0 44`} {...st(8, "#F3E6C8")} />
  </g>
);

const CAL: [number, string][] = [[R45, "1911"], [A("45", { line: NA, word: "years" }) + 2, "1912"], [A("45", { line: NA, word: "by" }) + 2, "1913"]];
const Calendar: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const f = useFilmFrame();
  const i = CAL.map((c) => f >= c[0]).lastIndexOf(true);
  return (
    <g transform={`translate(${x} ${y}) rotate(-3)`}>
      <rect x={-110} y={-70} width={220} height={200} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={4} />
      <rect x={-110} y={-70} width={220} height={44} fill="#9A2E2A" stroke="#3A2E26" strokeWidth={4} />
      <text x={0} y={76} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={80} fill="#3A2E26">{CAL[Math.max(0, i)][1]}</text>
      {CAL.slice(1).map(([at], j) => {
        const t = (f - at) / 22;
        return t > 0 && t < 1 ? (
          <g key={j} transform={`translate(${t * 340} ${-120 * Math.sin(t * 2.4) + 260 * t * t}) rotate(${t * 200})`} opacity={1 - t * t}>
            <rect x={-100} y={-40} width={200} height={170} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={4} />
            <text x={0} y={76} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={80} fill="#3A2E26">{CAL[j][1]}</text>
          </g>
        ) : null;
      })}
    </g>
  );
};

const PA = { c: PERUGGIA_SHIRT, x: 600, y: 1220, s: 1.62, f: 1 as const };
const ML = { x: 1340, y: 560, w: 330 };
const mlFace: Pt = [ML.x, ML.y - 0.305 * ML.w];

// the subscribe sign: drops on two ropes after "Same roommate." and both of them look up at it
export const SIGN = lineOff(NB) + 4;
// Mr. Sure leans in to boast (slower than the sign)
const SURE45 = "r045_sure";
export const SIN = lineOn(SURE45) - 12;
const SOUT = lineOff(SURE45);
export const BOAST = SOUT;
const SureCameo: React.FC = () => {
  const f = useFilmFrame();
  const off = useFilmOffset();
  const r = (g: number) => g - SIN;
  if (f < SIN) return null;
  const talking = f >= lineOn(SURE45) - 2 && f < SOUT + 2;
  return (
    <g transform={`translate(${lerp(520, 0, ramp(f, SIN, SIN + 10, "pop"))} 0) rotate(-7 1790 1250)`}>
      <Sequence from={SIN - off} durationInFrames={DAMP - SIN + 2} layout="none">
        <SureAt
          x={1760} y={1250} s={1.05} badge={false} facing={-1}
          poseKeys={[{ at: -60, value: "tieAdjust" }, { at: r(lineOn(SURE45)) - 4, value: "catchphrase" }, { at: r(SOUT) + 3, value: "armsFolded" }]}
          mouth={talking ? sureMouth(SURE45, f) : f >= SOUT ? "C" : "X"}
          brows={f < SOUT ? "sure" : "smug"} eyes={f > SOUT + 2 ? "half" : "open"}
          lookAt={{ x: f < SOUT ? 0.8 : 0.1, y: 0 }}
          hits={[r(lineOn(SURE45)) + 2]}
          glint={ramp(f, SOUT + 3, SOUT + 9)}
        />
      </Sequence>
    </g>
  );
};
const Sign: React.FC = () => {
  const f = useFilmFrame();
  if (f < SIGN) return null;
  const d = ramp(f, SIGN, SIGN + 11, "pop");
  const sway = 2.2 * wobble(f, SIGN + 4, 40, 2) + 0.5 * Math.sin(f * 0.09);
  return (
    <g transform={`translate(960 ${lerp(-330, 0, d)}) rotate(${sway} 0 -220)`}>
      <path d="M -380 -260 V 30 M 380 -260 V 30" {...st(11, "#6B4A2E")} />
      <rect x={-520} y={26} width={1040} height={216} rx={14} {...inked("#E9C98A", 7)} />
      <path d="M -520 96 q 260 14 520 0 t 520 0 M -520 178 q 260 -12 520 0 t 520 0" fill="none" stroke="#D2AC68" strokeWidth={4} />
      <text y={112} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={66} fill="#3A2E26">He waited two years.</text>
      <text y={198} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={66} fill="#B4332A">Subscribing takes one second.</text>
    </g>
  );
};

const Roommates: React.FC = () => {
  const f = useFilmFrame();
  const [at, view, acc] = seasonAt(f);
  const k = ramp(f, at, at + 7, "pop");
  const ks = at === R45 ? 1 : k;
  const up = ramp(f, SIGN + 10, SIGN + 16) * (1 - ramp(f, SIGN + 34, SIGN + 40));
  const look: Pt = [lerp(lerp(-1.2, 0, ramp(f, R45 + 10, R45 + 17)), -1.1, ramp(f, ROOMMATE, ROOMMATE + 6) * (1 - ramp(f, ROOMMATE + 12, ROOMMATE + 18))) - 0.3 * up + 1.2 * ramp(f, SIN + 4, SIN + 10) * (1 - ramp(f, SOUT + 14, SOUT + 20)), -1 * up];
  const lids = lerp(0.2, 0.75, ramp(f, ROOMMATE + 12, ROOMMATE + 18));
  return (
    <Shot
      from={R45} to={DAMP} clamp={false}
      set={<><Cam cx={850} cy={470} zoom={1.25}><PeruggiaRoom view={view} table={false} bed={false} /></Cam><Calendar x={300} y={240} /></>}
      overlay={<Sign />}
      cam={[
        cut(R45, aim(mlFace, 3.1, 960, 520)), // re-hook: her face, eyes land on us
        push(R45 + 17, 24, [960, 520, 1.06], "smooth"), // two years of him and her, side by side
        push(R45 + 41, SAMEROOM - R45 - 41, [960, 515, 1.1]),
        cut(SAMEROOM, [965, 475, 1.3]),
        push(SAMEROOM + 1, SIGN - SAMEROOM, [985, 470, 1.36]),
        push(SIGN - 2, 12, [965, 505, 1.16], "smooth"), // room for the sign above their heads
        push(SIN - 2, 12, [1075, 515, 1.16], "smooth"), // ...and for him
      ]}
    >
      <Chair x={PA.x} y={930} s={1.2} />
      <Chair x={ML.x} y={930} s={1.35} f={-1} />
      <g>
        <MonaLisa cx={ML.x} cy={ML.y} w={ML.w} frame="none" look={look} lids={lids} rot={1.2 * wobble(f, at, 16, 2)} smile={0.6 - 0.6 * ramp(f, ROOMMATE + 12, ROOMMATE + 18)} />
        {acc === "scarf" ? <g transform={`translate(${ML.x} ${ML.y + 4})`}><Scarf w={92} k={ks} /></g> : null}
        {acc === "boater" ? <g transform={`translate(${ML.x - 4} ${ML.y - 118}) scale(${0.78 * ks}) rotate(-5)`}><Hat kind="boater" /></g> : null}
      </g>
      <Performer
        c={PA.c} x={PA.x} y={PA.y} s={PA.s} f={1} stance="sit" seed="p45"
        e={[
          { at: -1e9, e: xp(X.smile, { look: [0.2, 0], lid: 0.4 }) },
          { at: SAMEROOM + 4, e: xp(X.kind, { look: [1, -0.05] }) },
          { at: ROOMMATE - 2, e: xp(X.admire, { look: [1, -0.1], mouth: "beam", tilt: -10 }), take: true },
          { at: SIGN + 10, e: xp(X.eyebrow, { look: [0.6, -1], mouth: "flat" }), take: true }, // reads it
          { at: SIN + 4, e: xp(X.eyebrow, { look: [1, 0], mouth: "flat" }), take: true }, // him again?
          { at: SOUT + 8, e: xp(X.bored, { look: [0, 0.05], lid: 0.5 }), take: true }, // ...to us
        ]}
        arms={[
          { at: -1e9, a: { frontElbow: [110, -300], frontHand: [170, -320], backElbow: [40, -300], backHand: [120, -280] } },
          { at: ROOMMATE - 6, a: { frontElbow: [130, -400], frontHand: [250, -470], backElbow: [40, -300], backHand: [120, -280] }, dur: 10, ease: "pop" },
        ]}
        frontProp={<g transform="scale(0.85)"><Cup /></g>}
        propOver
        headOverlay={acc === "boater" ? <g transform={`scale(${ks})`}><Hat kind="boater" /></g> : undefined}
        between={acc === "scarf" ? <g transform="translate(6 -462)"><Scarf w={74} k={ks} /></g> : undefined}
        moves={[dip(SAMEROOM + 2, 10, { sink: 8 }), headTilt({ at: ROOMMATE, deg: -5, len: 40 })]}
      />
      <SureCameo />
    </Shot>
  );
};

// -- "The damp worried him": one drop on her face, sheer horror, the sleeve
const WP = { c: PERUGGIA_SHIRT, x: 790, y: 1190, s: 1.65, f: 1 as const };
const DM = { x: 1230, y: 520, w: 420 };
const Damp: React.FC = () => {
  const f = useFilmFrame();
  const fy: Pt = [DM.x, DM.y - 0.305 * DM.w];
  const t = (f - (DRIP - 8)) / 8;
  const w = ramp(f, WIPE, WIPE + 6);
  const hand: Pt = [lerp(1000, fy[0] - 10 + 34 * Math.sin((f - WIPE) * 0.75), w), lerp(820, fy[1] + 12 * Math.cos((f - WIPE) * 0.75), w)];
  return (
    <Shot
      from={DAMP} to={FRIEND} clamp={false}
      set={<Cam cx={850} cy={470} zoom={1.25}><PeruggiaRoom view="rain" table={false} bed={false} /></Cam>}
      cam={[cut(DAMP, [1030, 480, 1.28]), push(DAMP + 1, FRIEND - DAMP, [1050, 470, 1.4])]}
      camFx={[punchIn(DRIP + 2, 1.14, [1040, 440]), shake(DRIP + 1, 6, 6)]}
    >
      <Chair x={DM.x} y={930} s={1.4} f={-1} />
      <MonaLisa cx={DM.x} cy={DM.y} w={DM.w} frame="none" look={[f < DRIP ? 0 : lerp(0, -1, ramp(f, WIPE - 4, WIPE + 2)), f < DRIP ? -0.4 : 0]} lids={f >= DRIP && f < DRIP + 5 ? 1.4 : f >= WIPE ? 0.7 : 0.15} smile={f >= DRIP ? 0 : 0.6} rot={w > 0 ? 1.6 * Math.sin((f - WIPE) * 0.75) : 0} />
      {t > 0 && t < 1 ? <path transform={`translate(${fy[0] + 8} ${lerp(-120, fy[1] - 20, t * t)}) scale(1.4)`} d="M 0 -26 C 12 -8 17 6 0 18 C -17 6 -12 -8 0 -26 Z" fill="#9AD4EA" stroke={INK} strokeWidth={4} /> : null}
      {f >= DRIP && f < DRIP + 8 ? <path d={`M ${fy[0] - 60} ${fy[1] - 40} l -34 -26 M ${fy[0] + 70} ${fy[1] - 40} l 34 -26 M ${fy[0]} ${fy[1] - 60} l 0 -40`} {...st(7, "#6FB6D2")} /> : null}
      {f >= DRIP && f < WIPE + 16 ? <path d={`M ${fy[0] + 14} ${fy[1] - 18} q 14 30 4 ${40 + 2 * (f - DRIP)}`} {...st(9, "#9AD4EA")} opacity={1 - ramp(f, WIPE + 4, WIPE + 16)} /> : null}
      <Performer
        c={WP.c} x={WP.x} y={WP.y} s={WP.s} f={1} seed="p45b"
        e={[
          { at: -1e9, e: xp(X.smile, { look: [1, -0.2] }) },
          { at: DRIP + 2, e: xp(X.panic, { look: [1, -0.2], brows: [[1, 0.5], [1, 0.5]] }), dur: 3, take: true },
          { at: WIPE, e: xp(X.strain, { look: [1, -0.2], lid: 0.1, mouth: "grimace", tilt: 6 }) },
        ]}
        arms={{ ...reachFront(WP, hand), backElbow: [-110, -380], backHand: [-70, -520] }}
        lean={4}
        moves={[tremble({ at: WIPE, len: 40, intensity: 0.8 }), sweatDrop({ at: DRIP + 6, len: 30 })]}
      />
    </Shot>
  );
};

// -- the friend: takes her at the door, gives her straight back, aged ten years
const FRP = { c: COWORKER_B, x: 1190, y: 1290, s: 1.5 };
const Friend: React.FC = () => {
  const f = useFilmFrame();
  const open = f < SHUT - 4 ? 1 : f < BACK - 7 ? 1 - ramp(f, SHUT - 4, SHUT + 1, "in") : ramp(f, BACK - 7, BACK - 2, "out");
  const haggard = f >= SHUT + 2;
  const give = ramp(f, TAKES - 3, TAKES + 4);
  const back = ramp(f, BACK - 4, BACK + 4, "pop");
  const bx = f < SHUT ? lerp(905, 1030, give) : lerp(1030, 860, back);
  const pages = f >= SHUT && f < BACK - 5;
  return (
    <Shot
      from={FRIEND} to={THEN} clamp={false}
      set={<>
        <rect x={-600} y={-600} width={3200} height={2400} fill="#B9A98C" />
        <rect x={-600} y={760} width={3200} height={1200} fill="#A8977A" />
        <rect x={900} y={90} width={560} height={1300} fill="#7E6E52" stroke="#6B5A4C" strokeWidth={4} />
        <rect x={935} y={125} width={490} height={1300} fill="#3A3028" />
        <rect x={935} y={125} width={490} height={1300} fill="#E8B86A" opacity={0.28} />
      </>}
      cam={[cut(FRIEND, [930, 560, 1.16]), push(FRIEND + 1, SHUT - FRIEND, [945, 550, 1.22]), push(BACK - 2, 30, [930, 560, 1.32])]}
      camFx={[shake(SHUT + 1, 8, 7)]}
    >
      <clipPath id="a3friend"><rect x={935} y={125} width={490} height={1300} /></clipPath>
      <g clipPath={f < BACK - 4 ? "url(#a3friend)" : undefined}>
        {!(f >= SHUT + 1 && f < BACK - 7) ? (
          <Performer
            c={FRP.c} x={FRP.x} y={FRP.y} s={FRP.s} f={-1} seed="friend" noHat={haggard}
            e={[
              { at: -1e9, e: xp(X.kind, { look: [1, 0.2] }) },
              { at: SHUT + 2, e: xp(X.panic, { look: [1, 0.1], eyeScale: 1.4, pupilScale: 0.35, mouth: "grimace" }), dur: 0 },
            ]}
            arms={[
              { at: -1e9, a: { frontElbow: [110, -300], frontHand: [120, -330], backElbow: [60, -300], backHand: [100, -370] } },
              { at: BACK - 6, a: { frontElbow: [150, -330], frontHand: [250, -350], backElbow: [120, -340], backHand: [240, -400] }, dur: 6, ease: "pop" },
            ]}
            headOverlay={haggard ? <g><path d="M -100 -60 l -50 -50 M -70 -96 l -24 -66 M -20 -112 l 6 -70 M 40 -108 l 34 -62 M 86 -76 l 56 -42" {...st(13, "#2B211C")} /><path d="M 8 22 q 18 14 36 4 M 72 22 q 14 12 28 2" {...st(5, "#8A5A6A")} /></g> : undefined}
            moves={[tremble({ at: BACK - 6, len: 60, intensity: 1.2 })]}
          />
        ) : null}
      </g>
      {/* the door leaf */}
      {open < 0.98 ? <g transform={`translate(935 0) scale(${Math.max(0.02, 1 - open)} 1)`}>
        <rect x={0} y={125} width={490} height={1300} fill="#8E7450" stroke="#6B5A4C" strokeWidth={5} />
        <rect x={60} y={190} width={370} height={360} fill="none" stroke="#6E5A3C" strokeWidth={5} /><rect x={60} y={620} width={370} height={420} fill="none" stroke="#6E5A3C" strokeWidth={5} />
        <circle cx={52} cy={640} r={18} fill="#C9A04A" stroke="#6B5A4C" strokeWidth={4} />
      </g> : null}
      {!(f >= SHUT - 1 && f < BACK - 5) ? <g transform={`translate(${bx} 800) rotate(${-4 + 4 * give})`}><Bundle w={190} h={270} /></g> : null}
      <Performer
        c={PERUGGIA_SHIRT} x={600} y={1270} s={1.62} f={1} seed="p45c"
        e={[
          { at: -1e9, e: xp(X.smile, { look: [1, -0.1] }) },
          { at: SHUT + 1, e: xp(X.kind, { look: [1, 0], lid: 0.8, mouth: "smile" }) },
          { at: BACK - 3, e: xp(X.shocked, { look: [1, -0.1], mouth: "o" }), dur: 3, take: true },
          { at: BACK + 8, e: xp(X.admire, { look: [1, 0.5], mouth: "beam" }) },
        ]}
        arms={[
          { at: -1e9, a: { frontElbow: [130, -270], frontHand: [215, -320], backElbow: [100, -300], backHand: [200, -370] } },
          { at: TAKES + 4, a: ARMS.down, dur: 8 },
          { at: BACK - 3, a: { frontElbow: [130, -270], frontHand: [190, -300], backElbow: [100, -300], backHand: [170, -370] }, dur: 6 },
        ]}
        moves={[shrug({ at: SHUT + 2, len: 10, intensity: 0.4 }), dip(BACK - 1, 10, { lean: -8 })]}
      />
      {pages ? [0, 1, 2, 3].map((i) => {
        const t = ((f - SHUT) / 14 + i * 0.22) % 1;
        return <g key={i} transform={`translate(${760 + t * 620} ${260 + i * 80 - 160 * Math.sin(t * 3)}) rotate(${t * 220 + i * 40})`} opacity={1 - t}><rect x={-60} y={-70} width={120} height={140} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={4} /><path d="M -40 -30 L 40 -30 M -40 0 L 40 0 M -40 30 L 20 30" {...st(5, "#A89878")} /></g>;
      }) : null}
    </Shot>
  );
};

// -- he builds her a case; she watches with professional interest
const WB = { c: PERUGGIA_SHIRT, x: 700, y: 1230, s: 1.68, f: 1 as const };
const STROKE = 9;
export const SAW_STROKES = [0, 1, 2].map((i) => THEN + 8 + i * STROKE);
export const HITS = [HAMMER0, HAMMER0 + 9, HAMMER0 + 18];
const Build: React.FC = () => {
  const f = useFilmFrame();
  const hammering = f >= HAMMER0 - 5;
  const sx = 60 * Math.sin(((f - THEN - 4) / STROKE) * Math.PI);
  const hit = Math.max(...HITS.map((h) => bump(f, h - 6, 12) * (f < h ? 1 : 1)));
  const swing = hammering ? Math.max(...HITS.map((h) => (f < h ? ramp(f, h - 6, h - 2) : 1 - ramp(f, h, h + 2)))) : 0;
  const hand: Pt = hammering ? [1010, 720 - 190 * swing] : [1000 + sx, 690];
  void hit;
  const parts = HITS.filter((h) => f >= h).length;
  return (
    <Shot
      from={THEN} to={WITH} clamp={false}
      set={<Cam cx={1000} cy={520} zoom={1.25}><PeruggiaRoom view="spring" table={false} /></Cam>}
      cam={[cut(THEN, [1030, 520, 1.14]), push(THEN + 1, WITH - THEN, [1050, 510, 1.24])]}
      camFx={HITS.map((h) => shake(h, 7, 5))}
      fg={<>
        <FgTable x={480} y={812} w={1500} h={500} />
        {!hammering ? (
          <g>
            <rect x={760} y={776} width={620} height={38} {...inked("#F1EDE3", 5)} />
            <g transform={`translate(${hand[0]} ${hand[1] + 10})`}><Saw a={14} /></g>
            {Array.from({ length: 9 }).map((_, i) => { const t = ((f + i * 4) % 14) / 14; return <circle key={i} cx={1180 + (i % 2 ? 1 : -1) * t * 70 + i * 5} cy={770 - 80 * t + 190 * t * t} r={6} fill="#E8D29A" stroke="#A8884A" strokeWidth={1.5} opacity={1 - t} />; })}
          </g>
        ) : (
          <g>
            {parts >= 0 ? <rect x={800} y={772} width={520} height={42} {...inked("#F1EDE3", 5)} /> : null}
            {parts >= 1 ? <g transform={`translate(1060 772) scale(1 ${pop(f, HITS[0])})`}><rect x={-260} y={-120} width={42} height={122} {...inked("#E6E0D2", 5)} /><rect x={218} y={-120} width={42} height={122} {...inked("#E6E0D2", 5)} /></g> : null}
            {parts >= 2 ? <g transform={`translate(1060 772) scale(1 ${pop(f, HITS[1])})`}><rect x={-260} y={-122} width={520} height={124} {...inked("#F1EDE3", 5)} /><path d="M -260 -60 L 260 -60" {...st(3, "#C9C2B2")} /></g> : null}
            {parts >= 3 ? <g transform={`translate(1060 652) scale(${pop(f, HITS[2])})`}>{[-180, 180].map((x) => <rect key={x} x={x - 20} y={-14} width={40} height={28} rx={3} {...inked("#9AA0A8", 4)} />)}</g> : null}
            {HITS.map((h) => <LandMarks key={h} f={f} at={h} x={1000} y={700} />)}
          </g>
        )}
        {hammering ? <g><g transform={`translate(${hand[0]} ${hand[1]}) rotate(${lerp(62, -8, swing)})`}><Hammer /></g><circle cx={hand[0]} cy={hand[1]} r={30} {...inked("#D7A276")} /></g> : <circle cx={hand[0] - 16} cy={hand[1] + 8} r={30} {...inked("#D7A276")} />}
      </>}
    >
      <MonaLisa cx={1570} cy={520} w={330} frame="none" rot={3} look={[-1 + 0.5 * Math.sin(((f - THEN - 4) / STROKE) * Math.PI) * (hammering ? 0 : 1), hammering ? lerp(0.6, -0.6, swing) : 0.5]} lids={0.2} smile={0.9} />
      <Performer
        c={WB.c} x={WB.x} y={WB.y} s={WB.s} f={1} seed="p45d"
        e={[
          { at: -1e9, e: xp(X.focused, { look: [1, 0.6], mouth: "smirk" }) },
          { at: HAMMER0 - 6, e: xp(X.triumph, { look: [1, 0.5] }), take: true },
          { at: HITS[2] + 6, e: xp(X.proud, { look: [1, -0.1], mouth: "beam" }) },
        ]}
        arms={{ ...reachFront(WB, hand), backElbow: [100, -330], backHand: [170, -300] }}
        lean={8}
        moves={hammering ? HITS.map((h) => dip(h - 3, 8, { sink: 12 })) : SAW_STROKES.map((h) => dip(h, 8, { lean: 5 }))}
      />
    </Shot>
  );
};

// -- "With a false bottom": she goes in, the bottom clicks over her, shh
const FB = { x: 960, y: 1010, s: 1.35 };
const FalseBottom: React.FC = () => {
  const f = useFilmFrame();
  const down = ramp(f, FALSE_ - 6, FALSE_ + 8, "smooth");
  const board = ramp(f, BOTTOM - 9, BOTTOM, "in");
  const lid = 1;
  const py = lerp(560, 1010, down);
  return (
    <Shot
      from={WITH} to={E45} clamp={false}
      set={<Cam cx={1000} cy={520} zoom={1.25}><PeruggiaRoom view="roofs" table={false} /></Cam>}
      cam={[cut(WITH, [960, 560, 1.18]), push(WITH + 1, E45 - WITH, [960, 545, 1.28])]}
      camFx={[shake(BOTTOM, 6, 6), punchIn(BOTTOM + 8, 1.15, [975, 420])]}
    >
      <TrunkBack x={FB.x} y={FB.y} s={FB.s} lid={lid} />
      <Performer
        c={PERUGGIA_SHIRT} x={960} y={1140} s={1.75} f={1} seed="p45e"
        e={[
          { at: -1e9, e: xp(X.admire, { look: [0.1, 0.7], mouth: "smile" }) },
          { at: BOTTOM - 8, e: xp(X.focused, { look: [0, 0.9], mouth: "flat" }) },
          { at: BOTTOM + 3, e: xp(X.proud, { look: [0, 0.2], mouth: "beam", lid: 0.4 }), take: true },
          { at: BOTTOM + 12, e: xp(X.smug, { look: [0, 0], mouth: "tiny", lid: 0.45 }) },
        ]}
        arms={[
          { at: -1e9, a: { frontElbow: [140, -250], frontHand: [128, -300], backElbow: [-140, -250], backHand: [-118, -300] } },
          { at: FALSE_, a: { frontElbow: [150, -220], frontHand: [130, -170], backElbow: [-140, -220], backHand: [-120, -170] }, dur: 10 },
          { at: BOTTOM - 10, a: { frontElbow: [150, -290], frontHand: [150, -240], backElbow: [-140, -290], backHand: [-140, -240] }, dur: 4 },
          { at: BOTTOM + 8, a: { frontElbow: [120, -280], frontHand: [64, -400], backElbow: [-120, -260], backHand: [-110, -190] }, dur: 7, ease: "pop" },
        ]}
        frontProp={f >= BOTTOM + 9 ? <g transform="rotate(-100) scale(0.8)"><Finger skin="#D7A276" /></g> : undefined}
        moves={[dip(BOTTOM - 3, 8, { sink: 14 }), punchlineHold({ at: BOTTOM + 14, len: 24 })]}
      />
      {down < 1 ? (
        <g><clipPath id="a3fb"><rect x={0} y={-400} width={1920} height={400 + FB.y - 134 * FB.s + 26} /></clipPath><g clipPath="url(#a3fb)"><MonaLisa cx={960} cy={py} w={290} frame="none" look={[0, lerp(0, -0.6, down)]} lids={0.2} /></g></g>
      ) : null}
      {board > 0 ? <rect x={FB.x - 236 * FB.s} y={lerp(720, FB.y - 158 * FB.s, board)} width={472 * FB.s} height={44} rx={6} {...inked("#E6DFC9", 5)} /> : null}
      <TrunkFront x={FB.x} y={FB.y} s={FB.s} lid={lid} />
      {f >= BOTTOM ? <LandMarks f={f} at={BOTTOM} x={FB.x} y={FB.y - 150 * FB.s} /> : null}
    </Shot>
  );
};

// =============== ROW 46: the Raphael ===============
const R46 = rowFrom("46");
const E46 = rowTo("46");
const N46 = "r046_narrator";
export const HANG = A("46", { line: N46, word: "raphael" });
const PLACE = A("46", { line: N46, word: "her" }) - 2;
const CK = 4.83;
const Raphael: React.FC = () => {
  const f = useFilmFrame();
  const t = ramp(f, HANG - 26, HANG, "in");
  const cy = lerp(-430, 561, t);
  const rot = f < HANG ? lerp(-14, -3, t) : 5 * wobble(f, HANG, 26, 2.5) + 3 * ramp(f, HANG + 22, HANG + 34);
  // darting eyes: left, right, left, then at us
  const d = (a: number, b: number) => ramp(f, a, a + 4) * (1 - ramp(f, b, b + 4));
  const ex = -1 * d(HANG + 8, HANG + 16) + 1 * d(HANG + 16, HANG + 26) - 1 * d(HANG + 26, HANG + 34);
  const sweat = ramp(f, PLACE + 4, E46, "linear");
  return (
    <Shot
      from={R46} to={E46} clamp={false}
      set={<Cam cx={960} cy={470} zoom={2.1}><SalonCarre spot="empty" /></Cam>}
      cam={[
        cut(R46, [960, 560, 1.0]),
        push(R46 + 1, HANG - R46, [960, 545, 1.08]),
        push(PLACE - 4, 14, [966, 480, 1.9], "smooth"),
        push(PLACE + 10, E46 - PLACE, [966, 470, 2.15]),
      ]}
      camFx={[shake(HANG, 9, 8)]}
    >
      {f >= HANG - 30 ? (
        <g transform={`rotate(${rot} 960 ${cy - 300})`}>
          <Castiglione cx={960} cy={cy} w={483} frame="gilt" panic={1} />
          <g transform={`translate(${960 - 241.5} ${cy - 61 * CK}) scale(${CK})`}>
            {[43, 57].map((x) => (
              <g key={x}>
                <ellipse cx={x} cy={44} rx={4.6} ry={3.8} fill="#F7EEDC" stroke="#5A3E28" strokeWidth={0.8} />
                <circle cx={x + ex * 2.8} cy={44.4} r={1.5} fill="#2A3A4A" />
                <path d={`M ${x - 4} ${37.4} Q ${x} ${x < 50 ? 34.4 : 34.4} ${x + 4} ${37.4}`} fill="none" stroke="#3A2A20" strokeWidth={1.4} strokeLinecap="round" transform={`rotate(${x < 50 ? -16 : 16} ${x} 37)`} />
              </g>
            ))}
            <path d={`M 44 57 q 3 ${-3 + 0.6 * Math.sin(f * 0.6)} 6 0 t 6 0`} fill="none" stroke="#7A4A30" strokeWidth={1.3} strokeLinecap="round" />
            <rect x={44.6} y={54} width={0.01} height={0.01} fill="none" />
            <path transform={`translate(${67 + sweat} ${36 + 22 * sweat}) scale(${0.24 + 0.05 * Math.sin(f * 0.5)})`} d="M 0 -26 C 12 -8 17 6 0 18 C -17 6 -12 -8 0 -26 Z" fill="#9AD4EA" stroke={INK} strokeWidth={4} />
          </g>
        </g>
      ) : null}
      <Performer
        c={WORKMAN} x={250} y={1250} s={1.4} f={1} seed="wk1"
        e={[
          { at: -1e9, e: xp(X.bored, { look: [1, -0.4] }) },
          { at: R46 + 8, e: xp(X.deflated, { look: [1, -0.5], lid: 0.4, mouth: "flat" }) },
          { at: HANG - 22, e: xp(X.strain, { look: [1, -0.6], lid: 0.1 }) },
          { at: HANG + 6, e: xp(X.confused, { look: [1, -0.6] }), take: true },
        ]}
        arms={[
          { at: -1e9, a: ARMS.hips },
          { at: HANG - 24, a: { frontElbow: [150, -440], frontHand: [250, -560], backElbow: [-46, -282], backHand: [-56, -198] }, dur: 8 },
          { at: HANG + 6, a: ARMS.chin, dur: 10 },
        ]}
        moves={[shrug({ at: R46 + 22, len: 24 })]}
      />
      <Performer
        c={SMOCKMAN} x={1680} y={1250} s={1.42} f={-1} seed="wk2"
        e={[
          { at: -1e9, e: xp(X.bored, { look: [1, -0.4] }) },
          { at: HANG - 22, e: xp(X.strain, { look: [1, -0.6], lid: 0.1 }) },
          { at: HANG + 8, e: xp(X.polite, { look: [1, -0.6], mouth: "wavy" }) },
        ]}
        arms={[
          { at: -1e9, a: ARMS.down },
          { at: HANG - 24, a: { frontElbow: [150, -440], frontHand: [250, -560], backElbow: [-46, -282], backHand: [-56, -198] }, dur: 8 },
          { at: HANG + 8, a: ARMS.down, dur: 10 },
        ]}
        moves={[shrug({ at: R46 + 28, len: 24 })]}
      />
    </Shot>
  );
};

// =============== ROW 47: Duveen ===============
const R47 = rowFrom("47");
const E47 = rowTo("47");
const DA = "r047_narrator_a";
const DB = "r047_narrator_b";
const W47 = (word: string, n = 0) => A("47", { line: DA, word, n });
const WENT = W47("went");
const TOLD = W47("told");
const STORY = W47("story");
const FOR_ADV = W47("advice", 0) - 6;
const DUV_ADV = W47("duveen", 1) - 3;
const GIVE = W47("give");
export const POINT = GIVE + 4;
export const DOORCLICK = lineOff(DA) + 6; // rough-cut cue
const OUT = DOORCLICK - 8;
const DU = { c: DUVEEN, x: 520, y: 1290, s: 1.42 };
const PE = { c: PERUGGIA_SUIT, x: 1290, y: 1260, s: 1.62, f: -1 as const };
const peH = headOf(PE.c, PE.x, PE.y, PE.s, -1);
const duH = headOf(DU.c, DU.x, DU.y, DU.s, 1);

// the story he tells, in pictures (no words)
const STEPS: [number, React.ReactNode][] = [
  [WENT + 6, <g key={1}><MonaLisa cx={0} cy={4} w={100} look={[0, 0]} /></g>],
  [W47("great"), <g key={2} transform="translate(0 0) scale(0.62)"><Bundle w={170} h={240} a={-12} /></g>],
  [W47("duveen", 0), <g key={3} transform="translate(-66 8) scale(1.35)"><BrassHandle face /></g>],
  [TOLD + 4, <g key={4} transform="translate(-40 0)"><Chair x={30} y={30} s={0.42} /><MonaLisa cx={130} cy={0} w={74} frame="none" look={[-1, 0]} /></g>],
];
const Gallery: React.FC = () => {
  const f = useFilmFrame();
  const i = STEPS.map((s) => f >= s[0]).lastIndexOf(true);
  const cloudK = pop(f, STEPS[0][0], STORY + 4);
  const iconK = i >= 0 ? ramp(f, STEPS[i][0], STEPS[i][0] + 7, "pop") : 0;
  const paris = pop(f, POINT + 4);
  return (
    <Shot
      from={R47} to={OUT} clamp={false}
      set={<Cam cx={960} cy={520} zoom={1.15}><PeriodOffice dress="duveen" desk={false} /></Cam>}
      cam={[
        cut(R47, [930, 560, 1.0]),
        push(R47 + 1, WENT - R47, [960, 560, 1.06]),
        push(WENT - 4, 16, [1110, 560, 1.22], "smooth"),
        push(WENT + 14, STORY - WENT - 20, [1120, 555, 1.32]),
        cut(STORY - 4, aim(duH, 1.4, 900, 560)), // Duveen's hat
        push(STORY - 3, 26, aim(duH, 1.5, 900, 560)),
        cut(FOR_ADV, aim(peH, 1.55, 1060, 520)),
        push(FOR_ADV + 1, 40, aim(peH, 1.66, 1040, 520)),
        cut(DUV_ADV, [760, 560, 1.12]),
        push(DUV_ADV + 1, 60, [700, 550, 1.2]),
      ]}
      camFx={[shake(POINT + 2, 10, 8)]}
      fg={paris > 0.01 ? (
        <g transform={`translate(88 690) scale(${paris}) rotate(-3)`}>
          <path d="M -150 0 L -90 -64 L 160 -64 L 160 64 L -90 64 Z" {...inked("#F3EAD3", 5)} />
          <text x={30} y={24} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={66} fill="#9A2E2A">PARIS</text>
        </g>
      ) : null}
      overlay={<g opacity={1 - ramp(f, WENT - 6, WENT + 6)}><rect x={610} y={60} width={700} height={92} rx={8} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={4} /><SignText x={960} y={124} size={50} color="#3A2E26">London · July 1913</SignText></g>}
    >
      <Performer
        c={DU.c} x={DU.x} y={DU.y} s={DU.s} f={[[-1e9, 1], [GIVE - 2, -1]]} seed="duveen"
        e={[
          { at: -1e9, e: xp(X.polite, { look: [1, 0.2], mouth: "flat", lid: 0.5 }) },
          { at: W47("great"), e: xp(X.stern, { look: [1, 0.3] }) },
          { at: TOLD + 2, e: xp(X.eyebrow, { look: [1, 0.3] }), take: true },
          { at: STORY, e: xp(X.shocked, { look: [1, 0.15], mouth: "o" }), dur: 4, take: true },
          { at: DUV_ADV - 2, e: xp(X.stern, { look: [1, 0.2] }) },
          { at: GIVE, e: xp(X.stern, { look: [1, 0], brows: [[-0.5, 0.3], [-0.5, 0.3]], mouth: "frown" }) },
          { at: POINT + 14, e: xp(X.stern, { look: [-1, 0.2] }) },
        ]}
        arms={[
          { at: -1e9, a: ARMS.behindBack },
          { at: GIVE - 4, a: { frontElbow: [60, -300], frontHand: [40, -380], backElbow: [-46, -282], backHand: [-56, -198] }, dur: 5 },
          { at: POINT, a: { frontElbow: [150, -370], frontHand: [270, -385], backElbow: [-46, -282], backHand: [-56, -198] }, dur: 6, ease: "pop" },
        ]}
        frontProp={f >= POINT ? <Finger /> : undefined}
        propOver
        moves={[(g) => ({ hatLift: 90 * env(g, STORY, 5, 14, 12, "pop"), dy: -18 * bump(g, STORY - 1, 10) }), nod({ at: DUV_ADV + 8 })]}
      />
      <Performer
        c={PE.c} x={PE.x} y={PE.y} s={PE.s} f={-1} noHat seed="p47"
        e={[
          { at: -1e9, e: xp(X.smile, { look: [1, -0.2] }) },
          { at: WENT + 2, e: xp(X.sidelong, { look: [1, -0.3], mouth: "tiny" }) },
          { at: W47("great"), e: xp(X.smug, { look: [1, -0.2] }), take: true },
          { at: TOLD, e: xp(X.triumph, { look: [0.8, -0.4] }), take: true },
          { at: FOR_ADV - 2, e: xp(X.kind, { look: [1, -0.4], lid: 0.25, mouth: "smile", tilt: 10 }) },
          { at: FOR_ADV + 22, e: xp(X.beam, { tilt: 8 }) },
          { at: DUV_ADV - 2, e: xp(X.wonder, { look: [1, -0.3], mouth: "smile", sparkle: 0.8 }) },
          { at: POINT + 2, e: xp(X.shocked, { look: [1, 0], mouth: "o" }), dur: 4, take: true },
          { at: POINT + 16, e: xp(X.polite, { look: [1, 0], mouth: "forced" }) },
        ]}
        arms={[
          { at: -1e9, a: ARMS.heart },
          { at: WENT + 4, a: { frontElbow: [110, -300], frontHand: [150, -250], backElbow: [-100, -340], backHand: [-130, -430] }, dur: 8 }, // sneaking
          { at: WENT + 22, a: { frontElbow: [150, -330], frontHand: [210, -420], backElbow: [-100, -340], backHand: [-130, -250] }, dur: 8 },
          { at: W47("great"), a: { frontElbow: [100, -260], frontHand: [30, -290], backElbow: [80, -260], backHand: [10, -330] }, dur: 8 }, // bundle hugged
          { at: W47("duveen", 0), a: { frontElbow: [140, -340], frontHand: [220, -330], backElbow: [-46, -282], backHand: [-56, -198] }, dur: 8 }, // the handle
          { at: TOLD, a: ARMS.cheer, dur: 8, ease: "pop" },
          { at: TOLD + 14, a: ARMS.shrug, dur: 8 },
          { at: STORY, a: { frontElbow: [160, -400], frontHand: [220, -520], backElbow: [-130, -400], backHand: [-170, -520] }, dur: 8, ease: "pop" },
          { at: FOR_ADV - 2, a: ARMS.heart, dur: 8 },
        ]}
        moves={[chatter(WENT, STORY - WENT + 6), nod({ at: POINT + 18 }), nod({ at: POINT + 26 })]}
      />
      {i >= 0 ? (
        <Cloud x={905} y={230} w={330} h={230} k={cloudK} dots={[[1120, 480], [1060, 410], [1000, 350]]}>
          <g transform={`scale(${iconK})`}>{STEPS[i][1]}</g>
        </Cloud>
      ) : null}
    </Shot>
  );
};

// the posh little door click, and what he thinks of the advice
const DID = lineOn(DB);
const NOT = A("47", { line: DB, word: "not" });
const ADVICE = A("47", { line: DB, word: "advice" });
const Doorstep: React.FC = () => {
  const f = useFilmFrame();
  const o = 1 - ramp(f, OUT, DOORCLICK, "in");
  return (
    <Shot
      from={OUT} to={E47} clamp={false}
      set={<>
        <rect x={-800} y={-600} width={3600} height={2600} fill="#CFC3AC" />
        {[-200, 100, 400, 700, 1000].map((y) => <path key={y} d={`M -800 ${y} L 2800 ${y}`} stroke="#B8AB92" strokeWidth={5} />)}
        <rect x={640} y={-60} width={640} height={1400} fill="#EDE6D6" stroke="#6B5A4C" strokeWidth={4} />
        <rect x={700} y={0} width={520} height={1400} fill="#2E2A28" />
        <rect x={700} y={0} width={520} height={1400} fill="#E8B86A" opacity={0.35 * o} />
        <g transform={`translate(700 0) scale(${Math.max(0.03, 1 - 0.86 * o)} 1)`}>
          <rect width={520} height={1400} fill="#23343A" stroke="#1B2226" strokeWidth={5} />
          <rect x={50} y={60} width={420} height={330} fill="none" stroke="#3E545C" strokeWidth={6} /><rect x={50} y={460} width={420} height={420} fill="none" stroke="#3E545C" strokeWidth={6} />
          <circle cx={470} cy={430} r={22} fill="#D9B45A" stroke="#8A6A2E" strokeWidth={4} />
        </g>
        <rect x={1330} y={330} width={250} height={100} rx={6} fill="#D9B45A" stroke="#8A6A2E" strokeWidth={5} />
        <SignText x={1455} y={394} size={40} color="#4A3414">DUVEEN</SignText>
        <rect x={-800} y={1010} width={3600} height={900} fill="#A89A82" />
      </>}
      cam={[cut(OUT, [960, 540, 1.1]), push(OUT + 1, DID - OUT, [960, 530, 1.18]), push(DID + 8, E47 - DID - 8, [975, 510, 1.42])]}
      camFx={[punchIn(NOT + 2, 1.12, [975, 500])]}
    >
      <Performer
        c={PERUGGIA_SUIT} x={955} y={1290} s={1.8} f={1} seed="p47b"
        e={[
          { at: -1e9, e: xp(X.polite, { look: [0.2, 0.1], mouth: "forced" }) },
          { at: DOORCLICK, e: xp(X.shocked, { look: [-0.3, 0], mouth: "tiny", eyeScale: 1.15 }), dur: 3 },
          { at: DOORCLICK + 8, e: xp(X.evasive, { look: [-1, -0.3], sweat: false, lid: 0.3 }) }, // weighing it up
          { at: NOT - 2, e: xp(X.smug, { look: [0.4, 0], mouth: "smirk" }), take: true },
          { at: ADVICE, e: xp(X.smug, { look: [0, 0], lid: 0.5, mouth: "smirk" }) },
        ]}
        arms={[
          { at: -1e9, a: ARMS.down },
          { at: DOORCLICK + 8, a: ARMS.chin, dur: 10 },
          { at: ADVICE - 4, a: { frontElbow: [150, -440], frontHand: [120, -570], backElbow: [-46, -282], backHand: [-56, -198] }, dur: 8 },
        ]}
        moves={[
          (g) => ({ dy: -12 * bump(g, DOORCLICK, 7), hatLift: 26 * bump(g, DOORCLICK, 8) + 34 * bump(g, ADVICE + 4, 14) }),
          headShake(NOT, 24, 12),
          punchlineHold({ at: ADVICE + 16, len: 45 }),
        ]}
      />
    </Shot>
  );
};

export const Rows45to47: React.FC = () => (<><Roommates /><Damp /><Friend /><Build /><FalseBottom /><Raphael /><Gallery /><Doorstep /></>);
void freeze; void doubleTake; void sweatDrop;
