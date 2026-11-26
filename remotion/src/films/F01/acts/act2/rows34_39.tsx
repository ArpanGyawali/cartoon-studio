// Act 2, rows 34-39: the Picasso run (fast, about 35 s), the empty wall, the cabaret.
import React from "react";
import { Cam, DaysMissing, SignText } from "../../../../sets/f01/common";
import { ParisStreet } from "../../../../sets/f01/ParisStreet";
import { PeriodOffice } from "../../../../sets/f01/PeriodOffice";
import { SalonCarre } from "../../../../sets/f01/SalonCarre";
import { CabaretStage } from "../../../../sets/f01/Inserts";
import { MonaLisa } from "../../../../sets/f01/Paintings";
import { INK, inked } from "../../../../sketch/kit";
import { clamp01, cut, deflate, doubleTake, EASE, freeze, gaitLegs, headTilt, hop, impact, jawDrop, lerp, nod, punchIn, snapIn, punchlineHold, push, ramp, shake, sweatDrop, tiptoe, tremble, wobble } from "../../../../rigs/moves";
import { ARMS, X, xp } from "../../cast/Person";
import { APOLLINAIRE, CLEANER, COWORKER_B, DETECTIVE, GENT, KAFKA, LADY, MAGISTRATE, PICASSO, POLICE, SINGER, SMOCKMAN, WORKMAN } from "../../cast/cast";
import { Bouquet, Notebook, Suitcase } from "../../props";
import { FgTable } from "../../sb/helpers";
import { lineOff, lineOn, rowFrom, useFilmFrame } from "../../anim/clock";
import { reachBack, reachFront } from "../../anim/ik";
import { Shot, type SfxCue } from "../../anim/Shot";
import { Performer, Burst, ek, NEV, Pop, Show, st, tk, wd, WithF } from "./kit";

const R34 = rowFrom("34");
const R35 = rowFrom("35");
const R36 = rowFrom("36");
const R37 = rowFrom("37");
const R38 = rowFrom("38");
const R39 = rowFrom("39");
const R40 = rowFrom("40");
type P2 = [number, number];

/** A little Iberian stone head (they are fist-sized). */
export const StoneHead: React.FC<{ look?: number; worried?: number }> = ({ look = 0, worried = 0 }) => (
  <g>
    <path d="M -40 56 L -44 -22 Q -40 -66 0 -68 Q 40 -66 44 -22 L 40 56 Z" {...inked("#C9B48E", 5)} />
    <path d="M -30 -20 Q -17 -32 -5 -20 Q -17 -10 -30 -20 Z M 5 -20 Q 17 -32 30 -20 Q 17 -10 5 -20 Z" {...inked("#E9DCBE", 3.5)} />
    <circle cx={-17 + look * 5} cy={-20} r={4.5} fill={INK} /><circle cx={18 + look * 5} cy={-20} r={4.5} fill={INK} />
    <path d={`M 0 -16 L -5 14 L 5 14 M -14 ${32 + worried * 4} Q 0 ${32 - worried * 8} 14 ${32 + worried * 4}`} {...st(4)} />
    <path d="M -40 -34 q 10 -12 20 0 q 10 -12 20 0 q 10 -12 20 0 q 10 -12 18 0" {...st(4, "#8E7A54")} />
  </g>
);

// ---------- row 34: the poet is arrested ----------
const N34 = "r034_narrator";
const BURST = wd(N34, "police") - 1;
const LIFTED = wd(N34, "someone") + 2;
const OFFGO = wd(N34, "poet") + 2;
const Arrest: React.FC = () => {
  const f = useFilmFrame();
  const door = EASE.out(clamp01((f - BURST) / 5));
  const up = ramp(f, LIFTED, LIFTED + 7, "pop");
  const go = ramp(f, OFFGO + 16, R35 + 10, "in");
  const dx = -1500 * go;
  const kick = (f - LIFTED) * 0.55;
  const step = Math.abs(Math.sin(f * 0.42)) * -14 * (f > OFFGO + 14 ? 1 : 0);
  const book = clamp01((f - BURST - 2) / 24);
  const apo = { x: 960 + dx, y: 1270 - 120 * up + step, s: 1.5, f: 1 as const, c: APOLLINAIRE };
  return (
    <Shot
      from={R34}
      to={R35}
      set={<><Cam cx={1100} cy={520} zoom={1.2}><PeriodOffice dress="flat" desk={false} /></Cam><DoorL open={door} /></>}
      cam={[cut(R34, [960, 520, 1.16]), push(R34 + 1, BURST - R34, [960, 500, 1.22]), push(BURST, 8, [860, 540, 1.02], "out"), push(LIFTED, 20, [960, 500, 1.12], "smooth")]}
      camFx={[shake(BURST + 2, 26, 10)]}
      overlay={<Pop at={OFFGO} x={1690} y={150} s={1.1}><DaysMissing n={17} x={-125} y={-70} /></Pop>}
    >
      <Performer
        {...apo} seed="apoA" idle={0.6}
        e={[
          ek(NEV, xp(X.dreamy, { lid: 0.55, look: [0.6, 0.5], mouth: "smile", blush: false })),
          tk(BURST + 4, xp(X.shocked, { look: [-1, 0] })),
          tk(LIFTED + 2, xp(X.panic, { look: [-0.6, 0], tremble: false })),
          ek(OFFGO + 6, xp(X.offended, { look: [0.2, -0.2], mouth: "whoop" })),
        ]}
        arms={[
          { at: NEV, a: { frontElbow: [120, -250], frontHand: [150, -230], backElbow: [70, -250], backHand: [130, -230] } },
          { at: BURST + 2, a: { frontElbow: [150, -400], frontHand: [200, -520], backElbow: [-130, -400], backHand: [-180, -520] }, dur: 4, ease: "pop" },
          { at: LIFTED, a: { frontElbow: [130, -330], frontHand: [210, -350], backElbow: [-110, -330], backHand: [-190, -350] }, dur: 6 },
        ]}
        legs={f > LIFTED ? gaitLegs(kick, 46, 40) : undefined}
        moves={[freeze({ at: BURST + 4, len: 10 }), sweatDrop({ at: LIFTED + 6, len: 24 })]}
        frontProp={f < BURST + 2 ? <g transform="rotate(-8) scale(0.8)"><path d="M -110 -20 Q -55 -50 0 -24 Q 55 -50 110 -20 L 110 -150 Q 55 -176 0 -150 Q -55 -176 -110 -150 Z" {...inked("#9A4A3A", 5)} /></g> : undefined} propOver
      />
      {f >= BURST + 2 && book < 1 ? (
        <g transform={`translate(${1130 + 420 * book} ${640 - 760 * Math.sin(book * 2.4)}) rotate(${book * 620})`}><path d="M -80 -10 Q -40 -34 0 -14 Q 40 -34 80 -10 L 80 80 Q 40 60 0 80 Q -40 60 -80 80 Z" {...inked("#F6F0DE", 5)} /><path d="M 0 -14 L 0 80" {...st(4)} /></g>
      ) : null}
      <Performer
        c={POLICE} x={-300} y={1260} s={1.45} f={1} seed="polA"
        path={[{ at: BURST, x: 400, dur: 12, ease: "out", gait: "walk" }, { at: LIFTED - 6, x: 440, dur: 7, ease: "out" }, { at: OFFGO + 16, x: -1060, dur: R35 + 10 - OFFGO - 16, ease: "in", gait: "walk" }]}
        e={[ek(NEV, xp(X.stern, { look: [1, 0], mouth: "grimace" })), ek(LIFTED, xp(X.stern, { look: [0.6, 0], lid: 0.55 }))]}
        arms={[{ at: NEV, a: ARMS.point }, { at: LIFTED - 4, a: { frontElbow: [150, -330], frontHand: [215, -360], backElbow: [-46, -282], backHand: [-56, -198] }, dur: 6 }]} />
      <Performer
        c={DETECTIVE} x={-700} y={1260} s={1.45} f={[[NEV, 1], [LIFTED - 8, -1]]} seed="detA"
        path={[{ at: BURST + 4, x: 1500, dur: 20, ease: "out", gait: "walk" }, { at: OFFGO + 16, x: 0, dur: R35 + 10 - OFFGO - 16, ease: "in", gait: "walk" }]}
        e={xp(X.stern, { look: [1, 0.1] })}
        arms={[{ at: NEV, a: ARMS.down }, { at: LIFTED - 4, a: { frontElbow: [150, -330], frontHand: [215, -360], backElbow: [-46, -282], backHand: [-56, -198] }, dur: 6 }]} />
      <Burst at={BURST + 1} x={180} y={560} r={260} n={10} />
    </Shot>
  );
};
const DoorL: React.FC<{ open: number }> = ({ open }) => (
  <g>
    <rect x={20} y={110} width={330} height={860} fill="#3A2A20" stroke="#5E4630" strokeWidth={8} />
    <path d={`M 20 110 L ${lerp(350, 60, open)} ${lerp(110, 60, open)} L ${lerp(350, 60, open)} ${lerp(970, 1030, open)} L 20 970 Z`} fill="#8A6A48" stroke={INK} strokeWidth={5} />
  </g>
);

