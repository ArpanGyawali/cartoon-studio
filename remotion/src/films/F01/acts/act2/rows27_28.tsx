// Act 2, rows 27-28: the newsreel (SB20 rebuilt as seven clean one-gag beats) and the newsboy.
import React from "react";
import { Cam, DaysMissing, SignText, newsFont, periodFont } from "../../../../sets/f01/common";
import { ParisStreet } from "../../../../sets/f01/ParisStreet";
import { Leaflet } from "../../../../sets/f01/Inserts";
import { MonaLisa } from "../../../../sets/f01/Paintings";
import { INK, inked } from "../../../../sketch/kit";
import { clamp01, cut, doubleTake, EASE, freeze, hop, impact, lerp, noise, punchIn, punchlineHold, push, ramp, shake, sweatDrop, tremble, wobble } from "../../../../rigs/moves";
import { ARMS, X, xp, type CastMember } from "../../cast/Person";
import { DETECTIVE, DETECTIVE_B, GENT, GUARD, LADY, NEWSBOY, POLICE, SMOCKMAN, WORKMAN } from "../../cast/cast";
import { Newspaper } from "../../props";
import { lineOff, lineOn, rowFrom, rowTo, useFilmFrame } from "../../anim/clock";
import { Shot, type SfxCue } from "../../anim/Shot";
import { Performer, Burst, ek, NEV, Pop, Reel, Show, st, StampIn, tk, wd, WithF } from "./kit";

const R27 = rowFrom("27");
const R28 = rowFrom("28");
const R29 = rowFrom("29");
const N = "r027_narrator";
const B_DOORS = wd(N, 4) - 3; // "The Louvre shut..."
const SHUT = wd(N, "shut");
const B_DET = wd(N, "Sixty") - 4;
const B_BORDER = wd(N, 12) - 3; // "The borders?"
const CHECKED = wd(N, "Checked");
const B_SHIP = wd(N, "Ships") - 3;
const B_LEAF = wd(N, "Six", 1) - 3;
const LEAF = wd(N, "leaflets");
const B_REW = wd(N, "Huge") - 4;

// ---------- a: France lost its mind ----------
const Mind: React.FC = () => {
  const f = useFilmFrame();
  const w = Math.sin(f * 0.95);
  const w2 = Math.sin(f * 0.95 + 1.8);
  return (
    <Reel from={R27} to={B_DOORS} caption="ACTUALITÉS · AOÛT 1911" cam={[cut(R27, [960, 500, 1]), push(R27, 54, [960, 500, 1.06])]}>
      <Cam cx={760} cy={560} zoom={1.2}><ParisStreet v="louvre" /></Cam>
      {/* Parisians tear past behind him, both ways */}
      <Performer c={LADY} x={-260} y={1130} s={1.15} f={1} seed="mlady" e={xp(X.shocked, { mouth: "whoop" })} arms={ARMS.cheer} lean={10}
        path={[{ at: R27 - 6, x: 2300, dur: 62, ease: "linear", gait: "walk" }]} />
      <Performer c={GENT} x={2180} y={1150} s={1.15} f={-1} seed="mgent" e={X.panic} arms={ARMS.cheer} lean={10}
        path={[{ at: R27 + 2, x: -400, dur: 60, ease: "linear", gait: "walk" }]} />
      <Performer c={POLICE} x={960} y={1290} s={1.42} f={1} seed="mpol" idle={0}
        e={xp(X.panic, { mouth: "whoop", tremble: false, look: [w > 0 ? 0.9 : -0.9, 0.1] })}
        arms={{ frontElbow: [140, -430 + 30 * w], frontHand: [200 + 30 * w, -560 + 70 * w2], backElbow: [-130, -420 + 30 * w2], backHand: [-200 - 30 * w2, -540 - 70 * w] }}
        rot={4 * w} hatLift={16 * Math.abs(w2)}
        moves={[hop({ at: R27 + 2, height: 60, air: 9 }), hop({ at: R27 + 22, height: 60, air: 9 }), tremble({ at: R27, len: 60, intensity: 1.2 })]} />
    </Reel>
  );
};

