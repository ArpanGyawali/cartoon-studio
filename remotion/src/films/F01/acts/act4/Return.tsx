// Act 4a, rows 59-61: the parade (three names, three passports), back on the wall, the queue, her face everywhere.
import React from "react";
import { INK, inked } from "../../../../sketch/kit";
import { DaysMissing } from "../../../../sets/f01/common";
import { SalonCarre, SC } from "../../../../sets/f01/SalonCarre";
import { ParisStreet } from "../../../../sets/f01/ParisStreet";
import { Castiglione, Hooks, MonaLisa } from "../../../../sets/f01/Paintings";
import { clamp01, collapse, cut, EASE, freeze, lerp, push, ramp, shake, shrug, bump, wobble, punchlineHold, walkCycle, nod, hop, type Move } from "../../../../rigs/moves";
import { ARMS, X, xp, type CastMember } from "../../cast/Person";
import { COWORKER_A, DETECTIVE, GENT, GUARD, ITALIAN_POLICE, ITALIAN_POLICE_B, CLERK_PARIS, CURATOR, LADY, NEWSBOY, SMOCKMAN, WORKMAN, CLEANER, DINER } from "../../cast/cast";
import { A, lineOn, rowFrom, rowTo, useFilmFrame } from "../../anim/clock";
import { reachBack, reachFront } from "../../anim/ik";
import { Performer } from "../../anim/Performer";
import { Shot } from "../../anim/Shot";
import { Bunting, City, Confetti, FlagStick, ItalyStreet, NameCard, Passport, Poster, st } from "./parts";

const R59 = rowFrom("59");
const B = "r059_narrator_b";
const C = "r059_narrator_c";
const D = "r059_narrator_d";
const W59 = (line: string, word: number | string, n = 0) => A("59", { line, word, n });
const CARD1 = W59("r059_narrator_a", 11) - 2; // "La Gioconda"
export const CUT_ROME = W59(B, 1) - 4; // "Sorry:" strikes the card, "La Joconde" is the cut
export const CUT_MILAN = W59(C, 1) - 4;
export const CUT_PASS = W59(C, "Same") - 3;
export const STAMPS = [W59(C, "passports") - 3, W59(C, "passports") + 4, W59(C, "passports") + 11];
export const CUT_SALON = lineOn(D) - 4;

// ---------- 59a-c: the parade ----------
const BEARER_Y = 1190;
const CROWD: [number, string, string | null][] = [[130, "#5A5148", "#2B2A30"], [520, "#8A6A4A", null], [900, "#3A2A22", "#7A6A4A"], [1290, "#6A5A50", null], [1700, "#4B4A52", "#8A6F9A"]];
const CrowdFg: React.FC<{ f: number; stopAt?: number }> = ({ f, stopAt = 1e9 }) => (
  <g>
    {CROWD.map(([x, hair, hat], i) => {
      const go = f < stopAt ? 1 : 1 - ramp(f, stopAt, stopAt + 6);
      const y = 1000 + 16 * go * Math.sin(f * 0.35 + i * 1.7);
      return (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g transform={`translate(${i % 2 ? 110 : -110} -40) rotate(${(i % 2 ? 1 : -1) * (12 + 14 * go * Math.sin(f * 0.4 + i))})`}><FlagStick wave={10 * go * Math.sin(f * 0.5 + i)} /><circle r={24} {...inked("#E3AE84", 4)} /></g>
          <path d="M -150 260 Q -150 70 0 70 Q 150 70 150 260 Z" {...inked(["#5E5247", "#7A5B6A", "#4A5A6A", "#6A5E4A", "#5A4A5E"][i], 4)} />
          <circle r={84} {...inked(hair, 4)} />
          {hat ? <g><ellipse cy={-40} rx={112} ry={24} {...inked(hat, 4)} /><path d="M -66 -44 Q -60 -120 0 -120 Q 60 -120 66 -44 Z" {...inked(hat, 4)} /></g> : null}
        </g>
      );
    })}
  </g>
);

