// Rows 20-22: the locked door (and the smile that opened it), out to the river, a nobody in the street.
import React from "react";
import { INK, inked } from "../../../../sketch/kit";
import { bump, clamp01, cut, EASE, headTilt, impact, lerp, nod, noise, punchlineHold, push, ramp, shake, sweatDrop, walkCycle, wobble } from "../../../../rigs/moves";
import { Cam, SignText } from "../../../../sets/f01/common";
import { ParisStreet } from "../../../../sets/f01/ParisStreet";
import { ServiceStair, STAIR } from "../../../../sets/f01/ServiceStair";
import { Canvas } from "../../../../sets/f01/Paintings";
import { ARMS, X, xp } from "../../cast/Person";
import { GENT, LADY, PERUGGIA, PLUMBER, POLICE } from "../../cast/cast";
import { BrassHandle, Bundle, Cup, Newspaper, Palm, Screwdriver } from "../../props";
import { lineOff, lineOn, rowFrom, useFilmFrame } from "../../anim/clock";
import { reachFront } from "../../anim/ik";
import { Performer } from "../../anim/Performer";
import { Shot } from "../../anim/Shot";
import { StairWithDoor } from "../../anim/stagecraft";
import { arc, bob, Burst, Dust, Flash, gulp, MemoryEdge, Notes, shakeXY, st, W } from "./parts";
import { SetLook } from "../../anim/look";

const R20 = rowFrom("20");
const R21 = rowFrom("21");
const R22 = rowFrom("22");
const R23 = rowFrom("23");
const NA = "r020_narrator_a";
const NB = "r020_narrator_b";
export const T20 = { rattle: R20 + 9, locked: W(NA, "locked") - 2, squeak: lineOff(NA) + 2, flash: lineOn(NB) - 8 };

const BundleBack: React.FC<{ y?: number }> = ({ y = 0 }) => <g transform={`translate(-46 ${-225 + y}) rotate(-6)`}><Bundle w={180} h={258} /></g>;

