// Act 3, rows 48-51: Leonard V. and the discount; "a madman... or the Mona Lisa"; the ROME letter; Geri's shop.
import React from "react";
import type { CamKey } from "../../../../rigs/moves/camera";
import { INK, inked } from "../../../../sketch/kit";
import { Cam, DaysMissing, newsFont, periodFont } from "../../../../sets/f01/common";
import { PeruggiaRoom } from "../../../../sets/f01/PeruggiaRoom";
import { PeriodOffice } from "../../../../sets/f01/PeriodOffice";
import { MonaLisa } from "../../../../sets/f01/Paintings";
import { A, bump, clamp01, cut, dip, env, headTilt, hop, lerp, lineOff, lineOn, nod, pop, punchIn, snapIn, punchlineHold, push, ramp, rowFrom, rowTo, sweatDrop, useFilmFrame, whip, wobble } from "./api";
import { ARMS, X, xp } from "../../cast/Person";
import { GERI, PERUGGIA, PERUGGIA_SUIT, POGGI } from "../../cast/cast";
import { Letter, Lire, Pen } from "../../props";
import { Chair, FgTable } from "../../sb/helpers";
import { reachFront } from "../../anim/ik";
import { Performer } from "../../anim/Performer";
import { Shot } from "../../anim/Shot";
import { aim, Envelope, headOf, PriceTag, Sparkles, st, type Pt } from "./parts";

// =============== ROW 48 ===============
const R48 = rowFrom("48");
const E48 = rowTo("48");
const N1 = "r048_narrator_a";
const PV = "r048_peruggia";
const N2 = "r048_narrator_b";
const N3 = "r048_narrator_c";
const ADVERT = A("48", { line: N1, word: "advert" });
const FLOR = A("48", { line: N1, word: "florence" });
const WRITE = lineOn(PV) - 6;
const ITALY = A("48", { line: PV, word: "italy" });
const SIGN = lineOff(PV) - 8; // the pen takes off; the fanfare is at the line's end
const SIGNED = lineOff(PV) + 12;
const DISC = A("48", { line: N2, word: "discount", off: 0.15 }); // ding
const BTN = lineOn(N3) - 4;
const LISA = A("48", { line: N3, word: "mona" });

const PW = { c: PERUGGIA, x: 520, y: 1230, s: 1.66, f: 1 as const };
const Room48: React.FC = () => <Cam cx={1100} cy={520} zoom={1.3}><PeruggiaRoom light="day" table={false} bed={false} /></Cam>;