/** The Milan scuffle: a dust cloud with fists, a hat and stars. */
const Scuffle: React.FC<{ f: number; at: number; x: number; y: number }> = ({ f, at, x, y }) => {
  const t = f - at;
  if (t < 0) return null;
  const k = ramp(t, 0, 5, "pop");
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      {Array.from({ length: 9 }).map((_, i) => {
        const a = (i / 9) * 2 * Math.PI + t * 0.14;
        return <circle key={i} cx={Math.cos(a) * 150} cy={Math.sin(a) * 74} r={74 + 12 * Math.sin(t * 0.9 + i)} {...inked("#E6DFD2", 5)} />;
      })}
      <ellipse rx={176} ry={96} fill="#E6DFD2" />
      {[0, 1, 2, 3].map((i) => {
        const a = t * 0.32 + i * 1.6;
        const r = 150 + 60 * Math.sin(t * 0.6 + i * 2);
        return <g key={i} transform={`translate(${Math.cos(a) * r} ${Math.sin(a) * r * 0.55 - 30}) rotate(${a * 57})`}><path d="M -60 0 L 0 0" {...st(34)} /><path d="M -60 0 L 0 0" {...st(24, ["#4A4458", "#8A6F9A", "#5C5446", "#2E3A55"][i])} /><circle r={26} {...inked("#E3AE84", 5)} /></g>;
      })}
      <path d="M -30 -20 l 14 22 l 26 -6 l -14 22 l 18 20 l -26 -2 l -12 24 l -8 -26 l -26 -4 l 22 -16 Z" {...inked("#F2C94C", 4)} />
      <g transform={`translate(${60 + t * 3} ${-90 - 190 * Math.sin(clamp01(t / 30) * Math.PI)}) rotate(${t * 16})`}><ellipse rx={74} ry={16} {...inked("#26252B", 5)} /><rect x={-46} y={-96} width={92} height={92} {...inked("#26252B", 5)} /></g>
    </g>
  );
};

