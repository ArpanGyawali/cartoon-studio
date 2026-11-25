// Act 3, rows 56-58: hotel property; the cracks; the curator's soup; "Me?"
import React from "react";
import type { CamKey } from "../../../../rigs/moves/camera";
import { INK, inked } from "../../../../sketch/kit";
import { Cam, SignText, newsFont, periodFont } from "../../../../sets/f01/common";
import { FlorenceHotel } from "../../../../sets/f01/FlorenceHotel";
import { PeriodOffice } from "../../../../sets/f01/PeriodOffice";
import { MonaLisa } from "../../../../sets/f01/Paintings";
import { A, bump, clamp01, cut, dip, doubleTake, env, freeze, headTilt, lerp, lineOff, lineOn, nod, pop, punchIn, punchlineHold, push, ramp, rowFrom, rowTo, shake, shrug, smugThumb, sweatDrop, useFilmFrame, wobble } from "./api";
import { ARMS, X, xp } from "../../cast/Person";
import { BUTLER, DINER, GERI, GUARD, HOTEL_CLERK, ITALIAN_POLICE, ITALIAN_POLICE_B, PERUGGIA_SUIT, POGGI } from "../../cast/cast";
import { Cuffs, Finger, Postcards, SoupBowl, Spoon } from "../../props";
import { FgTable } from "../../sb/helpers";
import { reachFront } from "../../anim/ik";
import { Performer } from "../../anim/Performer";
import { Shot } from "../../anim/Shot";
import { aim, Cloud, CRACK, Flag, FR_FLAG, headOf, IT_FLAG, LandMarks, laughShake, RedBundle, smallShake, Sparkles, st, StacheLR, type Pt } from "./parts";

// =============== ROW 56: the lobby ===============
const R56 = rowFrom("56");
const E56 = rowTo("56");
const CK = "r056_clerk";
const LAND = R56 + 18;
const WHERE = A("56", { line: CK, word: "where" });
const PROPERTY = A("56", { line: CK, word: "is" , n: 0 });
const STARE = lineOff(CK) + 4;
export const C6 = { c: HOTEL_CLERK, x: 420, y: 1270, s: 1.6 };
const G6 = { c: GERI, x: 1010, y: 1280, s: 1.5 };
const O6 = { c: POGGI, x: 1420, y: 1310, s: 1.4 };
export const CAM_56: CamKey[] = [
        cut(R56, [960, 545, 1.0]),
        push(WHERE - 6, 12, [900, 560, 1.08], "smooth"),
        push(WHERE + 8, STARE - WHERE - 10, [890, 555, 1.15]),
        cut(STARE, [1190, 560, 1.34]),
        push(STARE + 1, E56 - STARE, [1190, 555, 1.44]),
      ];
const Lobby: React.FC = () => {
  const f = useFilmFrame();
  const t = clamp01((f - (R56 + 4)) / (LAND - R56 - 4));
  const cx = lerp(1290, C6.x, t);
  const cy = lerp(1010, C6.y, t) - 4 * t * (1 - t) * 300;
  const inAir = t > 0 && t < 1;
  return (
    <Shot
      from={R56} to={E56} clamp={false}
      set={<Cam cx={960} cy={540} zoom={1.08}><FlorenceHotel v="lobby" /></Cam>}
      cam={CAM_56}
      camFx={[shake(LAND, 12, 10)]}
    >
      <clipPath id="a3cnt"><rect x={-400} y={-600} width={2800} height={1160} /></clipPath>
      {[[G6, GERI, "ger56"], [O6, POGGI, "pog56"]].map(([p, c, seed], i) => {
        const P = p as typeof G6;
        return (
          <Performer
            key={i} c={c as typeof GERI} x={P.x + 330} y={P.y} s={P.s} f={-1} seed={seed as string}
            path={[{ at: R56 - 12, x: P.x, dur: LAND - R56 + 10, ease: "out", gait: "tiptoe" }]}
            e={[
              { at: -1e9, e: xp(X.sidelong, { look: [1, -0.2] }) },
              { at: LAND - 1, e: xp(X.shocked, { look: [1, 0], mouth: "o" }), dur: 3, take: true },
              { at: WHERE + 4, e: xp(i ? X.pale : X.casual, { look: [1, 0] }) },
              { at: A("56", { line: CK, word: "property" }), e: xp(X.shocked, { look: i ? [1, 0.3] : [0.7, 0.8], mouth: "o", brows: [[0.9, 0.9], [0.9, 0.9]] }), dur: 4, take: true },
              { at: STARE + 2, e: xp(i ? X.confused : X.blank, { look: i ? [1, 0] : [-1, 0], mouth: "flat", lid: 0.2 }), dur: 5 },
              { at: STARE + 20, e: xp(X.casual, { look: [1, 0], mouth: "forced" }), dur: 5 },
            ]}
            arms={i === 0 ? { frontElbow: [110, -270], frontHand: [40, -290], backElbow: [90, -280], backHand: [10, -390] } : { frontElbow: [70, -290], frontHand: [130, -340], backElbow: [-90, -300], backHand: [-130, -370] }}
            between={i === 0 ? <g transform="translate(26 -340) rotate(-4)"><RedBundle w={190} h={240} /></g> : undefined}
            moves={[freeze({ at: LAND, len: 10 }), sweatDrop({ at: WHERE + 6 + i * 8, len: 28 }), sweatDrop({ at: STARE + 4 - i * 4, len: 28 }), punchlineHold({ at: STARE + 6, len: 13 })]}
          />
        );
      })}
      {/* he comes over the counter in one go */}
      <g clipPath={f < R56 + 7 ? "url(#a3cnt)" : undefined}>
        <Performer
          c={C6.c} x={cx} y={cy} s={C6.s} f={inAir || t <= 0 ? -1 : 1} speaker="clerk" seed="clerk56" rot={inAir ? -34 * Math.sin(t * Math.PI) : 0}
          e={[
            { at: -1e9, e: xp(X.shocked, { look: [1, 0.2] }) },
            { at: LAND, e: xp(X.stern, { look: [1, 0], lid: 0.1, brows: [[-0.5, 0.3], [-0.5, 0.3]] }) },
            { at: WHERE, e: xp(X.offended, { look: [1, 0.1], lid: 0.15, brows: [[-0.2, 0.4], [0.7, 1]], tilt: -4 }) },
            { at: PROPERTY, e: xp(X.stern, { look: [1, 0.5], brows: [[-0.6, 0.2], [0.4, 0.9]] }), take: true },
          ]}
          arms={[
            { at: -1e9, a: { frontElbow: [150, -400], frontHand: [230, -480], backElbow: [-130, -380], backHand: [-200, -460] } },
            { at: LAND, a: { frontElbow: [150, -380], frontHand: [230, -470], backElbow: [-140, -380], backHand: [-220, -470] }, dur: 4, ease: "pop" }, // blocks the door
            { at: WHERE, a: { frontElbow: [130, -320], frontHand: [200, -400], backElbow: [-108, -300], backHand: [-74, -236] }, dur: 8 },
            { at: PROPERTY - 2, a: { frontElbow: [140, -340], frontHand: [270, -330], backElbow: [-108, -300], backHand: [-74, -236] }, dur: 6, ease: "pop" },
          ]}
          frontProp={f >= PROPERTY ? <Finger skin="#DDA882" /> : undefined}
          propOver
          moves={[
            (g) => ({ squash: 1 - 0.2 * bump(g, LAND - 1, 8) + 0.04 * wobble(g, LAND + 5, 14, 2), legs: g >= R56 + 7 && g < LAND ? { front: [70, 60], back: [-60, 50] } : undefined, dx: g >= PROPERTY ? 5 * Math.sin((g - PROPERTY) * 0.7) * (g < PROPERTY + 20 ? 1 : 0) : 0 }),
          ]}
        />
      </g>
      {inAir ? <path d={`M ${cx + 190} ${cy - 560} l 150 -26 M ${cx + 200} ${cy - 440} l 190 -10 M ${cx + 190} ${cy - 320} l 140 10`} {...st(8)} opacity={0.7} /> : null}
      <LandMarks f={f} at={LAND} x={C6.x} y={1000} />
    </Shot>
  );
};