// ---------- b: the Louvre doors slam ----------
const PEEK = SHUT + 8;
const SLAM2 = B_DET - 9;
const Doors: React.FC = () => {
  const f = useFilmFrame();
  const g1 = lerp(820, 0, EASE.in(clamp01((f - (SHUT - 10)) / 10)));
  const g2 = ramp(f, PEEK, PEEK + 5, "out") * (1 - ramp(f, SLAM2, SLAM2 + 4, "in"));
  const gap = f < SHUT ? g1 : Math.max(0, 330 * g2);
  const L = 960 - gap / 2;
  const R = 960 + gap / 2;
  const sw = f >= SHUT ? 16 * wobble(f, SHUT, 30, 2.5) : 0;
  const drop = EASE.out(clamp01((f - SHUT) / 6));
  const door = (x: number, dir: 1 | -1) => (
    <g>
      <rect x={dir < 0 ? x - 760 : x} y={60} width={760} height={1100} fill="#8A6A48" stroke={INK} strokeWidth={7} />
      {[0, 1].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={(dir < 0 ? x - 700 : x + 60) + c * 340} y={130 + r * 440} width={290} height={380} rx={8} fill="#9C7A54" stroke="#5E4630" strokeWidth={6} />))}
      <circle cx={x + dir * 34} cy={640} r={22} fill="#D9B45A" stroke={INK} strokeWidth={5} />
    </g>
  );
  return (
    <Reel from={B_DOORS} to={B_DET} cam={[cut(B_DOORS, [960, 540, 1.02]), push(B_DOORS, 40, [960, 540, 1.1])]} camFx={[shake(SHUT, 24, 10), shake(SLAM2 + 4, 26, 9)]}>
      <rect x={-100} y={-100} width={2200} height={1300} fill="#2A241E" />
      <clipPath id="a2gap"><rect x={L} y={0} width={Math.max(1, gap)} height={1200} /></clipPath>
      <g clipPath="url(#a2gap)">
        <Show from={SHUT}>
          <Performer c={GUARD} x={960} y={1340} s={1.6} f={[[NEV, -1], [PEEK + 10, 1]]} seed="dguard" arms={ARMS.down} idle={0}
            e={[ek(NEV, xp(X.sidelong, { look: [1, 0], sweat: false, mouth: "tiny" })), tk(SLAM2 - 5, xp(X.panic, { look: [0, 0] }))]} />
        </Show>
      </g>
      {door(L, -1)}
      {door(R, 1)}
      {/* FERMÉ drops and swings on its nail */}
      {f >= SHUT ? (
        <g transform={`translate(${L - 360} ${lerp(-200, 250, drop)}) rotate(${sw})`}>
          <path d="M 0 0 L -130 90 M 0 0 L 130 90" {...st(6, "#5E4630")} />
          <circle r={9} fill={INK} />
          <rect x={-230} y={86} width={460} height={170} rx={10} {...inked("#F3EAD3", 6)} />
          <text x={0} y={205} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={110} fill="#9A2E2A">FERMÉ</text>
        </g>
      ) : null}
      <Burst at={SHUT} x={960} y={540} r={180} n={10} />
      <Burst at={SLAM2 + 4} x={960} y={540} r={180} n={10} />
    </Reel>
  );
};

// ---------- c: sixty detectives ----------
const BigEye: React.FC<{ at: number; look: number }> = ({ at, look }) => {
  const f = useFilmFrame();
  const k = EASE.pop(clamp01((f - at) / 6));
  if (f < at) return null;
  return (
    <g transform={`translate(56 -6) scale(${k})`}>
      <path d="M 46 66 L 110 190" {...st(24)} /><path d="M 46 66 L 110 190" {...st(14, "#6E4A30")} />
      <circle r={84} fill="#EAF3F2" />
      <circle r={62} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      <circle cx={22 * look} cy={6} r={26} fill={INK} />
      <circle r={84} {...st(14, "#C9A04A")} /><circle r={91} {...st(4)} />
    </g>
  );
};
const Detectives: React.FC = () => {
  const row: [CastMember, number, number][] = [[DETECTIVE, 200, 0], [DETECTIVE_B, 590, 3], [DETECTIVE, 980, 1], [DETECTIVE_B, 1370, 4], [DETECTIVE, 1760, 2]];
  return (
    <Reel from={B_DET} to={B_BORDER} cam={[cut(B_DET, [960, 560, 1]), push(B_DET, 34, [960, 540, 1.06])]} camFx={[shake(B_DET + 17, 8, 6)]}>
      <Cam cx={760} cy={620} zoom={1.2}><ParisStreet v="louvre" /></Cam>
      {row.map(([c, x, j], i) => (
        <Performer key={i} c={c} x={x - 900} y={1160} s={1.12} f={1} seed={`det${i}`} idle={0.4}
          path={[{ at: B_DET - 4, x, dur: 19, ease: "out", gait: "walk" }]}
          e={[ek(NEV, xp(X.focused, { look: [1, 0.1] })), ek(B_DET + 15, xp(X.focused, { look: [0.4, 0], lid: 0.1 }))]}
          arms={[{ at: NEV, a: ARMS.down }, { at: B_DET + 13, a: { frontElbow: [150, -330], frontHand: [168, -392], backElbow: [-108, -300], backHand: [-74, -236] }, dur: 6 }]}
          moves={[impact({ at: B_DET + 15 })]}
          headOverlay={<BigEye at={B_DET + 15 + (j % 2)} look={i % 2 ? -1 : 1} />} />
      ))}
    </Reel>
  );
};