// ---------- row 20 ----------
export const Row20: React.FC = () => {
  const f = useFilmFrame();
  const P = { x: 1150, y: 1150, s: 1.32, f: 1 as const, c: PERUGGIA };
  const rat = env3(f, T20.rattle, 6, 14) * Math.sin(f * 1.7);
  const rat2 = env3(f, T20.rattle + 22, 4, 10) * Math.sin(f * 2.1);
  const dx = 7 * rat + 9 * rat2;
  const reach = ramp(f, R20 + 2, T20.rattle - 1);
  const tool = f >= T20.squeak - 9;
  const hand: [number, number] = tool
    ? [lerp(1300, 1276, ramp(f, T20.squeak - 9, T20.squeak - 3)), 645 + 4 * Math.sin(f * 1.3)]
    : [lerp(1240, STAIR.handle.x - 8, reach) + dx, lerp(760, STAIR.handle.y, reach)];
  const tw = Math.sin(f * 1.2);
  const flash = f >= T20.flash;
  return (
    <>
      <Shot from={R20} to={T20.flash} clamp={false}
        set={<g transform={`translate(${dx * 0.5} 0)`}><StairWithDoor swing={0} handle /></g>}
        cam={[
          cut(R20, [1220, 600, 1.42]),
          push(R20 + 2, T20.locked - R20, [1230, 590, 1.56]),
          push(T20.squeak - 8, 12, [1230, 580, 1.72], "smooth"),
        ]}
        camFx={[shake(T20.rattle, 5, 14), shake(T20.rattle + 22, 6, 10)]}
      >
        <Performer c={PERUGGIA} x={P.x} y={P.y} s={P.s} f={1} seed="per20"
          e={[
            { at: -1e9, e: xp(X.smug, { look: [1, 0.1] }) },
            { at: T20.rattle + 4, e: xp(X.confused, { look: [1, 0.2] }), take: true },
            { at: T20.rattle + 22, e: xp(X.panic, { look: [1, 0.2] }) },
            { at: T20.locked + 6, e: xp(X.blank, { look: [0, 0.05], lid: 0.35, mouth: "flat", sweat: true }), take: true }, // to us
            { at: T20.squeak - 8, e: xp(X.focused, { look: [1, 0.4], mouth: "tiny", sweat: true }) },
          ]}
          arms={{ ...reachFront(P, hand), backElbow: [-46, -282], backHand: [-56, -198], backHidden: true }}
          between={<BundleBack />}
          frontProp={tool ? <g transform={`scale(1 ${0.8 + 0.25 * tw})`}><Screwdriver /></g> : undefined} propOver
          moves={[(ff) => ({ lean: 3 * env3(ff, T20.rattle, 6, 14) * Math.sin(ff * 1.7), dy: -4 * Math.abs(rat2) }), sweatDrop({ at: T20.locked - 6, len: 22 }), gulp(T20.locked + 10)]} />
        {[0, 1].map((i) => <path key={i} d={`M ${1340 - 24 + i * 120} ${560 + i * 6} l ${i ? 18 : -18} -16 M ${1340 - 24 + i * 120} ${640} l ${i ? 22 : -22} 0`} {...st(5)} opacity={Math.abs(rat) + Math.abs(rat2)} />)}
      </Shot>
      {/* the smile */}
      <Shot from={T20.flash} to={R21} clamp={false}
        set={<Cam cx={1560} cy={600} zoom={1.3}><ServiceStair door="open" /></Cam>}
        cam={[cut(T20.flash, [1200, 420, 1.36]), push(T20.flash + 1, R21 - T20.flash, [1220, 410, 1.6])]}
        overlay={<g><MemoryEdge /><Flash f={f} at={T20.flash} len={9} o={0.95} color="#FFF6DA" /></g>}
      >
        <Performer c={PLUMBER} x={1230} y={1130} s={1.5} f={-1} seed="plumber20" 
          e={[
            { at: -1e9, e: xp(X.kind, { look: [0.4, 0] }) },
            { at: T20.flash + 5, e: xp(X.beam, { lid: 0.2, look: [0.3, 0], tilt: -8 }), take: true },
            { at: lineOn(NB) + 14, e: xp(X.beam, { lid: 0.92, tilt: -10 }) },
          ]}
          arms={{ frontElbow: [120, -330], frontHand: [200, -400], backElbow: [-140, -270], backHand: [-150 + 16 * Math.sin(f * 0.45), -420] }}
          backProp={<Palm a={-10 + 16 * Math.sin(f * 0.45)} skin="#EDB48C" />} backPropOver
          moves={[bob({ at: T20.flash, len: 70, amp: 4, speed: 0.22 }), headTilt({ at: lineOn(NB) + 12, deg: -6, len: 40 }), punchlineHold({ at: lineOn(NB) + 30, len: 36 })]} />
        <g transform={`translate(1290 338) scale(${1.1 * Math.sin(clamp01((f - lineOn(NB) - 16) / 22) * Math.PI)})`}><path d="M 0 -60 Q 8 -8 60 0 Q 8 8 0 60 Q -8 8 -60 0 Q -8 -8 0 -60 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} /></g>
        {flash ? null : null}
      </Shot>
    </>
  );
};
function env3(f: number, at: number, a: number, len: number) {
  return f < at || f > at + len ? 0 : Math.min(1, (f - at) / a, (at + len - f) / a);
}

// ---------- row 21 ----------
const N21 = "r021_narrator_a";
const N21B = "r021_narrator_b";
const GATE = W(N21, "out") + 34; // cut to the gate
const WIT = W(N21, "witness", 0) - 6;
const THROW_CUT = W(N21, "man") + 22;
const FLICK = W(N21, "throw") + 10;
const B1 = W(N21, "ditch") + 2; // boing (sfx +2)
const B2 = B1 + 14;
const CU = lineOn(N21B) - 6;
const PLOP = lineOff(N21B) + 3;
const BACK = PLOP + 14; // the witness again
export const T21 = { FLICK, B1, B2, PLOP };