// =============== ROW 57: the cracks ===============
const R57 = rowFrom("57");
const E57 = rowTo("57");
const N57 = "r057_narrator";
const W57 = (word: string) => A("57", { line: N57, word });
const TOPIC = W57("poggi");
const CHECKED = W57("compared");
const AGAINST = W57("with");
const MATCH = W57("matched");
const THEY = W57("they");
const REALLY = W57("really");
const NB57 = "r057_narrator_b";
export const CLICK57 = MATCH + 6; // the pen click in roughcut/sfx.ts
const CALL = lineOff(N57) + 6;
const O7 = { c: POGGI, x: 400, y: 1380, s: 1.62 };
const PAINT = { x: 1230, y: 440 };
const pane = (f: number) => {
  const inn = ramp(f, AGAINST - 4, AGAINST + 16, "smooth");
  const al = ramp(f, W57("photographs") - 2, CLICK57, "smooth");
  return { x: lerp(2300, 1230 + 250, inn), y: PAINT.y, dy: lerp(-74, 0, al), al, inn };
};
const PaintPanel: React.FC<{ gold: number }> = ({ gold }) => (
  <g transform={`translate(${PAINT.x} ${PAINT.y})`}>
    <clipPath id="a3pp"><rect x={-330} y={-330} width={660} height={640} /></clipPath>
    <rect x={-346} y={-346} width={692} height={672} {...inked("#6E4A2E", 5)} />
    <g clipPath="url(#a3pp)"><MonaLisa cx={0} cy={360} w={1180} frame="none" look={[0.1, 0]} /><path d={CRACK} transform="translate(0 -40) scale(1.25)" {...st(6, "#4A3420")} />{gold > 0 ? <path d={CRACK} transform="translate(0 -40) scale(1.25)" {...st(9, "#FFD24A")} opacity={gold} /> : null}</g>
  </g>
);
/** The Louvre photograph: the same spot, grey-brown; it covers the right half and must line up. */
const PhotoPanel: React.FC<{ f: number; gold: number }> = ({ f, gold }) => {
  const p = pane(f);
  return (
    <g transform={`translate(${p.x - 250} ${p.y + p.dy})`}>
      <clipPath id="a3ph"><rect x={20} y={-330} width={330} height={640} /></clipPath>
      <rect x={10} y={-362} width={368} height={730} {...inked("#F3EAD3", 5)} />
      <g clipPath="url(#a3ph)"><g><MonaLisa cx={0} cy={360} w={1180} frame="none" look={[0.1, 0]} sepia /><rect x={-600} y={-600} width={1400} height={1400} fill="#CDBF9E" opacity={0.5} /><path d={CRACK} transform="translate(0 -40) scale(1.25)" {...st(6, "#4A3420")} />{gold > 0 ? <path d={CRACK} transform="translate(0 -40) scale(1.25)" {...st(9, "#FFD24A")} opacity={gold} /> : null}</g></g>
      <text x={194} y={352} textAnchor="middle" fontFamily={newsFont} fontWeight={700} fontSize={26} fill="#3A2E26">MUSÉE DU LOUVRE</text>
    </g>
  );
};
const Cracks: React.FC = () => {
  const f = useFilmFrame();
  const gold = ramp(f, CLICK57, CLICK57 + 3) * (0.75 + 0.25 * Math.sin((f - CLICK57) * 0.5));
  const toPaint = ramp(f, TOPIC, CHECKED + 6, "smooth");
  const scan = Math.sin(clamp01((f - CHECKED) / (AGAINST - CHECKED)) * Math.PI);
  const out = ramp(f, THEY - 8, THEY + 4, "smooth");
  const h = headOf(O7.c, O7.x, O7.y, O7.s);
  const eye: Pt = [h[0] + 96, h[1] - 20];
  let L: Pt = [lerp(eye[0], PAINT.x - 190, toPaint), lerp(eye[1], PAINT.y - 60, toPaint)];
  L = [L[0] + 250 * ramp(f, CHECKED + 6, W57("louvre") + 8, "soft"), L[1] + 40 * scan];
  L = [lerp(L[0], PAINT.x - 330, out), lerp(L[1], PAINT.y + 330, out)];
  const r = lerp(150, 165, toPaint);
  const z = 1.75;
  const atEye = toPaint < 0.4;
  const blink = env(f, R57 + 20, 3, 2, 3);
  const handle: Pt = [L[0] - r * 0.72, L[1] + r * 0.95];
  return (
    <Shot
      from={R57} to={CALL} clamp={false}
      set={<Cam cx={1000} cy={520} zoom={1.2}><PeriodOffice dress="uffizi" desk={false} /></Cam>}
      cam={[cut(R57, aim(h, 1.2, 720, 560)), push(R57 + 1, TOPIC - R57, aim(h, 1.3, 720, 560)), push(TOPIC - 2, CHECKED - TOPIC + 10, [960, 555, 1.04], "smooth"), push(CHECKED + 10, MATCH - CHECKED - 10, [975, 540, 1.1]), push(REALLY - 8, 26, [1190, 430, 1.5], "smooth")]}
      camFx={[punchIn(CLICK57 + 1, 1.12, [1000, 480])]}
    >
      <PaintPanel gold={gold} />
      <PhotoPanel f={f} gold={gold} />
      <Performer
        c={O7.c} x={O7.x} y={O7.y} s={O7.s} f={1} lean={4} seed="pog57"
        e={[
          { at: -1e9, e: xp(X.focused, { look: [0.7, 0], mouth: "tiny" }) },
          { at: TOPIC + 4, e: xp(X.focused, { look: [1, -0.1], mouth: "o", lid: 0.2 }) },
          { at: AGAINST, e: xp(X.focused, { look: [1, 0], mouth: "flat", brows: [[-0.2, 0.3], [0.6, 0.9]] }) },
          { at: THEY, e: xp(X.wonder, { look: [1, 0], sparkle: 0, mouth: "o" }), take: true },
          { at: CLICK57 + 2, e: xp(X.wonder, { look: [0.2, 0], sparkle: 1, mouth: "beam" }), dur: 4, take: true },
        ]}
        arms={{ ...reachFront(O7, handle), backElbow: [-60, -300], backHand: [-70, -200] }}
        moves={[dip(CLICK57, 9, { dy: -14 }), headTilt({ at: CHECKED, deg: 6, len: 60 }), punchlineHold({ at: CLICK57 + 6, len: 20 })]}
      />
      {/* the lens, with a real magnified view inside */}
      <g>
        <path d={`M ${handle[0] - 44} ${handle[1] + 60} L ${L[0] - r * 0.66} ${L[1] + r * 0.72}`} {...st(34)} /><path d={`M ${handle[0] - 44} ${handle[1] + 60} L ${L[0] - r * 0.66} ${L[1] + r * 0.72}`} {...st(22, "#6E4A30")} />
        <clipPath id="a3lens"><circle cx={L[0]} cy={L[1]} r={r} /></clipPath>
        <g clipPath="url(#a3lens)">
          <rect x={L[0] - 220} y={L[1] - 220} width={440} height={440} fill={atEye ? "#E6B894" : "#B6A080"} />
          {atEye ? (
            <g transform={`translate(${L[0]} ${L[1] + 6}) scale(1 ${1 - 0.94 * blink})`}>
              <ellipse rx={112} ry={104} fill="#fff" stroke={INK} strokeWidth={7} />
              <circle cx={26 * Math.sin(f * 0.16)} cy={4} r={50} fill="#5A7A6A" stroke={INK} strokeWidth={5} /><circle cx={26 * Math.sin(f * 0.16)} cy={4} r={26} fill={INK} /><circle cx={16 + 26 * Math.sin(f * 0.16)} cy={-12} r={11} fill="#fff" />
            </g>
          ) : (
            <g transform={`translate(${L[0]} ${L[1]}) scale(${z}) translate(${-L[0]} ${-L[1]})`}><PaintPanel gold={gold} /><PhotoPanel f={f} gold={gold} /></g>
          )}
        </g>
        <circle cx={L[0]} cy={L[1]} r={r} {...st(22)} /><circle cx={L[0]} cy={L[1]} r={r} {...st(13, "#C9A04A")} />
        <path d={`M ${L[0] - r * 0.6} ${L[1] - r * 0.3} Q ${L[0] - r * 0.4} ${L[1] - r * 0.68} ${L[0]} ${L[1] - r * 0.7}`} {...st(9, "#FFFFFF")} opacity={0.85} />
        <circle cx={handle[0]} cy={handle[1]} r={34} {...inked("#E6B894")} />
      </g>
      <Sparkles f={f} at={CLICK57 + 2} x={PAINT.x} y={PAINT.y} r={300} len={40} />
    </Shot>
  );
};