// ---------- row 35: the sepia flashback ----------
const N35 = "r035_narrator";
const YEARS = wd(N35, "Years") - 4;
const HEADS_W = wd(N35, "little") - 2;
const SOLD = wd(N35, "sold") - 5;
const PIC = wd(N35, "Picasso");
const Sepia: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <g style={{ filter: "sepia(0.85)" }}>{children}</g>
);
const WhyHim: React.FC = () => (
  <Shot from={R35} to={YEARS} set={<rect x={-100} y={-100} width={2200} height={1300} fill="#7E7468" />} cam={[cut(R35, [960, 540, 1]), push(R35 + 1, YEARS - R35, [960, 520, 1.12])]}>
    <path d="M -100 900 L 2100 900 L 2100 1300 L -100 1300 Z" fill="#665C50" />
    <Performer c={APOLLINAIRE} x={1090} y={1330} s={1.75} f={[[NEV, 1], [R35 + 20, -1]]} seed="apoW"
      e={[ek(NEV, xp(X.panic, { look: [0.3, 0], tremble: false })), tk(R35 + 10, xp(X.offended, { look: [0.2, 0.1], mouth: "o" }))]}
      arms={[{ at: NEV, a: ARMS.down }, { at: R35 + 8, a: ARMS.shrug, dur: 6, ease: "pop" }]} moves={[sweatDrop({ at: R35 + 14, len: 20 })]} />
    {/* the cell bars */}
    {Array.from({ length: 5 }).map((_, i) => <g key={i}><path d={`M ${i * 450} -100 L ${i * 450} 1200`} {...st(40)} /><path d={`M ${i * 450} -100 L ${i * 450} 1200`} {...st(28, "#5A5A62")} /></g>)}
  </Shot>
);
const Secretary: React.FC = () => {
  const f = useFilmFrame();
  const bulge = ramp(f, HEADS_W - 14, HEADS_W - 6, "pop");
  const slip = clamp01((f - wd(N35, "Louvre") + 12) / 14);
  return (
    <Shot
      from={YEARS}
      to={SOLD}
      set={<Sepia><rect x={-100} y={-100} width={2300} height={1300} fill="#C9B48E" /><path d="M -100 840 L 2300 840 L 2300 1300 L -100 1300 Z" fill="#A8946E" />
        {[150, 620, 1430].map((x, i) => <g key={x} transform={`translate(${x} 0)`}><rect x={0} y={640} width={220} height={260} fill="#B8A078" stroke="#6B5A4C" strokeWidth={4} /><rect x={-16} y={610} width={252} height={40} fill="#D0BC94" stroke="#6B5A4C" strokeWidth={4} />{i === 1 && f > HEADS_W - 26 ? <ellipse cx={110} cy={604} rx={50} ry={8} fill="#8E7A54" /> : <g transform="translate(110 560) scale(0.95)"><StoneHead look={0.6} /></g>}</g>)}
        <SignText x={960} y={170} size={64} color="#7A684C" weight={900} spacing={10}>MUSÉE DU LOUVRE</SignText></Sepia>}
      cam={[cut(YEARS, [960, 560, 1.06]), push(YEARS + 1, 60, [960, 540, 1.18]), push(HEADS_W - 4, 40, [1000, 540, 1.3])]}
    >
      <Sepia>
        <Performer
          c={SMOCKMAN} x={260} y={1230} s={1.6} f={1} seed="secr"
          path={[{ at: YEARS + 4, x: 780, dur: 34, ease: "soft" }, { at: wd(N35, "from"), x: 1900, dur: 46, ease: "in" }]}
          e={[ek(NEV, xp(X.sidelong, { look: [-1, 0], sweat: false, mouth: "smirk" })), tk(HEADS_W - 10, xp(X.casual, { look: [0.2, 0], mouth: "forced", sweat: false })), tk(wd(N35, "from") - 4, xp(X.smug, { look: [1, -0.3], mouth: "o" }))]}
          arms={[{ at: NEV, a: ARMS.down }, { at: HEADS_W - 12, a: { frontElbow: [130, -300], frontHand: [96, -270], backElbow: [-100, -300], backHand: [-40, -250] }, dur: 8 }]}
          moves={[tiptoe({ at: YEARS + 4, len: 34, hands: true }), tiptoe({ at: wd(N35, "from"), len: 46, hands: false, dart: false })]}
          between={bulge > 0 ? <g transform={`scale(1 ${bulge})`}><path d="M -60 -230 Q -120 -330 -40 -350 Q 20 -400 80 -350 Q 150 -320 100 -220 Z" {...inked("#EFE8D8", 5)} /><g transform={`translate(70 -372) rotate(16) scale(${0.85 * bulge})`}><StoneHead look={Math.sin(f * 0.25)} worried={1} /></g><path d="M -60 -230 Q 20 -250 100 -220 L 96 -260 Q 20 -290 -62 -262 Z" {...inked("#EFE8D8", 5)} /></g> : undefined}
        />
        {slip > 0 ? <path d={`M ${780 + 300 * slip} 1010 q 20 -10 40 0`} {...st(5, "#6B5A4C")} opacity={1 - slip} /> : null}
      </Sepia>
    </Shot>
  );
};
const Deal: React.FC = () => {
  const f = useFilmFrame();
  const give = ramp(f, SOLD + 6, wd(N35, "friend") - 4, "smooth");
  const pic = ramp(f, wd(N35, "Pablo") - 6, PIC - 2, "smooth");
  const frz = f >= PIC;
  const sp = { x: 360, y: 1230, s: 1.5, f: 1 as const, c: SMOCKMAN };
  const pp = { x: 1380, y: 1250, s: 1.62, f: -1 as const, c: PICASSO };
  const hx = lerp(660, 1010, give);
  const hy = lerp(640, 610, give) - 60 * Math.sin(give * Math.PI);
  const hold: P2 = [lerp(hx, 1120, pic), lerp(hy, 620, pic)];
  return (
    <Shot
      from={SOLD}
      to={R36}
      set={<Sepia><rect x={-100} y={-100} width={2300} height={1300} fill="#D2BF98" /><path d="M -100 860 L 2300 860 L 2300 1300 L -100 1300 Z" fill="#A8946E" /><rect x={1560} y={200} width={320} height={420} fill="#EFE3C4" stroke="#6B5A4C" strokeWidth={5} /><path d="M 1620 560 L 1660 320 L 1740 420 L 1800 300 L 1830 560 Z" fill="#B8A078" stroke="#6B5A4C" strokeWidth={4} /><path d="M 1680 1000 L 1720 200 L 1760 1000" fill="none" stroke="#8E7A54" strokeWidth={14} /></Sepia>}
      cam={[cut(SOLD, [900, 540, 1.04]), push(SOLD + 1, wd(N35, "friend") - SOLD - 8, [960, 530, 1.1]), push(wd(N35, "friend") - 6, 22, [1250, 500, 1.45], "smooth")]}
      camFx={[punchIn(PIC, 1.24, [1370, 470]), shake(PIC, 12, 5)]}
      overlay={frz ? (
        <g>
          <rect width={1920} height={1080} fill="#FFFFFF" opacity={0.7 * (1 - clamp01((f - PIC) / 4))} />
          <g transform={`translate(${lerp(-500, 420, EASE.pop(clamp01((f - PIC - 2) / 8)))} 250) rotate(-4)`}>
            <rect x={-310} y={-84} width={620} height={160} rx={8} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={6} />
            <SignText x={0} y={10} size={84} color="#9A2E2A" weight={900} spacing={4}>PICASSO</SignText>
            <SignText x={0} y={54} size={32} color="#3A2E26" spacing={3}>yes, that one</SignText>
          </g>
        </g>
      ) : null}
    >
      <Sepia>
        <Performer {...sp} seed="secr2" idle={frz ? 0 : 1} blinks={!frz}
          e={[ek(NEV, xp(X.smug, { look: [1, 0] })), ek(SOLD + 12, xp(X.smug, { look: [1, 0.1], mouth: "grin" }))]}
          arms={{ ...reachFront(sp, [Math.min(hx - 50, 830), Math.min(hy + 40, 700)]), backElbow: [-100, -300], backHand: [-74, -236] }} />
        <Performer {...pp} seed="picS" idle={frz ? 0 : 1} blinks={!frz}
          e={[ek(NEV, xp(X.focused, { look: [1, 0.2], lid: 0.05, eyeScale: 1.1, pupilScale: 1.55, mouth: "flat" })), tk(wd(N35, "friend") - 6, xp(X.wonder, { look: [1, 0.4], eyeScale: 1.25, pupilScale: 1.5 })), tk(PIC, xp(X.shocked, { look: [0, 0], mouth: "o", pupilScale: 0.8 }), { dur: 3 })]}
          arms={{ ...reachFront(pp, [Math.max(hold[0] + 60, 1080), hold[1] + 40]), ...reachBack(pp, [Math.max(hold[0] + 70, 1090), hold[1] + 70]) }}
          moves={[punchlineHold({ at: PIC + 3, len: 36 })]} />
        <g transform={`translate(${hold[0]} ${hold[1]}) scale(1.35)`}><StoneHead look={frz ? 0 : 0.5 * Math.sin(f * 0.3)} worried={frz ? 1 : 0.3} /></g>
        <g transform={`translate(${hold[0]} ${hold[1] - 150})`}><rect x={-96} y={-26} width={192} height={50} rx={8} {...inked("#F3EAD3", 4)} /><SignText x={0} y={12} size={34} color="#3A2E26" weight={900}>IBERIAN</SignText></g>
      </Sepia>
    </Shot>
  );
};