const ParadeShot: React.FC<{ city: City; from: number; to: number; card: string; cardAt: number; strikeAt?: number; kind: "proud" | "offended" | "scuffle" }> = ({ city, from, to, card, cardAt, strikeAt = 1e9, kind }) => {
  const f = useFilmFrame();
  const stop = kind === "offended" ? cardAt + 6 : 1e9;
  const walkT = Math.min(f, stop + 6) - from;
  const scroll = walkT * 9 + (city === "rome" ? 40 : 0);
  const going = f < stop ? 1 : 1 - ramp(f, stop, stop + 6);
  const bob = -12 * Math.abs(Math.sin((f / 30) * 2.4 * Math.PI)) * going;
  const lift = kind === "scuffle" ? -44 * ramp(f, from + 9, from + 15, "pop") : 0;
  const py = 470 + bob + lift;
  const tilt = kind === "scuffle" ? 5 * Math.sin((f - from) * 0.4) * ramp(f, from + 8, from + 14) : 1.4 * Math.sin((f / 30) * 2.4 * Math.PI) * going;
  const look: [number, number] =
    kind === "proud" ? [lerp(lerp(lerp(-1, 1, ramp(f, from + 8, from + 12)), 0, ramp(f, from + 17, from + 22)), 0.8, ramp(f, CARD1 + 10, CARD1 + 16)), 0]
    : kind === "offended" ? [0, lerp(0, -1, ramp(f, stop, stop + 5))]
    : [lerp(0, 0.9, ramp(f, from + 12, from + 16)), lerp(0, 0.8, ramp(f, from + 12, from + 16))];
  const walk: Move[] = kind === "offended" ? [walkCycle({ at: from - 40, len: 46 + stop - from })] : [walkCycle({ at: from - 40, len: to - from + 80 })];
  const left = { x: 420, y: BEARER_Y, s: 1.5, f: 1 as const, c: ITALIAN_POLICE };
  const right = { x: 1520, y: BEARER_Y, s: 1.5, f: (kind === "scuffle" ? -1 : 1) as 1 | -1, c: ITALIAN_POLICE_B };
  const eL = kind === "proud"
    ? [{ at: -1e9, e: xp(X.proud, { look: [0.6, -0.4] }) }, { at: CARD1 + 8, e: xp(X.beam, { tilt: -10 }), take: true }]
    : kind === "offended"
      ? [{ at: -1e9, e: xp(X.proud, { look: [0.6, -0.4] }) }, { at: stop, e: xp(X.offended, { look: [0.9, -1], mouth: "frown", brows: [[-0.6, 0.3], [-0.6, 0.3]] }), take: true, dur: 4 }]
      : [{ at: -1e9, e: xp(X.smile, { look: [0.9, 0] }) }, { at: from + 8, e: xp(X.panic, { look: [0.9, 0.7] }), take: true, dur: 4 }];
  const eR = kind === "proud"
    ? [{ at: -1e9, e: xp(X.proud, { look: [0.8, -0.2] }) }, { at: CARD1 + 12, e: xp(X.triumph, { look: [0.7, -0.4] }), take: true }]
    : kind === "offended"
      ? [{ at: -1e9, e: xp(X.smile, { look: [0.8, -0.2] }) }, { at: stop + 3, e: xp(X.stern, { look: [-0.9, -0.9], mouth: "frown", tilt: -10, brows: [[-0.6, 0.3], [-0.6, 0.3]] }), take: true, dur: 4 }]
      : [{ at: -1e9, e: xp(X.smile, { look: [0.9, 0] }) }, { at: from + 8, e: xp(X.panic, { look: [0.9, 0.8], mouth: "D" }), take: true, dur: 4 }];
  return (
    <Shot
      from={from}
      to={to}
      set={<><ItalyStreet city={city} scroll={scroll} /><Bunting f={f} scroll={scroll} y={kind === "proud" ? 30 : 20} /></>}
      cam={
        kind === "proud"
          ? [cut(from, [960, 388, 3.5]), push(from + 3, 20, [960, 392, 3.1]), push(from + 24, 34, [960, 540, 1.02], "smooth"), push(from + 70, 80, [960, 520, 1.1])]
          : [cut(from, [960, 510, 1.12]), push(from + 2, to - from, [960, 480, 1.2])]
      }
      camFx={kind === "scuffle" ? [shake(from + 9, 12, 14)] : []}
      fg={<><CrowdFg f={f} stopAt={stop} />{kind === "scuffle" ? <Scuffle f={f} at={from + 7} x={960} y={700} /> : null}{kind !== "offended" ? <Confetti f={f} /> : null}</>}
      overlay={<NameCard text={card} t={f - cardAt} strike={ramp(f, strikeAt, strikeAt + 7, "out")} y={96} />}
    >
      <Performer
        c={ITALIAN_POLICE} x={left.x} y={left.y} s={left.s} f={1} seed={`bearerL${city}`} e={eL}
        arms={{ ...ARMS.down, ...reachFront(left, [700, 735 + bob + lift]) }} moves={walk} idle={1}
      />
      <Performer
        c={ITALIAN_POLICE_B} x={right.x} y={right.y} s={right.s} f={right.f} seed={`bearerR${city}`} e={eR}
        arms={{ ...ARMS.down, ...(right.f === 1 ? reachBack(right, [1230, 735 + bob + lift]) : reachFront(right, [1230, 735 + bob + lift])) }}
        moves={walk}
      />
      {/* the litter: a draped board with flowers; her in gilt on top */}
      <g transform={`translate(960 ${py}) rotate(${tilt})`}>
        <path d="M -330 262 L 330 262" {...st(26)} /><path d="M -330 262 L 330 262" {...st(16, "#8A5A36")} />
        <path d="M -220 250 L 220 250 L 206 350 Q 150 320 104 352 Q 50 320 0 352 Q -50 320 -104 352 Q -150 320 -206 350 Z" {...inked("#9A2E3A", 5)} />
        <MonaLisa cx={0} cy={0} w={300} frame="gilt" look={look} lids={kind === "offended" ? 0.45 : 0.22} />
        {[-190, -120, -50, 30, 110, 185].map((x, i) => <circle key={x} cx={x} cy={252 + (i % 2) * 14} r={26} {...inked(["#E9A4AE", "#F4F1EA", "#F2D27A"][i % 3], 4)} />)}
      </g>
      {[[700, 735], [1230, 735]].map(([x, y]) => <circle key={x} cx={x} cy={y + bob + lift} r={31} {...inked(x < 960 ? "#E3AE84" : "#EDBB98", 5)} />)}
    </Shot>
  );
};