// ----- 57, the call: a look, the telephone, and somewhere in Florence a policeman stops enjoying his coffee -----
const LIFT = CALL + 20; // Geri takes the receiver
const TOLD = A("57", { line: NB57, word: "told" });
const POLICE = A("57", { line: NB57, word: "police" });
const PO7 = { c: POGGI, x: 330, y: 1330, s: 1.6 };
const GE7 = { c: GERI, x: 930, y: 1300, s: 1.7, f: -1 as const };
const PV7 = { c: ITALIAN_POLICE, x: 1590, y: 1440, s: 1.62, f: -1 as const };
const g7H = headOf(GE7.c, GE7.x, GE7.y, GE7.s, -1);
const p7H = headOf(PO7.c, PO7.x, PO7.y, PO7.s, 1);
const pv7H = headOf(PV7.c, PV7.x, PV7.y, PV7.s, -1);
const Receiver: React.FC<{ a?: number }> = ({ a = -24 }) => <g transform={`rotate(${a})`}><rect x={-15} y={-60} width={30} height={110} rx={12} {...inked("#2A2622", 4.5)} /><ellipse cx={0} cy={-62} rx={28} ry={17} {...inked("#2A2622", 4.5)} /></g>;
const Call: React.FC = () => {
  const f = useFilmFrame();
  const ear = ramp(f, LIFT + 3, LIFT + 13, "smooth");
  const base: Pt = [655, 790];
  const hand: Pt = [lerp(base[0] + 34, g7H[0] - 176, ear), lerp(base[1] - 70, g7H[1] + 66, ear)];
  const slide = 1 - ramp(f, TOLD - 12, TOLD - 2, "pop");
  const jolt = POLICE + 5;
  const jump = bump(f, jolt, 12);
  const cup = f < jolt;
  const cupT = clamp01((f - jolt) / 16);
  const hs: Pt = [pv7H[0] - 176, pv7H[1] + 66];
  return (
    <Shot
      from={CALL} to={E57} clamp={false}
      set={<Cam cx={1000} cy={520} zoom={1.2}><PeriodOffice dress="uffizi" desk={false} /></Cam>}
      cam={[cut(CALL, [630, 540, 1.16]), push(CALL + 1, LIFT - CALL, [630, 535, 1.26]), push(LIFT, TOLD - 12 - LIFT, [690, 540, 1.24]), push(TOLD - 12, 12, [1080, 540, 1], "smooth"), push(TOLD + 1, E57 - TOLD - 1, [1080, 540, 1.03])]}
      camFx={[shake(jolt, 8, 8)]}
      fg={<>
        <FgTable x={120} y={870} w={1040} h={500} />
        <g transform={`translate(${base[0]} ${base[1] + 76})`}><g transform="scale(1.35)"><CandlePhone off={f >= LIFT + 2} /></g></g>
        {f >= LIFT + 2 ? <path d={`M ${base[0] + 10} ${base[1] + 10} Q ${(base[0] + hand[0]) / 2 - 30} ${base[1] + 90} ${hand[0]} ${hand[1] + 50}`} {...st(7, "#2A2622")} /> : null}
      </>}
      overlay={slide < 1 ? (
        <g transform={`translate(${slide * 1100} 0)`}>
          <clipPath id="a3pol"><path d="M 1190 -60 L 2600 -60 L 2600 1140 L 1070 1140 Z" /></clipPath>
          <g clipPath="url(#a3pol)">
            <rect x={1000} y={-60} width={1600} height={1200} fill="#8FA6B5" />
            <rect x={1000} y={620} width={1600} height={600} fill="#6E8596" />
            <path d="M 1000 620 L 2600 620" {...st(5)} />
            <rect x={1395} y={26} width={410} height={96} rx={8} {...inked("#F3EAD3", 5)} />
            <text x={1600} y={96} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={66} fill="#23406A">POLIZIA</text>
            <Performer
              c={PV7.c} x={PV7.x} y={PV7.y - 36 * jump} s={PV7.s} f={-1} seed="pv57"
              e={[
                { at: -1e9, e: xp(X.bored, { look: [1, 0.1], lid: 0.6 }) },
                { at: POLICE - 8, e: xp(X.focused, { look: [0.6, 0], mouth: "flat", lid: 0.35 }) },
                { at: jolt, e: xp(X.shocked, { look: [0.3, 0], mouth: "o", eyeScale: 1.4 }), dur: 3, take: true },
                { at: jolt + 16, e: xp(X.stern, { look: [0.4, 0], lid: 0.05, brows: [[-0.5, 0.3], [-0.5, 0.3]], mouth: "flat" }), dur: 4, take: true },
              ]}
              arms={[
                { at: -1e9, a: { ...reachFront(PV7, hs), backElbow: [80, -270], backHand: [150, -330] } },
                { at: jolt, a: { ...reachFront(PV7, hs), backElbow: [-110, -400], backHand: [-150, -520] }, dur: 4, ease: "pop" },
                { at: jolt + 16, a: { ...reachFront(PV7, hs), backElbow: [-46, -282], backHand: [-56, -198] }, dur: 5 },
              ]}
              frontProp={<Receiver />} propOver
              moves={[(g) => ({ hatLift: 46 * bump(g, jolt, 14) }), punchlineHold({ at: jolt + 18, len: 14 })]}
            />
            {/* the coffee goes where coffee goes */}
            <g transform={cup ? `translate(${PV7.x - 250} ${PV7.y - 560})` : `translate(${PV7.x - 250 + 130 * cupT} ${PV7.y - 560 - 4 * cupT * (1 - cupT) * 190 + 700 * cupT * cupT}) rotate(${cupT * 300})`}>
              <path d="M -42 -34 L 42 -34 L 32 34 L -32 34 Z" {...inked("#F8F5EE", 4.5)} /><path d="M 42 -18 q 34 4 -4 36" {...st(8)} /><ellipse cx={0} cy={-34} rx={42} ry={9} fill="#4A2E1E" stroke={INK} strokeWidth={4} />
            </g>
            {!cup && cupT < 1 ? [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={PV7.x - 250 + (i - 2) * 60 * cupT} cy={PV7.y - 600 - 4 * cupT * (1 - cupT) * (150 + 30 * (i % 3)) + 300 * cupT * cupT} r={12 - i} {...inked("#5E3A24", 3)} />) : null}
          </g>
          <path d="M 1190 -60 L 1070 1140" {...st(20)} /><path d="M 1190 -60 L 1070 1140" {...st(10, "#FFF7E4")} />
        </g>
      ) : undefined}
    >
      <Performer
        c={PO7.c} x={PO7.x} y={PO7.y} s={PO7.s} f={1} seed="pog57c"
        e={[
          { at: -1e9, e: xp(X.unblinking, { look: [0.2, 0.3], mouth: "flat", lid: 0.1 }) },
          { at: CALL + 5, e: xp(X.unblinking, { look: [1, 0], mouth: "flat", lid: 0.1, brows: [[0.3, 0.5], [0.3, 0.5]] }), dur: 5, take: true },
          { at: LIFT + 8, e: xp(X.focused, { look: [1, 0.1], mouth: "flat", lid: 0.25 }) },
          { at: jolt, e: xp(X.polite, { look: [1, 0], mouth: "tiny", lid: 0.2 }) },
        ]}
        arms={ARMS.behindBack}
        moves={[nod({ at: CALL + 15 })]}
      />
      <Performer
        c={GE7.c} x={GE7.x} y={GE7.y} s={GE7.s} f={-1} seed="ger57c"
        e={[
          { at: -1e9, e: xp(X.unblinking, { look: [0.2, 0.3], mouth: "flat", lid: 0.1 }) },
          { at: CALL + 7, e: xp(X.unblinking, { look: [1, 0], mouth: "flat", lid: 0.1, brows: [[0.3, 0.5], [0.3, 0.5]] }), dur: 5, take: true },
          { at: LIFT - 4, e: xp(X.sidelong, { look: [0.8, 0.8], mouth: "flat" }) },
          { at: LIFT + 12, e: xp(X.sidelong, { look: [-0.9, 0], mouth: "tiny", lid: 0.4 }) },
          { at: jolt + 6, e: xp(X.smug, { look: [0.9, 0.1], lid: 0.5 }), take: true },
        ]}
        arms={[{ at: -1e9, a: ARMS.down }, { at: LIFT - 8, a: { ...reachFront(GE7, hand), backElbow: [-46, -282], backHand: [-56, -198] }, dur: 8 }, { at: LIFT + 4, a: { ...reachFront(GE7, [g7H[0] - 176, g7H[1] + 66]), backElbow: [-46, -282], backHand: [-56, -198] }, dur: 10 }]}
        frontProp={f >= LIFT + 2 ? <Receiver /> : undefined} propOver
        moves={[nod({ at: CALL + 17 }), headTilt({ at: LIFT + 12, deg: 6, len: 30 })]}
      />
    </Shot>
  );
};
void p7H;

