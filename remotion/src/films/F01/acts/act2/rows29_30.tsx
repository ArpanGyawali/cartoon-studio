// Act 2, rows 29-30: Bertillon, the thumbprint, and the drawer that never ends (the escalating gag).
import React from "react";
import { Cam, SignText, newsFont, periodFont } from "../../../../sets/f01/common";
import { PeriodOffice } from "../../../../sets/f01/PeriodOffice";
import { ParisStreet, NotreDame } from "../../../../sets/f01/ParisStreet";
import { INK, inked } from "../../../../sketch/kit";
import { clamp01, cut, deflate, EASE, freeze, impact, lerp, nod, noise, punchIn, punchlineHold, push, ramp, shake, slowTurn, sweatDrop, tremble, wobble } from "../../../../rigs/moves";
import { ARMS, X, xp } from "../../cast/Person";
import { BERTILLON, CLEANER, GENT, GUARD, PERUGGIA, WORKMAN, LADY } from "../../cast/cast";
import { lineOff, lineOn, rowFrom, useFilmFrame } from "../../anim/clock";
import { reachBack, reachFront } from "../../anim/ik";
import { Shot, type SfxCue } from "../../anim/Shot";
import { FgTable } from "../../sb/helpers";
import { Performer, Burst, ek, NEV, Pop, Show, st, StampIn, Thumbprint, tk, wd, WithF } from "./kit";
import { SetLook } from "../../anim/look";

const R29 = rowFrom("29");
const R30 = rowFrom("30");
const R31 = rowFrom("31");
const N29 = "r029_narrator";
const NA = "r030_narrator_a";
const NB = "r030_narrator_b";
const PRINT = wd(N29, "thumbprint");
const HERO = wd(N29, "great") - 6;
const BERT = wd(N29, "Bertillon");
const CASE_W = wd(N29, "case");

// ---------- row 29: the thumbprint on the frame ----------
/** The abandoned wooden frame, standing on the bench. */
const BenchFrame: React.FC = () => (
  <g>
    <path d="M 860 250 L 1640 250 L 1640 900 L 860 900 Z M 950 340 L 950 810 L 1550 810 L 1550 340 Z" fillRule="evenodd" {...inked("#9A6E34", 6)} />
    <path d="M 890 280 L 1610 280 L 1610 870 L 890 870 Z" {...st(5, "#6E4A24")} />
    {[[950, 340, 860, 250], [1550, 340, 1640, 250]].map(([a, b, c, d], i) => <path key={i} d={`M ${a} ${b} L ${c} ${d}`} {...st(5, "#6E4A24")} />)}
  </g>
);
/** A lens that magnifies what is under it. */
const Lens: React.FC<{ x: number; y: number; found: number }> = ({ x, y, found }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -70 90 L -200 240" {...st(40)} /><path d="M -70 90 L -200 240" {...st(26, "#6E4A30")} />
    <circle r={128} fill="#DCE9E6" />
    <clipPath id="a2lens"><circle r={128} /></clipPath>
    <g clipPath="url(#a2lens)">
      <rect x={-200} y={-200} width={400} height={400} fill="#B08648" />
      {[-70, 0, 70].map((d) => <path key={d} d={`M -200 ${d} q 100 ${24} 200 0 t 200 0`} {...st(6, "#8A6230")} />)}
      <g opacity={found} transform="translate(8 2) rotate(-12)"><Thumbprint s={2.3} color="#2E2A5A" /></g>
    </g>
    <circle r={128} {...st(22, "#C9A04A")} /><circle r={139} {...st(5)} /><circle r={117} {...st(4)} />
    <path d="M -70 -50 Q -50 -84 -10 -92" {...st(12, "#FFFFFF")} opacity={0.8} />
  </g>
);