/** A quiet ground-floor sculpture room (simple shapes). */
const SculptureRoom: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <SetLook name="salonDay" />
    <rect x={-600} y={-300} width={3400} height={1200} fill="#E2D3B0" />
    <rect x={-600} y={-300} width={3400} height={380} fill="#F1E6CC" />
    <rect x={-600} y={76} width={3400} height={20} fill="#C9B48A" stroke="#6B5A4C" strokeWidth={3} />
    <rect x={-600} y={870} width={3400} height={600} fill="#CBB48A" stroke="#6B5A4C" strokeWidth={3} />
    {[-100, 900, 1900].map((x) => <g key={x}><path d={`M ${x} 870 L ${x} 420 Q ${x + 150} 260 ${x + 300} 420 L ${x + 300} 870 Z`} fill="#CFE0E4" stroke="#6B5A4C" strokeWidth={3} /><path d={`M ${x + 60} 870 L ${x + 300} 420 L ${x + 300} 620 L ${x + 170} 870 Z`} fill="#FFFFFF" opacity={0.35} /></g>)}
    {[560, 1480].map((x, i) => {
      const look = clamp01((f - R21 - 8 - i * 20) / 8);
      return (
        <g key={x} transform={`translate(${x} 900)`}>
          <rect x={-80} y={-300} width={160} height={300} fill="#EDE4D0" stroke="#6B5A4C" strokeWidth={4} />
          <rect x={-100} y={-316} width={200} height={30} fill="#F4EDDC" stroke="#6B5A4C" strokeWidth={4} />
          <path d="M -80 -316 Q -90 -400 -30 -410 L 30 -410 Q 90 -400 80 -316 Z" fill="#F4EFE4" stroke="#6B5A4C" strokeWidth={4} />
          <ellipse cx={0} cy={-470} rx={70} ry={84} fill="#F4EFE4" stroke="#6B5A4C" strokeWidth={4} />
          <path d="M -70 -490 Q -60 -570 0 -566 Q 60 -570 70 -490 Q 40 -530 0 -528 Q -40 -530 -70 -490 Z" fill="#E2D9C6" stroke="#6B5A4C" strokeWidth={4} />
          {[-26, 26].map((ex) => <ellipse key={ex} cx={ex} cy={-474} rx={12} ry={9} fill="#E2D9C6" stroke="#6B5A4C" strokeWidth={3} />)}
          <path d={`M -18 ${-424 - 3 * look} Q 0 ${-420 - 2 * look} 18 ${-424 - 3 * look} M 0 -470 L -6 -446 L 4 -444`} fill="none" stroke="#6B5A4C" strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    })}
    <rect x={-600} y={-300} width={3400} height={1800} fill="#F1E6D2" opacity={0.2} />
  </g>
);

const handlePos = (f: number): { x: number; y: number; a: number } | null => {
  if (f < FLICK) return null;
  const A0: [number, number] = [800, 700];
  const G1: [number, number] = [1030, 905];
  const G2: [number, number] = [960, 880];
  void G2;
  const p1: [number, number] = [880, 896];
  if (f < B1) { const t = clamp01((f - FLICK) / (B1 - FLICK)); const q = arc(t, A0, p1, 230); return { x: q[0], y: q[1], a: 620 * t }; }
  if (f < B2) { const t = (f - B1) / (B2 - B1); const q = arc(t, p1, [956, 892], 120); return { x: q[0], y: q[1], a: 620 + 340 * t }; }
  if (f < CU) { const t = clamp01((f - B2) / 14); const q = arc(t, [956, 892], G1, 70); return { x: q[0], y: q[1] + 0, a: 960 + 200 * t }; }
  return null;
};