// ---------- d: the borders (SB20's frame, de-cluttered) ----------
const LongJohns: React.FC = () => (
  <g>
    <path d="M -90 0 L 90 0 L 104 250 L 40 250 L 6 80 L -6 80 L -40 250 L -104 250 Z" {...inked("#F4F1EA", 6)} />
    <path d="M -90 0 L 90 0 L 92 34 L -92 34 Z" {...inked("#E4DED0", 5)} />
    {[[-50, 80], [50, 110], [-62, 160], [66, 200], [0, 56], [-70, 220]].map(([x, y], i) => <path key={i} d={`M ${x} ${y + 12} C ${x - 22} ${y - 6} ${x - 10} ${y - 20} ${x} ${y - 8} C ${x + 10} ${y - 20} ${x + 22} ${y - 6} ${x} ${y + 12} Z`} fill="#B3402E" />)}
  </g>
);
const Border: React.FC = () => {
  const f = useFilmFrame();
  const lid = EASE.pop(clamp01((f - (CHECKED - 12)) / 7));
  const up = EASE.pop(clamp01((f - (CHECKED - 4)) / 9));
  const sway = 6 * Math.sin((f - CHECKED) * 0.3) * ramp(f, CHECKED, CHECKED + 6);
  return (
    <Reel from={B_BORDER} to={B_SHIP} cam={[cut(B_BORDER, [960, 540, 1]), push(B_BORDER, 46, [980, 500, 1.1])]} camFx={[punchIn(CHECKED + 4, 1.06, [960, 480])]}>
      <rect x={-100} y={-100} width={2200} height={900} fill="#D9CDB4" />
      <rect x={-100} y={770} width={2200} height={400} fill="#B8AA90" />
      <rect x={-100} y={196} width={2200} height={44} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={4} />
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-60 + i * 180} y={196} width={90} height={44} fill="#B83A3A" />)}
      <SignText x={960} y={170} size={54} color="#5E4E42" weight={900} spacing={12}>FRONTIÈRE</SignText>
      <Performer c={SMOCKMAN} x={380} y={1250} s={1.5} f={1} seed="trav" idle={0.5}
        e={[ek(NEV, xp(X.casual, { look: [1, 0.2] })), tk(CHECKED, xp(X.panic, { look: [1, -0.3], tremble: false, mouth: "wavy", eyeScale: 1.35 })), ek(CHECKED + 8, xp(X.hurt, { lid: 1, look: [0, 0.4], mouth: "wavy", blush: true }))]}
        arms={[{ at: NEV, a: ARMS.down }, { at: CHECKED + 7, a: { frontElbow: [120, -330], frontHand: [80, -470], backElbow: [-90, -330], backHand: [-10, -470] }, dur: 6 }]}
        moves={[sweatDrop({ at: B_BORDER + 8, len: 18 })]} />
      <Performer c={POLICE} x={1500} y={1270} s={1.6} f={-1} seed="bguard"
        e={[ek(NEV, xp(X.stern, { look: [0.6, 0.6] })), tk(CHECKED, xp(X.focused, { look: [0.8, -0.1], lid: 0.45 }))]}
        arms={[{ at: NEV, a: { frontElbow: [150, -300], frontHand: [230, -260], backElbow: [-46, -282], backHand: [-56, -198] } }, { at: CHECKED - 4, a: { frontElbow: [170, -400], frontHand: [262, -470], backElbow: [60, -280], backHand: [150, -330] }, dur: 9, ease: "pop" }]} />
      {/* the trunk */}
      <path d={`M 700 820 L ${700 + 20 * lid} ${820 - 10 - 190 * lid} L ${1140 - 20 * lid} ${820 - 10 - 190 * lid} L 1140 820 Z`} fill="#5A3E28" stroke={INK} strokeWidth={6} />
      <rect x={690} y={816} width={460} height={280} rx={10} {...inked("#6E4A30", 6)} />
      <path d="M 690 880 L 1150 880" {...st(5, "#4A3020")} />
      {f > CHECKED - 4 ? (
        <g transform={`translate(${lerp(920, 1060, up)} ${lerp(820, 500, up)}) rotate(${sway}) scale(${lerp(0.5, 1.1, up)})`}><LongJohns /></g>
      ) : null}
      <Burst at={CHECKED + 4} x={1060} y={640} r={190} n={10} />
    </Reel>
  );
};

