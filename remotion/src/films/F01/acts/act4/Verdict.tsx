// Act 4c, rows 67-68b: the central question (played straight), the sentence, Sarajevo.
import React from "react";
import { INK, inked } from "../../../../sketch/kit";
import { L, SignText, newsFont, periodFont } from "../../../../sets/f01/common";
import { MonaLisa } from "../../../../sets/f01/Paintings";
import { NewspaperPage } from "../../../../sets/f01/Inserts";
import { bump, clamp01, cut, hop, impact, lerp, nod, punchlineHold, push, ramp, shake, shrug, sweatDrop, trackNum, wobble, headTilt } from "../../../../rigs/moves";
import { ARMS, X, xp, type CastMember } from "../../cast/Person";
import { JUDGE, PERUGGIA_SUIT, SUPERVISOR } from "../../cast/cast";
import { Finger, Gavel, Notebook, Pen } from "../../props";
import { A, lineOff, lineOn, rowFrom, rowTo, useFilmFrame } from "../../anim/clock";
import type { ArmsX, ExprKey } from "../../anim/face";
import { Performer } from "../../anim/Performer";
import { Shot } from "../../anim/Shot";
import { Balance, BigLetter, CageBars, CourtWall, PriceTag, SentenceCard, Thought, st, CREAM, GREEN, RED } from "./parts";
import { BenchShot } from "./Court";

const NA = "r067_narrator_a", NB = "r067_narrator_b", NC = "r067_narrator_c", N8 = "r068_narrator", NE = "r068b_narrator_a", NF = "r068b_narrator_b";
const w7 = (line: string, word: number | string, n = 0) => A("67", { line, word, n });
const w8 = (word: number | string, n = 0) => A("68", { line: N8, word, n });
const R67 = rowFrom("67"), R68 = rowFrom("68"), R68b = rowFrom("68b"), END = rowTo("68b");

// ---------- 67: the split screen and the balance ----------
const FLO = w7(NA, "To", 0) - 4;
const FAT = w7(NA, "To", 1) - 6;
const DOCTOR_CUT = w7(NA, "told") - 6;
const EARLIER = lineOn(NB) - 5;
const TRIAL = w7(NB, 12) - 5;
const DROP = w7(NB, "argued") + 6; // the prosecution's argument lands in the pan
const MONEY = w7(NB, "money");
const DECIDE = lineOn(NC) - 4;
const BALLOT = lineOff(NC) - 3; // two ballot boxes rise: the film's question, for the comments
const HER = R68 - 60; // push in on her

const armsHold = (up: number): ArmsX => ({ frontElbow: [60, -270], frontHand: [76, -206], backElbow: [lerp(-70, -150, up), lerp(-280, -330, up)], backHand: [lerp(-90, -200, up), lerp(-190, -345, up)] });
const Mine: React.FC<{ side: "L" | "R"; e: ExprKey[]; up: number; shrugAt?: number; seed: string }> = ({ side, e, up, shrugAt = 1e9, seed }) => (
  <Performer
    c={PERUGGIA_SUIT} x={side === "L" ? 460 : 1460} y={1200} s={1.68} f={side === "L" ? 1 : -1} noHat seed={seed} e={e} arms={armsHold(up)}
    backProp={<BigLetter a={side === "L" ? -5 : 5} head={side === "L" ? "To Florence" : "To his father"} words={side === "L" ? "…Italy" : "…my fortune"} />}
    moves={[shrug({ at: shrugAt, len: 28, intensity: 0.8 })]}
  />
);
/** One ballot box (front), a paper dropping in; `k` 0..1 rise. */
const BallotBox: React.FC<{ x: number; label: string; color: string; at: number; drop: number }> = ({ x, label, color, at, drop }) => {
  const f = useFilmFrame();
  const k = ramp(f, at, at + 10, "pop");
  const p = ramp(f, drop, drop + 12, "in");
  if (f < at) return null;
  return (
    <g transform={`translate(${x} ${lerp(1180, 720, k) + 5 * bump(f, drop + 11, 7)})`}>
      {f >= drop - 8 && p < 1 ? <g transform={`translate(0 ${lerp(-190, 20, p)}) rotate(${lerp(-12, 0, p)})`}><rect x={-46} y={-64} width={92} height={110} rx={4} {...inked("#FBF8EE", 5)} /><path d="M -22 -22 l 14 18 l 30 -40" fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></g> : null}
      <path d="M -225 0 L 225 0 L 225 270 L -225 270 Z" {...inked("#C08A55", 7)} />
      <path d="M -240 -26 H 240 V 22 H -240 Z" {...inked("#A8743F", 7)} />
      <rect x={-74} y={-10} width={148} height={14} rx={6} fill="#2A1A10" />
      <rect x={-190} y={60} width={380} height={124} rx={12} {...inked("#F7F3E9", 6)} />
      <text y={148} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={78} fill={color}>{label}</text>
    </g>
  );
};
const Ballots: React.FC = () => {
  const f = useFilmFrame();
  if (f < BALLOT) return null;
  const c = ramp(f, BALLOT + 14, BALLOT + 24, "pop");
  return (
    <g>
      <BallotBox x={330} label="PATRIOT" color="#1E7A3F" at={BALLOT} drop={BALLOT + 20} />
      <BallotBox x={1590} label="THIEF" color="#B4332A" at={BALLOT + 5} drop={BALLOT + 28} />
      <g transform={`translate(960 800) scale(${c})`}>
        <rect x={-262} y={-88} width={524} height={176} rx={26} {...inked("#FFF7DA", 7)} />
        <text y={-14} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={66} fill="#3A2E26">VOTE</text>
        <text y={56} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={56} fill="#B4332A">in the comments</text>
      </g>
    </g>
  );
};