// ---------- 59 button: three passports ----------
const PassportShot: React.FC = () => {
  const f = useFilmFrame();
  const eyes = ramp(f, STAMPS[2] + 5, STAMPS[2] + 11, "slow");
  const look: [number, number] = [lerp(0.9, 0, eyes), lerp(0.7, 0, eyes)];
  return (
    <Shot
      from={CUT_PASS} to={CUT_SALON}
      set={<g><rect x={-200} y={-200} width={2400} height={1500} fill="#7E5A40" /><rect x={-200} y={-200} width={2400} height={1500} fill="#F1E6D2" opacity={0.14} />{[160, 520, 880].map((y) => <path key={y} d={`M -200 ${y} L 2200 ${y}`} stroke="#6B4A34" strokeWidth={6} />)}</g>}
      cam={[cut(CUT_PASS, [960, 500, 1.03]), push(STAMPS[2] + 5, 16, [960, 330, 2.1], "smooth")]}
      camFx={STAMPS.map((s) => shake(s + 3, 9, 6))}
    >
      <Passport x={380} y={440} name="LA GIOCONDA" color="#2F6B4F" t={f - CUT_PASS} stamp={f - STAMPS[0]} look={look} lids={lerp(0.2, 0.75, eyes)} />
      <Passport x={960} y={440} name="LA JOCONDE" color="#2E4A7A" t={f - CUT_PASS - 5} stamp={f - STAMPS[1]} look={look} lids={lerp(0.2, 0.75, eyes)} />
      <Passport x={1540} y={440} name="MONA LISA" color="#9A2E3A" t={f - CUT_PASS - 10} stamp={f - STAMPS[2]} look={look} lids={lerp(0.2, 0.75, eyes)} />
    </Shot>
  );
};