// =============== ROW 57b: the soup; the statement ===============
const R57b = rowFrom("57b");
// (57b now opens act 4, after the arrest: mounted by acts/Act4.tsx)
const E57b = rowTo("57b");
const NP = "r057b_narrator";
const OF = "r057b_official";
const Wp = (word: string, n = 0) => A("57b", { line: NP, word, n });
const HEARD = Wp("heard") - 8;
const IMPOSS = Wp("impossible") - 6;
const HUNG = Wp("hung") + 4;
export const SLURP2 = HUNG + 22;
const STATEMENT = Wp("the", 2) - 3; // "The Louvre's statement:"
const D7 = { c: DINER, x: 640, y: 1330, s: 1.75 };
const B7 = { c: BUTLER, x: 1430, y: 1330, s: 1.5 };
const d7H = headOf(D7.c, D7.x, D7.y, D7.s, 1, "sit");
const CandlePhone: React.FC<{ off: boolean }> = ({ off }) => (
  <g>
    <ellipse cx={0} cy={0} rx={58} ry={16} {...inked("#2A2622", 4.5)} />
    <path d="M 0 -4 L 0 -120" {...st(22)} /><path d="M 0 -4 L 0 -120" {...st(13, "#3A342E")} />
    <path d="M -30 -134 L 30 -134 L 16 -104 L -16 -104 Z" {...inked("#C9A04A", 4.5)} transform="rotate(-90 0 -122) translate(0 -20)" />
    {!off ? <g transform="translate(30 -80) rotate(8)"><rect x={-13} y={-44} width={26} height={90} rx={10} {...inked("#2A2622", 4.5)} /><ellipse cx={0} cy={48} rx={24} ry={14} {...inked("#2A2622", 4.5)} /></g> : null}
  </g>
);
const Dinner: React.FC = () => {
  const f = useFilmFrame();
  const onPhone = f >= HEARD && f < HUNG;
  const ph = ramp(f, HEARD - 6, HEARD + 4) * (1 - ramp(f, HUNG - 6, HUNG));
  const sip = (at: number) => env(f, at - 9, 8, 8, 8);
  const soup = Math.max(sip(R57b + 12), sip(SLURP2));
  const bx = lerp(2150, B7.x, ramp(f, R57b + 14, Wp("curator") + 4, "out"));
  const tray: Pt = [bx - 300, 690];
  const phoneHand: Pt = [lerp(tray[0] + 20, d7H[0] + 148, ph), lerp(640, d7H[1] + 40, ph)];
  return (
    <Shot
      from={R57b} to={STATEMENT} clamp={false}
      set={<Cam cx={960} cy={480} zoom={1.15}><PeriodOffice dress="dinner" desk={false} /></Cam>}
      cam={[
        cut(R57b, aim(d7H, 1.2, 760, 520)),
        push(R57b + 1, 30, aim(d7H, 1.22, 740, 520)),
        push(R57b + 32, 30, [1010, 560, 1.06], "smooth"),
        push(HEARD - 4, 18, aim([d7H[0] + 120, d7H[1]], 1.34, 900, 540), "smooth"),
        push(IMPOSS, 40, aim([d7H[0] + 120, d7H[1]], 1.46, 900, 550)),
      ]}
      camFx={[shake(HUNG, 6, 5)]}
      fg={<>
        <FgTable x={60} y={880} w={1300} h={500} cloth="#F4F1EA" />
        <g transform="translate(960 886)"><SoupBowl x={0} y={0} s={1.25} /></g>
      </>}
    >
      <Performer
        c={B7.c} x={bx} y={B7.y} s={B7.s} f={-1} seed="butler"
        e={[{ at: -1e9, e: xp(X.bored, { look: [1, 0.1] }) }, { at: IMPOSS + 4, e: xp(X.bored, { look: [1, 0], brows: [[0, 0], [0.7, 1]] }) }, { at: HUNG + 6, e: xp(X.bored, { look: [0, 0], lid: 0.6 }) }]}
        arms={{ frontElbow: [110, -320], frontHand: [185, -400], backElbow: [-40, -290], backHand: [-40, -220] }}
        moves={[(g) => ({ dy: g < Wp("curator") ? -3 * Math.abs(Math.sin(g * 0.35)) : 0 })]}
      />
      <g transform={`translate(${tray[0]} ${tray[1]})`}><ellipse cx={30} cy={18} rx={150} ry={26} {...inked("#C9CED4", 5)} /><g transform="translate(20 8)"><CandlePhone off={ph > 0.05} /></g></g>
      {ph > 0.05 ? <path d={`M ${tray[0] + 20} ${tray[1] - 60} Q ${(tray[0] + phoneHand[0]) / 2} ${tray[1] + 120} ${phoneHand[0]} ${phoneHand[1] + 50}`} {...st(7, "#2A2622")} /> : null}
      <Performer
        c={D7.c} x={D7.x} y={D7.y} s={D7.s} f={1} stance="sit" seed="diner"
        e={[
          { at: -1e9, e: xp(X.beam, { lid: 0.85, mouth: "smile" }) },
          { at: Wp("curator"), e: xp(X.smile, { look: [1, 0.2] }) },
          { at: HEARD + 4, e: xp(X.polite, { look: [0.5, -0.3], mouth: "tiny", brows: [[0.2, 0.3], [0.8, 1.1]] }), take: true },
          { at: Wp("dinner") - 4, e: xp(X.shocked, { look: [0.4, 0], mouth: "o" }), dur: 4, take: true },
          { at: IMPOSS, e: xp(X.laugh, {}), dur: 4, take: true },
          { at: HUNG - 2, e: xp(X.smug, { look: [1, 0.2], mouth: "flat" }) },
          { at: HUNG + 10, e: xp(X.beam, { lid: 0.8, mouth: "smile" }) },
        ]}
        arms={onPhone || ph > 0.02
          ? { ...reachFront(D7, phoneHand, 1, "sit"), backElbow: [60, -310], backHand: [120, -300] }
          : { ...reachFront(D7, [lerp(930, d7H[0] + 150, soup), lerp(800, d7H[1] + 112, soup)], 1, "sit"), backElbow: [60, -310], backHand: [120, -300] }}
        frontProp={ph > 0.05 ? <g transform="rotate(-24)"><rect x={-15} y={-60} width={30} height={110} rx={12} {...inked("#2A2622", 4.5)} /><ellipse cx={0} cy={-62} rx={28} ry={17} {...inked("#2A2622", 4.5)} /></g> : <g transform="rotate(184)"><Spoon soup={soup > 0.2} /></g>}
        propOver
        moves={[dip(R57b + 4, 18, { lean: 5 }), laughShake(IMPOSS, HUNG - IMPOSS - 6), dip(SLURP2 - 6, 18, { lean: 5 })]}
      />
    </Shot>
  );
};