const SplitShot: React.FC<{ from: number; to: number; phase: "ask" | "verdict" }> = ({ from, to, phase }) => {
  const f = useFilmFrame();
  const tilt = phase === "ask"
    ? trackNum(f, [{ at: -1e9, v: 0 }, { at: w7(NA, "Italy") - 4, v: -0.75, dur: 16, ease: "settle" }, { at: w7(NA, "fortune") - 4, v: 0.75, dur: 18, ease: "settle" }])
    : trackNum(f, [{ at: -1e9, v: 0 }, { at: DROP, v: 0.55, dur: 10, ease: "pop" }, { at: MONEY - 2, v: 1, dur: 14, ease: "settle" }, { at: DECIDE, v: -0.12, dur: 22, ease: "soft" }, { at: DECIDE + 22, v: 0.05, dur: 14, ease: "soft" }, { at: DECIDE + 36, v: 0, dur: 12, ease: "soft" }]);
  const sway = Math.sin(f * 0.08) * 0.6 + (f >= DROP ? 1.5 * wobble(f, DROP, 40, 4) : 0);
  // her eyes: follow the argument
  const her = phase === "ask"
    ? trackNum(f, [{ at: -1e9, v: 0 }, { at: w7(NA, "which"), v: -1, dur: 5 }, { at: w7(NA, "he?"), v: 1, dur: 5 }, { at: FLO + 2, v: -1, dur: 5 }, { at: FAT + 8, v: 1, dur: 5 }])
    : trackNum(f, [{ at: -1e9, v: 0 }, { at: TRIAL + 10, v: 1, dur: 5 }, { at: DECIDE + 10, v: 0, dur: 6 }, { at: HER + 16, v: -1, dur: 4 }, { at: HER + 28, v: 1, dur: 4 }, { at: HER + 40, v: 0, dur: 6 }]);
  const upL = phase === "ask" ? ramp(f, FLO + 2, FLO + 14, "settle") : 1 - ramp(f, DECIDE - 2, DECIDE + 4);
  const upR = phase === "ask" ? ramp(f, FAT + 2, FAT + 14, "settle") : 1 - ramp(f, DECIDE - 2, DECIDE + 4);
  const robe = phase === "verdict" ? ramp(f, TRIAL + 10, DROP, "out") * (1 - ramp(f, DROP + 6, DROP + 20, "in")) : 0;
  const R = (tilt * 13 * Math.PI) / 180;
  const panX = 960 + 185 * Math.cos(R);
  const panY = 372 + 185 * Math.sin(R) + 140;
  const scrollY = f < DROP ? lerp(-200, 505, ramp(f, TRIAL + 10, DROP, "out")) : panY - 10;
  const eL: ExprKey[] = phase === "ask"
    ? [{ at: -1e9, e: xp(X.confused, { look: [1, 0], mouth: "flat" }) }, { at: w7(NA, "he?"), e: xp(X.unblinking, { look: [0.9, 0], lid: 0.15, brows: [[0.4, 0.4], [0.4, 0.4]] }), dur: 8 }, { at: FLO + 2, e: xp(X.proud, { look: [0.4, -0.3], lid: 0.3, mouth: "smile" }), take: true }, { at: FAT + 10, e: xp(X.eyebrow, { look: [1, 0] }), take: true }]
    : [{ at: -1e9, e: xp(X.neutral, { look: [0.9, -0.1] }) }, { at: TRIAL + 14, e: xp(X.eyebrow, { look: [1, -0.4] }), dur: 8 }, { at: DROP + 2, e: xp(X.hurt, { look: [1, 0.1], blush: false }), take: true }, { at: DECIDE - 4, e: xp(X.neutral, { look: [1, 0.05], brows: [[0.3, 0.4], [0.3, 0.4]] }), dur: 8 }];
  const eR: ExprKey[] = phase === "ask"
    ? [{ at: -1e9, e: xp(X.confused, { look: [1, 0], mouth: "flat" }) }, { at: w7(NA, "he?"), e: xp(X.unblinking, { look: [0.9, 0], lid: 0.15, brows: [[0.4, 0.4], [0.4, 0.4]] }), dur: 8 }, { at: FLO + 8, e: xp(X.polite, { look: [1, 0] }) }, { at: FAT + 2, e: xp(X.proud, { look: [0.4, -0.3], lid: 0.3, mouth: "smile" }), take: true }]
    : [{ at: -1e9, e: xp(X.neutral, { look: [0.9, -0.1] }) }, { at: TRIAL + 14, e: xp(X.shocked, { look: [1, -0.6], mouth: "flat", eyeScale: 1.1 }), dur: 8 }, { at: DROP + 4, e: xp(X.evasive, { look: [0.6, 0.6], sweat: false }), take: true }, { at: DECIDE - 4, e: xp(X.neutral, { look: [1, 0.05], brows: [[0.3, 0.4], [0.3, 0.4]] }), dur: 8 }];
  const open = phase === "ask" ? ramp(f, R67, R67 + 14, "smooth") : 1;
  return (
    <Shot from={from} to={to}
      set={
        <g>
          <rect x={-100} y={-100} width={1060} height={1300} fill="#C9D6C0" />
          <rect x={960} y={-100} width={1060} height={1300} fill="#E8D3A0" />
          <g opacity={0.45}><rect x={-100} y={-100} width={320} height={180} fill={GREEN} /><rect x={220} y={-100} width={320} height={180} fill={CREAM} /><rect x={540} y={-100} width={420} height={180} fill={RED} /></g>
          <rect x={960} y={-100} width={1060} height={180} fill="#C9A04A" opacity={0.4} />
          <rect x={952} y={-100} width={16} height={1300} fill={INK} opacity={0.85} />
        </g>
      }
      cam={phase === "ask"
        ? [cut(R67, [960, 540, 1]), push(R67 + 14, FLO - R67 - 14, [960, 540, 1.05]), push(FLO, 20, [690, 410, 1.36], "smooth"), push(FLO + 21, FAT - FLO - 22, [658, 400, 1.44]), push(FAT, 22, [1230, 410, 1.36], "smooth"), push(FAT + 23, 60, [1262, 400, 1.44])]
        : [cut(TRIAL, [1000, 460, 1.15]), push(TRIAL + 2, DROP - TRIAL, [1060, 430, 1.22]), push(MONEY - 2, 14, [1100, 415, 1.32]), push(DECIDE - 6, 18, [960, 540, 1], "smooth"), push(HER, 26, [960, 225, 2.5], "smooth"), push(HER + 28, 40, [960, 215, 2.75])]}
      overlay={open < 1 ? <g><rect x={0} y={0} width={960 * (1 - open)} height={1080} fill="#1B1410" /><rect x={960 + 960 * open} y={0} width={960 * (1 - open)} height={1080} fill="#1B1410" /></g> : undefined}
    >
      <Mine side="L" e={eL} up={upL} seed="pL" shrugAt={phase === "verdict" ? DECIDE + 12 : 1e9} />
      <Mine side="R" e={eR} up={upR} seed="pR" shrugAt={phase === "verdict" ? DECIDE + 15 : 1e9} />
      {upR > 0.05 && phase === "ask" ? <g transform={`translate(1268 46) scale(${upR})`}><PriceTag a={14 * wobble(f, FAT + 8, 50, 3) + 3 * Math.sin(f * 0.1)} /></g> : null}
      {/* the balance between them, her above it */}
      <path d="M 960 372 L 960 1100" {...st(24)} /><path d="M 960 372 L 960 1100" {...st(13, "#C9A04A")} />
      <g transform="translate(960 372)"><Balance tilt={tilt} swing={sway} arm={185} /></g>
      <MonaLisa cx={960} cy={185} w={186} frame="wood" look={[her, 0]} lids={0.22} />
      {phase === "verdict" ? (
        <g>
          {f >= TRIAL + 10 ? <g transform={`translate(${f < DROP ? 1143 : panX} ${scrollY}) rotate(${f < DROP ? -6 : tilt * 8})`}><rect x={-118} y={-34} width={236} height={68} rx={30} {...inked("#F3EAD3", 5)} /><text x={0} y={12} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={34} fill="#7F2338">FOR MONEY</text></g> : null}
          <Ballots />
          {robe > 0.01 ? <g transform={`translate(1143 ${scrollY - 74 + (f >= DROP ? -700 * (1 - robe) : 0)})`}><path d="M -10 0 Q 30 -260 220 -760" {...st(116)} /><path d="M -10 0 Q 30 -260 220 -760" {...st(104, "#1F1E24")} /><rect x={-46} y={-30} width={84} height={38} rx={8} {...inked("#F4F1EA", 4)} /><circle cx={-6} cy={16} r={34} {...inked("#EDBB98", 5)} /></g> : null}
        </g>
      ) : null}
    </Shot>
  );
};