// ---------- 59d: back on the very same wall; the Raphael is carried off; the counter stops ----------
const R60 = rowFrom("60");
const LIFT = CUT_SALON + 6;
const CARRY = LIFT + 16;
const HANG0 = W59(D, "returned") - 24;
export const HANG1 = W59(D, "very") + 4; // she lands on her hooks
export const STOP = Math.round(A("59", { line: D, end: true, off: 0.2 })); // the ding (roughcut sfx)
const SalonShot: React.FC = () => {
  const f = useFilmFrame();
  // the Raphael and his two porters
  const up = -34 * ramp(f, LIFT, LIFT + 8, "out") + 130 * ramp(f, LIFT + 8, CARRY);
  const off = -1500 * ramp(f, CARRY, CARRY + 56, "in");
  const rx = 960 + off;
  const ry = 470 + up;
  const shakeR = 3 * Math.sin(f * 0.9) * ramp(f, LIFT, LIFT + 6);
  const A1 = { x: 640 + off, y: 1070, s: 1.35, f: 1 as const, c: WORKMAN };
  const B1 = { x: 1285 + off, y: 1070, s: 1.35, f: -1 as const, c: SMOCKMAN };
  const w: Move[] = [walkCycle({ at: CARRY, len: 60, steps: 3.2 })];
  // her, on the guard's arm
  const g = ramp(f, HANG0, HANG1 - 4, "out");
  const gx = lerp(2350, 1365, g);
  const held = f < HANG1;
  const mx = held ? lerp(1990, 960, g) : 960;
  const my = SC.monaCy + (held ? lerp(50, -22, ramp(f, HANG1 - 12, HANG1 - 3)) : -22 * (1 - ramp(f, HANG1, HANG1 + 4, "in")));
  const gp = { x: gx, y: 1080, s: 1.4, f: -1 as const, c: GUARD };
  const rel = ramp(f, HANG1 + 4, HANG1 + 14);
  const reach = reachFront(gp, [mx + 128, my + 70]);
  const eyes = ramp(f, HANG1 + 8, HANG1 + 14) * (1 - ramp(f, STOP - 4, STOP + 4)); // a last glance after the Raphael
  const left = Math.max(0, Math.ceil((HANG1 + 12 - f) / 14));
  const n = 867 - Math.min(7, left);
  const pulse = f >= STOP ? 1 + 0.16 * bump(f, STOP, 10) : 1 + 0.03 * bump((f - CUT_SALON) % 14, 0, 8);
  return (
    <Shot
      from={CUT_SALON} to={R60}
      set={<><SalonCarre spot="none" /><Hooks cx={SC.monaCx} y={SC.hookY} spread={SC.monaW + 52} /></>}
      cam={[cut(CUT_SALON, [960, 520, 1.32]), push(CARRY, 40, [860, 520, 1.26]), push(HANG0 + 6, 26, [1080, 490, 1.35], "smooth"), push(HANG1 + 8, 40, [1100, 480, 1.6])]}
      overlay={<g transform={`translate(250 150) scale(${pulse})`}><DaysMissing n={n} x={-225} y={-98} s={1.4} stopped={f >= STOP} /></g>}
    >
      <Performer c={WORKMAN} x={A1.x} y={A1.y} s={A1.s} f={1} seed="porterA" e={xp(X.strain, { lid: 0.35, look: [1, 0.1], tremble: false })} arms={{ ...ARMS.down, ...reachFront(A1, [rx - 138, ry + 60]) }} moves={w} lean={-5} to={CARRY + 58} />
      <Performer c={SMOCKMAN} x={B1.x} y={B1.y} s={B1.s} f={-1} seed="porterB" e={xp(X.strain, { lid: 0.35, look: [1, 0.1], tremble: false })} arms={{ ...ARMS.down, ...reachFront(B1, [rx + 138, ry + 60]) }} moves={w} lean={6} to={CARRY + 58} />
      {f < CARRY + 60 ? <Castiglione cx={rx} cy={ry} w={230} rot={-6 * ramp(f, LIFT + 6, CARRY) + shakeR} panic={1 + ramp(f, LIFT, LIFT + 6)} /> : null}
      {f >= HANG0 ? <MonaLisa cx={mx} cy={my} w={SC.monaW} frame="box" rot={held ? 5 * Math.sin(f * 0.3) * (1 - g) : 2.5 * wobble(f, HANG1, 18)} look={[-1 * eyes, 0]} lids={0.25} /> : null}
      <Performer
        c={GUARD} x={gx} y={gp.y} s={gp.s} f={-1} seed="guard59" from={HANG0}
        e={[
          { at: -1e9, e: xp(X.focused, { look: [1, 0] }) },
          { at: HANG1 + 4, e: xp(X.smile, { look: [1, -0.1] }) },
          { at: HANG1 + 14, e: xp(X.proud, { look: [0.4, -0.3], tilt: -10 }), take: true },
        ]}
        arms={{ frontElbow: [lerp(reach.frontElbow[0], 150, rel), lerp(reach.frontElbow[1], -430, rel)], frontHand: [lerp(reach.frontHand[0], 168, rel), lerp(reach.frontHand[1], -560, rel)], backElbow: [-46, -282], backHand: [-56, -198] }}
        moves={[walkCycle({ at: HANG0, len: HANG1 - 8 - HANG0, steps: 3 }), hop({ at: HANG1 + 8, height: 26, air: 8 }), punchlineHold({ at: STOP, len: 30 })]}
      />
    </Shot>
  );
};