const PINNED = STATEMENT + 8;
const UNTIL = A("57b", { line: OF, word: "until" });
const Statement: React.FC = () => {
  const f = useFilmFrame();
  const pin = ramp(f, PINNED - 7, PINNED, "in");
  const typed = clamp01((f - lineOn(OF)) / (lineOff(OF) - lineOn(OF) - 10));
  const G = { c: GUARD, x: 1480, y: 1330, s: 1.62 };
  return (
    <Shot
      from={STATEMENT} to={E57b} clamp={false}
      set={<>
        <rect x={-600} y={-600} width={3200} height={2600} fill="#D8CCB2" />
        {[-100, 220, 540, 860].map((y) => <path key={y} d={`M -600 ${y} L 2600 ${y}`} stroke="#C2B596" strokeWidth={5} />)}
        <path d="M 180 1400 L 180 160 Q 640 -260 1100 160 L 1100 1400 Z" fill="#B8A988" stroke="#6B5A4C" strokeWidth={4} />
        <path d="M 240 1400 L 240 190 Q 640 -160 1040 190 L 1040 1400 Z" fill="#46604E" stroke="#6B5A4C" strokeWidth={4} />
        <path d="M 640 14 L 640 1400" stroke="#33483A" strokeWidth={8} />
        {[[290, 260], [690, 260], [290, 660], [690, 660]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width={300} height={340} fill="none" stroke="#33483A" strokeWidth={5} />)}
        <SignText x={1480} y={170} size={56} color="#6B5A4C" spacing={8}>MUSÉE DU LOUVRE</SignText>
        <rect x={-600} y={1010} width={3200} height={900} fill="#A89A82" />
      </>}
      cam={[cut(STATEMENT, [960, 560, 1.0]), push(STATEMENT + 1, UNTIL - STATEMENT, [960, 550, 1.08]), push(UNTIL, E57b - UNTIL, [985, 545, 1.16])]}
      camFx={[shake(PINNED, 8, 7)]}
    >
      <g transform={`translate(${lerp(1300, 560, pin)} ${lerp(900, 620, pin)}) rotate(${lerp(30, -2, pin) + 2 * wobble(f, PINNED, 18, 2)})`}>
        <rect x={-240} y={-215} width={480} height={420} {...inked("#F6F0DE", 5)} />
        <text x={0} y={-146} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={46} fill="#2A211B">COMMUNIQUÉ</text>
        <path d="M -190 -116 L 190 -116" {...st(4, "#2A211B")} />
        {[0, 1, 2, 3, 4].map((i) => { const k = clamp01(typed * 5 - i); const w = [380, 350, 380, 320, 200][i]; return k > 0 ? <path key={i} d={`M -190 ${-66 + i * 48} l ${w * k} 0`} {...st(13, "#5A5248")} strokeDasharray="26 14" strokeLinecap="butt" /> : null; })}
        <circle cx={0} cy={-196} r={14} {...inked("#B5443A", 4)} />
      </g>
      <LandMarks f={f} at={PINNED} x={560} y={420} />
      <Performer
        c={G.c} x={G.x} y={G.y} s={G.s} f={-1} seed="guard57"
        e={[
          { at: -1e9, e: xp(X.bored, { look: [1, 0.1] }) },
          { at: PINNED, e: xp(X.shocked, { look: [1, 0.1], mouth: "o" }), dur: 3, take: true },
          { at: PINNED + 14, e: xp(X.focused, { look: [1, 0.2], mouth: "flat" }) },
          { at: A("57b", { line: OF, word: "nothing" }), e: xp(X.stern, { look: [1, 0.2], mouth: "flat", brows: [[0.2, 0.3], [0.8, 1]] }) },
          { at: UNTIL, e: xp(X.smug, { look: [0.2, 0] }), take: true },
        ]}
        arms={[{ at: -1e9, a: ARMS.behindBack }, { at: PINNED + 14, a: ARMS.chin, dur: 10 }, { at: UNTIL - 4, a: ARMS.hips, dur: 8 }]}
        moves={[nod({ at: A("57b", { line: OF, word: "curators" }) }), nod({ at: A("57b", { line: OF, word: "wish" }) + 6 }), smugThumb({ at: UNTIL + 4, len: 60, jerks: 3 })]}
      />
    </Shot>
  );
};