// 67: the court's doctor
const DOCTOR: CastMember = { look: { skin: "#EDBB98", skinShade: "#D79F7A", hair: "bald", hairColor: "#8A8078", top: "#EEF0EC", bottom: "#5A5E66", shoes: "#1B1B1E", glasses: true }, outfit: "frock", tie: "#2E3A55", beard: "goatee", stache: "neat", stacheColor: "#8A8078", height: 1.04 };
const REWARD = w7(NA, "nice") - 4;
const DoctorShot: React.FC = () => {
  const f = useFilmFrame();
  const k = ramp(f, w7(NA, "sure") - 2, w7(NA, "sure") + 8, "pop");
  const m = ramp(f, REWARD, REWARD + 9, "pop");
  const write = f > w7(NA, "doctor") && (f < w7(NA, "sure") || f > REWARD + 16);
  return (
    <Shot from={DOCTOR_CUT} to={EARLIER}
      set={<g><rect x={-200} y={-200} width={2400} height={1500} fill="#B9BFAF" /><rect x={-200} y={760} width={2400} height={600} fill="#96917F" {...L} /><rect x={180} y={90} width={300} height={260} fill="#DDE8EA" {...L} />{[240, 300, 360, 420].map((x) => <path key={x} d={`M ${x} 90 L ${x} 350`} stroke="#6E7468" strokeWidth={10} />)}<rect x={-200} y={-200} width={2400} height={1500} fill="#F1E6D2" opacity={0.14} /></g>}
      cam={[cut(DOCTOR_CUT, [1060, 540, 1.12]), push(DOCTOR_CUT + 1, 60, [960, 520, 1.12]), push(REWARD - 4, 40, [860, 480, 1.2])]}
      fg={<Thought x={965} y={215} k={0.68 * k} tail={[740, 400]}>
        <g transform="translate(0 6)">
          <text x={0} y={30} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={120} fill="#B8A888" opacity={1 - m}>?</text>
          <g transform={`translate(-140 10) scale(${m})`}><path d="M -50 -130 L 0 -30 L 50 -130 Z" {...inked(CREAM, 4)} /><path d="M -50 -130 L -18 -130 L 0 -92 L -8 -46 Z" fill={GREEN} /><path d="M 50 -130 L 18 -130 L 0 -92 L 8 -46 Z" fill={RED} /><circle cy={24} r={64} {...inked("#E0B64A", 5)} /><path d="M 0 -18 L 12 10 L 42 12 L 18 32 L 27 62 L 0 44 L -27 62 L -18 32 L -42 12 L -12 10 Z" fill="#B8862B" /></g>
          <g transform={`translate(140 10) scale(${ramp(f, REWARD + 5, REWARD + 14, "pop")})`}><path d="M -28 -86 Q 0 -60 28 -86 L 44 -108 Q 0 -86 -44 -108 Z" {...inked("#9A6E44", 4)} /><path d="M -26 -76 Q -116 20 -70 92 Q 0 122 70 92 Q 116 20 26 -76 Z" {...inked("#B98A58", 5)} /><text x={0} y={58} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={84} fill="#2A211B">L.</text></g>
        </g>
      </Thought>}
    >
      <Performer c={PERUGGIA_SUIT} x={580} y={1190} s={1.6} f={1} noHat seed="pdoc"
        e={[
          { at: -1e9, e: xp(X.neutral, { look: [1, 0] }) },
          { at: w7(NA, "doctor"), e: xp(X.polite, { look: [1, 0] }) },
          { at: w7(NA, "sure") - 2, e: xp(X.kind, { look: [0.8, -0.4], blush: false, mouth: "smile" }), take: true },
          { at: REWARD, e: xp(X.admire, { look: [0.8, -0.9], blush: false }), take: true },
        ]}
        arms={[{ at: -1e9, a: ARMS.down }, { at: w7(NA, "sure") - 4, a: ARMS.heart }, { at: REWARD, a: { ...ARMS.heart, backElbow: [60, -270], backHand: [90, -300] } }]}
        moves={[nod({ at: w7(NA, "sure") + 4 }), nod({ at: w7(NA, "Italy", 1) })]} />
      <Performer c={DOCTOR} x={1420} y={1210} s={1.5} f={-1} seed="doctor"
        e={[
          { at: -1e9, e: xp(X.focused, { look: [1, 0] }) },
          { at: w7(NA, "doctor"), e: xp(X.focused, { look: [0.7, 0.8] }) },
          { at: w7(NA, "sure") - 4, e: xp(X.eyebrow, { look: [1, 0], brows: [[-0.2, 0], [0.5, 0.7]] }), take: true },
          { at: REWARD + 14, e: xp(X.focused, { look: [0.7, 0.8] }) },
        ]}
        arms={{ frontElbow: [130, -270], frontHand: [160 + (write ? 8 * Math.sin(f * 0.8) : 0), -322 + (write ? 5 * Math.sin(f * 1.1) : 0)], backElbow: [60, -270], backHand: [150, -290] }}
        frontProp={<g transform="rotate(200) scale(0.8)"><Pen /></g>} backProp={<Notebook a={-8} />} />
    </Shot>
  );
};