const Witness: React.FC<{ x: number; y: number; s: number; phase: "read" | "after" }> = ({ x, y, s, phase }) => {
  const low = WIT + 20;
  return (
    <Performer c={GENT} x={x} y={y} s={s} f={-1} stance="sit" seed={`gent${phase}`}
      e={phase === "read" ? [
        { at: -1e9, e: xp(X.focused, { look: [0.3, 0.9], lid: 0.5 }) },
        { at: low - 4, e: xp(X.focused, { look: [1, 0.1], lid: 0.15, brows: [[0.2, 0.2], [0.8, 1]] }), take: true },
        { at: low + 22, e: xp(X.eyebrow, { look: [1, 0.1] }) },
      ] : [
        { at: -1e9, e: xp(X.eyebrow, { look: [1, 0.4] }) },
        { at: BACK + 12, e: xp(X.unblinking, { look: [0, 0], lid: 0.45, mouth: "flat" }), take: true }, // to us
      ]}
      arms={phase === "read" ? [
        { at: -1e9, a: { frontElbow: [140, -380], frontHand: [160, -500], backElbow: [80, -340], backHand: [190, -480] } },
        { at: low - 2, a: { frontElbow: [140, -300], frontHand: [190, -330], backElbow: [80, -300], backHand: [190, -330] }, dur: 12 },
      ] : [
        { at: -1e9, a: { frontElbow: [140, -300], frontHand: [190, -330], backElbow: [80, -300], backHand: [190, -330] } },
        { at: BACK + 18, a: { frontElbow: [140, -380], frontHand: [160, -500], backElbow: [80, -340], backHand: [190, -480] }, dur: 10 },
      ]}
      frontProp={<g transform="translate(-30 110)"><Newspaper a={-6} headline="LE TEMPS" w={280} /></g>}
      propOver
      moves={[headTilt({ at: low + 8, deg: 5, len: 50 })]} />
  );
};