const Advert: React.FC = () => {
  const f = useFilmFrame();
  const c = ramp(f, ADVERT + 8, FLOR + 4, "soft");
  const L = 1460;
  return (
    <Shot
      from={R48} to={WRITE} clamp={false}
      set={<Room48 />}
      cam={[cut(R48, [930, 540, 1.04]), push(R48 + 1, ADVERT - R48, [930, 530, 1.12]), push(ADVERT - 2, 16, [1120, 520, 1.42], "smooth"), push(ADVERT + 14, WRITE - ADVERT - 14, [1130, 515, 1.5])]}
    >
      <Chair x={PW.x - 60} y={930} s={1.15} />
      <Performer
        c={PW.c} x={PW.x} y={PW.y} s={PW.s} f={1} stance="sit" seed="p48a"
        e={[
          { at: -1e9, e: xp(X.bored, { look: [1, 0.2] }) },
          { at: ADVERT - 4, e: xp(X.shocked, { look: [1, 0.1], mouth: "o" }), dur: 4, take: true },
          { at: FLOR, e: xp(X.smug, { look: [1, 0.1] }), take: true },
        ]}
        arms={{ frontElbow: [150, -300], frontHand: [260, -380], backElbow: [100, -300], backHand: [200, -420] }}
        moves={[dip(ADVERT - 4, 9, { dy: -14, lean: 5 }), dip(R48 + 8, 20, { sink: 6 })]}
      />
      {/* the newspaper, big; the advert in it, bigger */}
      <g transform={`translate(1250 540) rotate(${-2 + 0.6 * Math.sin(f * 0.06)})`}>
        <path d="M -340 -330 L 330 -350 L 350 330 L -330 350 Z" {...inked("#EFE6CC", 5)} />
        <text x={0} y={-270} textAnchor="middle" fontFamily={newsFont} fontWeight={700} fontSize={54} fill="#2A211B">LE JOURNAL</text>
        <path d="M -300 -245 L 300 -250" {...st(4, "#6B5A4C")} />
        {Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M -300 ${-210 + i * 46} l ${120 - (i % 3) * 14} 0 M 180 ${-210 + i * 46} l ${120 - (i % 2) * 24} 0`} {...st(8, "#C4B594")} />)}
        <rect x={-165} y={-150} width={325} height={280} fill="#FBF5E2" stroke="#3A2E26" strokeWidth={5} />
        <text x={-2} y={-84} textAnchor="middle" fontFamily={newsFont} fontWeight={700} fontSize={40} fill="#2A211B">Antiques</text>
        <text x={-2} y={-40} textAnchor="middle" fontFamily={newsFont} fontWeight={700} fontSize={40} fill="#2A211B">bought.</text>
        <text x={-2} y={40} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={62} fill="#2A211B">A. GERI</text>
        <text x={-2} y={96} textAnchor="middle" fontFamily={newsFont} fontWeight={700} fontSize={40} fill="#9A2E2A">FLORENCE</text>
        {c > 0 ? <path d="M -190 20 C -210 -190 200 -200 200 0 C 200 170 -180 180 -196 10" {...st(11, "#C8323B")} strokeDasharray={L} strokeDashoffset={L * (1 - c)} /> : null}
      </g>
    </Shot>
  );
};

// the letter: lines as he writes, then the enormous signature
const LETTER = { x: 1240, y: 620 };
const SIG = "M -330 150 C -190 250 130 60 300 170 C 420 260 210 350 60 270 C -80 190 360 -30 470 60 C 560 130 420 320 540 300 C 640 280 620 40 560 -40";
const Write: React.FC = () => {
  const f = useFilmFrame();
  const on = lineOn(PV);
  const prog = clamp01((f - on) / (ITALY - on));
  const sig = ramp(f, SIGN + 6, SIGNED, "soft");
  const name = ramp(f, SIGN - 4, SIGN + 10);
  const heart = f >= ITALY - 4 && f < SIGN - 10;
  const row = Math.min(3, Math.floor(prog * 4));
  const inRow = prog * 4 - row;
  // the pen hand: along the lines, then a huge sweep
  let hand: Pt = [LETTER.x - 215 + 330 * inRow, LETTER.y - 150 + row * 44 + 6 * Math.sin(f * 1.1)];
  if (heart) hand = [LETTER.x - 60, LETTER.y + 60];
  if (f >= SIGN - 10) {
    const u = ramp(f, SIGN - 10, SIGN + 8);
    hand = [lerp(LETTER.x - 190, LETTER.x + 100, u), LETTER.y + 110 - 60 * u];
    if (f >= SIGN + 6) hand = [LETTER.x + 100 + 260 * Math.sin(sig * 4.6), LETTER.y + 60 - 260 * Math.sin(sig * 3.1)];
  }
  const disc = f >= DISC - 2;
  const dk = disc ? ramp(f, DISC - 4, DISC + 3, "pop") : 0;
  const len = 2600;
  return (
    <Shot
      from={WRITE} to={BTN} clamp={false}
      set={<Room48 />}
      cam={[
        cut(WRITE, [940, 520, 1.14]),
        push(WRITE + 1, SIGN - WRITE - 24, [960, 500, 1.24]),
        push(SIGN - 14, 22, [1000, 540, 1.14], "smooth"),
        push(lineOn(N2), DISC - lineOn(N2) - 10, [1060, 540, 1.26]),
      ]}
      camFx={[snapIn(DISC, 1.2, [1250, 600])]}
      fg={<>
        <FgTable x={420} y={830} w={1560} h={500} />
        <g transform={`translate(${LETTER.x} ${LETTER.y}) rotate(-3)`}>
          <rect x={-290} y={-240} width={560} height={450} {...inked("#F8F2E2", 5)} />
          {[0, 1, 2, 3].map((i) => {
            const k = i < row ? 1 : i === row ? inRow : 0;
            const w = 480 - (i % 2) * 70;
            return k > 0.01 ? <path key={i} d={`M -245 ${-180 + i * 44} q ${w * k * 0.25} ${-12} ${w * k * 0.5} 0 t ${w * k * 0.5} 0`} {...st(6, "#4A5470")} /> : null;
          })}
          <clipPath id="a3name"><rect x={-300} y={-10} width={620 * name} height={240} /></clipPath>
          <g clipPath="url(#a3name)"><text x={-10} y={110} textAnchor="middle" fontFamily={periodFont} fontStyle="italic" fontWeight={900} fontSize={118} fill="#2E3A55">Leonard V.</text></g>
          {sig > 0 ? <path d={SIG} {...st(11, "#2E3A55")} strokeDasharray={len} strokeDashoffset={len * (1 - sig)} /> : null}
          {dk > 0 ? (
            <g transform={`translate(150 -150) rotate(10) scale(${dk * (1 + 0.1 * wobble(f, DISC, 16, 2))})`}>
              <rect x={-150} y={-78} width={300} height={156} rx={14} fill="#F8F2E2" stroke="#C8323B" strokeWidth={12} />
              <text x={0} y={42} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={120} fill="#C8323B">-25%</text>
            </g>
          ) : null}
        </g>
        {f < DISC - 14 ? <g transform={`translate(${hand[0]} ${hand[1]})`}><Pen a={24} /><circle r={30} {...inked("#D7A276")} /></g> : null}
      </>}
    >
      <Chair x={PW.x - 60} y={930} s={1.15} />
      <Performer
        c={PW.c} x={PW.x} y={PW.y} s={PW.s} f={1} stance="sit" seed="p48b"
        e={[
          { at: -1e9, e: xp(X.focused, { look: [1, 0.55], mouth: "tiny" }) },
          { at: A("48", { line: PV, word: "leonardo" }), e: xp(X.proud, { look: [1, 0.4], lid: 0.45 }) },
          { at: A("48", { line: PV, word: "it" , n: 0 }), e: xp(X.focused, { look: [1, 0.55], mouth: "smirk" }) },
          { at: ITALY - 4, e: xp(X.admire, { look: [0.3, -1], mouth: "smile", tilt: -14 }), take: true },
          { at: SIGN - 12, e: xp(X.triumph, { look: [1, 0.3], mouth: "grin" }), take: true },
          { at: SIGNED, e: xp(X.proud, { look: [1, 0.4], mouth: "beam", tilt: -12, lid: 0.5 }) },
          { at: A("48", { line: N2, word: "and" }), e: xp(X.smug, { look: [1, 0.35], brows: [[0.1, 0.2], [0.6, 1]] }), take: true },
          { at: DISC, e: xp(X.triumph, { look: [1, 0.2], mouth: "cheer" }), take: true },
        ]}
        arms={f >= DISC - 14
          ? { frontElbow: [130, -330], frontHand: [190, -440], backElbow: [40, -300], backHand: [110, -330] }
          : { ...reachFront(PW, hand, 1, "sit"), backElbow: heart ? [-40, -330] : [80, -320], backHand: heart ? [44, -380] : [170, -300] }}
        lean={lerp(4, -5, ramp(f, SIGN + 4, SIGNED))}
        moves={[dip(SIGN, 24, { dy: -10, lean: -4 }), headTilt({ at: ITALY, deg: -6, len: 30 })]}
      />
      <Sparkles f={f} at={ITALY} x={headOf(PW.c, PW.x, PW.y, PW.s, 1, "sit")[0]} y={headOf(PW.c, PW.x, PW.y, PW.s, 1, "sit")[1]} r={190} len={40} />
    </Shot>
  );
};

// "A discount. On the Mona Lisa.": her face is the button
const HM = { x: 800, y: 590, w: 560 };
const hmFace: Pt = [HM.x, HM.y - 0.305 * HM.w];
const DISCOUNT: React.FC = () => {
  const f = useFilmFrame();
  const drop = ramp(f, BTN + 3, BTN + 10, "in");
  const sw = 16 * wobble(f, BTN + 10, 40, 3);
  const d = A("48", { line: N3, word: "discount" });
  const toTag = ramp(f, d, d + 7);
  const toUs = ramp(f, LISA - 8, LISA + 4, "slow");
  return (
    <Shot
      from={BTN} to={E48} clamp={false}
      set={<Cam cx={1100} cy={470} zoom={1.45}><PeruggiaRoom light="day" table={false} bed={false} /></Cam>}
      cam={[cut(BTN, [960, 520, 1.06]), push(BTN + 1, LISA - BTN, [940, 500, 1.14]), push(LISA - 2, 14, aim([hmFace[0] + 60, hmFace[1]], 1.75, 900, 470), "smooth"), push(LISA + 12, E48 - LISA - 12, aim([hmFace[0] + 60, hmFace[1]], 1.85, 900, 470))]}
    >
      <MonaLisa cx={HM.x} cy={HM.y} w={HM.w} frame="wood" look={[lerp(lerp(0.2, 1, toTag), 0, toUs), lerp(lerp(0, 1.1, toTag), 0, toUs)]} lids={lerp(0.15, 1.0, toUs)} smile={lerp(0.6, -0.5, ramp(f, d + 6, d + 14))} />
      <g transform={`translate(${HM.x + 225} ${HM.y - 250 - 500 * (1 - drop)})`}><PriceTag text="-25%" a={sw} s={1.5} /></g>
      <Performer
        c={PERUGGIA} x={1500} y={1270} s={1.7} f={-1} seed="p48c"
        e={[
          { at: -1e9, e: xp(X.triumph, { look: [1, -0.4] }) },
          { at: BTN + 14, e: xp(X.admire, { look: [1, -0.3], mouth: "beam" }) },
        ]}
        arms={[
          { at: -1e9, a: { frontElbow: [150, -420], frontHand: [270, -500], backElbow: [-46, -282], backHand: [-56, -198] } },
          { at: BTN + 14, a: ARMS.holdFront, dur: 10 },
        ]}
        moves={[nod({ at: BTN + 24 }), nod({ at: BTN + 36 }), punchlineHold({ at: LISA + 4, len: 40 })]}
      />
    </Shot>
  );
};

// =============== ROW 49: a madman... or the Mona Lisa ===============
const R49 = rowFrom("49");
const E49 = rowTo("49");
const G1 = "r049_geri";
const P1 = "r049_poggi";
const SW49 = lineOn(P1) - 8;
export const GE = { c: GERI, x: 600, y: 1290, s: 1.75 };
const geH = headOf(GE.c, GE.x, GE.y, GE.s);
export const CAM_49A: CamKey[] = [cut(R49, aim(geH, 1.25, 660, 560)), push(R49 + 1, SW49 - R49, aim(geH, 1.36, 660, 570))];
const GeriReads: React.FC = () => {
  const f = useFilmFrame();
  const climb = ramp(f, R49 + 8, R49 + 26, "pop");
  const fly = ramp(f, R49 + 22, R49 + 34, "out"); // one eyebrow climbs clean off his face
  return (
    <Shot
      from={R49} to={SW49 + 4} clamp={false}
      set={<Cam cx={900} cy={520} zoom={1.2}><PeriodOffice dress="shop" desk={false} /></Cam>}
      cam={CAM_49A}
      camFx={[whip(SW49, [2600, 540, 1.3], 6)]}
    >
      <Performer
        c={GE.c} x={GE.x} y={GE.y} s={GE.s} f={1} speaker="geri" seed="geri49"
        e={[
          { at: -1e9, e: xp(X.smug, { look: [1, 0.5], mouth: "flat", lid: 0.5 }) },
          { at: R49 + 8, e: xp(X.eyebrow, { look: [1, 0.35], lid: 0.1 }), dur: 12, take: true },
          { at: lineOn(G1) + 22, e: xp(X.eyebrow, { look: [0.2, 0], lid: 0.1 }) },
        ]}
        arms={{ frontElbow: [130, -310], frontHand: [210, -320], backElbow: [100, -300], backHand: [180, -270] }}
        frontProp={<g transform="scale(1.25) translate(10 10)"><Letter a={6} text="Leonard V." /></g>}
        headOverlay={fly > 0 ? <g opacity={fly} transform={`translate(0 ${-70 * fly - 10 * Math.sin(f * 0.4) * fly}) rotate(${-8 * fly})`}><path d="M 40 -116 l 58 -14 l 6 22 l -58 12 Z" fill="#141010" stroke={INK} strokeWidth={4} /><path d="M 30 -150 l -8 -24 M 70 -160 l 0 -26 M 108 -150 l 12 -22" {...st(5)} /></g> : undefined}
        moves={[headTilt({ at: R49 + 8, deg: -6 * climb, len: 40 })]}
      />
    </Shot>
  );
};
export const PO = { c: POGGI, x: 1290, y: 1330, s: 1.5 };
export const CAM_49B: CamKey[] = [cut(SW49 + 4, [-400, 540, 1.1]), push(SW49 + 4, 6, [940, 560, 1.08], "out"), push(SW49 + 12, E49 - SW49, [950, 545, 1.16])];
const FolderOpen: React.FC = () => {
  const f = useFilmFrame();
  const op = ramp(f, SW49 + 6, SW49 + 18, "pop");
  return (
    <Shot
      from={SW49 + 4} to={E49} clamp={false}
      set={<Cam cx={1000} cy={520} zoom={1.2}><PeriodOffice dress="uffizi" desk={false} /></Cam>}
      cam={CAM_49B}
      camFx={[punchIn(A("49", { line: P1, word: "mona" }) + 2, 1.12, [1080, 520])]}
    >
      <Performer
        c={GERI} x={480} y={1290} s={1.55} f={1} seed="geri49b"
        e={[
          { at: -1e9, e: xp(X.tired, { lid: 0.3, look: [1, 0.3], mouth: "o", sweat: true }) },
          { at: lineOn(P1) + 10, e: xp(X.shocked, { look: [1, 0.3], mouth: "o" }), dur: 4, take: true },
        ]}
        arms={{ ...ARMS.chin, frontElbow: [110, -270], frontHand: [40, -330] }}
        backProp={<g transform="scale(0.9)"><Letter a={-20} text="Leonard V." /></g>}
        moves={[(g) => ({ squash: 1 + 0.025 * Math.sin(g * 0.5) * (1 - ramp(g, lineOn(P1) + 4, lineOn(P1) + 12)), dy: -4 * Math.abs(Math.sin(g * 0.25)) })]}
      />
      <Performer
        c={PO.c} x={PO.x} y={PO.y} s={PO.s} f={-1} lean={6} speaker="poggi" seed="poggi49"
        e={[
          { at: -1e9, e: xp(X.polite, { look: [1, 0.5], mouth: "flat" }) },
          { at: lineOn(P1) + 18, e: xp(X.wonder, { look: [0.9, -0.1], sparkle: 0, brows: [[0.8, 0.8], [0.8, 0.8]] }), dur: 5, take: true },
        ]}
        arms={{ frontElbow: [130, -270], frontHand: [215, -260], backElbow: [90, -280], backHand: [190, -230] }}
        between={<g transform="translate(220 -300) scale(0.95)">
          <path d={`M 0 -110 L ${-150 * op} -124 L ${-150 * op} 88 L 0 110 Z`} {...inked("#C9A86A", 5)} />
          <path d="M 0 -110 L 150 -124 L 150 88 L 0 110 Z" {...inked("#C9A86A", 5)} />
          {op > 0.3 ? <g><g transform={`translate(${-76 * op} -12) scale(${-op} 1)`}><MonaLisa cx={0} cy={0} w={112} frame="none" sepia look={[0.3, 0]} /></g><g transform="translate(76 -14)"><rect x={-56} y={-80} width={112} height={160} fill="#F6F0DE" stroke={INK} strokeWidth={3} /><path d="M -38 -50 l 76 -4 M -38 -24 l 66 -4 M -38 2 l 72 -4 M -38 28 l 50 -4" {...st(4, "#A89878")} /></g></g> : null}
        </g>}
        moves={[dip(SW49 + 14, 10, { sink: 6 }), punchlineHold({ at: lineOff(P1), len: 26 })]}
      />
    </Shot>
  );
};

// =============== ROW 49b: the second letter ===============
const R49b = rowFrom("49b");
const E49b = rowTo("49b");
const NR = "r049b_narrator";
const ROME = A("49b", { line: NR, word: "rome" });
const ALMOST = A("49b", { line: NR, word: "almost" });
export const KISS = lineOff(NR) - 2;
const PR = { c: PERUGGIA, x: 800, y: 1250, s: 1.75 };
const prH = headOf(PR.c, PR.x, PR.y, PR.s, 1, "sit");
const SecondLetter: React.FC = () => {
  const f = useFilmFrame();
  const flap = ramp(f, R49b + 14, R49b + 24, "in");
  const label = ramp(f, ROME - 5, ROME + 3, "pop");
  const lift = ramp(f, ROME - 6, ROME + 4, "pop");
  const k = ramp(f, KISS - 6, KISS, "smooth") * (1 - ramp(f, KISS + 9, KISS + 15));
  const env0: Pt = [lerp(1150, 1190, lift), lerp(760, 560, lift)];
  const ex = lerp(env0[0], prH[0] + 250, k);
  const ey = lerp(env0[1], prH[1] + 70, k);
  return (
    <Shot
      from={R49b} to={E49b} clamp={false}
      set={<Room48 />}
      cam={[cut(R49b, [960, 540, 1.06]), push(R49b + 1, ROME - R49b, [980, 530, 1.14]), push(ALMOST - 4, KISS - ALMOST, aim([prH[0] + 130, prH[1]], 1.4, 940, 500), "smooth")]}
      fg={<>
        <FgTable x={420} y={840} w={1560} h={500} />
        {/* yesterday's letter, already stamped and waiting */}
        <g transform="translate(1600 740) rotate(6)"><Envelope label="FIRENZE" w={340} stamp /></g>
        <g transform={`translate(${ex} ${ey}) rotate(${lerp(-4, -10, k) + 3 * wobble(f, ROME, 18, 2)})`}>
          <Envelope label={label > 0.5 ? "ROMA" : ""} w={380} stamp={f >= ROME + 2} flap={flap} />
          <circle cx={-170} cy={50} r={32} {...inked("#D7A276")} />
        </g>
        {f >= KISS && f < KISS + 20 ? <g transform={`translate(${prH[0] + 170} ${prH[1] - 120 - 3.5 * (f - KISS)}) scale(${ramp(f, KISS, KISS + 5, "pop") * 1.3}) rotate(${6 * Math.sin(f * 0.4)})`}><path d="M 0 26 C -44 -6 -30 -42 0 -20 C 30 -42 44 -6 0 26 Z" {...inked("#E4576E", 4.5)} /></g> : null}
      </>}
    >
      <Chair x={PR.x - 70} y={960} s={1.15} />
      <Performer
        c={PR.c} x={PR.x} y={PR.y} s={PR.s} f={1} stance="sit" seed="p49b"
        e={[
          { at: -1e9, e: xp(X.focused, { look: [1, 0.7], mouth: "smirk" }) },
          { at: R49b + 16, e: xp(X.smug, { look: [1, 0.5] }) },
          { at: A("49b", { line: NR, word: "dealer" }), e: xp(X.evasive, { look: [0, -0.1], sweat: false, mouth: "tiny" }), take: true },
          { at: ROME, e: xp(X.proud, { look: [1, 0.2], mouth: "beam" }), take: true },
          { at: ALMOST, e: xp(X.smug, { look: [1, 0.2], brows: [[0, 0.1], [0.7, 1.1]] }) },
          { at: KISS - 5, e: xp(X.dreamy, { lid: 1, mouth: "o", tilt: 2 }), dur: 5 },
          { at: KISS + 12, e: xp(X.beam, { lid: 0.3, look: [0, 0], tilt: -10 }), dur: 5 },
        ]}
        arms={{ ...reachFront(PR, [ex - 170, ey + 50], 1, "sit"), backElbow: [90, -300], backHand: [170, -290] }}
        moves={[dip(R49b + 14, 12, { sink: 10 }), dip(KISS - 3, 14, { lean: 6 }), punchlineHold({ at: KISS + 14, len: 20 })]}
      />
    </Shot>
  );
};

// =============== ROWS 50-51: Geri's shop ===============
const R50 = rowFrom("50");
const R51 = rowFrom("51");
const E51 = rowTo("51");
const PL = "r050_peruggia";
const GA = "r051_geri_a";
const PM = "r051_peruggia";
const GB = "r051_geri_b";
const LIRE = A("51", { line: PM, word: "lire" });
const TICK = lineOff(PM) + 9;
const TING = lineOff(GB) + 6;
export const BLINDS = R50 + 18;
export const SG = { c: GERI, x: 470, y: 1290, s: 1.62 };
export const SP = { c: PERUGGIA_SUIT, x: 1340, y: 1260, s: 1.64 };
const sgH = headOf(SG.c, SG.x, SG.y, SG.s);
const spH = headOf(SP.c, SP.x, SP.y, SP.s, -1);
const ITOOK = A("50", { line: PL, word: "took" }) - 4;
export const CAM_SHOP: CamKey[] = [
        cut(R50, [930, 560, 1.0]),
        push(R50 + 1, ITOOK - R50, [960, 555, 1.04]),
        cut(ITOOK, aim(spH, 1.42, 1300, 580)), // "I took it myself."
        push(ITOOK + 1, 40, aim(spH, 1.5, 1300, 580)),
        cut(R51, aim(sgH, 1.36, 640, 560)), // "And you want...?"
        push(R51 + 1, 34, aim(sgH, 1.42, 640, 560)),
        cut(lineOn(PM) - 4, aim(spH, 1.5, 1270, 570)), // the price
        push(lineOn(PM) - 3, 76, aim(spH, 1.62, 1270, 580)),
        cut(lineOff(PM) + 3, aim(sgH, 1.5, 660, 540)), // Geri doesn't blink
        push(lineOff(PM) + 4, lineOff(GB) - lineOff(PM), aim(sgH, 1.85, 680, 560), "linear"),
        cut(TING - 2, [930, 560, 1.06]),
        push(TING - 1, 24, [935, 555, 1.1]),
      ];
const Shop: React.FC = () => {
  const f = useFilmFrame();
  const drop = f < BLINDS ? 0 : Math.min(1, ramp(f, BLINDS, BLINDS + 13, "in"));
  const bl = 80 + 506 * drop + 8 * wobble(f, BLINDS + 13, 14, 2.5);
  const still = f > lineOff(PM);
  return (
    <Shot
      from={R50} to={E51} clamp={false}
      set={<>
        <Cam cx={900} cy={520} zoom={1.15}><PeriodOffice dress="shop" desk={false} /></Cam>
        <g>
          <clipPath id="a3bl"><rect x={40} y={56} width={460} height={560} /></clipPath>
          <g clipPath="url(#a3bl)">
            <rect x={54} y={50} width={434} height={bl - 50} fill="#D8C088" stroke="#6B5A4C" strokeWidth={3} />
            {Array.from({ length: 12 }).map((_, i) => { const y = bl - 24 - i * 46; return y > 60 ? <path key={i} d={`M 54 ${y} L 488 ${y}`} stroke="#BFA470" strokeWidth={5} /> : null; })}
            <rect x={46} y={bl - 16} width={450} height={20} rx={6} fill="#A8894E" stroke="#6B5A4C" strokeWidth={3} />
          </g>
        </g>
        <rect x={-600} y={-600} width={3200} height={2600} fill="#3A2E3E" opacity={0.2 * drop} />
      </>}
      cam={CAM_SHOP}
      overlay={f < R51 ? <DaysMissing n={842} x={1590} y={50} s={1.1} /> : null}
    >
      <Performer
        c={SG.c} x={SG.x} y={SG.y} s={SG.s} f={1} speaker="geri" seed="geri50" blinks={!still} idle={still ? 0.15 : 1} accents={still ? 0.2 : 1}
        e={[
          { at: -1e9, e: xp(X.polite, { look: [1, 0.1], lid: 0.5 }) },
          { at: BLINDS - 6, e: xp(X.sidelong, { look: [-1, -0.2], sweat: false }) },
          { at: BLINDS + 14, e: xp(X.smug, { look: [1, 0.1], mouth: "flat", lid: 0.45 }) },
          { at: lineOn(GA) - 4, e: xp(X.polite, { look: [1, 0.15], lid: 0.35, brows: [[0.2, 0.3], [0.6, 0.9]] }), take: true },
          { at: lineOff(PM) - 10, e: xp(X.unblinking, { look: [1, 0.1], lid: 0.05, mouth: "flat" }), dur: 3 },
        ]}
        arms={[
          { at: -1e9, a: ARMS.behindBack },
          { at: BLINDS - 8, a: { frontElbow: [30, -300], frontHand: [60, -230], backElbow: [-100, -420], backHand: [-70, -560] }, dur: 7 },
          { at: BLINDS, a: { frontElbow: [30, -300], frontHand: [60, -230], backElbow: [-110, -300], backHand: [-110, -190] }, dur: 9, ease: "in" },
          { at: BLINDS + 18, a: ARMS.behindBack, dur: 10 },
        ]}
        moves={[
          dip(BLINDS, 10, { sink: 10 }),
          ...(still ? [punchlineHold({ at: lineOff(PM) + 4, len: lineOn(GB) - lineOff(PM) - 8 })] : []),
          (g) => ({ brow: 0 * g }),
        ]}
      />
      <Performer
        c={SP.c} x={SP.x + 640} y={SP.y} s={SP.s} f={-1} noHat={f >= R50 + 24} speaker="peruggia" seed="p50" mouthStyle="smile"
        path={[{ at: R50 - 4, x: SP.x, dur: 20, ease: "out", gait: "walk" }]}
        e={[
          { at: -1e9, e: xp(X.proud, { look: [1, -0.2], mouth: "smile", lid: 0.4 }) },
          { at: BLINDS + 2, e: xp(X.sidelong, { look: [0.4, -0.2], mouth: "smirk", sweat: false }) },
          { at: ITOOK, e: xp(X.triumph, { look: [1, -0.3], lid: 0.35 }), take: true },
          { at: lineOff(PL), e: xp(X.proud, { look: [1, -0.3], mouth: "beam", tilt: -12 }) },
          { at: lineOn(PM) - 8, e: xp(X.casual, { look: [0.7, -0.5], sweat: false, mouth: "smirk" }) },
          { at: LIRE, e: xp(X.evasive, { look: [0.3, -1], sweat: false, mouth: "tiny" }), take: true },
          { at: A("51", { line: PM, word: "expenses" }), e: xp(X.polite, { look: [1, -0.3], mouth: "forced", tilt: 10 }) },
          { at: TING - 4, e: xp(X.wonder, { look: [1, -0.4], mouth: "beam" }), dur: 4, take: true },
        ]}
        arms={[
          { at: -1e9, a: ARMS.down },
          { at: R50 + 22, a: { frontElbow: [110, -280], frontHand: [60, -300], backElbow: [-46, -282], backHand: [-56, -198] }, dur: 8 },
          { at: ITOOK + 2, a: ARMS.heart, dur: 7, ease: "pop" },
          { at: A("50", { line: PL, word: "myself" }), a: { frontElbow: [120, -300], frontHand: [40, -330], backElbow: [-100, -300], backHand: [-76, -236] }, dur: 6, ease: "pop" },
          { at: lineOn(PM) - 8, a: { frontElbow: [120, -260], frontHand: [130, -190], backElbow: [-100, -300], backHand: [-76, -236] }, dur: 8 },
          { at: LIRE - 2, a: ARMS.shrug, dur: 8 },
          { at: TING - 6, a: ARMS.cheer, dur: 6, ease: "pop" },
        ]}
        moves={[sweatDrop({ at: LIRE + 16, len: 26 }), hop({ at: TING, height: 70, air: 10 }), headTilt({ at: ITOOK, deg: -5, len: 30 })]}
      />
      {/* the price tag, only in his shot (stage space, beside his head) */}
      {f >= LIRE && f < lineOff(PM) + 3 ? <g transform={`translate(${spH[0] - 520} ${spH[1] + 130})`}><g transform={`scale(${pop(f, LIRE)}) rotate(${-6 + 8 * wobble(f, LIRE + 4, 24, 2.5)})`}><g transform="translate(-100 0)"><Lire x={0} y={0} s={1.15} a={0} /></g></g></g> : null}
    </Shot>
  );
};

export const Rows48to51: React.FC = () => (<><Advert /><Write /><DISCOUNT /><GeriReads /><FolderOpen /><SecondLetter /><Shop /></>);
export const R48_MARKS = { SIGN, SIGNED, TICK };
void bump; void env;