// 67: the earlier judge (January 1914)
const INV: CastMember = { look: { skin: "#E3AE84", skinShade: "#C99266", hair: "short", hairColor: "#4A3A30", top: "#2E2D33", bottom: "#2E2D33", shoes: "#1B1B1E", glasses: true }, outfit: "frock", tie: "#7B2D35", stache: "bushy", fringe: "parted", height: 1.02 };
const PAT = w7(NB, "fanatical") - 4, PAT_X = w7(NB, "patriot") + 8, IMB = w7(NB, "imbecile") - 4, IMB_X = w7(NB, "imbecile") + 14;
const Label: React.FC<{ x: number; y: number; lines: string[]; t: number; x2: number; a: number; tint: string }> = ({ x, y, lines, t, x2, a, tint }) => t < 0 ? null : (
  <g transform={`translate(${x} ${y + 300 * (1 - ramp(t, 0, 9, "pop"))}) rotate(${a})`} opacity={clamp01(t / 3)}>
    <rect x={-250} y={-130} width={500} height={260} rx={8} {...inked(tint, 6)} />
    <rect x={-232} y={-112} width={464} height={224} rx={4} {...st(3, "#6B5A4C")} />
    {lines.map((s, i) => <text key={s} x={0} y={(lines.length === 1 ? 24 : -22) + i * 88} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={70} fill="#2A211B">{s}</text>)}
    {x2 > 0 ? <path d={`M -226 96 L ${-226 + 452 * ramp(x2, 0, 8, "out")} ${96 - 192 * ramp(x2, 0, 8, "out")}`} {...st(16, RED)} /> : null}
  </g>
);
const EarlierShot: React.FC = () => {
  const f = useFilmFrame();
  return (
    <Shot from={EARLIER} to={TRIAL}
      set={<g><rect x={-200} y={-200} width={2400} height={1500} fill="#A9AE9A" />{[-60, 480, 1020, 1560].map((x) => <rect key={x} x={x} y={120} width={460} height={560} fill="none" stroke="#989D88" strokeWidth={6} />)}<rect x={-200} y={-200} width={2400} height={1500} fill="#F1E6D2" opacity={0.16} /></g>}
      cam={[cut(EARLIER, [960, 500, 1.2]), push(PAT - 10, 20, [860, 510, 1.06], "smooth"), push(IMB - 12, 24, [1010, 510, 1.06], "smooth"), push(IMB_X + 6, 20, [960, 480, 1.16])]}
      fg={<g><rect x={-300} y={800} width={2600} height={500} fill="#6E4A30" stroke={INK} strokeWidth={5} /><rect x={-300} y={780} width={2600} height={40} rx={8} {...inked("#8E6440", 5)} />
        <g transform="translate(560 772) rotate(-3)"><rect x={-190} y={-40} width={380} height={70} rx={6} {...inked("#D9B98A", 5)} /><text x={0} y={10} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={36} fill="#3A2E26">PERUGGIA, V.</text></g>
      </g>}
    >
      <Label x={380} y={560} lines={["FANATICAL", "PATRIOT"]} t={f - PAT} x2={f - PAT_X} a={-4} tint="#DDE9D8" />
      <Label x={1540} y={560} lines={["IMBECILE"]} t={f - IMB} x2={f - IMB_X} a={4} tint="#EADFC8" />
      <Performer c={INV} x={950} y={1260} s={1.6} f={[[-1e9, 1], [PAT - 4, -1], [IMB - 5, 1]]} seed="inv"
        e={[
          { at: -1e9, e: xp(X.focused, { look: [0.6, 0.8] }) },
          { at: w7(NB, "called"), e: xp(X.neutral, { look: [0.3, 0.1] }) },
          { at: PAT - 4, e: xp(X.eyebrow, { look: [1, 0.2] }) },
          { at: PAT_X - 3, e: xp(X.stern, { look: [1, 0.2], tilt: 4 }) },
          { at: IMB - 5, e: xp(X.eyebrow, { look: [1, 0.2] }) },
          { at: IMB_X - 2, e: xp(X.stern, { look: [1, 0.2] }) },
          { at: IMB_X + 10, e: xp(X.unblinking, { look: [0, 0.05], lid: 0.3 }), dur: 10 },
        ]}
        arms={[{ at: -1e9, a: ARMS.writing }, { at: PAT_X - 4, a: { ...ARMS.down, frontElbow: [150, -340], frontHand: [230, -380] }, dur: 5 }, { at: IMB - 6, a: ARMS.holdFront }, { at: IMB_X - 4, a: { ...ARMS.down, frontElbow: [150, -340], frontHand: [230, -380] }, dur: 5 }, { at: IMB_X + 10, a: ARMS.armsFolded }]}
        frontProp={(q) => (q < IMB_X + 10 ? <g transform={`rotate(${q < PAT_X - 4 ? 25 : q < IMB - 6 ? 60 : -60})`}><Pen /></g> : null)}
        moves={[headTilt({ at: PAT_X, deg: -5, len: 6 }), headTilt({ at: PAT_X + 8, deg: 5, len: 6 }), headTilt({ at: IMB_X, deg: -5, len: 6 }), headTilt({ at: IMB_X + 8, deg: 5, len: 6 })]}
      />
    </Shot>
  );
};