// ---------- e: ships searched, all the way to New York ----------
const Porthole: React.FC<{ id: string; x: number; y: number; r: number; at: number; children: React.ReactNode }> = ({ id, x, y, r, at, children }) => {
  const f = useFilmFrame();
  const o = EASE.out(clamp01((f - at) / 4));
  return (
    <g>
      <clipPath id={`a2p${id}`}><circle cx={x} cy={y} r={r} /></clipPath>
      <circle cx={x} cy={y} r={r} fill="#E9D7A8" />
      <g clipPath={`url(#a2p${id})`}>
        {children}
        {o < 1 ? <rect x={x - r} y={y - r} width={2 * r * (1 - o)} height={2 * r} fill="#4A4642" /> : null}
      </g>
      <circle cx={x} cy={y} r={r} {...st(30, "#C9A04A")} />
      <circle cx={x} cy={y} r={r + 17} {...st(5)} /><circle cx={x} cy={y} r={r - 15} {...st(5)} />
    </g>
  );
};
const Ship: React.FC = () => {
  const f = useFilmFrame();
  const bob = 8 * Math.sin((f - B_SHIP) * 0.16);
  const NY = wd(N, "New") - 3;
  const p1 = wd(N, "searched") - 3;
  const p2 = wd(N, "all") - 2;
  return (
    <Reel from={B_SHIP} to={B_LEAF} cam={[cut(B_SHIP, [760, 540, 1.06]), push(p2 + 4, NY - p2, [1140, 540, 1.06], "smooth")]}>
      <rect x={-300} y={-100} width={2800} height={1300} fill="#DCD2BA" />
      {/* Liberty, a soft silhouette with a searching arm */}
      <g transform="translate(1800 620) scale(1.5)" fill="#9DA394">
        <path d="M -50 220 L 50 220 L 36 60 L -36 60 Z" /><path d="M -34 60 Q -40 -60 -8 -90 L 10 -90 Q 40 -60 34 60 Z" /><circle cx={2} cy={-112} r={22} /><path d="M -22 -122 l -10 -22 m 14 14 l -4 -26 m 14 24 l 4 -28 m 8 32 l 14 -24" stroke="#9DA394" strokeWidth={7} /><path d="M 20 -70 L 54 -170" stroke="#9DA394" strokeWidth={18} /><path d="M 44 -176 l 24 0 l -4 -22 q -8 -20 -8 -20 q -8 12 -10 24 Z" />
      </g>
      <rect x={-300} y={930} width={2800} height={300} fill="#A9AFA2" />
      <g transform={`translate(0 ${bob})`}>
        <path d="M -300 170 L 1640 170 Q 1560 640 1420 1000 L -300 1000 Z" fill="#4A4642" stroke={INK} strokeWidth={7} />
        <path d="M -300 170 L 1640 170 L 1628 232 L -300 232 Z" fill="#E9E0CC" stroke={INK} strokeWidth={6} />
        <path d="M -300 860 L 1470 860" {...st(16, "#8A3A2E")} />
        <Porthole id="1" x={330} y={540} r={220} at={p1 - 6}>
          <Performer c={POLICE} x={300} y={1180} s={1.22} f={1} seed="po1" arms={ARMS.down} e={[ek(NEV, xp(X.focused, { look: [1, 0.2] })), ek(p2, xp(X.eyebrow, { look: [1, 0] }))]} pose={[{ at: p1 - 4, p: { dy: 40 }, dur: 0 }, { at: p1 - 3, p: { dy: 0 }, dur: 7 }]} noHat />
        </Porthole>
        <Porthole id="2" x={840} y={540} r={220} at={p2 - 5}>
          <Performer c={LADY} x={850} y={1100} s={1.22} f={-1} seed="po2" noHat arms={{ ...ARMS.down, frontElbow: [110, -300], frontHand: [60, -380] }} e={[ek(NEV, xp(X.offended, { look: [1, 0.1], mouth: "whoop" })), ek(p2 + 6, xp(X.offended, { look: [0.4, 0.2], brows: [[-0.4, 0.2], [-0.4, 0.2]], mouth: "frown" }))]} moves={[freeze({ at: p2, len: 6, intensity: 0.8 })]} />
        </Porthole>
        <Porthole id="3" x={1290} y={540} r={200} at={NY - 5}>
          <Performer c={DETECTIVE} x={1250} y={1180} s={1.2} f={1} seed="po3" arms={ARMS.down} e={xp(X.focused, { look: [0.8, 0], lid: 0.1 })} noHat headOverlay={<BigEye at={NY - 2} look={Math.sin(f * 0.4)} />} />
        </Porthole>
      </g>
      <path d={`M -300 ${944 + bob * 0.5} q 60 -30 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0`} {...st(8, "#6E756C")} />
    </Reel>
  );
};