// ---------- row 36: midnight, the Seine (SB26 re-staged: the case hangs BETWEEN them, faces clear) ----------
const N36 = "r036_narrator";
const HAUL = R36 + 4;
const THERE = wd(N36, "river") - 18;
const SW = [THERE + 14, THERE + 14 + 24, THERE + 14 + 48]; // tops of the swings
const FRZ = SW[2];
const LOOKS = FRZ + 10;
const LOWER = wd(N36, "bring") + 4;
const HUG = wd(N36, "throw") - 6;
const WOOF = lineOff(N36) - 8;
const SCURRY = WOOF + 8;
const Seine: React.FC = () => {
  const f = useFilmFrame();
  const haul = ramp(f, HAUL, THERE - 4, "linear");
  const tug = Math.floor(haul * 6) / 6 + EASE.out((haul * 6) % 1) / 6; // jerk by jerk
  const off = lerp(-900, 0, Math.min(1, tug)) - 1500 * ramp(f, SCURRY, R37 + 4, "in");
  const lift = ramp(f, THERE - 6, THERE + 4, "pop");
  // swing height: three counts, each higher; the third one freezes
  let h = 0;
  SW.forEach((top, i) => {
    const amp = [120, 170, 235][i];
    if (i < 2) h += amp * Math.max(0, Math.sin(clamp01((f - top + 12) / 24) * Math.PI)) * (f >= top - 12 && f < top + 12 ? 1 : 0);
    else h += amp * EASE.out(clamp01((f - top + 12) / 12));
  });
  const down = ramp(f, LOWER, LOWER + 26, "smooth");
  h *= 1 - down;
  const trem = f > FRZ && f < LOWER ? 4 * Math.sin(f * 1.9) : 0;
  const cx = 985 + off + trem;
  const floor = 950;
  const cy = lerp(floor, 800, lift) - h + 40 * ramp(f, HUG, HUG + 8);
  const pk = { x: 520 + off, y: 1250, s: 1.5, f: 1 as const, c: PICASSO };
  const ak = { x: 1465 + off, y: 1260, s: 1.42, f: -1 as const, c: APOLLINAIRE };
  const L: P2 = [cx - 150, cy - 20];
  const R: P2 = [cx + 150, cy - 20];
  const jerk = haul > 0 && haul < 1 ? Math.sin(((haul * 6) % 1) * Math.PI) : 0;
  const light = f >= WOOF ? ramp(f, WOOF, WOOF + 3) : 0;
  return (
    <Shot
      from={R36}
      to={R37}
      set={
        <g>
          <Cam cx={960} cy={560} zoom={1.1}><ParisStreet v="seine" /></Cam>
          {f > HAUL ? [0, 1, 2].map((i) => <path key={i} d={`M ${260 + i * 480 + 20 * Math.sin(f * 0.07 + i)} ${660 + i * 26} l 150 0`} stroke="#6A86B0" strokeWidth={5} strokeLinecap="round" opacity={0.7} />) : null}
        </g>
      }
      cam={[
        cut(R36, [960, 560, 1]),
        push(R36 + 2, THERE - R36, [960, 550, 1.05]),
        push(SW[0] - 8, 40, [960, 560, 1.1]),
        push(FRZ + 2, 16, [985, 540, 1.16], "smooth"),
        push(FRZ + 20, LOWER - FRZ - 20, [985, 540, 1.22]),
        push(LOWER + 4, 24, [970, 560, 1.16], "smooth"),
        push(SCURRY, 14, [960, 560, 1], "smooth"),
      ]}
      camFx={[shake(WOOF, 10, 8)]}
      overlay={
        <g>
          {SW.slice(0, 2).map((a, i) => <Pop key={a} at={a - 6} out={a + 8} x={960} y={150} rot={i ? 6 : -6}><text textAnchor="middle" y={40} fontFamily="serif" fontWeight={900} fontSize={130} fill="#F2E8C8" stroke={INK} strokeWidth={5} paintOrder="stroke">{["un...", "deux..."][i]}</text></Pop>)}
        </g>
      }
    >
      {/* the window that lights up */}
      {light > 0 ? <g><rect width={1920} height={1080} fill="#FFE08A" opacity={0.12 * light} /><path d="M 0 0 L 360 0 L 1500 1080 L 300 1080 Z" fill="#FFE9A0" opacity={0.3 * light} /></g> : null}
      <Performer
        {...ak} seed="apoS" idle={f > FRZ && f < LOWER ? 0 : 0.8}
        e={[
          ek(NEV, xp(X.strain, { tremble: false, lid: 0.5, look: [0.6, 0.6] })),
          tk(THERE, xp(X.focused, { look: [1, 0.2], mouth: "grimace" })),
          tk(FRZ + 1, xp(X.shocked, { look: [0.8, 0.1], mouth: "flat" })),
          ek(LOOKS, xp(X.pale, { look: [1, -0.05], lid: 0.05, eyeScale: 1.25 }), { dur: 10 }),
          ek(LOWER, xp(X.hurt, { look: [0.8, 0.5] })),
          tk(WOOF, xp(X.panic, { look: [-1, -0.4], tremble: false })),
        ]}
        arms={{ ...reachFront(ak, R), ...reachBack(ak, [R[0] + 12, R[1] + 46]) }}
        lean={-12 * jerk - 5 * ramp(h, 0, 200, "linear")}
        legs={haul > 0 && haul < 1 ? gaitLegs(haul * 19, 26, 18) : f > SCURRY ? gaitLegs((f - SCURRY) * 0.9, 34, 34) : undefined}
        moves={[sweatDrop({ at: FRZ + 12, len: 26 }), freeze({ at: FRZ + 1, len: LOWER - FRZ - 4, intensity: 0.35 }), hop({ at: WOOF, height: 80, air: 8 })]}
      />
      <Performer
        {...pk} seed="picSe" idle={f > FRZ && f < LOWER ? 0 : 0.8}
        e={[
          ek(NEV, xp(X.strain, { tremble: false, lid: 0.45, look: [0.8, 0.5] })),
          tk(THERE, xp(X.focused, { look: [1, 0.2], mouth: "grimace", pupilScale: 1.3 })),
          tk(FRZ + 1, xp(X.shocked, { look: [0.8, 0.1], mouth: "flat", pupilScale: 0.9 })),
          ek(LOOKS, xp(X.pale, { look: [1, -0.05], lid: 0.05, eyeScale: 1.2, pupilScale: 1 }), { dur: 10 }),
          ek(LOWER, xp(X.hurt, { look: [0.8, 0.5], pupilScale: 1.3 })),
          ek(HUG, xp(X.hurt, { lid: 0.8, look: [0.8, 0.6], mouth: "wavy" })),
          tk(WOOF, xp(X.panic, { look: [0.4, -0.4], tremble: false })),
        ]}
        arms={{ ...reachFront(pk, L), ...reachBack(pk, [L[0] - 12, L[1] + 46]) }}
        lean={14 * jerk - 5 * ramp(h, 0, 200, "linear")}
        legs={haul > 0 && haul < 1 ? gaitLegs(haul * 19, 30, 22) : f > SCURRY ? gaitLegs((f - SCURRY) * 0.9 + 1, 34, 34) : undefined}
        moves={[sweatDrop({ at: FRZ + 18, len: 24 }), freeze({ at: FRZ + 1, len: LOWER - FRZ - 4, intensity: 0.35 }), hop({ at: WOOF, height: 70, air: 8 })]}
      />
      <Suitcase x={cx} y={cy} s={1.08} a={(haul > 0 && haul < 1 ? 5 * Math.sin(haul * 38) : 0) + (f > SW[0] - 14 && f < FRZ ? 6 * Math.sin(f * 0.3) : 0) + trem * 0.5} color="#8A5A3A" />
      {/* a stone head peeks out of the case on the freeze: please don't */}
      {f >= FRZ + 6 && f < SCURRY + 40 ? (
        <g transform={`translate(${cx} ${cy - 120 - 46 * ramp(f, FRZ + 8, FRZ + 18, "pop")}) scale(0.8)`}>
          <clipPath id="a2peek"><rect x={-90} y={-200} width={180} height={198} /></clipPath>
          <g><StoneHead look={Math.sin((f - FRZ) * 0.2) > 0 ? 1 : -1} worried={1} /></g>
        </g>
      ) : null}
      {f >= FRZ + 6 && f < SCURRY + 40 ? <g transform={`translate(${cx} ${cy})`}><rect x={-162} y={-119} width={324} height={96} rx={12} {...inked("#8A5A3A", 5)} />{[-119, 119].map((x) => <rect key={x} x={x - 15} y={-124} width={30} height={32} rx={4} {...inked("#C9A04A", 3)} />)}</g> : null}
    </Shot>
  );
};