const Lab29: React.FC = () => {
  const f = useFilmFrame();
  // the lens sweeps the frame: left post, along the bottom, stops on the print
  const a = ramp(f, R29, R29 + 24, "smooth");
  const b = ramp(f, R29 + 24, PRINT - 2, "smooth");
  const lx = lerp(lerp(1120, 900, a), 1230, b) + 5 * noise(f, 2, 0.6);
  const ly = lerp(lerp(310, 560, a), 846, b) + 5 * noise(f, 5, 0.6);
  const found = ramp(f, PRINT - 4, PRINT + 4);
  const lift = ramp(f, HERO + 2, HERO + 16, "pop");
  const p = { x: 520, y: 1260, s: 1.6, f: 1 as const, c: BERTILLON };
  const heroArms = { frontElbow: [150, -390] as [number, number], frontHand: [200, -520 + 8 * Math.sin(f * 0.1)] as [number, number], ...{ backElbow: [-108, -300] as [number, number], backHand: [-74, -236] as [number, number] } };
  const sweep = { ...reachFront(p, [lx - 190, ly + 230]), backElbow: [-108, -300] as [number, number], backHand: [-74, -236] as [number, number] };
  return (
    <Shot
      from={R29}
      to={R30}
      set={<><Cam cx={1000} cy={520} zoom={1.2}><PeriodOffice dress="lab" desk={false} /></Cam></>}
      cam={[
        cut(R29, [800, 520, 1.15]),
        push(R29 + 2, 46, [960, 590, 1.3]),
        cut(PRINT - 6, [1180, 780, 2.1]), // the print, huge in the lens
        push(PRINT - 5, 34, [1190, 790, 2.35]),
        cut(HERO, [600, 430, 1.35]), // the great Alphonse Bertillon
        push(HERO + 1, 70, [690, 420, 1.5]),
      ]}
      camFx={[punchIn(BERT + 4, 1.06, [690, 420], 60)]}
      fg={f < HERO ? <Lens x={lx} y={ly} found={found} /> : null}
      overlay={f >= HERO ? <HeroRays at={HERO} /> : null}
    >
      <Show to={HERO}><BenchFrame /><rect x={700} y={896} width={1300} height={300} fill="#6E4A30" stroke={INK} strokeWidth={6} /></Show>
      <Performer
        {...p} seed="bert" idle={0.6}
        e={[
          ek(NEV, xp(X.focused, { look: [1, -0.2], lid: 0.45 })),
          tk(PRINT, xp(X.wonder, { look: [1, 0.5], sparkle: 0 })),
          tk(HERO + 3, xp(X.triumph, { look: [0.7, -0.7], mouth: "smile" })),
          tk(BERT + 3, xp(X.proud, { look: [0.2, -0.2], lid: 0.5, mouth: "smirk", tilt: -14 })),
          ek(CASE_W, xp(X.smug, { look: [0, 0], lid: 0.5, tilt: -10 })),
        ]}
        arms={f < HERO ? sweep : [{ at: NEV, a: sweep }, { at: HERO + 2, a: heroArms, dur: 12, ease: "pop" }]}
        frontProp={f >= HERO ? (
          <g transform={`scale(${lerp(0.6, 1, lift)}) rotate(-30)`}>
            <path d="M 0 -7 L 120 -3 M 0 7 L 120 3" {...st(9, "#8A9098")} />
            <g transform="translate(150 0) rotate(34)"><rect x={-52} y={-68} width={104} height={136} {...inked("#F6F0DE", 5)} /><Thumbprint s={1.25} /></g>
          </g>
        ) : undefined}
        propOver
        moves={[punchlineHold({ at: CASE_W + 4, len: 34 })]}
        lean={f >= HERO ? -5 : 6}
      />
    </Shot>
  );
};
/** Soft hero rays + a sparkle on the card. */
const HeroRays: React.FC<{ at: number }> = ({ at }) => {
  const f = useFilmFrame();
  const k = ramp(f, BERT, BERT + 8, "pop");
  return (
    <g opacity={0.95}>
      {f >= BERT ? (
        <g transform={`translate(1420 260) scale(${k * (1 + 0.1 * Math.sin((f - at) * 0.3))}) rotate(${(f - at) * 1.2})`}>
          <path d="M 0 -70 L 14 -14 L 70 0 L 14 14 L 0 70 L -14 14 L -70 0 L -14 -14 Z" fill="#FFF3C4" stroke={INK} strokeWidth={4} />
        </g>
      ) : null}
    </g>
  );
};

// ---------- row 30, beat A: the whole staff, no match ----------
const A_IN = [wd(NA, "fingerprinted") - 2, wd(NA, "whole") - 2, wd(NA, "staff") + 2]; // staff members 1-3 arrive
const A_STAMP = [A_IN[0] + 14, A_IN[1] + 8, wd(NA, "match") - 1];
const B_FILE = wd(NA, "Peruggia") - 8;
const STAFF = [GUARD, CLEANER, WORKMAN];