// ---------- f: the leaflets ----------
const FALL: [number, number, number, number][] = [[260, 0, 0.9, 1], [1500, 14, 1.0, 2], [620, 26, 0.8, 3], [1760, 40, 0.95, 4], [60, 52, 0.85, 5]];
const SLAPF = LEAF - 2;
const Leaflets: React.FC = () => {
  const f = useFilmFrame();
  const HYS = wd(N, "Have");
  // the one that gets him: from the top, drifting, then a swoop onto his face
  const t = clamp01((f - (SLAPF - 34)) / 34);
  const faceX = 700;
  const faceY = 500;
  const wx = lerp(1200, faceX, EASE.in(t)) + 120 * Math.sin(t * 7) * (1 - t);
  const wy = lerp(-200, faceY, t * t * 0.6 + t * 0.4);
  return (
    <Reel from={B_LEAF} to={B_REW} cam={[cut(B_LEAF, [960, 560, 1]), push(B_LEAF, HYS - B_LEAF, [960, 530, 1.06]), push(HYS - 4, 30, [900, 500, 1.2], "smooth")]} camFx={[shake(SLAPF, 12, 7)]}>
      <Cam cx={960} cy={640} zoom={1.15}><ParisStreet v="sunny" /></Cam>
      {FALL.slice(0, 3).map(([x, d, s, sd], i) => {
        const u = (f - B_LEAF + 30 - d) / 95;
        return <Leaflet key={i} x={x + 90 * Math.sin(u * 7 + sd)} y={-160 + 1250 * u} s={s} rot={28 * Math.sin(u * 8 + sd * 2)} />;
      })}
      <Performer c={WORKMAN} x={690} y={1260} s={1.55} f={1} seed="lwork" idle={0.6}
        e={[ek(NEV, xp(X.wonder, { look: [0.6, -0.8], sparkle: 0, lid: 0.1 })), ek(SLAPF - 14, xp(X.confused, { look: [0.8, -0.6] }))]}
        arms={[{ at: NEV, a: ARMS.down }, { at: SLAPF + 2, a: { frontElbow: [150, -340], frontHand: [200, -430], backElbow: [-130, -340], backHand: [-180, -430] }, dur: 5, ease: "pop" }]}
        moves={[impact({ at: SLAPF, intensity: 1.2 })]} rot={f > SLAPF ? -5 * wobble(f, SLAPF, 16, 2) : 0} />
      <Performer c={LADY} x={1260} y={1250} s={1.5} f={-1} seed="llady"
        e={[ek(NEV, xp(X.wonder, { look: [0.4, -0.8], sparkle: 0 })), tk(SLAPF + 5, xp(X.shocked, { look: [1, 0], mouth: "whoop" }))]}
        arms={[{ at: NEV, a: ARMS.down }, { at: SLAPF + 6, a: { frontElbow: [150, -390], frontHand: [268, -420], backElbow: [-46, -282], backHand: [-56, -198] }, dur: 6, ease: "pop" }]}
        moves={[hop({ at: SLAPF + 5, height: 46, air: 9 })]} />
      {f < SLAPF ? (t > 0 ? <Leaflet x={wx} y={wy} s={1.5} rot={40 * Math.sin(t * 9) * (1 - t)} /> : null) : (
        <g transform={`translate(${faceX} ${faceY}) rotate(${-4 + 6 * wobble(f, SLAPF, 14, 2)}) scale(${1 + 0.16 * wobble(f, SLAPF, 10, 1)})`}>
          <clipPath id="a2slap"><rect x={-190} y={-210} width={380} height={420} /></clipPath>
          <rect x={-190} y={-210} width={380} height={420} {...inked("#EFE6CC", 6)} />
          <g clipPath="url(#a2slap)"><MonaLisa cx={0} cy={300} w={720} frame="none" look={[0.7, 0]} sepia /></g>
          <rect x={-190} y={-210} width={380} height={420} {...st(6)} />
        </g>
      )}
      <Burst at={SLAPF} x={faceX} y={faceY} r={230} n={10} />
    </Reel>
  );
};