// ---------- row 37: "I have never seen this man." ----------
const M37 = "r037_magistrate";
const P37 = "r037_picasso";
const B37 = "r037_narrator";
const DODGE = lineOff(M37) + 3;
const JAW = lineOff(P37) + 4;
const Magistrate37: React.FC = () => {
  const mm = lineOff(P37);
  return (
    <Shot
      from={R37}
      to={R38}
      set={<Cam cx={1100} cy={520} zoom={1.2}><PeriodOffice dress="magistrate" desk={false} /></Cam>}
      cam={[
        cut(R37, [1260, 500, 1.46]),
        push(R37 + 2, 70, [1260, 490, 1.54]),
        cut(DODGE, [738, 500, 1.3]),
        push(DODGE + 1, mm - DODGE, [730, 490, 1.34]),
        cut(JAW - 2, [640, 520, 1.42]),
        push(JAW, 14, [600, 530, 1.52], "out"),
        push(lineOn(B37) - 4, 80, [580, 540, 1.64]),
      ]}
      fg={<FgTable x={1330} y={790} w={760} h={400} color="#5E3E28" />}
    >
      <Performer c={MAGISTRATE} x={1640} y={1180} s={1.35} f={-1} stance="sit" speaker="magistrate" seed="mag"
        e={[ek(NEV, xp(X.stern, { look: [1, 0], lid: 0.45 })), tk(wd(M37, "Do") - 4, xp(X.stern, { look: [1, 0], lid: 0.25, brows: [[-0.4, 0.2], [0.7, 0.9]] })), ek(JAW, xp(X.eyebrow, { look: [1, 0] }))]}
        arms={[{ at: NEV, a: { frontElbow: [140, -320], frontHand: [190, -330], backElbow: [80, -320], backHand: [180, -330] } }, { at: wd(M37, "this") - 8, a: { frontElbow: [160, -380], frontHand: [262, -390], backElbow: [80, -320], backHand: [180, -330] }, dur: 6, ease: "pop" }, { at: JAW + 6, a: { frontElbow: [140, -320], frontHand: [190, -330], backElbow: [80, -320], backHand: [180, -330] } }]} />
      <Performer
        c={APOLLINAIRE} x={420} y={1240} s={1.5} f={1} seed="apoM" idle={0.8}
        e={[
          ek(NEV, xp(X.kind, { look: [1, 0], mouth: "smile", blush: false })), // relieved: a friend!
          tk(DODGE + 6, xp(X.kind, { look: [1, 0], mouth: "grin", blush: false, brows: [[0.8, 0.7], [0.8, 0.7]] })),
          tk(wd(P37, "never") - 2, xp(X.confused, { look: [1, 0] })),
          tk(JAW - 4, xp(X.jawDrop, { look: [1, 0] })),
        ]}
        arms={[
          { at: NEV, a: ARMS.down },
          { at: DODGE + 4, a: { frontElbow: [140, -350], frontHand: [180, -470], backElbow: [-46, -282], backHand: [-56, -198] }, dur: 8, ease: "pop" },
          { at: JAW - 4, a: { frontElbow: [-60, -270], frontHand: [-90, -180], backElbow: [-70, -282], backHand: [-100, -198], frontBehind: true }, dur: 12 },
        ]}
        moves={[nod({ at: DODGE + 8, len: 10 }), jawDrop({ at: JAW, len: R38 - JAW, intensity: 0.62 }), punchlineHold({ at: JAW + 8, len: 45 })]}
      />
      <Performer
        c={PICASSO} x={1010} y={1250} s={1.55} f={-1} speaker="picasso" seed="picM" accents={1.2}
        e={[
          ek(NEV, xp(X.evasive, { pupilScale: 1.2, look: [0.2, 0.7], tilt: 4 })),
          tk(DODGE + 1, xp(X.evasive, { pupilScale: 1.2, look: [-0.1, -1], tilt: -14 }), { dur: 5 }), // the ceiling
          ek(DODGE + 11, xp(X.evasive, { pupilScale: 1.2, look: [-1, -0.2], tilt: -4 }), { dur: 4 }), // the window behind him
          ek(DODGE + 20, xp(X.evasive, { pupilScale: 1.2, look: [-0.3, 1], tilt: 10 }), { dur: 4 }), // his shoes
          tk(lineOn(P37) - 5, xp(X.unblinking, { look: [-0.7, -0.5], sweat: true, pupilScale: 1, brows: [[0.5, 0.2], [0.5, 0.2]], tilt: -10 })),
          ek(wd(P37, "man") - 2, xp(X.evasive, { pupilScale: 1.2, look: [-1, -0.9], tilt: -16 })),
        ]}
        arms={ARMS.behindBack}
        moves={[sweatDrop({ at: DODGE + 4, len: 18 }), sweatDrop({ at: lineOn(P37) + 18, len: 24, intensity: 1.2 })]}
        pose={[{ at: DODGE, p: { lean: -6 }, dur: 8 }, { at: lineOn(P37), p: { lean: -10 }, dur: 16 }]}
      />
    </Shot>
  );
};