// =============== ROW 58: "Me?" ===============
const R58 = rowFrom("58");
const E58 = rowTo("58");
const ME = "r058_peruggia";
const T58 = "r058_narrator_a";
const L58 = "r058_narrator_b";
const NW = "r058_narrator_w";
const Ww = (word: string) => A("58", { line: NW, word });
const WAITED = lineOff(NW);
export const KNOCK = WAITED + 5; // the knocks in roughcut/sfx.ts
const CUTIN = WAITED + 27; // he opens the door
const ENTER = CUTIN - 2;
const FRANCE = A("58", { line: T58, word: "assumed" });
const NOTIT = A("58", { line: T58, word: "france" }) - 2;
const LAW = lineOn(L58) - 4;
export const POPCLOUD = LAW + 2;
const CUFF = A("58", { line: L58, word: "disagreed", off: 0.1 }); // rough-cut cue
export const DROOP1 = CUFF + 12;
export const DROOP2 = CUFF + 24;
export const P8 = { c: { ...PERUGGIA_SUIT, stache: undefined }, x: 560, y: 1290, s: 1.75 };
const p8H = headOf(P8.c, P8.x, P8.y, P8.s);
export const CAM_58: CamKey[] = [
        cut(CUTIN, aim(p8H, 1.12, 640, 560)),
        push(CUTIN + 1, lineOn(T58) - CUTIN - 4, [900, 560, 1.04], "smooth"),
        push(lineOn(T58), LAW - lineOn(T58), [880, 550, 1.1]),
        cut(LAW, [850, 590, 1.2]),
        push(LAW + 1, CUFF - LAW, [810, 610, 1.3]),
        push(CUFF + 3, 10, aim([p8H[0] + 40, p8H[1]], 1.75, 960, 520), "smooth"),
        push(CUFF + 13, E58 - CUFF, aim([p8H[0] + 40, p8H[1]], 1.9, 960, 520)),
      ];