// ---------- g: huge rewards ----------
const Rewards: React.FC = () => {
  const REW = wd(N, "rewards");
  const bills: [number, number, number, number, number][] = [[B_REW, 620, 470, 2.6, -7], [B_REW + 8, 1280, 480, 2.9, 6], [REW - 1, 960, 470, 3.7, -2]];
  return (
    <Reel from={B_REW} to={R28} cam={[cut(B_REW, [960, 500, 1]), push(B_REW, 46, [960, 480, 1.08])]} camFx={bills.map((b, i) => shake(b[0] + 3, 8 + 7 * i, 7))}
      overlay={<Pop at={REW + 14} x={1520} y={640} s={1.3}><DaysMissing n={8} x={-125} y={-70} /></Pop>}>
      <rect x={-100} y={-100} width={2200} height={1300} fill="#C9BDA2" />
      {Array.from({ length: 9 }).map((_, r) => <path key={r} d={`M -100 ${40 + r * 130} L 2000 ${40 + r * 130}`} {...st(4, "#A89A7E")} />)}
      <WithF>{(f) => bills.map(([at, x, y, s, r], i) => {
        if (f < at) return null;
        const k = lerp(1.9, 1, EASE.out(clamp01((f - at) / 4)));
        return <g key={i} transform={`translate(${x} ${y}) scale(${k})`}><Leaflet x={0} y={0} s={s} rot={r} look={[lerp(0.6, -0.6, ramp(f, at + 10, at + 20)), 0]} /></g>;
      })}</WithF>
      <StampIn at={REW + 6} x={960} y={770} text="ÉNORME !" w={470} size={88} rot={-8} />
    </Reel>
  );
};

// ---------- row 28 ----------
const Q = "r028_newsboy";
const INSANE = wd(Q, "insane");
const CUT_GENT = INSANE - 5;
const CUT_BACK = wd(Q, "abduction") - 5;
const OFF = lineOff(Q);