// ---------- 60: the queue, out of the door, across the courtyard, round the block ----------
const R61 = rowFrom("61");
const SW = 5840;
const QCAST: CastMember[] = [GENT, LADY, COWORKER_A, DETECTIVE, CLEANER, CLERK_PARIS, CURATOR, LADY, NEWSBOY, SMOCKMAN];
const QN = 20;
const Q0 = 720;
const QS = 196;
const LASTX = Q0 + QN * QS + 60;
const PAN = R60 + 10;
const PAN_END = A("60", { line: "r060_narrator", word: "days" }) - 2;
const ARRIVE = PAN_END + 2;
const SEE = A("60", { line: "r060_narrator", word: "see" });
const JOIN = SEE + 26;
const QueueShot: React.FC = () => {
  const f = useFilmFrame();
  return (
    <Shot
      from={R60} to={R61} stageW={SW}
      set={
        <g>
          <svg x={0} y={0} width={1960} height={1080} viewBox="0 0 1960 1080"><ParisStreet v="louvre" /></svg>
          <svg x={1940} y={0} width={1960} height={1080} viewBox="0 0 1960 1080"><ParisStreet v="kerb" /></svg>
          <svg x={3880} y={0} width={1960} height={1080} viewBox="0 0 1960 1080"><ParisStreet v="sunny" /></svg>
        </g>
      }
      cam={[cut(R60, [800, 610, 1.42]), push(PAN, PAN_END - PAN, [LASTX - 120, 610, 1.42], "soft"), push(SEE - 2, 40, [LASTX + 10, 610, 1.62], "smooth")]}
    >
      {Array.from({ length: QN }).map((_, i) => {
        const x = Q0 + i * QS;
        const c = QCAST[i % QCAST.length];
        const step = 10 * Math.max(0, Math.sin(f * 0.11 - i * 0.8)); // the shuffle runs down the line
        return (
          <Performer
            key={i} c={c} x={x - step} y={1010 + (i % 3) * 14} s={0.98} f={-1} seed={`q${i}`}
            e={[[X.smile, xp(X.eyebrow, { look: [0.8, -0.2] }), xp(X.bored, { look: [0.9, 0] }), xp(X.wonder, { look: [1, -0.2], sparkle: 0 }), X.polite][i % 5]].map((e) => ({ at: -1e9, e }))}
            arms={i % 4 === 1 ? ARMS.hips : i % 4 === 2 ? ARMS.armsFolded : ARMS.down}
          />
        );
      })}
      {/* the latecomer sees the end of it */}
      <Performer
        c={DINER} x={LASTX + 900} y={1034} s={1.12} f={-1} seed="late"
        path={[{ at: ARRIVE, x: LASTX + 130, dur: 30, ease: "out", gait: "walk" }]}
        e={[
          { at: -1e9, e: xp(X.beam, { lid: 0.2, look: [1, 0] }) },
          { at: SEE, e: xp(X.shocked, { look: [1, -0.2], mouth: "o" }), take: true, dur: 4 },
          { at: SEE + 16, e: xp(X.deflated, { look: [1, 0.2] }), dur: 8 },
          { at: JOIN + 6, e: xp(X.sidelong, { look: [-1, 0], sweat: false, mouth: "flat" }), dur: 5 },
          { at: JOIN + 16, e: xp(X.smug, { look: [0, 0.1] }), take: true },
        ]}
        arms={ARMS.down}
        moves={[freeze({ at: SEE, len: 12 }), collapse({ at: SEE + 16, dur: 8, stay: false, len: 8 }), punchlineHold({ at: JOIN + 18, len: 16 })]}
      />
      {/* ...and is immediately not last */}
      {[LADY, GENT, NEWSBOY].map((c, i) => (
        <Performer key={i} c={c} x={LASTX + 1150 + i * 190} y={1030} s={1.02} f={-1} seed={`join${i}`} e={xp(X.shocked, { look: [1, -0.1], mouth: "o" })} arms={ARMS.down}
          path={[{ at: JOIN + i * 3, x: LASTX + 350 + i * 190, dur: 14, ease: "out", gait: "slide" }]} />
      ))}
    </Shot>
  );
};