// ----- 58, before the knock: the happiest man in Florence -----
const REWARD58 = Ww("reward");
const W8 = { c: PERUGGIA_SUIT, x: 640, y: 1330, s: 1.95 };
const w8H = headOf(W8.c, W8.x, W8.y, W8.s);
const Waiting: React.FC = () => {
  const f = useFilmFrame();
  const k = ramp(f, Ww("geri") + 6, Ww("geri") + 16, "pop") * (1 - ramp(f, KNOCK - 4, KNOCK + 1, "in"));
  const medal = ramp(f, REWARD58 - 6, REWARD58 + 3, "pop");
  const bag = ramp(f, REWARD58, REWARD58 + 9, "pop");
  const rock = f < KNOCK ? Math.sin((f - R58) * 0.13) : 0;
  const knock = (at: number) => { const t = f - at; return t < 0 || t > 20 ? null : (
    <g key={at} opacity={1 - clamp01((t - 12) / 8)} transform={`translate(${at === KNOCK ? 1240 : 1280} ${at === KNOCK ? 420 : 610}) rotate(${at === KNOCK ? -8 : 7}) scale(${clamp01(t / 3) * (1 + 0.14 * bump(f, at, 8))})`}>
      <text textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={104} fill="#B5443A" stroke="#FFF7E4" strokeWidth={16} paintOrder="stroke">KNOCK!</text>
    </g>); };
  return (
    <Shot
      from={R58} to={CUTIN} clamp={false}
      set={<Cam cx={1000} cy={540} zoom={1.15}><FlorenceHotel v="room" /></Cam>}
      cam={[cut(R58, aim(w8H, 1.16, 700, 560)), push(R58 + 1, KNOCK - R58 - 1, [w8H[0] + 250, w8H[1] + 10, 1.2]), push(KNOCK + 1, 12, [w8H[0] + 190, w8H[1] + 20, 1.34], "smooth"), push(KNOCK + 14, 12, [w8H[0] + 170, w8H[1] + 20, 1.4])]}
      camFx={[shake(KNOCK, 6, 5), shake(KNOCK + 8, 6, 5)]}
    >
      <Performer
        c={W8.c} x={W8.x + 10 * rock} y={W8.y} s={W8.s} f={1} noHat seed="p58w"
        e={[
          { at: -1e9, e: xp(X.admire, { look: [0.7, 0.5], mouth: "smile" }) },
          { at: Ww("waiting") - 2, e: xp(X.dreamy, { lid: 0.6, look: [0.6, -0.6], mouth: "beam", tilt: -8 }), dur: 8 },
          { at: REWARD58, e: xp(X.admire, { look: [0.9, -0.7], mouth: "beam", blush: true }), take: true },
          { at: KNOCK + 2, e: xp(X.wonder, { look: [1, 0], sparkle: 0.7, mouth: "o" }), dur: 3, take: true },
          { at: KNOCK + 12, e: xp(X.beam, { lid: 0.3, look: [1, -0.1], tilt: -6 }), dur: 5, take: true },
        ]}
        arms={[
          { at: -1e9, a: { frontElbow: [150, -280], frontHand: [232, -340], backElbow: [-46, -282], backHand: [-56, -198] } },
          { at: Ww("waiting"), a: { frontElbow: [130, -240], frontHand: [150, -225], backElbow: [-46, -282], backHand: [-56, -198] }, dur: 12, ease: "soft" },
          { at: KNOCK + 9, a: { frontElbow: [130, -300], frontHand: [112, -412], backElbow: [-100, -300], backHand: [-70, -236] }, dur: 5, ease: "pop" },
        ]}
        frontProp={f < KNOCK + 8 ? <g transform="scale(1.25)"><Postcards a={-12} /></g> : undefined}
        moves={[hopAt(KNOCK + 2), headTilt({ at: KNOCK + 12, deg: -6, len: 8 })]}
      />
      <Cloud x={1270} y={250} w={560} h={300} k={k} dots={[[930, 420], [990, 380], [1050, 330]]}>
        <g transform={`translate(-125 6) scale(${medal})`}><path d="M -44 -116 L 0 -30 L 44 -116 Z" {...inked("#F4F1EA", 4)} /><path d="M -44 -116 L -16 -116 L 0 -84 L -8 -42 Z" fill="#3FA35A" /><path d="M 44 -116 L 16 -116 L 0 -84 L 8 -42 Z" fill="#C8463A" /><circle cy={24} r={60} {...inked("#E0B64A", 5)} /><path d="M 0 -16 L 11 10 L 40 12 L 17 31 L 25 60 L 0 43 L -25 60 L -17 31 L -40 12 L -11 10 Z" fill="#B8862B" /></g>
        <g transform={`translate(130 0) scale(${bag})`}><path d="M -28 -86 Q 0 -60 28 -86 L 44 -108 Q 0 -86 -44 -108 Z" {...inked("#9A6E44", 4)} /><path d="M -26 -76 Q -116 20 -70 92 Q 0 122 70 92 Q 116 20 26 -76 Z" {...inked("#B98A58", 5)} /><text x={0} y={58} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={84} fill="#2A211B">L.</text></g>
      </Cloud>
      {knock(KNOCK)}{knock(KNOCK + 8)}
    </Shot>
  );
};
const hopAt = (at: number) => (g: number) => ({ dy: -22 * bump(g, at, 9) });
const Arrest: React.FC = () => {
  const f = useFilmFrame();
  const l = ramp(f, DROOP1, DROOP1 + 8, "in") + 0.08 * wobble(f, DROOP1 + 8, 14, 2);
  const r = ramp(f, DROOP2, DROOP2 + 8, "in") + 0.08 * wobble(f, DROOP2 + 8, 14, 2);
  const cloud = pop(f, FRANCE - 6, POPCLOUD);
  const cuffed = f >= CUFF;
  const cuffT = ramp(f, LAW + 4, CUFF, "in");
  const wrist: Pt = [P8.x + 1.47 * 130, P8.y - 1.47 * 285];
  const cuffPos: Pt = [lerp(1130, wrist[0], cuffT), lerp(640, wrist[1], cuffT)];
  const puffT = (f - POPCLOUD) / 10;
  return (
    <Shot
      from={CUTIN} to={E58} clamp={false}
      set={<Cam cx={1000} cy={540} zoom={1.15}><FlorenceHotel v="room" /></Cam>}
      cam={CAM_58}
      camFx={[shake(CUFF, 8, 7)]}
    >
      {([[ITALIAN_POLICE, 1240, 1300, 1.55, "polA"], [ITALIAN_POLICE_B, 1640, 1310, 1.5, "polB"]] as const).map(([c, x, y, s, seed], i) => (
        <Performer
          key={seed} c={c} x={x + 800} y={y} s={s} f={-1} seed={seed}
          path={[{ at: ENTER + 2 + i * 4, x, dur: 18, ease: "out", gait: "walk" }]}
          e={[
            { at: -1e9, e: xp(X.stern, { look: [1, 0.2] }) },
            { at: NOTIT + 4, e: xp(X.confused, { look: i ? [1, 0] : [-1, 0], mouth: "flat" }) },
            { at: LAW, e: xp(X.stern, { look: [1, 0.3] }), take: true },
          ]}
          arms={i === 0
            ? [{ at: -1e9, a: ARMS.behindBack }, { at: LAW, a: { frontElbow: [130, -330], frontHand: [90, -390], backElbow: [-46, -282], backHand: [-56, -198] }, dur: 6 }, { at: LAW + 8, a: { frontElbow: [170, -320], frontHand: [280, -260], backElbow: [-46, -282], backHand: [-56, -198] }, dur: CUFF - LAW - 8, ease: "in" }]
            : ARMS.behindBack}
          moves={i === 1 ? [nod({ at: CUFF + 4 })] : []}
        />
      ))}
      <Performer
        c={P8.c} x={P8.x} y={P8.y} s={P8.s} f={1} noHat speaker="peruggia" seed="p58"
        e={[
          { at: -1e9, e: xp(X.beam, { lid: 0.25, look: [1, -0.1], tilt: -6 }) },
          { at: CUTIN + 10, e: xp(X.shocked, { look: [1, -0.1], mouth: "o", sweat: false }), dur: 3, take: true },
          { at: lineOff(ME) + 2, e: xp(X.kind, { look: [1, -0.2], mouth: "smile" }) },
          { at: FRANCE, e: xp(X.smug, { look: [0.3, -0.7] }) },
          { at: NOTIT, e: xp(X.proud, { look: [0.4, -0.4], lid: 0.5, mouth: "beam", tilt: -12 }), take: true },
          { at: CUFF, e: xp(X.shocked, { look: [0.8, 0.9], mouth: "o" }), dur: 2, take: true },
          { at: DROOP1, e: xp(X.hurt, { look: [0, 0], mouth: "wavy", blush: false }), dur: 8 },
          { at: DROOP2 + 4, e: xp(X.deflated, { look: [0, 0.1], lid: 0.45, mouth: "frown", tilt: 6 }), dur: 8 },
        ]}
        arms={[
          { at: -1e9, a: { frontElbow: [110, -260], frontHand: [60, -330], backElbow: [-110, -320], backHand: [-160, -430] } },
          { at: lineOn(ME) - 3, a: { frontElbow: [120, -290], frontHand: [44, -340], backElbow: [-110, -320], backHand: [-160, -400] }, dur: 5 },
          { at: NOTIT - 2, a: ARMS.shrug, dur: 8 },
          { at: LAW + 4, a: { frontElbow: [130, -300], frontHand: [150, -285], backElbow: [60, -300], backHand: [110, -285] }, dur: 10 },
        ]}
        backProp={f < NOTIT - 4 ? <g transform="scale(1.15)"><Postcards a={-30} /></g> : undefined}
        headOverlay={<g><StacheLR l={clamp01(l)} r={clamp01(r)} /></g>}
        moves={[(g) => ({ dy: -18 * bump(g, CUTIN + 9, 9) }), shrug({ at: NOTIT + 2, len: 22, intensity: 0.8 }), (g) => ({ sink: 22 * ramp(g, DROOP2, DROOP2 + 12), dx: smallShake(g, CUFF, 8, 8) }), punchlineHold({ at: DROOP2 + 12, len: 40 })]}
      />
      {/* his legal reasoning, in a cloud (no words) */}
      <Cloud x={930} y={185} w={620} h={240} k={cloud} dots={[[690, 400], [740, 345], [790, 300]]}>
        <g transform="translate(-180 -10)"><Flag c={FR_FLAG} w={170} h={112} /><g transform="translate(10 18) scale(0.9)"><MonaLisa cx={0} cy={0} w={80} frame="none" /></g><path d="M -66 84 l 132 0" {...st(0)} /></g>
        <path d="M -70 -10 L 48 -10 M 22 -40 L 54 -10 L 22 20" {...st(14, "#8A8070")} />
        <g transform="translate(180 -10)"><Flag c={IT_FLAG} w={170} h={112} />{(() => { const k = ramp(f, NOTIT, NOTIT + 8, "pop"); return k > 0.01 ? <path d="M -46 2 L -12 40 L 60 -46" transform={`scale(${k})`} {...st(26)} /> : null; })()}{(() => { const k = ramp(f, NOTIT, NOTIT + 8, "pop"); return k > 0.01 ? <path d="M -46 2 L -12 40 L 60 -46" transform={`scale(${k})`} {...st(14, "#3FA35A")} /> : null; })()}</g>
      </Cloud>
      {puffT > 0 && puffT < 1 ? <g opacity={1 - puffT}>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i * Math.PI) / 4; const R = 120 + 150 * puffT; return <circle key={i} cx={930 + Math.cos(a) * R * 1.6} cy={185 + Math.sin(a) * R * 0.7} r={26 * (1 - puffT) + 8} {...inked("#FFFFFF", 4)} />; })}</g> : null}
      {f >= LAW + 4 ? <g transform={`translate(${cuffPos[0]} ${cuffPos[1]}) rotate(${cuffed ? 0 : 30 * (1 - cuffT)})`}><Cuffs x={0} y={0} s={1.35} /></g> : null}
      {cuffed ? <LandMarks f={f} at={CUFF} x={wrist[0]} y={wrist[1]} /> : null}
    </Shot>
  );
};

export const Rows56to58: React.FC = () => (<><Lobby /><Cracks /><Call /><Waiting /><Arrest /></>);
export const Rows57b: React.FC = () => (<><Dinner /><Statement /></>);
void doubleTake;