const NoMatch: React.FC = () => {
  const f = useFilmFrame();
  const bang = A_STAMP.reduce((v, a) => v + (f >= a - 6 && f < a + 8 ? Math.sin(clamp01((f - a + 6) / 14) * Math.PI) : 0), 0);
  return (
    <Shot
      from={R30}
      to={B_FILE}
      set={<Cam cx={1000} cy={520} zoom={1.2}><PeriodOffice dress="lab" desk={false} /></Cam>}
      cam={[cut(R30, [960, 560, 1]), push(R30 + 2, 50, [960, 540, 1.06]), push(A_STAMP[2] + 4, 18, [640, 480, 1.4], "smooth")]}
      camFx={A_STAMP.map((a, i) => shake(a, 6 + i * 6, 7))}
      fg={
        <g>
          <FgTable x={60} y={800} w={1500} h={400} color="#7A5A3E" />
          <g transform="translate(900 800)"><rect x={-90} y={-30} width={180} height={34} rx={6} {...inked("#2E2D33", 5)} /><rect x={-78} y={-38} width={156} height={14} rx={4} {...inked("#3A3A6A", 4)} /></g>
          {/* three cards, three stamps; the third one is the big one */}
          {A_STAMP.map((a, i) => {
            const at = a - 6;
            if (f < at) return null;
            const settle = i === 2 ? 0 : ramp(f, a + 8, a + 16);
            const x = lerp(1030, 260 + i * 60, settle);
            const y = lerp(450, 770, settle);
            const s = lerp(i === 2 ? 2 : 1.5, 0.55, settle);
            return (
              <g key={i} transform={`translate(${i === 2 ? 1230 : x} ${i === 2 ? 400 : y}) scale(${s * EASE.pop(clamp01((f - at) / 5))}) rotate(${-4 + i * 5})`}>
                <rect x={-90} y={-115} width={180} height={230} {...inked("#F6F0DE", 5)} />
                <g transform="translate(0 -26)"><Thumbprint s={1.5} /></g>
                <path d="M -60 66 L 60 66 M -60 90 L 30 90" {...st(5, "#A89878")} />
                <StampIn at={a} x={0} y={10} text="NO MATCH" w={212} size={34} rot={-14} />
              </g>
            );
          })}
        </g>
      }
    >
      {STAFF.map((c, i) => {
        const inn = A_IN[i];
        const out = i < 2 ? A_IN[i + 1] - 1 : B_FILE;
        return (
          <Performer key={i} c={c} x={2300} y={1250} s={1.45} f={-1} seed={`staff${i}`}
            path={[{ at: inn - 8, x: 1560, dur: 8, ease: "out", gait: "slide" }, { at: out - 2, x: 1560, y: 1250, dur: 1 }, ...(i < 2 ? [{ at: out, x: 2400, dur: 7, ease: "in" as const, gait: "slide" as const }] : [])]}
            e={[ek(NEV, xp(X.neutral, { look: [0.8, 0.2] })), tk(A_STAMP[i] + 1, xp([X.offended, X.hurt, X.smug][i], { look: [0.8, 0] }))]}
            arms={[{ at: NEV, a: { frontElbow: [130, -330], frontHand: [190, -430], backElbow: [-46, -282], backHand: [-56, -198] } }]}
            frontProp={<g transform="rotate(-10)"><path d="M 0 -8 L -4 -44" {...st(26)} /><path d="M 0 -8 L -4 -44" {...st(16, c.look.skin)} /><ellipse cx={-5} cy={-52} rx={12} ry={14} fill="#2E2A5A" /></g>} propOver />
        );
      })}
      <Performer
        c={BERTILLON} x={560} y={1230} s={1.55} f={1} seed="bertA"
        e={[
          ek(NEV, xp(X.triumph, { look: [0.8, 0.3] })),
          ek(A_STAMP[0] + 3, xp(X.stern, { look: [0.9, 0.4] })),
          tk(A_STAMP[1] + 2, xp(X.stern, { look: [0.9, 0.2], brows: [[-0.5, 0.2], [-0.5, 0.2]], mouth: "grimace" })),
        ]}
        arms={{ frontElbow: [150, -380 + 60 * bang], frontHand: [210, -440 + 190 * bang], backElbow: [80, -300], backHand: [150, -270] }}
        frontProp={<g><rect x={-14} y={-60} width={28} height={64} rx={10} {...inked("#6E4A30", 4)} /><rect x={-46} y={0} width={92} height={26} rx={5} {...inked("#B3261E", 4)} /></g>} propOver
        moves={[impact({ at: A_STAMP[0], intensity: 0.7 }), impact({ at: A_STAMP[1], intensity: 0.9 }), deflate({ at: A_STAMP[2] + 4, dur: 14, intensity: 0.75 })]}
      />
    </Shot>
  );
};