// ---------- 61: her face multiplies ----------
const R62 = rowFrom("62");
export const CELEB = A("61", { line: "r061_narrator", word: "celebrity" }) + 8;
const KINDS = ["post", "news", "ad"] as const;
const NAMES = ["MONA LISA", "LA JOCONDE", "LA GIOCONDA", "Mona Liza", "JOCONDE", "GIOCONDA", "DIE MONA LISA", "A GIOCONDA", "THE SMILE", "MONA LISA", "SAVON", "TEA", "CHOCOLAT", "CIGARETTES", "MONNA LISA", "LA GIOCONDA", "BISCUITS", "MONA LISA", "LA JOCONDE", "GAZETTE", "POLKA"];
const TINTS = ["#E9D7A8", "#CFE0DA", "#E9B7A8", "#C9D6C0", "#D9CBE3", "#F2D27A"];
const CELLS = Array.from({ length: 21 }).map((_, i) => ({ c: (i % 7) - 3, r: Math.floor(i / 7) - 1 })).sort((a, b) => Math.hypot(a.c, a.r * 1.3) - Math.hypot(b.c, b.r * 1.3));
const cellAt = (i: number) => R61 + 4 + Math.round(64 * Math.pow(i / 20, 0.62)) + (i ? 12 : 0);
const FaceShot: React.FC = () => {
  const f = useFilmFrame();
  const k = ramp(f, CELEB, CELEB + 6, "slow");
  return (
    <Shot
      from={R61} to={R62} clamp={false}
      set={<g><rect x={-600} y={-600} width={3200} height={2400} fill="#B7A58A" />{[-400, 0, 400, 800, 1200, 1600, 2000].map((x) => <path key={x} d={`M ${x} -600 L ${x} 1800`} stroke="#A8967B" strokeWidth={10} />)}</g>}
      cam={[cut(R61, [960, 470, 2.1]), push(R61 + 8, 70, [960, 500, 0.86], "smooth"), push(CELEB - 3, 12, [960, 470, 1.5], "smooth"), push(CELEB + 10, 30, [960, 470, 1.6])]}
      overlay={<rect width={1920} height={1080} fill="#FFFFFF" opacity={ramp(f, R62 - 4, R62, "in")} />}
    >
      {CELLS.map(({ c, r }, i) => {
        const t = f - cellAt(i);
        if (t < 0) return null;
        const s = ramp(t, 0, 7, "pop");
        const look: [number, number] = [lerp(Math.sin(i * 2.3 + f * 0.04) > 0 ? 0.8 : -0.8, 0, k), 0];
        return (
          <g key={i} transform={`translate(${960 + c * 340} ${490 + r * 420}) rotate(${((i * 37) % 9) - 4 + 6 * wobble(t, 4, 16)}) scale(${s * (1 + 0.05 * bump(f, CELEB, 10))})`}>
            <Poster kind={KINDS[i % 3]} label={NAMES[i]} tint={TINTS[i % 6]} look={look} lids={lerp(0.25, 0.4, k)} />
          </g>
        );
      })}
    </Shot>
  );
};

export const RETURN_SFX = [
  { at: CARD1, file: "sfx/pop.wav", gain: 0.4 },
  { at: W59(B, 0) + 2, file: "sfx/v2_chalk.wav", gain: 0.4 },
  { at: CUT_ROME - 2, file: "sfx/whoosh.wav", gain: 0.35 },
  { at: W59(C, 0) + 2, file: "sfx/v2_chalk.wav", gain: 0.4 },
  { at: CUT_MILAN - 2, file: "sfx/whoosh.wav", gain: 0.35 },
  { at: CUT_MILAN + 9, file: "sfx/v2_rata_clunk.wav", gain: 0.3 },
  ...STAMPS.map((s, i) => ({ at: s + 3, file: "sfx/stamp_thud.wav", gain: 0.45 + i * 0.07 })),
  { at: STAMPS[2] + 11, file: "sfx/v2_plink.wav", gain: 0.45 },
  { at: LIFT, file: "episodes/002/sfx/hide_squeak.wav", gain: 0.25 },
  { at: HANG1 + 3, file: "episodes/002/sfx/case_latches.wav", gain: 0.35 },
  { at: SEE + 2, file: "sfx/v2_boing.wav", gain: 0.22 },
  ...[0, 3, 7, 12, 17].map((i) => ({ at: cellAt(i), file: "sfx/pop.wav", gain: 0.25 })),
  { at: CELEB + 3, file: "sfx/v2_plink.wav", gain: 0.4 },
];

export const ReturnShots = (): React.ReactElement[] => [
  <ParadeShot key="p1" city="florence" from={R59} to={CUT_ROME} card="LA GIOCONDA" cardAt={CARD1} strikeAt={W59(B, 0)} kind="proud" />,
  <ParadeShot key="p2" city="rome" from={CUT_ROME} to={CUT_MILAN} card="LA JOCONDE" cardAt={CUT_ROME + 2} strikeAt={W59(C, 0)} kind="offended" />,
  <ParadeShot key="p3" city="milan" from={CUT_MILAN} to={CUT_PASS} card="THE MONA LISA" cardAt={CUT_MILAN + 2} kind="scuffle" />,
  <PassportShot key="pass" />,
  <SalonShot key="salon" />,
  <QueueShot key="queue" />,
  <FaceShot key="faces" />,
];
void EASE; void shrug; void nod; void rowTo; void INK;