export const Row21: React.FC = () => {
  const f = useFilmFrame();
  const h = handlePos(f);
  const thr = ramp(f, FLICK - 8, FLICK - 2, "smooth");
  const rel = ramp(f, FLICK - 2, FLICK + 3, "pop");
  // close-up of the ditch: the handle teeters on the lip, then goes
  const teeter = f >= CU && f < PLOP - 7 ? 13 * Math.sin((f - CU) * 0.24) * (0.4 + 0.6 * clamp01((f - CU) / 30)) : 0;
  const tip = ramp(f, PLOP - 8, PLOP, "in");
  const sp = clamp01((f - PLOP) / 18);
  return (
    <>
      {/* as if he owns the place */}
      <Shot from={R21} to={GATE} clamp={false}
        set={<SculptureRoom f={f} />}
        cam={[cut(R21, [640, 590, 1.35]), push(R21 + 1, GATE - R21, [1080, 590, 1.35], "linear")]}
      >
        <Performer c={PERUGGIA} x={440} y={1120} s={1.4} f={1} seed="per21a"
          path={[{ at: R21 - 8, x: 1220, dur: GATE - R21 + 14, ease: "linear", gait: "none" }]}
          e={[
            { at: -1e9, e: xp(X.proud, { look: [0.8, -0.2], lid: 0.5 }) },
            { at: R21 + 10, e: xp(X.polite, { look: [-0.2, -0.4], lid: 0.45 }) }, // nods to a bust
            { at: R21 + 24, e: xp(X.proud, { look: [0.8, -0.2], lid: 0.5 }) },
          ]}
          arms={{ ...ARMS.down, frontElbow: [90, -280], frontHand: [120 + 40 * Math.sin(f * 0.3), -220], backHidden: true }}
          between={<BundleBack y={5 * Math.sin(f * 0.6)} />}
          moves={[walkCycle({ at: R21 - 20, len: 100, steps: 4.2 }), nod({ at: R21 + 12, len: 12 })]}
          lean={-6} />
      </Shot>
      {/* out of the side gate */}
      <Shot from={GATE} to={WIT} clamp={false}
        set={<ParisStreet v="quai" />}
        cam={[cut(GATE, [440, 560, 1.6]), push(GATE + 1, WIT - GATE, [600, 570, 1.5], "smooth")]}
      >
        <Performer c={PERUGGIA} x={330} y={930} s={1.1} f={1} seed="per21b"
          path={[{ at: GATE - 2, x: 660, y: 1000, dur: WIT - GATE - 6, ease: "out", gait: "none" }]}
          e={[
            { at: -1e9, e: xp(X.smug, { look: [1, 0], lid: 0.4 }) },
            { at: GATE + 18, e: xp(X.dreamy, { lid: 0.95, mouth: "smile", blush: false }) }, // the air of freedom
            { at: GATE + 34, e: xp(X.sidelong, { look: [1, 0], sweat: false, mouth: "smirk" }) },
          ]}
          arms={{ ...ARMS.down, frontElbow: [80, -280], frontHand: [100, -210], backHidden: true }}
          between={<BundleBack y={4 * Math.sin(f * 0.6)} />}
          moves={[walkCycle({ at: GATE - 4, len: WIT - GATE, steps: 3.6 })]} lean={-5} />
      </Shot>
      {/* the witness lowers his paper */}
      <Shot from={WIT} to={THROW_CUT} clamp={false}
        set={<ParisStreet v="quai" />}
        cam={[cut(WIT, [1560, 600, 1.75]), push(WIT + 2, THROW_CUT - WIT, [1570, 590, 1.95])]}
      >
        <Witness x={1640} y={1098} s={1.0} phase="read" />
      </Shot>
      {/* the flick */}
      <Shot from={THROW_CUT} to={CU} clamp={false}
        set={<ParisStreet v="quai" />}
        cam={[
          cut(THROW_CUT, [760, 720, 1.62]),
          push(THROW_CUT + 2, FLICK - THROW_CUT, [760, 720, 1.7]),
          push(FLICK + 4, B1 - FLICK, [850, 740, 1.6], "smooth"),
        ]}
        camFx={[shake(B1, 5, 6)]}
      >
        <Performer c={PERUGGIA} x={640} y={1090} s={1.3} f={1} seed="per21c"
          e={[
            { at: -1e9, e: xp(X.smug, { look: [1, 0.2] }) },
            { at: FLICK - 22, e: xp(X.sidelong, { look: [-1, 0], sweat: false, mouth: "o" }), dur: 5 }, // whistling, checks left
            { at: FLICK - 10, e: xp(X.sidelong, { look: [1, 0], sweat: false, mouth: "o" }), dur: 4 },
            { at: FLICK, e: xp(X.proud, { look: [1, 0.2], mouth: "smirk" }), take: true },
            { at: B1 + 6, e: xp(X.smug, { look: [1, 0.5], mouth: "smile" }) },
          ]}
          arms={[
            { at: -1e9, a: { ...ARMS.down, frontElbow: [60, -280], frontHand: [40, -220], backHidden: true } },
            { at: FLICK - 14, a: { ...ARMS.down, frontElbow: [-20, -300], frontHand: [-70, -250], backHidden: true }, dur: 10 }, // wind-up
            { at: FLICK - 3, a: { ...ARMS.down, frontElbow: [140, -330], frontHand: [210, -330], backHidden: true }, dur: 5, ease: "pop" },
            { at: B2, a: { ...ARMS.down, backHidden: true }, dur: 12 },
          ]}
          between={<BundleBack />}
          frontProp={f < FLICK ? <BrassHandle a={-30 + 40 * thr} /> : undefined} propOver
          moves={[(ff) => ({ lean: -7 * thr * (1 - rel) + 6 * bump(ff, FLICK - 2, 14) }), bob({ at: THROW_CUT, len: 30, amp: 4, speed: 0.4 })]} />
        <Notes f={f} from={THROW_CUT - 6} to={FLICK - 12} x={790} y={520} s={0.9} />
        {h ? <g transform={`translate(${h.x} ${h.y}) scale(0.85)`}><BrassHandle a={h.a} /></g> : null}
        {[[B1, 880, 925], [B2, 956, 920]].map(([at, x, y]) => <g key={at}><Burst f={f} at={at} x={x} y={y} r={46} n={7} w={5} /><Dust f={f} at={at} x={x} y={y} s={0.5} /></g>)}
        {[[B1, 900, 790], [B2, 1010, 760]].map(([at, x, y], i) => f >= at && f < at + 18 ? <g key={i} transform={`translate(${x} ${y}) rotate(${-8 + i * 14}) scale(${ramp(f, at, at + 5, "pop")})`} opacity={1 - clamp01((f - at - 10) / 8)}><SignText x={0} y={0} size={54} color={INK} weight={900}>boing</SignText></g> : null)}
      </Shot>
      {/* the door handle */}
      <Shot from={CU} to={BACK} clamp={false}
        set={<ParisStreet v="quai" />}
        cam={[cut(CU, [1030, 872, 3.1]), push(CU + 1, PLOP - CU, [1030, 878, 3.5])]}
      >
        <g transform={`translate(${1010 + 46 * tip} ${905 + 92 * tip * tip}) rotate(${teeter + 130 * tip} 0 20)`} opacity={f >= PLOP ? 0 : 1}>
          <g transform="translate(-30 -18) scale(0.8)"><BrassHandle a={-14} /></g>
        </g>
        {/* the near lip of the ditch, in front of the falling handle */}
        {f >= PLOP - 5 ? <path d="M 868 955 Q 1000 925 1172 955 L 1160 984 Q 1000 1004 880 984 Z" fill="#4A3C2E" /> : null}
        {f >= PLOP ? (
          <g>
            {[-1, -0.5, 0.1, 0.6, 1].map((d, i) => { const q = arc(sp, [1040, 945], [1040 + d * 90, 960], 60 + (i % 2) * 34); return <path key={i} d={`M ${q[0]} ${q[1]} q 6 10 0 14 q -6 -4 0 -14`} fill="#B9D6DE" stroke={INK} strokeWidth={2.5} opacity={1 - sp} />; })}
            <ellipse cx={1040} cy={952} rx={20 + 70 * sp} ry={6 + 10 * sp} fill="none" stroke="#D8C8B0" strokeWidth={4} opacity={1 - sp} />
          </g>
        ) : null}
        {f >= CU + 4 && f < PLOP - 8 ? <path d={`M 950 ${850} q -8 -12 4 -22 M 1096 ${850} q 8 -12 -4 -22`} {...st(3)} opacity={0.5 + 0.5 * Math.sin(f * 0.5)} /> : null}
      </Shot>
      {/* the witness: hm. Back to the paper. */}
      <Shot from={BACK} to={R22} clamp={false}
        set={<ParisStreet v="quai" />}
        cam={[cut(BACK, [1570, 590, 1.95]), push(BACK + 1, R22 - BACK, [1570, 590, 2.05])]}
      >
        <Witness x={1640} y={1098} s={1.0} phase="after" />
      </Shot>
    </>
  );
};