// ---------- row 30, beat B: his card, on file all along ----------
const OLD = wd(NA, "arrest");
const C_CATCH = wd(NA, "catch") - 8;
const FileCard: React.FC = () => {
  const f = useFilmFrame();
  const up = ramp(f, B_FILE + 4, B_FILE + 16, "pop") * (1 - ramp(f, OLD + 4, OLD + 13, "in"));
  const y = lerp(980, 430, up);
  const shut = ramp(f, OLD + 14, C_CATCH + 2, "in");
  return (
    <Shot
      from={B_FILE}
      to={C_CATCH}
      set={<rect x={-100} y={-100} width={2200} height={1300} fill="#7A6450" />}
      cam={[cut(B_FILE, [960, 560, 1]), push(B_FILE + 2, 60, [960, 480, 1.14])]}
      camFx={[shake(wd(NA, "old") + 8, 10, 6)]}
    >
      <rect x={120} y={-60} width={1680} height={1300} rx={14} {...inked("#8E765E", 6)} />
      <rect x={180} y={-20} width={1560} height={420} fill="#6A543E" />
      {/* a full drawer of cards behind, then him */}
      {Array.from({ length: 13 }).map((_, i) => <rect key={i} x={250 + i * 14} y={190 + i * 40} width={1400 - i * 28 + 14 * i * 0} height={700} {...inked(i % 2 ? "#EFE6CC" : "#F6F0DE", 4)} />)}
      <g transform={`translate(960 ${y + 60}) rotate(${-2 + 2 * wobble(f, B_FILE + 14, 24, 2)})`}>
        <rect x={-430} y={-330} width={860} height={760} {...inked("#F9F3E2", 6)} />
        <rect x={-120} y={-382} width={400} height={64} rx={10} {...inked("#F9F3E2", 6)} />
        <text x={80} y={-336} textAnchor="middle" fontFamily={newsFont} fontWeight={700} fontSize={42} fill="#2A211B">PERUGGIA, V.</text>
        {/* mugshot: he glances at us */}
        <rect x={-380} y={-270} width={430} height={420} fill="#C9C2B2" stroke={INK} strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M -380 ${-210 + i * 90} L 50 ${-210 + i * 90}`} {...st(3, "#A89E8A")} />)}
        <clipPath id="a2mug"><rect x={-377} y={-267} width={424} height={414} /></clipPath>
        <g clipPath="url(#a2mug)">
          <Performer c={PERUGGIA} x={-170} y={560} s={1.45} f={1} seed="mug" arms={ARMS.down} idle={0.5}
            e={[ek(NEV, xp(X.neutral, { look: [0.1, 0], mouth: "flat", lid: 0.3 })), tk(wd(NA, "already") + 2, xp(X.casual, { look: [1, 0.1], sweat: false, mouth: "flat" })), tk(OLD - 1, xp(X.casual, { look: [0, 0], mouth: "forced" }))]} />
        </g>
        <g transform="translate(240 -60)"><Thumbprint s={3} /></g>
        <path d="M 100 120 L 380 120" {...st(6, "#A89878")} />
        <StampIn at={wd(NA, "old") + 6} x={230} y={-130} text="ARRÊTÉ" w={320} size={74} rot={-12} />
      </g>
      {/* the drawer front: he sinks behind it, and it shuts */}
      <g transform={`translate(0 ${lerp(0, -560, shut)})`}>
        <rect x={120} y={900} width={1680} height={760} rx={14} {...inked("#9A8268", 7)} />
        <rect x={720} y={960} width={480} height={110} rx={10} {...inked("#F3EAD3", 5)} />
        <text x={960} y={1042} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={70} fill="#2A211B">A – Z</text>
      </g>
    </Shot>
  );
};

// ---------- row 30, beat C: the drawer ----------
const C_GRIP = C_CATCH + 4;
const C_YOU = wd(NA, "You");
const C_COULD = wd(NA, "couldn't");
const C_FILES = wd(NA, "files");
const C_OUT = wd(NA, "fingerprint", 1) - 1; // it leaves the building
const D_PERCH = wd(NB, "Basically") - 5;
/** Drawer length (stage px): a tug, a normal drawer, a suspicious one, then it takes him with it. */
const lenAt = (f: number) =>
  200 * ramp(f, C_GRIP + 2, C_GRIP + 9, "pop") +
  260 * ramp(f, C_YOU - 6, C_YOU + 5, "out") +
  840 * ramp(f, C_COULD, C_FILES, "soft") +
  3900 * ramp(f, C_FILES - 2, C_OUT + 4, (t) => t * t);
const X0 = 560;
const DY = 590;
const Corridor: React.FC = () => (
  <g>
    <SetLook name="office" />
    <rect x={-800} y={-600} width={9000} height={2400} fill="#C0C1B3" />
    <rect x={-800} y={640} width={9000} height={250} fill="#8E765E" opacity={0.6} />
    {Array.from({ length: 13 }).map((_, i) => (
      <g key={i} transform={`translate(${900 + i * 560} 0)`}>
        {i % 2 === 0 ? <g><rect x={0} y={150} width={230} height={300} fill="#C6D6DE" stroke="#6B5A4C" strokeWidth={3} /><path d="M 115 150 L 115 450 M 0 300 L 230 300" stroke="#E8DCC4" strokeWidth={9} /></g> : <g><rect x={0} y={180} width={180} height={230} fill="#E0D2B0" stroke="#6B5A4C" strokeWidth={3} /><ellipse cx={90} cy={270} rx={36} ry={46} fill="#B9A78A" /><path d="M 34 400 Q 90 310 146 400 Z" fill="#8A7A60" /></g>}
      </g>
    ))}
    <rect x={-800} y={885} width={9000} height={900} fill="#9A7A58" stroke="#6B5A4C" strokeWidth={3} />
    <rect x={120} y={60} width={X0 - 120} height={840} fill="#7A6450" stroke="#5A4636" strokeWidth={5} />
    {[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={145} y={90 + i * 160} width={X0 - 170} height={140} fill={i === 3 ? "#3A2E24" : "#8E765E"} stroke="#5A4636" strokeWidth={4} /><rect x={290} y={150 + i * 160} width={120} height={16} rx={6} fill="#3E3A36" /></g>)}
  </g>
);
const DrawerBox: React.FC<{ len: number; view: number }> = ({ len, view }) => {
  const front = X0 + len;
  const first = Math.max(0, Math.floor((view - 1200 - X0) / 34));
  const last = Math.min(Math.floor(len / 34), Math.ceil((view + 1200 - X0) / 34));
  return (
    <g>
      <rect x={X0 - 10} y={DY - 60} width={len + 10} height={160} fill="#5A4838" stroke={INK} strokeWidth={5} />
      {Array.from({ length: Math.max(0, last - first) }).map((_, j) => {
        const i = first + j;
        return <rect key={i} x={X0 + 6 + i * 34} y={DY - 100 - (i % 3) * 8 - (i % 7 === 0 ? 14 : 0)} width={26} height={110} fill={i % 5 === 0 ? "#E9D2A8" : "#F6F0DE"} stroke="#6B5A4C" strokeWidth={3} />;
      })}
      <rect x={X0 - 10} y={DY - 24} width={len + 10} height={128} fill="#8E765E" stroke={INK} strokeWidth={5} />
      <rect x={front - 16} y={DY - 74} width={44} height={186} rx={6} {...inked("#A48C70", 5)} />
      <path d={`M ${front + 28} ${DY - 8} q 40 18 0 56`} {...st(16)} /><path d={`M ${front + 28} ${DY - 8} q 40 18 0 56`} {...st(8, "#C9A04A")} />
    </g>
  );
};
const DrawerRun: React.FC = () => {
  const f = useFilmFrame();
  const len = lenAt(f);
  const front = X0 + len;
  const v = lenAt(f + 1) - lenAt(f);
  const fast = ramp(f, C_FILES, C_FILES + 8);
  const px = front + 300;
  const p = { x: px, y: 1200 - 30 * fast, s: 1.45, f: -1 as const, c: BERTILLON };
  const hand: [number, number] = [front + 48, DY + 20];
  const step = Math.sin(px / 60);
  const camX = front + 60;
  const bl = Math.min(1, v / 60);
  return (
    <Shot
      from={C_CATCH}
      to={C_OUT + 6}
      clamp={false}
      set={<Corridor />}
      cam={[{ at: C_CATCH, view: [camX, 560, 1.12 - 0.08 * fast] }]}
      camFx={[shake(C_FILES, 10, 24)]}
    >
      <DrawerBox len={len} view={camX} />
      <Performer
        {...p} seed="bertC" idle={0.4}
        e={[
          ek(NEV, xp(X.focused, { look: [0.8, 0.5] })),
          tk(C_YOU - 4, xp(X.neutral, { look: [0.9, 0.3], brows: [[0.4, 0.4], [0.4, 0.4]] })),
          tk(C_COULD + 8, xp(X.confused, { look: [1, 0.1], mouth: "wavy" })),
          tk(C_FILES - 4, xp(X.panic, { look: [0.8, 0.1], mouth: "D" })),
        ]}
        arms={{ ...reachFront(p, hand), ...reachBack(p, [hand[0] + 6, hand[1] + 24]) }}
        lean={-6 - 8 * fast} rot={4 * step * (1 - fast) + 10 * fast}
        legs={v > 1.5 ? { front: [34 * step - 30 * fast, 10 + 26 * Math.max(0, Math.cos(px / 60)) * (1 - fast)], back: [-34 * step - 40 * fast, 10 + 26 * Math.max(0, -Math.cos(px / 60)) * (1 - fast)] } : undefined}
        moves={[impact({ at: C_GRIP + 4, intensity: 0.6 }), sweatDrop({ at: C_COULD + 10, len: 18 }), tremble({ at: C_FILES, len: 30 })]}
      />
      {/* speed lines once it runs away with him */}
      {bl > 0.3 ? <g opacity={bl * 0.8}>{[120, 300, 760, 850, 980].map((y, i) => <path key={y} d={`M ${camX - 900 + ((f * 170 + i * 420) % 1400)} ${y} l 300 0`} {...st(7, "#FFFFFF")} />)}</g> : null}
    </Shot>
  );
};

// the outside: it bursts out of the Préfecture's window, Bertillon still on the handle
const E_OUT = C_OUT + 6;
const Outside: React.FC = () => {
  const f = useFilmFrame();
  const len = 180 + 900 * ramp(f, E_OUT, E_OUT + 9, "out") + 220 * ramp(f, E_OUT + 9, D_PERCH, "linear");
  const wx = 330;
  const front = wx + len;
  const p = { x: front + 330, y: 1190 + 8 * Math.sin(f * 0.3), s: 1.35, f: -1 as const, c: BERTILLON };
  const kick = Math.sin((f - E_OUT) * 0.6);
  return (
    <Shot
      from={E_OUT}
      to={D_PERCH}
      set={<Cam cx={960} cy={440} zoom={1.1}><ParisStreet v="kerb" /></Cam>}
      cam={[cut(E_OUT, [960, 540, 1]), push(E_OUT + 1, 22, [1060, 540, 1.12])]}
      camFx={[shake(E_OUT, 24, 10)]}
    >
      <rect x={-60} y={-40} width={420} height={1200} fill="#D8CBAE" stroke="#6B5A4C" strokeWidth={4} />
      <SignText x={150} y={190} size={40} color="#6B5A4C" weight={900} spacing={2}>POLICE</SignText>
      <rect x={70} y={330} width={290} height={330} fill="#4A4642" stroke="#6B5A4C" strokeWidth={6} />
      <rect x={wx - 40} y={480} width={len + 40} height={120} fill="#8E765E" stroke={INK} strokeWidth={6} />
      {Array.from({ length: Math.floor(len / 34) }).map((_, i) => <rect key={i} x={wx + i * 34} y={402 - (i % 3) * 8} width={26} height={100} fill={i % 5 === 0 ? "#E9D2A8" : "#F6F0DE"} stroke="#6B5A4C" strokeWidth={3} />)}
      <rect x={wx - 40} y={478} width={len + 40} height={122} fill="#8E765E" stroke={INK} strokeWidth={5} />
      <rect x={front - 16} y={438} width={44} height={180} rx={6} {...inked("#A48C70", 5)} />
      <path d={`M ${front + 28} 500 q 40 18 0 56`} {...st(16)} /><path d={`M ${front + 28} 500 q 40 18 0 56`} {...st(8, "#C9A04A")} />
      {Array.from({ length: 9 }).map((_, i) => {
        const t = clamp01((f - E_OUT) / 26);
        const a = -0.9 + i * 0.24;
        return <path key={i} d="M 0 -26 L 20 18 L -18 14 Z" fill="#DDEAF0" stroke={INK} strokeWidth={4} opacity={1 - t * t} transform={`translate(${360 + Math.cos(a) * 900 * t} ${480 + Math.sin(a) * 600 * t + 700 * t * t}) rotate(${i * 40 + t * 400})`} />;
      })}
      <Performer {...p} seed="bertD" idle={0}
        e={[ek(NEV, xp(X.shocked, { look: [0.4, 0.2] })), tk(E_OUT + 12, xp(X.panic, { look: [0.1, 1], mouth: "wavy", tremble: false }))]}
        arms={{ ...reachFront(p, [front + 46, 530]), ...reachBack(p, [front + 52, 556]) }}
        rot={-12 + 5 * Math.sin(f * 0.25)}
        legs={{ front: [40 * kick, 30 + 30 * Math.max(0, kick)], back: [-40 * kick, 30 + 30 * Math.max(0, -kick)] }}
        moves={[sweatDrop({ at: E_OUT + 12, len: 16 })]} />
    </Shot>
  );
};

// beat D: perched on the endless drawer over the roofs, flicking cards
const MILL = wd(NB, "million");
const CONT = wd(NB, "contacts");
const SEARCH = wd(NB, "search");
const flips = [D_PERCH + 10, D_PERCH + 20, D_PERCH + 30, D_PERCH + 38, D_PERCH + 45, D_PERCH + 51, D_PERCH + 57, D_PERCH + 62, D_PERCH + 67, D_PERCH + 72, D_PERCH + 77];
const VP: [number, number] = [1180, 420];
const Perch: React.FC = () => {
  const f = useFilmFrame();
  const cards = Math.min(30, 30);
  const stop = SEARCH - 8;
  const scroll = (Math.min(f, stop) - D_PERCH) * 0.05;
  const fl = (a: number) => clamp01((f - a) / 16);
  const bump = flips.reduce((v, a) => v + (f >= a && f < a + 8 ? Math.sin(((f - a) / 8) * Math.PI) : 0), 0);
  const p = { x: 520, y: 1180, s: 1.5, f: 1 as const, c: BERTILLON };
  // perspective row: from (720..1180, 1010) at the front to VP
  const at = (t: number, sx: number): [number, number] => [lerp(960 + sx * 330, VP[0], 1 - 1 / (1 + 4.6 * t)), lerp(1010, VP[1], 1 - 1 / (1 + 4.6 * t))];
  return (
    <Shot
      from={D_PERCH}
      to={R31}
      set={
        <g>
          <rect x={-200} y={-200} width={2400} height={1500} fill="#C9DAE2" />
          <path d="M -200 430 L 200 420 L 420 400 L 700 428 L 980 416 L 1300 420 L 1600 402 L 2200 430 L 2200 1300 L -200 1300 Z" fill="#B3B7BF" />
          {[[80, 360, 90], [300, 340, 80], [620, 372, 110], [1420, 350, 120], [1700, 372, 100], [1900, 340, 90]].map(([x, y, w], i) => <path key={i} d={`M ${x} 460 L ${x} ${y} L ${x + w} ${y} L ${x + w} 460 Z`} fill="#A3A8B2" />)}
          <path d="M 1500 470 L 1524 300 L 1532 190 L 1540 300 L 1564 470 M 1514 380 L 1550 380 M 1508 430 L 1556 430" fill="none" stroke="#8E95A2" strokeWidth={9} />
          <NotreDame x={330} y={420} s={0.5} color="#9EA5B2" />
          <path d="M -200 560 Q 400 520 900 570 T 2200 560 L 2200 1300 L -200 1300 Z" fill="#8E97A3" />
          {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-120 + i * 190} y={600 + (i % 3) * 40} width={34} height={70} fill="#9A7A66" />)}
        </g>
      }
      cam={[
        cut(D_PERCH, [1000, 560, 1.02]),
        push(D_PERCH + 2, 60, [900, 540, 1.1]),
        push(CONT - 4, 40, [760, 500, 1.28], "smooth"),
      ]}
      camFx={[punchIn(SEARCH - 3, 1.42, [585, 470])]}
    >
      {/* the drawer in perspective, out over Paris to the horizon */}
      <path d={`M 560 1080 L ${VP[0]} ${VP[1]} L 1460 1080 Z`} fill="#8E765E" stroke={INK} strokeWidth={6} />
      <path d={`M 640 1080 L ${VP[0]} ${VP[1]} L 1380 1080 Z`} fill="#4A3B2E" />
      {Array.from({ length: cards }).map((_, j) => {
        const i = cards - 1 - j;
        const t = (i + 1 - (scroll % 1)) / 5.5;
        if (t < 0.02) return null;
        const a = at(t, -0.92);
        const b = at(t, 0.92);
        const h = 190 / (1 + 4.6 * t);
        return <path key={i} d={`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]} L ${b[0]} ${b[1] - h} L ${a[0]} ${a[1] - h} Z`} fill={(i + Math.floor(scroll)) % 5 === 0 ? "#E9D2A8" : "#F6F0DE"} stroke="#6B5A4C" strokeWidth={Math.max(1.5, 5 / (1 + 2 * t))} />;
      })}
      {/* flicked cards fly past his shoulder */}
      {flips.map((a, i) => {
        const t = fl(a);
        if (t <= 0 || t >= 1) return null;
        return <g key={a} transform={`translate(${lerp(850, 1500 + (i % 3) * 120, t)} ${640 - 420 * Math.sin(t * 2.2) + 200 * t}) rotate(${t * (300 + i * 40)})`}><rect x={-50} y={-66} width={100} height={132} {...inked("#F6F0DE", 5)} /><Thumbprint s={1} /></g>;
      })}
      <Performer
        {...p} seed="bertE" idle={0.7}
        e={[
          ek(NEV, xp(X.focused, { look: [1, 0.6], lid: 0.3 })),
          ek(D_PERCH + 34, xp(X.bored, { look: [1, 0.6], lid: 0.45 })),
          ek(CONT + 2, xp(X.tired, { lid: 0.62, look: [0.9, 0.5] })),
        ]}
        arms={{ frontElbow: [150, -300 - 30 * bump], frontHand: [222 + 24 * bump, -330 - 90 * bump], backElbow: [90, -310], backHand: [160, -330] }}
        backProp={<g transform="rotate(8)"><rect x={-46} y={-100} width={92} height={120} {...inked("#F6F0DE", 5)} /><g transform="translate(0 -40)"><Thumbprint s={1} /></g></g>}
        moves={[slowTurn({ at: SEARCH - 10, dur: 12, holdFor: 60 }), punchlineHold({ at: SEARCH + 4, len: 44 }), nod({ at: MILL, len: 10 })]}
      />
      {/* one last card comes back and lands on his head: no match */}
      <WithF>{(f) => {
        const t = clamp01((f - (SEARCH - 4)) / 12);
        if (t <= 0) return null;
        return <g transform={`translate(${540} ${lerp(60, 338, EASE.in(t))}) rotate(${lerp(-60, -6, t) + 8 * wobble(f, SEARCH + 8, 16, 2)})`}><rect x={-66} y={-30} width={132} height={42} rx={4} {...inked("#F6F0DE", 5)} /><path d="M -44 -10 L 40 -10" {...st(5, "#A89878")} /></g>;
      }}</WithF>
    </Shot>
  );
};

export const Rows29_30: React.FC = () => (
  <>
    <Lab29 /><NoMatch /><FileCard /><DrawerRun /><Outside /><Perch />
  </>
);

export const SFX29: SfxCue[] = [
  { at: PRINT, file: "sfx/v2_plink.wav", gain: 0.4 },
  { at: BERT + 2, file: "episodes/003/sfx/sparkle.wav", gain: 0.3 },
  ...A_STAMP.map((a, i) => ({ at: a + 1, file: "sfx/stamp_thud.wav", gain: 0.4 + 0.12 * i })),
  { at: A_STAMP[2] + 6, file: "episodes/002/sfx/balloon_wheeze.wav", gain: 0.25 },
  { at: B_FILE + 4, file: "episodes/003/sfx/paper_slide.wav", gain: 0.5 },
  { at: wd(NA, "old") + 8, file: "sfx/stamp_thud.wav", gain: 0.4 },
  { at: OLD + 18, file: "episodes/002/sfx/mug_knock.wav", gain: 0.4 },
  { at: C_GRIP + 2, file: "episodes/002/sfx/mug_slide.wav", gain: 0.35 },
  { at: C_YOU - 6, file: "episodes/002/sfx/mug_slide.wav", gain: 0.4 },
  { at: C_FILES, file: "sfx/whoosh.wav", gain: 0.45 },
  { at: E_OUT, file: "episodes/002/sfx/bin_clang.wav", gain: 0.45 },
  { at: E_OUT + 13, file: "sfx/v2_squeak.wav", gain: 0.2 },
  ...flips.map((a) => ({ at: a, file: "episodes/003/sfx/page_flip.wav", gain: 0.28, len: 20 })),
  { at: SEARCH + 8, file: "episodes/003/sfx/boop.wav", gain: 0.35 },
];
void Pop; void Burst; void freeze; void lineOff; void lineOn; void GENT; void LADY;