// ---------- row 38: both cleared ----------
const N38 = "r038_narrator";
const NEITHER = wd(N38, "Neither") - 4;
const SIGH = lineOff(N38) + 2;
const Cleared: React.FC = () => {
  const f = useFilmFrame();
  const cart = lerp(2500, -900, clamp01((f - NEITHER) / 130));
  return (
    <Shot
      from={R38}
      to={R39}
      set={<Cam cx={760} cy={560} zoom={1.2}><ParisStreet v="louvre" /></Cam>}
      cam={[cut(R38, [960, 540, 1.14]), push(R38 + 1, 50, [960, 530, 1.08]), push(NEITHER, 60, [960, 540, 1.02])]}
    >
      <Performer
        c={APOLLINAIRE} x={900} y={1230} s={1.45} f={[[NEV, 1], [R38 + 4, -1], [SIGH - 22, 1]]} seed="apoF"
        path={[{ at: R38 + 4, x: 420, dur: 40, ease: "soft", gait: "walk" }]}
        e={[ek(NEV, xp(X.hurt, { look: [0.4, 0.2] })), tk(R38 + 20, xp(X.offended, { look: [0.6, -0.5], mouth: "frown", lid: 0.4 })), tk(SIGH - 20, xp(X.sidelong, { look: [1, 0], sweat: false, mouth: "flat" })), ek(SIGH, xp(X.deflated, {}))]}
        arms={ARMS.armsFolded}
        moves={[deflate({ at: SIGH, dur: 24, intensity: 0.8 })]}
      />
      <Performer
        c={PICASSO} x={1060} y={1240} s={1.5} f={[[NEV, -1], [R38 + 4, 1], [SIGH - 18, -1]]} seed="picF"
        path={[{ at: R38 + 4, x: 1520, dur: 40, ease: "soft", gait: "walk" }]}
        e={[ek(NEV, xp(X.evasive, { look: [0.4, -0.6] })), ek(R38 + 20, xp(X.casual, { look: [0.4, -0.9], mouth: "o", sweat: false })), tk(SIGH - 16, xp(X.sidelong, { look: [1, 0], mouth: "forced" })), ek(SIGH + 8, xp(X.evasive, { look: [-0.4, -1] }))]}
        arms={[{ at: NEV, a: ARMS.behindBack }, { at: SIGH - 14, a: { frontElbow: [130, -330], frontHand: [170, -430], backElbow: [-40, -280], backHand: [-70, -240] }, dur: 7 }, { at: SIGH + 8, a: ARMS.behindBack, dur: 8 }]}
        moves={[sweatDrop({ at: SIGH - 8, len: 20 })]}
      />
      {/* the heads go home: a handcart rattles between them */}
      <g transform={`translate(${cart} ${800 + 5 * Math.abs(Math.sin(f * 0.6))}) scale(1.06)`}>
        <Performer c={POLICE} x={-290} y={270} s={1.02} f={-1} seed="cartpol" e={xp(X.bored, { look: [1, 0.1] })} arms={{ frontElbow: [-60, -280], frontHand: [-150, -230], backElbow: [-80, -290], backHand: [-160, -240] }}
          legs={gaitLegs(f * 0.5, 32, 24)} />
        <path d="M -150 30 L -40 0" {...st(16, "#6E4A30")} />
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${60 + i * 130} ${-34 + 5 * Math.sin(f * 0.6 + i * 2)}) rotate(${6 * Math.sin(f * 0.5 + i)}) scale(1.1)`}><StoneHead look={i === 0 ? 1 : i === 2 ? -1 : 0} worried={0.2} /></g>)}
        <path d="M -60 0 L 420 0 L 390 110 L -30 110 Z" {...inked("#8A6A48", 6)} />
        <g transform={`translate(180 140) rotate(${-f * 9})`}><circle r={74} {...st(20)} /><circle r={74} {...st(10, "#8E6440")} />{[0, 45, 90, 135].map((a) => <path key={a} d="M -70 0 L 70 0" {...st(8, "#6E4A30")} transform={`rotate(${a})`} />)}</g>
        <rect x={60} y={24} width={250} height={56} rx={8} {...inked("#F3EAD3", 4)} /><SignText x={185} y={65} size={36} weight={900} color="#3A2E26">← LOUVRE</SignText>
      </g>
    </Shot>
  );
};

// ---------- row 39: the empty wall, the cabaret ----------
const N39 = "r039_narrator_a";
const FLOW = wd(N39, "People") - 5;
const KAF = wd(N39, "Franz") - 5;
const NOTHING = wd(N39, "nothing");
const CAB = lineOn("r039_narrator_b") - 8;
const QS = "r039_singers";
const EXC = wd(QS, "except") - 2;
const MON = wd(QS, "Mondays") - 2;

const Queue: React.FC = () => {
  const f = useFilmFrame();
  const shuffle = (f: number) => Math.floor((f - R39) / 26) * 120 + 120 * EASE.smooth(clamp01((((f - R39) % 26) / 26) * 1.8));
  const sx = shuffle(f);
  const cast = [GENT, WORKMAN, CLEANER, COWORKER_B, DETECTIVE, LADY, WORKMAN];
  const stepping = (f - R39) % 26 < 14;
  return (
    <Shot
      from={R39}
      to={FLOW}
      set={<Cam cx={960} cy={540} zoom={1.15}><SalonCarre spot="empty" /></Cam>}
      cam={[cut(R39, [960, 540, 1.0]), push(R39 + 1, 60, [960, 560, 1.06]), push(wd(N39, "empty") - 6, 20, [960, 480, 1.22], "smooth")]}
    >
      {cast.map((c, i) => {
        const x = -260 + i * 300 + sx - 300;
        const near = Math.abs(x - 960) < 260;
        return <Performer key={i} c={c} x={x} y={1270} s={1.2} f={1} seed={`q${i}`} arms={i % 3 === 0 ? ARMS.behindBack : ARMS.down}
          e={xp(near ? X.wonder : X.hurt, { look: x < 960 ? [0.9, -0.5] : [-0.8, -0.5], sparkle: 0, mouth: near ? "o" : "flat" })}
          legs={stepping ? gaitLegs((f - R39) * 0.5 + i, 22, 16) : undefined} />;
      })}
    </Shot>
  );
};
const Flowers: React.FC = () => {
  const lay = wd(N39, "flowers") - 4;
  return (
    <Shot
      from={FLOW}
      to={KAF}
      set={<WithF>{(f) => <Cam cx={960} cy={560} zoom={1.3}><SalonCarre spot="empty" flowers={f >= lay + 12} /></Cam>}</WithF>}
      clamp={false}
      cam={[cut(FLOW, [920, 640, 1.06]), push(FLOW + 1, 36, [900, 650, 1.12])]}
    >
      <Performer c={LADY} x={560} y={1230} s={1.6} f={1} seed="flady"
        e={[ek(NEV, xp(X.hurt, { look: [1, -0.5], mouth: "frown" })), ek(lay + 6, xp(X.weep, { mouth: "wavy", lid: 0.9 }))]}
        arms={[{ at: NEV, a: { frontElbow: [130, -330], frontHand: [190, -330], backElbow: [60, -310], backHand: [150, -320] } }, { at: lay, a: { frontElbow: [150, -260], frontHand: [240, -190], backElbow: [60, -310], backHand: [110, -420] }, dur: 10 }]}
        frontProp={(f) => (f < lay + 12 ? <Bouquet a={60} /> : null)} pose={[{ at: lay, p: { lean: 16 }, dur: 10 }, { at: lay + 15, p: { lean: 0 }, dur: 10 }]} />
      <Performer c={GENT} x={1420} y={1250} s={1.45} f={-1} seed="fgent" noHat
        e={[ek(NEV, xp(X.hurt, { look: [1, -0.4] })), tk(lay + 8, xp(X.weep, { mouth: "wavy", lid: 0.9 }))]} arms={ARMS.heart} moves={[tremble({ at: lay + 8, len: 30, intensity: 0.8 })]} />
    </Shot>
  );
};
const Kafka: React.FC = () => {
  const f = useFilmFrame();
  const scrib = f > KAF + 16 && f < NOTHING - 2 ? Math.sin(f * 1.1) : 0;
  return (
    <Shot
      from={KAF}
      to={CAB}
      set={<Cam cx={1010} cy={460} zoom={1.45}><SalonCarre spot="empty" flowers /></Cam>}
      cam={[cut(KAF, [960, 540, 1.04]), push(KAF + 1, NOTHING - KAF, [1060, 510, 1.22]), push(NOTHING - 2, 20, [1150, 470, 1.4], "smooth")]}
    >
      <Performer c={KAFKA} x={1230} y={1240} s={1.58} f={-1} seed="kaf"
        e={[ek(NEV, xp(X.focused, { look: [1, -0.4], lid: 0.1 })), ek(KAF + 16, xp(X.focused, { look: [0.8, 0.9], lid: 0.4 })), tk(wd(N39, "see") - 3, xp(X.wonder, { look: [1, -0.4], sparkle: 0, lid: 0 })), tk(NOTHING + 4, xp(X.admire, { look: [1, -0.4], lid: 0.45, blush: false, mouth: "tiny" })), ek(NOTHING + 16, xp(X.unblinking, { look: [0, 0] }))]}
        arms={{ frontElbow: [120, -310], frontHand: [160 + 10 * scrib, -345 + 8 * scrib], backElbow: [60, -300], backHand: [160, -330] }}
        frontProp={<g transform="rotate(20)"><path d="M 0 10 L -10 -80" {...st(12)} /><path d="M 0 10 L -10 -80" {...st(6, "#E2B94B")} /></g>} backProp={<Notebook a={10} />} propOver
        moves={[headTilt({ at: NOTHING + 4, deg: -8, len: 30 })]} />
      <Pop at={KAF + 8} x={1660} y={230}><rect x={-160} y={-48} width={320} height={96} rx={10} {...inked("#F3EAD3", 5)} /><SignText x={0} y={18} size={52} weight={900} color="#2A211B">F. KAFKA</SignText></Pop>
    </Shot>
  );
};

/** A carnival mask on a stick, her face, held up in front of a singer's. `up` 1 = covering. */
const StickMask: React.FC<{ look: number }> = ({ look }) => (
  <g>
    <path d="M 0 60 L 0 250" {...st(18)} /><path d="M 0 60 L 0 250" {...st(10, "#C9A04A")} />
    <clipPath id={`a2mask${look > 0 ? "r" : "l"}`}><ellipse rx={136} ry={158} /></clipPath>
    <ellipse rx={136} ry={158} fill="#8E9D84" />
    <g clipPath={`url(#a2mask${look > 0 ? "r" : "l"})`}><MonaLisa cx={0} cy={183} w={600} frame="none" look={[look, 0]} /></g>
    <ellipse rx={136} ry={158} {...st(9, "#D9B45A")} /><ellipse rx={142} ry={164} {...st(4)} />
  </g>
);
const SINGERS3 = [380, 960, 1540];
const Cabaret: React.FC = () => {
  const f = useFilmFrame();
  const beat = Math.sin((f - CAB) * (Math.PI / 12));
  return (
    <Shot
      from={CAB}
      to={R40}
      set={<CabaretStage />}
      cam={[cut(CAB, [960, 540, 1]), push(CAB + 1, lineOn(QS) - CAB, [960, 520, 1.06]), push(EXC - 4, 10, [960, 500, 1.12], "smooth"), push(MON, 8, [960, 540, 1.0], "out")]}
      camFx={[snapIn(MON + 22, 1.35, [960, 520]), shake(MON + 2, 16, 10)]}
      overlay={f >= MON ? <g>{Array.from({ length: 22 }).map((_, i) => { const t = (f - MON) / 60; return <rect key={i} x={60 + i * 86 + 40 * Math.sin(t * 6 + i)} y={-60 - (i % 5) * 120 + 1000 * t} width={18} height={26} fill={["#F4D27A", "#C44A5A", "#E9E2D2"][i % 3]} transform={`rotate(${i * 40 + f * 6} ${70 + i * 86} ${-50 - (i % 5) * 120 + 1000 * t})`} />; })}</g> : null}
    >
      {SINGERS3.map((x, i) => {
        const down = ramp(f, EXC + i * 3 - 2, EXC + i * 3 + 5, "pop");
        const p = { x: x + 24 * beat * (f < EXC ? 1 : 0), y: 1225, s: 1.36, f: 1 as const, c: SINGER };
        // kick line on Mondays: alternating high kicks
        const kt = (f - MON) / 11;
        const k = f >= MON ? Math.max(0, Math.sin(kt * Math.PI)) * (Math.floor(kt) % 2 === 0 ? 1 : -1) * (kt < 4 ? 1 : 0) : 0;
        const head: P2 = [p.x + 14, p.y - 489 * 1.36 * 0.98];
        const mask: P2 = [lerp(head[0], head[0] + 225, down), lerp(head[1] + 4, head[1] + 150, down)];
        const hand: P2 = [mask[0], mask[1] + 236 * 1.0];
        return (
          <g key={x}>
            {f >= MON && Math.abs(k) > 0.04 ? <KickLeg x={p.x} y={p.y} k={k} /> : null}
            <Performer
              {...p} speaker="singers" seed={`sing${i}`} mouthStyle="smile" accents={1.4}
              e={[ek(NEV, xp(X.kind, { look: [0.2, 0] })), tk(EXC + i * 3, xp(X.laugh, { lid: 0.15, look: [0.2, 0], mouth: "cheer" })), ek(MON + 30, xp([X.smug, X.beam, X.smug][i], { look: [0, 0] }))]}
              arms={{ ...reachFront(p, [Math.min(hand[0], p.x + 270), hand[1]]), backElbow: [-110, -300], backHand: [-74, -236] }}
              lean={0}
              moves={[hop({ at: MON - 2, height: 46, air: 9 }), hop({ at: MON + 20, height: 40, air: 9 }), punchlineHold({ at: MON + 34, len: 30 })]}
            />
            <g transform={`translate(${mask[0]} ${mask[1]}) rotate(${lerp(4 * beat, 16, down)}) scale(1.02)`}><StickMask look={i === 2 ? -0.7 : i === 0 ? 0.7 : 0.4} /></g>
            <circle cx={hand[0]} cy={hand[1] - 20} r={28} {...inked(SINGER.look.skin, 5)} />
          </g>
        );
      })}
    </Shot>
  );
};
const KickLeg: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => {
  const a = Math.abs(k);
  const d = k > 0 ? 1 : -1;
  const fx = x + d * lerp(60, 240, a);
  const fy = y - lerp(60, 330, a);
  const pth = `M ${x + d * 40} ${y - 200} Q ${x + d * 150} ${y - 190 * a - 100} ${fx} ${fy}`;
  return (
    <g>
      <path d={pth} {...st(54)} /><path d={pth} {...st(42, "#F4F1EA")} />
      <path d={`M ${fx - 10} ${fy + 6} L ${fx + d * 64} ${fy - 34}`} {...st(44)} /><path d={`M ${fx - 10} ${fy + 6} L ${fx + d * 64} ${fy - 34}`} {...st(32, "#2B2420")} />
    </g>
  );
};

export const Rows34_39: React.FC = () => (
  <>
    <Arrest /><WhyHim /><Secretary /><Deal /><Seine /><Magistrate37 /><Cleared /><Queue /><Flowers /><Kafka /><Cabaret />
  </>
);

export const SFX34: SfxCue[] = [
  { at: BURST + 1, file: "episodes/006/sfx/door_bang.wav", gain: 0.65 },
  { at: BURST + 4, file: "episodes/003/sfx/paper_flap.wav", gain: 0.4 },
  { at: LIFTED + 1, file: "sfx/v2_boing.wav", gain: 0.25 },
  { at: HEADS_W - 10, file: "sfx/v2_plink.wav", gain: 0.3 },
  { at: SOLD + 8, file: "episodes/003/sfx/paw_tap.wav", gain: 0.3 },
  { at: HAUL + 2, file: "episodes/002/sfx/hide_squeak.wav", gain: 0.3 },
  { at: HAUL + 24, file: "episodes/002/sfx/hide_squeak.wav", gain: 0.3 },
  ...SW.map((a) => ({ at: a - 10, file: "episodes/005/sfx/fwip.wav", gain: 0.4 })),
  { at: FRZ + 8, file: "sfx/v2_squeak.wav", gain: 0.2 },
  { at: LOWER + 24, file: "episodes/004/sfx/tap_tap.wav", gain: 0.3 },
  { at: WOOF, file: "episodes/006/sfx/door_bang.wav", gain: 0.4 },
  { at: SCURRY + 4, file: "sfx/whoosh.wav", gain: 0.3 },
  { at: JAW + 1, file: "sfx/v2_boing.wav", gain: 0.3 },
  { at: JAW + 4, file: "episodes/003/sfx/bowl_clunk.wav", gain: 0.35 },
  { at: NEITHER + 10, file: "episodes/002/sfx/truck_rumble.wav", gain: 0.1 },
  { at: KAF + 18, file: "episodes/005/sfx/scritch.wav", gain: 0.35 },
  { at: KAF + 8, file: "sfx/pop.wav", gain: 0.3 },
  { at: EXC, file: "sfx/whoosh.wav", gain: 0.3 },
  { at: MON + 34, file: "episodes/003/sfx/tag_jingle.wav", gain: 0.3 },
];
void Show; void doubleTake; void impact; void wobble;