// ---------- row 22: a man with a flat bundle. Nobody looks. ----------
const Table: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}><path d="M 0 0 L 0 240 M -60 240 L 60 240" {...st(14)} /><path d="M 0 0 L 0 240" {...st(7, "#5A5A60")} /><ellipse cx={0} cy={0} rx={130} ry={22} {...inked("#EDE4D0", 4)} /></g>
);
export const Row22: React.FC = () => {
  const f = useFilmFrame();
  const t = (f - R22) / (R23 - R22);
  const x = lerp(120, 1660, clamp01(t * 1.02));
  const pass = (px: number) => R22 + ((px - 120) / 1540) * (R23 - R22);
  const G = pass(560);
  const Lp = pass(1030);
  const Pp = pass(1500);
  return (
    <Shot from={R22} to={R23} clamp={false}
      set={<Cam cx={960} cy={560} zoom={1.1}><ParisStreet v="sunny" /></Cam>}
      cam={[cut(R22, [420, 560, 1.42]), push(R22 + 1, R23 - R22 - 8, [1500, 560, 1.42], "linear"), push(R23 - 24, 24, [1640, 540, 1.6], "smooth")]}
    >
      <Performer c={GENT} x={520} y={1090} s={1.05} f={1} stance="sit" seed="cg"
        e={[{ at: -1e9, e: xp(X.focused, { look: [0.4, 0.8], lid: 0.5 }) }, { at: G - 4, e: xp(X.bored, { look: [0.4, 0.8], lid: 0.6 }) }]}
        arms={[{ at: -1e9, a: { frontElbow: [140, -340], frontHand: [170, -420], backElbow: [80, -310], backHand: [180, -400] } }, { at: G - 8, a: { frontElbow: [140, -380], frontHand: [150, -500], backElbow: [80, -340], backHand: [180, -480] }, dur: 10 }]}
        frontProp={<g transform="translate(-20 90)"><Newspaper a={-8} headline="LE FIGARO" w={260} /></g>} propOver />
      <Table x={680} y={900} />
      <Performer c={LADY} x={1010} y={1090} s={1.1} f={-1} stance="sit" seed="cl"
        e={[{ at: -1e9, e: xp(X.smile, { look: [0.4, 0.6], lid: 0.5 }) }, { at: Lp - 10, e: xp(X.dreamy, { lid: 1, mouth: "o", blush: false }) }, { at: Lp + 14, e: xp(X.smile, { look: [0.6, 0.5] }) }]}
        arms={[{ at: -1e9, a: { frontElbow: [110, -320], frontHand: [160, -340], backElbow: [60, -300], backHand: [120, -280] } }, { at: Lp - 12, a: { frontElbow: [120, -400], frontHand: [120, -470], backElbow: [60, -300], backHand: [120, -280] }, dur: 9 }, { at: Lp + 14, a: { frontElbow: [110, -320], frontHand: [160, -340], backElbow: [60, -300], backHand: [120, -280] }, dur: 9 }]}
        frontProp={<Cup />} propOver />
      <Table x={860} y={910} />
      {/* the law salutes him */}
      <Performer c={POLICE} x={1480} y={1060} s={1.08} f={-1} seed="cop"
        e={[
          { at: -1e9, e: xp(X.bored, { look: [-0.4, -0.3], lid: 0.5 }) },
          { at: Pp - 26, e: xp(X.polite, { look: [1, 0.1] }), take: true },
          { at: Pp + 4, e: xp(X.smile, { look: [0.3, 0.2] }) },
        ]}
        arms={[{ at: -1e9, a: ARMS.behindBack }, { at: Pp - 24, a: { ...ARMS.down, frontElbow: [130, -420], frontHand: [110, -540] }, dur: 8 }, { at: Pp + 6, a: ARMS.down, dur: 12 }]}
        moves={[nod({ at: Pp - 16, len: 14 })]} />
      <Performer c={PERUGGIA} x={x} y={1120} s={1.35} f={1} seed="per22"
        e={[
          { at: -1e9, e: xp(X.proud, { look: [0.8, -0.1], lid: 0.45, mouth: "o" }) },
          { at: G + 8, e: xp(X.smug, { look: [0.8, 0], mouth: "o" }) },
          { at: Pp - 30, e: xp(X.panic, { look: [1, 0], mouth: "forced" }), take: true }, // a policeman
          { at: Pp - 8, e: xp(X.casual, { look: [-0.2, -0.1], mouth: "forced" }) },
          { at: Pp + 8, e: xp(X.smug, { look: [0, 0], lid: 0.45, mouth: "smirk" }), take: true }, // to us
        ]}
        arms={{ ...ARMS.down, frontElbow: [80, -280], frontHand: [100 + 40 * Math.sin(f * 0.36), -220], backHidden: true }}
        between={<BundleBack y={5 * Math.sin(f * 0.72)} />}
        moves={[walkCycle({ at: R22 - 10, len: R23 - R22 + 20, steps: 4.6 }), (ff) => ({ dy: -8 * Math.abs(Math.sin(ff * 0.36)) }), nod({ at: Pp - 6, len: 12 }), sweatDrop({ at: Pp - 26, len: 20 }), impact({ at: Pp + 10 })]}
        lean={-5} />
      <Notes f={f} from={R22} to={Pp - 34} x={x + 130} y={560} s={1.1} />
      {f > 1e8 ? <Canvas x={0} y={0} w={1} h={1} kind="sea" /> : null}
    </Shot>
  );
};
void EASE; void shakeXY; void noise; void wobble;