const Newsboy: React.FC = () => {
  const f = useFilmFrame();
  const beat = Math.sin((f - R28) * 0.42);
  return (
    <Shot
      from={R28}
      to={R29}
      set={<Cam cx={960} cy={520} zoom={1.2}><ParisStreet v="kerb" /></Cam>}
      cam={[
        cut(R28, [760, 500, 1.2]),
        push(R28 + 1, 90, [760, 490, 1.3]),
        cut(CUT_GENT, [1340, 480, 1.5]),
        push(CUT_GENT + 1, CUT_BACK - CUT_GENT - 2, [1380, 470, 1.66]),
        cut(CUT_BACK, [960, 520, 1.06]),
        push(CUT_BACK + 1, 34, [960, 520, 1.12]),
      ]}
      camFx={[punchIn(INSANE + 10, 1.12, [1350, 470], 14, 8)]}
    >
      <rect x={470} y={960} width={320} height={180} fill="#B08A5A" stroke={INK} strokeWidth={5} />
      <path d="M 470 1010 L 790 1010 M 470 1055 L 790 1055" {...st(4, "#7A5A3A")} />
      <Performer
        c={NEWSBOY} x={630} y={970} s={1.5} f={1} speaker="newsboy" seed="newsboy" mouthStyle="smile" accents={1.8}
        e={[
          ek(NEV, xp(X.triumph, { lid: 0.05, look: [0.7, -0.2], eyeScale: 1.1 })),
          tk(wd(Q, "maniac") - 3, xp(X.shocked, { look: [0.5, -0.1], pupilScale: 0.8 })),
          tk(INSANE - 8, xp(X.triumph, { lid: 0, look: [1, 0.1], eyeScale: 1.15 })),
          tk(wd(Q, "abduction") - 4, xp(X.shocked, { look: [0.1, 0], pupilScale: 0.7, eyeScale: 1.3 })),
          ek(OFF + 4, xp(X.proud, { mouth: "grin", lid: 0.2 })),
        ]}
        arms={{ frontElbow: [130, -330], frontHand: [200 + 10 * beat, -420 + 34 * beat], backElbow: [-140, -420], backHand: [-250, -500 + 24 * beat] }}
        backProp={<Newspaper a={-8 + 5 * beat} headline="ELLE A DISPARU!" w={290} />}
        moves={[hop({ at: wd(Q, "maniac") - 4, height: 36, air: 8 }), hop({ at: wd(Q, "abduction") - 4, height: 60, air: 10 })]}
      />
      {/* the gentleman strolls in, stops dead at "insane lover" */}
      <Performer
        c={GENT} x={2300} y={1250} s={1.6} f={-1} seed="gent"
        path={[{ at: R28 + 34, x: 1440, dur: CUT_GENT - R28 - 36, ease: "linear", gait: "walk" }, { at: CUT_BACK + 12, x: 2300, dur: 34, ease: "in", gait: "walk" }]}
        e={[
          ek(NEV, xp(X.polite, { look: [0.6, 0] })),
          tk(INSANE + 8, xp(X.offended, { look: [1, -0.1], eyeScale: 1.35, mouth: "o" })),
          ek(CUT_BACK + 8, xp(X.proud, { look: [-0.4, -0.6], mouth: "frown", lid: 0.9, tilt: -16, brows: [[0.5, 0.6], [0.5, 0.6]] })),
        ]}
        arms={[
          { at: NEV, a: ARMS.down },
          { at: INSANE + 9, a: { frontElbow: [100, -270], frontHand: [40, -330], backElbow: [-120, -300], backHand: [-150, -380] }, dur: 6, ease: "pop" },
          { at: CUT_BACK + 8, a: ARMS.down },
        ]}
        moves={[doubleTake({ at: INSANE - 4, beat: 9, len: 24 }), punchlineHold({ at: INSANE + 16, len: CUT_BACK - INSANE - 16 })]}
      />
    </Shot>
  );
};

export const Rows27_28: React.FC = () => (
  <>
    <Mind /><Doors /><Detectives /><Border /><Ship /><Leaflets /><Rewards /><Newsboy />
  </>
);

export const SFX27: SfxCue[] = [
  { at: R27, file: "sfx/whoosh.wav", gain: 0.3 },
  { at: SHUT + 1, file: "episodes/006/sfx/door_bang.wav", gain: 0.6 },
  { at: PEEK, file: "episodes/006/sfx/door_creak.wav", gain: 0.25, len: 14 },
  { at: SLAM2 + 4, file: "episodes/006/sfx/door_bang.wav", gain: 0.6 },
  { at: B_DET + 15, file: "sfx/pop.wav", gain: 0.5 },
  { at: CHECKED - 10, file: "episodes/002/sfx/case_latches.wav", gain: 0.4 },
  { at: CHECKED + 2, file: "sfx/v2_boing.wav", gain: 0.25 },
  { at: wd(N, "searched") - 3, file: "sfx/pop.wav", gain: 0.4 },
  { at: wd(N, "all") - 2, file: "sfx/pop.wav", gain: 0.4 },
  { at: wd(N, "New") - 3, file: "sfx/pop.wav", gain: 0.5 },
  { at: SLAPF + 1, file: "sfx/v2_slap.wav", gain: 0.5 },
  { at: B_REW + 2, file: "episodes/003/sfx/poster_slap.wav", gain: 0.35 },
  { at: B_REW + 10, file: "episodes/003/sfx/poster_slap.wav", gain: 0.45 },
  { at: wd(N, "rewards") + 1, file: "episodes/003/sfx/poster_slap.wav", gain: 0.55 },
  { at: wd(N, "rewards") + 9, file: "sfx/stamp_thud.wav", gain: 0.5 },
  { at: INSANE + 8, file: "episodes/002/sfx/shades_tap.wav", gain: 0.5 },
];
void noise; void newsFont; void rowTo; void lineOn; void SMOCKMAN;