// ---------- 68: the sentence ----------
export const GAVEL = R68 + 3;
const CARD_CUT = w8("year") + 6;
const STAMP = w8("appeal");
const SERVED = w8("already") - 3;
const DOOR_CUT = w8("So") - 4;
const gavelArms = { up: { ...ARMS.down, frontElbow: [150, -430], frontHand: [120, -560] } as ArmsX, hit: { ...ARMS.down, frontElbow: [150, -350], frontHand: [150, -412] } as ArmsX };
const GavelShot: React.FC = () => {
  const f = useFilmFrame();
  const a = lerp(20, -98, ramp(f, GAVEL - 3, GAVEL, "in"));
  return (
    <BenchShot from={R68} to={CARD_CUT} lines={[]} zzz={false} block shakes={[GAVEL]} cam={[cut(R68, [900, 500, 1.3]), push(R68 + 4, 22, [900, 490, 1.2])]}
      e={[{ at: -1e9, e: xp(X.stern, { look: [0.8, 0.4], brows: [[-0.5, 0.3], [-0.5, 0.3]] }) }, { at: GAVEL + 8, e: xp(X.stern, { look: [0.9, 0.1] }) }]}
      arms={[{ at: -1e9, a: gavelArms.up }, { at: GAVEL - 3, a: gavelArms.hit, dur: 3, ease: "in" }]}
      frontProp={<Gavel a={a} />} moves={[impact({ at: GAVEL })]}
      sideE={[[{ at: -1e9, e: xp(X.stern, { look: [0.9, 0.1] }) }], [{ at: -1e9, e: xp(X.tired, { lid: 1 }) }, { at: GAVEL, e: xp(X.shocked, { look: [1, 0] }), take: true, dur: 3 }]]} />
  );
};
const CardShot: React.FC = () => {
  const f = useFilmFrame();
  const drop = ramp(f, CARD_CUT - 2, CARD_CUT + 8, "pop");
  const thud = bump(f, STAMP + 1, 6);
  const fingers = f > SERVED ? 1 : 0;
  return (
    <Shot from={CARD_CUT} to={DOOR_CUT} set={<CourtWall light={1700} />}
      cam={[cut(CARD_CUT, [960, 520, 1.04]), push(CARD_CUT + 1, 50, [940, 510, 1.1]), push(SERVED - 4, 20, [1200, 500, 1.24], "smooth"), push(SERVED + 18, 30, [1300, 490, 1.34])]} camFx={[shake(STAMP + 1, 16, 9)]}
      fg={<g transform="translate(1000 0)"><CageBars x0={130} x1={770} top={210} bars={[130, 770]} rail={880} /></g>}
    >
      <g transform={`translate(600 ${430 - 620 * (1 - drop)}) rotate(${-2 + 2 * wobble(f, STAMP, 16)}) scale(${0.96 * (1 - 0.03 * thud)})`}><SentenceCard stamp={f - STAMP + 3} /></g>
      <Performer c={PERUGGIA_SUIT} x={1450} y={1290} s={1.92} f={-1} noHat seed="sent"
        e={[
          { at: -1e9, e: xp(X.panic, { look: [1, 0], sweat: false }) },
          { at: w8("fifteen") - 2, e: xp(X.sinking, { look: [1, 0.3] }), take: true },
          { at: w8("days") + 4, e: xp(X.hurt, { look: [1, 0.2], mouth: "wavy", blush: false }) },
          { at: STAMP + 2, e: xp(X.shocked, { look: [1, 0] }), take: true, dur: 3 },
          { at: w8("seven") - 2, e: xp(X.wonder, { look: [1, 0.1], sparkle: 0.5 }) },
          { at: SERVED, e: xp(X.confused, { look: [0.6, 0.6], mouth: "tiny" }), take: true }, // counts...
          { at: SERVED + 12, e: xp(X.blank, { look: [0, 0], mouth: "flat" }), dur: 4 },
          { at: SERVED + 18, e: xp(X.beam, { lid: 0.1, look: [0.2, 0], tilt: -8 }), take: true, dur: 5 },
        ]}
        arms={[{ at: -1e9, a: { ...ARMS.holdFront, frontHand: [140, -270], backHand: [110, -270] } }, { at: STAMP + 1, a: ARMS.down }, { at: SERVED - 2, a: { ...ARMS.down, frontElbow: [130, -300], frontHand: [150, -390], backElbow: [60, -290], backHand: [120, -330] } }, { at: SERVED + 18, a: { ...ARMS.cheer, backElbow: [-110, -400], backHand: [-120, -520], frontElbow: [130, -400], frontHand: [140, -520] }, dur: 5 }]}
        frontProp={fingers && f < SERVED + 18 ? <g>{[0, 1, 2].filter((i) => f >= SERVED + 2 + i * 4).map((i) => <Finger key={i} a={-100 + i * 26} skin="#D7A276" />)}</g> : undefined}
        moves={[hop({ at: STAMP + 1, height: 34, air: 8 }), sweatDrop({ at: w8("days"), len: 18 }), punchlineHold({ at: SERVED + 22, len: 12 })]}
      />
    </Shot>
  );
};
const GAVEL2 = w8("So") + 1;
const RUN = GAVEL2 + 4;
const STOPD = RUN + 14;
const OUT = w8("straight") + 8;
const BANG = OUT + 13;
const GRAB = BANG + 14;
const DoorShot: React.FC = () => {
  const f = useFilmFrame();
  const a = lerp(-60, 96, ramp(f, GAVEL2 - 4, GAVEL2, "in"));
  const open = ramp(f, STOPD - 6, STOPD + 2, "pop") * (1 - ramp(f, BANG - 5, BANG, "in")) + 0.28 * bump(f, GRAB - 3, 16);
  const dx = 1330, dw = 330, dy = 240, dh = 700;
  const edge = lerp(dx, dx + dw * 0.82, Math.min(1, open));
  const flare = 46 * Math.min(1, open);
  const t = f - OUT;
  const hatX = 1290 + 10 * Math.sin(t * 0.2);
  const hatY = 420 + (t < 10 ? -20 * Math.sin(t * 0.3) : 0) + 70 * ramp(f, OUT + 12, GRAB, "in");
  const grab = ramp(f, GRAB, GRAB + 5, "out") * (1 - ramp(f, GRAB + 7, GRAB + 13, "in"));
  return (
    <Shot from={DOOR_CUT} to={R68b}
      set={<><CourtWall light={700} /><rect x={dx} y={dy} width={dw} height={dh} fill="#FFF3CF" {...L} /><path d={`M ${dx} ${dy + dh} L ${dx + dw} ${dy + dh} L ${dx + dw + 40} 1080 L ${dx - 260} 1080 Z`} fill="#FFF3CF" opacity={0.35 * Math.min(1, open)} /></>}
      cam={[cut(DOOR_CUT, [760, 540, 1.1]), push(RUN, 14, [1080, 520, 1.22], "smooth"), push(STOPD, 22, [1150, 500, 1.3]), push(OUT, 12, [1120, 520, 1.16], "smooth"), push(GRAB + 8, 26, [640, 520, 1.36], "smooth")]}
      camFx={[shake(GAVEL2, 14, 8), shake(BANG, 12, 8)]}
      fg={
        <g>
          {/* the echo: rings from the block, still spreading when he has gone */}
          {[0, 1, 2, 3, 4].map((i) => { const tt = f - GAVEL2 - i * 11; return tt < 0 || tt > 44 ? null : <g key={i} opacity={(1 - tt / 44) * (1 - i * 0.14)}><path d={`M ${520 + tt * 7} ${760 - 60 - tt * 3} Q ${560 + tt * 9} ${760} ${520 + tt * 7} ${820 + tt * 3}`} {...st(7, "#5E3E28")} /><SignText x={700 + i * 100} y={500 - tt * 1.8} size={64 - i * 9} color={INK} weight={900}>{i === 0 ? "BONK!" : "bonk"}</SignText></g>; })}
        </g>
      }
    >
      {/* he bolts, stops to tip his hat, is gone */}
      <Performer c={PERUGGIA_SUIT} x={420} y={1120} s={1.5} f={1} seed="bolt" from={RUN - 2} to={OUT + 9}
        path={[{ at: RUN, x: 1030, dur: STOPD - RUN, ease: "out", gait: "walk" }, { at: OUT, x: 1960, dur: 10, ease: "in", gait: "walk" }]}
        e={[{ at: -1e9, e: xp(X.triumph, { look: [1, 0] }) }, { at: STOPD, e: xp(X.beam, { lid: 0.1, look: [0, 0.05], tilt: -8 }), take: true, dur: 4 }, { at: STOPD + 12, e: xp(X.smug, { look: [0, 0.05], lid: 0.6 }), dur: 6 }, { at: OUT - 3, e: xp(X.triumph, { look: [1, 0] }), dur: 3 }]}
        arms={[{ at: -1e9, a: { frontElbow: [130, -320], frontHand: [210, -330], backElbow: [-120, -300], backHand: [-180, -260] } }, { at: STOPD - 2, a: { ...ARMS.down, frontElbow: [150, -430], frontHand: [110, -590] }, dur: 6 }, { at: OUT - 4, a: { frontElbow: [130, -320], frontHand: [210, -330], backElbow: [-120, -300], backHand: [-180, -260] }, dur: 4 }]}
        hatLift={46 * ramp(f, STOPD + 2, STOPD + 8, "pop") * (1 - ramp(f, STOPD + 16, STOPD + 22))}
        noHat={f >= OUT + 1}
        moves={[punchlineHold({ at: STOPD + 8, len: 16 })]}
      />
      {/* the door leaf and the wall beyond it hide his exit */}
      <path d={`M ${dx + dw} ${dy} L ${edge} ${dy - flare * 0.6} L ${edge} ${dy + dh + flare} L ${dx + dw} ${dy + dh} Z`} {...inked("#7A5236", 5)} />
      {open < 0.75 ? <g opacity={1 - open}><path d={`M ${edge + 34} ${dy + 60} L ${dx + dw - 40} ${dy + 60} L ${dx + dw - 40} ${dy + 320} L ${edge + 34} ${dy + 320} Z M ${edge + 34} ${dy + 380} L ${dx + dw - 40} ${dy + 380} L ${dx + dw - 40} ${dy + 640} L ${edge + 34} ${dy + 640} Z`} {...st(6, "#5E3E28")} /><circle cx={edge + 22} cy={dy + 360} r={14} {...inked("#C9A04A", 4)} /></g> : null}
      <rect x={dx + dw} y={98} width={800} height={702} fill="#D2B38E" /><rect x={dx + dw} y={800} width={800} height={400} fill="#A5815F" /><rect x={dx + dw} y={dy - 60} width={36} height={dh + 160} {...inked("#5E3E28", 5)} /><rect x={dx - 36} y={dy - 60} width={36} height={dh + 60} {...inked("#5E3E28", 5)} /><rect x={dx - 60} y={dy - 80} width={dw + 120} height={40} rx={6} {...inked("#5E3E28", 5)} />
      {/* the hat he left behind... and the hand that comes back for it */}
      {f >= OUT + 1 && f < GRAB + 13 ? (
        <g>
          {grab > 0.01 ? <g><path d={`M ${dx + 60} 470 L ${lerp(dx + 60, hatX + 70, grab)} ${hatY + 8}`} {...st(54)} /><path d={`M ${dx + 60} 470 L ${lerp(dx + 60, hatX + 70, grab)} ${hatY + 8}`} {...st(42, "#7A5638")} /></g> : null}
          <g transform={`translate(${f >= GRAB + 6 ? lerp(hatX, dx + 90, ramp(f, GRAB + 7, GRAB + 13, "in")) : hatX} ${hatY}) rotate(${f < GRAB ? t * 22 * Math.max(0, 1 - t / 30) : 0})`}><ellipse cx={0} cy={26} rx={96} ry={18} {...inked("#2E2B2A", 5)} /><path d="M -64 24 Q -66 -62 0 -64 Q 66 -62 64 24 Z" {...inked("#2E2B2A", 5)} /><path d="M -63 10 L 63 10" {...st(12, "#1B1B1E")} /></g>
          {grab > 0.2 ? <circle cx={lerp(dx + 60, hatX + 80, grab)} cy={hatY + 14} r={32} {...inked("#D7A276", 5)} /> : null}
        </g>
      ) : null}
      {/* the judge, gavel still ringing */}
      <Performer c={JUDGE} x={250} y={1260} s={1.45} f={1} seed="jdoor"
        e={[{ at: -1e9, e: xp(X.stern, { look: [0.8, 0.4] }) }, { at: RUN + 6, e: xp(X.shocked, { look: [1, 0], mouth: "flat" }), take: true, dur: 4 }, { at: BANG + 4, e: xp(X.eyebrow, { look: [1, 0] }), take: true }, { at: GRAB + 14, e: xp(X.unblinking, { look: [0, 0.05], lid: 0.45 }), dur: 10 }]}
        arms={[{ at: -1e9, a: gavelArms.up }, { at: GAVEL2 - 4, a: gavelArms.hit, dur: 4, ease: "in" }]}
        frontProp={<Gavel a={a} />} moves={[impact({ at: GAVEL2 }), punchlineHold({ at: GRAB + 20, len: 20 })]} />
      <g><rect x={-300} y={800} width={960} height={500} fill="#7A5236" stroke="#6B5A4C" strokeWidth={4} /><rect x={-300} y={776} width={990} height={44} rx={8} fill="#5E3E28" stroke="#4A3020" strokeWidth={4} /><path d="M 520 778 l 16 -22 l 130 0 l 16 22 Z" {...inked("#8A5A36", 5)} /></g>
    </Shot>
  );
};

// ---------- 68b: bigger news ----------
const LANDP = A("68b", { line: NE, word: "archduke" });
const SLIDE = lineOn(NF) - 2;
const GUT = A("68b", { line: NF, word: "bigger" }) + 4;
const HisFace: React.FC<{ look: [number, number]; mouth: "grin" | "flat"; s?: number; y?: number }> = ({ look, mouth, s = 1.05, y = 1040 }) => (
  <Performer c={PERUGGIA_SUIT} x={0} y={y} s={s} f={1} noHat seed="photo" blinks={false} idle={0} e={xp(X.smile, { look, mouth, lid: mouth === "flat" ? 0.1 : 0.2, brows: mouth === "flat" ? [[0.5, 0.3], [0.5, 0.3]] : [[0.3, 0.5], [0.3, 0.5]] })} arms={ARMS.down} />
);
const Clipping: React.FC<{ look: [number, number]; mouth: "grin" | "flat" }> = ({ look, mouth }) => (
  <g>
    <path d="M -190 -150 L -120 -158 L -40 -148 L 60 -156 L 190 -148 L 186 -40 L 194 60 L 186 150 L 80 144 L -20 152 L -110 144 L -188 150 L -182 40 Z" {...inked("#EFE6CC", 4)} />
    <clipPath id="a4clip"><rect x={-164} y={-126} width={328} height={250} /></clipPath>
    <rect x={-164} y={-126} width={328} height={250} fill="#D8CCAE" stroke="#3A2E26" strokeWidth={3} />
    <g clipPath="url(#a4clip)"><g transform="translate(0 0) scale(0.95)"><HisFace look={look} mouth={mouth} s={1.0} y={430} /></g><rect x={-164} y={-126} width={328} height={250} fill="#C9A86A" opacity={0.28} /></g>
  </g>
);
const BigPaper: React.FC = () => (
  <g>
    <rect width={1400} height={1000} fill="#EFE6CC" stroke="#3A2E26" strokeWidth={6} />
    <text x={700} y={104} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={96} letterSpacing={16} fill="#2A211B">EXTRA</text>
    <path d="M 40 136 L 1360 136 M 40 150 L 1360 150" stroke="#2A211B" strokeWidth={4} />
    <text x={700} y={290} textAnchor="middle" fontFamily={newsFont} fontWeight={700} fontSize={148} fill="#2A211B">ARCHDUKE SHOT</text>
    <text x={700} y={446} textAnchor="middle" fontFamily={newsFont} fontWeight={700} fontSize={148} fill="#2A211B">AT SARAJEVO</text>
    <path d="M 40 490 L 1360 490" stroke="#2A211B" strokeWidth={4} />
    {[0, 1, 2].map((c) => Array.from({ length: 10 }).map((_, i) => <path key={`${c}${i}`} d={`M ${60 + c * 440} ${540 + i * 44} L ${450 + c * 440 - (i % 4) * 26} ${540 + i * 44}`} stroke="#A89878" strokeWidth={12} />))}
  </g>
);
const SarajevoShot: React.FC = () => {
  const f = useFilmFrame();
  const fly = ramp(f, LANDP - 18, LANDP, "in");
  const s1 = ramp(f, SLIDE, GUT, "smooth");
  const drift = ramp(f, GUT, END, "soft");
  const cx = lerp(lerp(830, 1340, s1), 1450, drift);
  const cy = lerp(470, 762, s1) + (s1 >= 1 ? 5 * Math.sin(f * 0.16) : 0);
  const look: [number, number] = [0.3, f < LANDP - 12 ? 0 : -1];
  const flutter = f < LANDP ? 1.6 * Math.sin(f * 0.5) * ramp(f, LANDP - 30, LANDP - 20) : 0;
  return (
    <Shot from={R68b} to={END}
      set={
        <g>
          <rect x={-300} y={-300} width={2600} height={1700} fill="#B8B0A2" />
          {[0, 1, 2, 3].map((q) => <path key={q} d={`M -300 ${60 + q * 150} L 2300 ${60 + q * 150}`} stroke="#A9A092" strokeWidth={5} />)}
          <rect x={-300} y={620} width={2600} height={40} fill="#D2CABB" {...L} />
          <rect x={-300} y={660} width={2600} height={190} fill="#77716A" {...L} />
          <path d={`M -300 ${765 + 4 * Math.sin(f * 0.1)} Q 300 ${745 + 6 * Math.sin(f * 0.13)} 960 ${763 + 4 * Math.sin(f * 0.11)} T 2300 757`} {...st(7, "#8FA0A8")} />
          <path d={`M -300 805 Q 500 ${821 + 5 * Math.sin(f * 0.12)} 1100 803 T 2300 811`} {...st(5, "#8FA0A8")} />
          <rect x={-300} y={850} width={2600} height={600} fill="#8C857A" {...L} />
          <g transform="translate(1560 672)">{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={i * 44} y={8} width={24} height={154} rx={8} fill="#33302D" />)}</g>
        </g>
      }
      cam={[cut(R68b, [850, 430, 2.1]), push(R68b + 2, 24, [930, 450, 1.25], "smooth"), push(LANDP + 2, SLIDE - LANDP, [930, 430, 1.33]), push(SLIDE, 24, [1010, 500, 1.16], "smooth"), push(GUT, END - GUT - 2, [1210, 620, 1.55])]}
      camFx={[shake(LANDP, 8, 8)]}
    >
      <g transform={`rotate(${flutter} 960 440)`}>
        <NewspaperPage masthead="LA GAZZETTA" headline="PERUGGIA FREE" sub="Served his time" tilt={-3} x={530} y={80} s={0.6}>
          <clipPath id="a4front"><rect x={142} y={332} width={616} height={556} /></clipPath>
          <g clipPath="url(#a4front)"><g transform="translate(430 0)"><HisFace look={look} mouth={f < LANDP - 12 ? "grin" : "flat"} s={2.1} y={1500} /></g><rect x={140} y={330} width={620} height={560} fill="#C9A86A" opacity={0.25} /></g>
        </NewspaperPage>
      </g>
      {f >= SLIDE - 2 ? <g transform={`translate(${cx} ${cy}) rotate(${lerp(-6, 9, s1) + 10 * Math.sin(s1 * 9) * (1 - s1)}) scale(${0.74 * (1 - 0.06 * drift)})`}><Clipping look={[-0.6, -0.9]} mouth="flat" /></g> : null}
      {f >= LANDP - 18 ? (
        <g transform={`translate(${lerp(2300, 470, fly)} ${lerp(-900, -14, fly)}) rotate(${lerp(50, 2.5, fly) + 1.2 * wobble(f, LANDP, 16)}) scale(0.64)`}><BigPaper /></g>
      ) : null}
    </Shot>
  );
};

export const VERDICT_SFX = [
  { at: FLO + 4, file: "sfx/paper_shuffle.wav", gain: 0.25 },
  { at: FAT + 4, file: "sfx/paper_shuffle.wav", gain: 0.25 },
  { at: PAT_X + 1, file: "episodes/005/sfx/scritch.wav", gain: 0.28 },
  { at: IMB_X + 1, file: "episodes/005/sfx/scritch.wav", gain: 0.28 },
  { at: DROP + 2, file: "episodes/003/sfx/paper_slide.wav", gain: 0.3 },
  { at: BALLOT + 2, file: "episodes/003/sfx/bowl_clunk.wav", gain: 0.3 },
  { at: BALLOT + 7, file: "episodes/003/sfx/bowl_clunk.wav", gain: 0.3 },
  { at: BALLOT + 31, file: "episodes/003/sfx/paper_slide.wav", gain: 0.3 },
  { at: BALLOT + 15, file: "sfx/pop.wav", gain: 0.35 },
  { at: HER + 20, file: "sfx/v2_plink.wav", gain: 0.4 }, // her eyes: left...
  { at: BALLOT + 39, file: "episodes/003/sfx/paper_slide.wav", gain: 0.3 },
  { at: GAVEL2 + 2, file: "episodes/003/sfx/pole_bonk.wav", gain: 0.5 },
  { at: GAVEL2 + 24, file: "episodes/003/sfx/pole_bonk.wav", gain: 0.16 },
  { at: GAVEL2 + 46, file: "episodes/003/sfx/pole_bonk.wav", gain: 0.07 },
  { at: RUN, file: "sfx/whoosh.wav", gain: 0.35 },
  { at: OUT, file: "sfx/whoosh.wav", gain: 0.4 },
  { at: BANG + 1, file: "episodes/006/sfx/door_bang.wav", gain: 0.4 },
  { at: GRAB + 5, file: "episodes/005/sfx/fwip.wav", gain: 0.35 },
  { at: LANDP - 26, file: "sfx/v2_wind.wav", gain: 0.3 },
  { at: LANDP + 1, file: "episodes/003/sfx/poster_slap.wav", gain: 0.35 },
  { at: SLIDE, file: "episodes/003/sfx/paper_slide.wav", gain: 0.3 },
];
export const VerdictShots = (): React.ReactElement[] => [
  <SplitShot key="ask" from={R67} to={DOCTOR_CUT} phase="ask" />, <DoctorShot key="doc" />, <EarlierShot key="ear" />, <SplitShot key="ver" from={TRIAL} to={R68} phase="verdict" />,
  <GavelShot key="gv" />, <CardShot key="card" />, <DoorShot key="door" />, <SarajevoShot key="sar" />,
];
void SUPERVISOR;
