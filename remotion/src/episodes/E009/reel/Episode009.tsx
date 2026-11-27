// Case #009 "The Locked Door" (Short that leads to Film F01), 1080x1920, look v2.1.
// Script v2.3 (episodes/009-mona-lisa-door/script-v2.3.md), storyboard renders/ep009/storyboard (approved 2026-11-27).
// Built fresh for vertical. Reused as components only: the F01 Peruggia rig + Performer (blinks v2, take anticipation,
// scene light + contact/wall shadows), the f01 sets (scene-light presets, multiplane Planes), props, the house Mr. Sure /
// Proof / CaseFolder. The film's camera (look v2.1: smootherstep glides, creep on every hold, ONE snap per reel) runs on
// the 1920x1080 stage; the reel shows a 9:16 slice of it (SLICE), so all stage maths stays the film's.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { fonts } from "../../../theme";
import { Cam, Marks, SignText } from "../../../sets/f01/common";
import { ServiceStair } from "../../../sets/f01/ServiceStair";
import { SalonCarre } from "../../../sets/f01/SalonCarre";
import { ParisStreet } from "../../../sets/f01/ParisStreet";
import { MonaLisa } from "../../../sets/f01/Paintings";
import { ARMS, X, xp } from "../../../films/F01/cast/Person";
import { PERUGGIA, PERUGGIA_SHIRT } from "../../../films/F01/cast/cast";
import { BrassHandle, Bundle, Screwdriver } from "../../../films/F01/props";
import { Performer } from "../../../films/F01/anim/Performer";
import { Shot } from "../../../films/F01/anim/Shot";
import { FilmGrade, FilmLookDefs, FilmPaper } from "../../../films/F01/anim/look";
import { cut, push, shake, type View } from "../../../rigs/moves/camera";
import { bump, lerp, ramp, wobble } from "../../../rigs/moves";
import { freeze, sweatDrop } from "../../../rigs/moves";
import { MrSure } from "../../../rigs/MrSure";
import { Proof } from "../../../rigs/Proof";
import { CaseFolder } from "../../../props/CaseFolder";
import { mouthAtTime } from "../../../lib/lipsync";
import { INK, inked } from "../../../sketch/kit";
import { CUES, ROLE, WORDS } from "./cues";
import * as T from "./timing";

const W = 1080;
const H = 1920;
/** The 9:16 slice of the 1920x1080 stage frame that the reel shows (centre column, full height). */
const SW = (1080 * 9) / 16;
const SLICE = `${960 - SW / 2} 0 ${SW} 1080`;
/** A view whose visible slice is `w` stage px wide, centred on (cx, cy) (= the storyboard's crop(cx, cy, w)). */
const V = (cx: number, cy: number, w: number): View => [cx, cy, SW / w];

const st = (w: number, c = INK) => ({ fill: "none", stroke: c, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

// ------------------------------------------------------------------------------------------------ pieces
/** The shadow of someone coming down the stairs (stage space); t 0..1 = how far down, steps bob it. */
const StairShadow: React.FC<{ t: number; o?: number; bob?: number }> = ({ t, o = 0.45, bob = 0 }) => {
  if (t <= 0) return null;
  const x = 1000 + 60 * t;
  const y = -60 + 160 * t + bob;
  return (
    <g transform={`translate(${x} ${y}) scale(${1.05 + 0.35 * t})`} fill="#2E2824" opacity={o * Math.min(1, t * 3)}>
      <ellipse cx={120} cy={120} rx={120} ry={115} />
      <path d="M -10 90 Q 110 -60 240 80 L 320 104 Q 300 124 240 118 L -6 120 Z" />
      <path d="M -60 760 Q -80 250 60 220 L 190 220 Q 330 260 310 760 Z" />
      <path d="M 280 300 Q 380 260 420 180 L 450 196 Q 410 300 300 350 Z" />
    </g>
  );
};

/** Sepia flashback wash (screen space of the 1920x1080 frame) + a soft warm bloom easing off after the cut. */
const Flashback: React.FC<{ f: number; from: number }> = ({ f, from }) => (
  <g>
    <rect x={-100} y={-100} width={2120} height={1280} fill="#9A7440" opacity={0.2} style={{ mixBlendMode: "multiply" }} />
    <rect x={-100} y={-100} width={2120} height={1280} fill="#F3E6C8" opacity={0.3 * (1 - ramp(f, from, from + 10, "smooth"))} />
  </g>
);

// ------------------------------------------------------------------------------------------------ shot 1: the hook
const PX = 1530;
const PY = 1040;
const pressedArms = { frontElbow: [110, -300] as [number, number], frontHand: [40, -250] as [number, number], backElbow: [-60, -300] as [number, number], backHand: [-30, -250] as [number, number], backHidden: true };

const HookShot: React.FC = () => {
  const end = T.FB_A;
  return (
    <Shot
      from={T.HOOK}
      to={end}
      clamp={false}
      set={<ServiceStair handle />}
      cam={[cut(0, V(1470, 650, 600)), push(2, end - 4, V(1495, 610, 540), "smooth")]}
    >
      <Performer
        c={PERUGGIA} x={PX} y={PY} s={1.55} f={-1} seed="p9hook" lean={-6}
        e={[
          { at: -1e9, e: xp(X.panic, { look: [-1, -0.2], mouth: "grimace", tremble: false }) },
          { at: T.LOCKED - 4, e: xp(X.sidelong, { look: [1, 0.5], mouth: "wavy" }), take: true }, // a look back at the knob
          { at: T.LOCKED + 22, e: xp(X.panic, { look: [-1, -0.1], mouth: "grimace", tremble: false }) },
        ]}
        arms={pressedArms}
        between={(f) => <g transform="translate(-20 -230) rotate(8)"><Bundle w={190} h={270} peek look={f < T.LOCKED ? [-0.9, 0.1] : [1, 0.4]} /></g>}
        moves={[sweatDrop({ at: 18, len: 30 }), sweatDrop({ at: T.LOCKED + 6, len: 26 })]}
      />
    </Shot>
  );
};

// ------------------------------------------------------------------------------------------------ shot 2: flashback
const FlashA: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Shot
      from={T.FB_A}
      to={T.FB_B}
      clamp={false}
      set={<ParisStreet v="louvre" />}
      cam={[cut(T.FB_A, V(960, 560, 640)), push(T.FB_A + 1, T.FB_B - T.FB_A, V(960, 560, 580), "smooth")]}
      overlay={<Flashback f={f} from={T.FB_A} />}
    >
      {/* the sign in English (most viewers don't read French), on screen ~2 s */}
      <g transform={`translate(960 560) scale(0.95) rotate(${-2 + 2 * ramp(f, T.FB_A, T.FB_A + 10, "settle")})`}>
        <rect x={-300} y={-160} width={600} height={320} rx={10} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={8} />
        <SignText x={0} y={-90} size={40} color="#5A4A3A" weight={800}>MUSÉE DU LOUVRE</SignText>
        <SignText x={0} y={20} size={120} color="#9A2E2A" weight={900}>CLOSED</SignText>
        <SignText x={0} y={115} size={64} color="#2A211B" weight={800}>MONDAY</SignText>
      </g>
    </Shot>
  );
};

const FlashB: React.FC = () => {
  const f = useCurrentFrame();
  // he strolls in, in his white smock: nobody looks... except her (her eyes follow him). On "grabs" she comes off the
  // hooks and down onto him: he buckles (the box is heavy)
  const walkEnd = T.LIFT - 6;
  const px = lerp(700, 960, ramp(f, T.FB_B + 2, walkEnd, "smooth"));
  const down = ramp(f, T.LIFT, T.LIFT + 14, "in");
  const buckle = ramp(f, T.LIFT + 12, T.LIFT + 18, "pop");
  const herLook: [number, number] = f < T.LIFT ? [Math.max(-1, Math.min(1, (px - 960) / 200)), 0.6] : [0, 1];
  return (
    <Shot
      from={T.FB_B}
      to={T.FB_C}
      clamp={false}
      set={<Cam cx={960} cy={480} zoom={1.2}><SalonCarre spot="empty" /></Cam>}
      cam={[cut(T.FB_B, V(920, 620, 680)), push(T.FB_B + 1, T.FB_C - T.FB_B, V(960, 660, 620), "smooth")]}
      overlay={<Flashback f={f} from={T.FB_B} />}
      fg={
        <g>
          {f >= T.LIFT ? (
            <g transform={`rotate(${-3 * buckle + 2 * wobble(f, T.LIFT + 14, 16, 2)} 960 300)`}>
              <MonaLisa cx={960} cy={lerp(220, 320, down)} w={300} frame="box" look={herLook} />
            </g>
          ) : null}
          {buckle > 0.5 ? <><Marks x={860} y={1110} s={0.7} rot={-60} /><Marks x={1060} y={1110} s={0.7} rot={60} /></> : null}
        </g>
      }
    >
      {/* on the wall behind him while he strolls past: her eyes follow him */}
      {f < T.LIFT ? <MonaLisa cx={960} cy={220} w={300} frame="box" look={herLook} /> : null}
      <Performer
        c={PERUGGIA} x={700} y={1180} s={1.6} f={1} seed="p9lift" squash={lerp(1, 0.8, buckle)}
        path={[{ at: T.FB_B + 2, x: 960, dur: walkEnd - T.FB_B - 2, ease: "smooth", gait: "walk" }]}
        e={[
          { at: -1e9, e: xp(X.smile, { look: [1, 0], lid: 0.3, mouth: "tiny" }) },
          { at: walkEnd - 4, e: xp(X.focused, { look: [0, -1], mouth: "flat" }) },
          { at: T.LIFT + 12, e: xp(X.strain, { lid: 0, eyeScale: 1.45, pupilScale: 0.38, look: [0.5, 0], mouth: "grimace", tilt: 0, sweat: true, tremble: true }), take: true },
        ]}
        arms={[
          { at: -1e9, a: ARMS.down as never },
          { at: walkEnd - 2, a: { frontElbow: [210, -330], frontHand: [150, -490], backElbow: [-200, -330], backHand: [-140, -490] }, dur: 8, ease: "smooth" },
        ]}
      />
    </Shot>
  );
};

/** The empty gilded frame he ditches. */
const EmptyFrame: React.FC = () => (
  <g>
    <rect x={-70} y={-95} width={140} height={190} fill="none" stroke={INK} strokeWidth={30} />
    <rect x={-70} y={-95} width={140} height={190} fill="none" stroke="#D4A843" strokeWidth={20} />
    <rect x={-70} y={-95} width={140} height={190} fill="none" stroke="#F3D98A" strokeWidth={4} />
  </g>
);
const FlashC: React.FC = () => {
  const f = useCurrentFrame();
  // he flings the empty frame over his shoulder onto the pile (CLANG), then tiptoes down with a smug, careful smirk
  const rel = T.THROW + 3;
  const k = ramp(f, rel, T.CLANG, "linear");
  const fx = lerp(1300, 700, k);
  const fy = lerp(220, 560, k) - 200 * Math.sin(Math.PI * k);
  const walkFrom = T.CLANG + 12;
  return (
    <Shot
      from={T.FB_C}
      to={T.DOOR}
      clamp={false}
      set={<Cam cx={760} cy={720} zoom={1.4}><ServiceStair pile={f >= T.CLANG} handle={false} /></Cam>}
      cam={[cut(T.FB_C, V(960, 600, 680)), push(T.FB_C + 1, T.CLANG + 6 - T.FB_C, V(920, 600, 680), "smooth"), push(walkFrom, T.DOOR - walkFrom, V(1100, 620, 660), "smooth")]}
      camFx={[shake(T.CLANG, 6, 3)]}
      overlay={<Flashback f={f} from={T.FB_C} />}
      fg={
        <g>
          {f >= rel && f < T.CLANG ? <g transform={`translate(${fx} ${fy}) rotate(${-540 * k})`}><EmptyFrame /></g> : null}
          {f >= T.CLANG && f < T.CLANG + 12 ? <><Marks x={690} y={520} s={0.9} rot={-30} /><Marks x={760} y={520} s={0.7} rot={30} /></> : null}
        </g>
      }
    >
      <Performer
        c={PERUGGIA_SHIRT} x={900} y={1250} s={1.6} f={1} seed="p9stairs"
        path={[{ at: walkFrom, x: 1060, dur: T.DOOR - walkFrom, ease: "linear", gait: "tiptoe" }]}
        e={[
          { at: -1e9, e: xp(X.smug, { look: [-0.6, 0.1] }) },
          { at: T.THROW, e: xp(X.smug, { look: [-1, -0.4] }) }, // watches it fly
          { at: T.CLANG, e: xp(X.sidelong, { look: [-1, 0.2], mouth: "tiny" }), take: true }, // ...too loud?
          { at: T.CLANG + 14, e: xp(X.smug, { look: [1, 0.1], lid: 0.45 }) }, // smirk, off he goes
          { at: T.CLANG + 34, e: xp(X.sidelong, { look: [-1, 0], mouth: "tiny" }), dur: 6 }, // a careful glance back
          { at: T.CLANG + 46, e: xp(X.smug, { look: [1, 0.2], lid: 0.4 }) },
        ]}
        arms={[
          { at: -1e9, a: { frontElbow: [200, -330], frontHand: [300, -400], backElbow: [70, -300], backHand: [160, -420] } },
          { at: T.THROW, a: { frontElbow: [210, -470], frontHand: [250, -640], backElbow: [70, -300], backHand: [160, -420] }, dur: 5, ease: "pop" },
          { at: T.CLANG + 4, a: { frontElbow: [120, -280], frontHand: [170, -330], backElbow: [70, -300], backHand: [160, -420] }, dur: 8, ease: "smooth" },
        ]}
        frontProp={f < rel ? <g transform="rotate(-10)"><EmptyFrame /></g> : undefined}
        between={
          <g transform="translate(180 -400)">
            <MonaLisa cx={0} cy={0} w={170} frame="none" look={f < T.CLANG + 14 ? [-0.6, 0.3] : [0.6, 0.3]} />
            <path d="M -110 10 Q 0 -20 110 30 L 120 150 L -120 150 Z" {...inked("#F3F0E8")} />
          </g>
        }
      />
    </Shot>
  );
};

// ------------------------------------------------------------------------------------------------ shot 3: the knob
// 3a-c: a big close-up insert of the door (its own little stage): the hand rattles the knob, the screwdriver backs the
// two screws out (tink, tink), the knob comes off toward camera, the plate is left with a hole. The door stays shut.
const SKIN = "#D9A27A";
const KC: [number, number] = [960, 560]; // the knob centre on the insert stage
const Screw: React.FC<{ x: number; y: number; out: number; turn: number }> = ({ x, y, out, turn }) => (
  <g transform={`translate(${x} ${y}) scale(${1 + 0.5 * out})`}>
    <circle r={20} {...inked("#C9CED4", 4)} />
    <path d={`M ${-14 * Math.cos(turn)} ${-14 * Math.sin(turn)} L ${14 * Math.cos(turn)} ${14 * Math.sin(turn)}`} {...st(5)} />
  </g>
);
const KnobInsert: React.FC = () => {
  const f = useCurrentFrame();
  const rattle = Math.max(0, ...T.RATTLE.map((t) => bump(f, t, 10)));
  const jig = 10 * rattle * Math.sin(f * 2.4);
  const handOn = f < T.DRIVER - 2;
  const driverIn = ramp(f, T.DRIVER, T.DRIVER + 8, "out") * (1 - ramp(f, T.POP - 8, T.POP - 2, "in"));
  const onTop = f < T.SCREWS[0] + 4; // which screw the driver is on
  const target: [number, number] = onTop ? [KC[0], KC[1] - 170] : [KC[0], KC[1] + 170];
  const turn = f * 0.5;
  const screwState = (i: number) => {
    const at = T.SCREWS[i];
    const out = ramp(f, at - 12, at, "in");
    const fall = Math.max(0, f - at);
    return { out, fall };
  };
  const off = ramp(f, T.POP, T.POP + 6, "out"); // the knob comes away toward camera
  return (
    <Shot
      from={T.DOOR}
      to={T.STARE}
      clamp={false}
      set={
        <g>
          <rect x={-200} y={-200} width={2320} height={1480} fill="#8A5A36" />
          {[300, 700, 1220, 1620].map((x) => <rect key={x} x={x} y={-100} width={12} height={1300} fill="#6E4428" opacity={0.6} />)}
          <rect x={560} y={-60} width={800} height={240} rx={8} fill="none" stroke="#6E4428" strokeWidth={10} opacity={0.6} />
          <rect x={560} y={900} width={800} height={300} rx={8} fill="none" stroke="#6E4428" strokeWidth={10} opacity={0.6} />
        </g>
      }
      cam={[cut(T.DOOR, V(960, 560, 640)), push(T.DOOR + 2, T.POP - T.DOOR - 2, V(960, 560, 580), "smooth"), push(T.POP + 1, 4, V(960, 600, 520), "out")]}
      camFx={[shake(T.POP + 4, 6, 6)]}
      fg={<g>{handOn && rattle > 0.2 ? <><Marks x={KC[0] + 140} y={KC[1] - 120} s={0.9} rot={30} /><Marks x={KC[0] - 140} y={KC[1] - 120} s={0.9} rot={-30} /></> : null}</g>}
    >
      {/* the lock plate: tall brass, two screws, the knob in the middle */}
      <g transform={`translate(${jig * 0.15} 0)`}>
        <rect x={KC[0] - 95} y={KC[1] - 240} width={190} height={480} rx={26} {...inked("#C9A24A", 6)} />
        <rect x={KC[0] - 80} y={KC[1] - 225} width={30} height={450} rx={12} fill="#E6C873" opacity={0.6} />
        {/* the hole the knob leaves */}
        <circle cx={KC[0]} cy={KC[1]} r={34} fill="#2A1E16" stroke={INK} strokeWidth={5} />
        <rect x={KC[0] - 14} y={KC[1] - 14} width={28} height={28} fill="#0E0A08" />
        {[0, 1].map((i) => {
          const { out, fall } = screwState(i);
          const y0 = KC[1] + (i ? 170 : -170);
          if (fall > 24) return <circle key={i} cx={KC[0]} cy={y0} r={9} fill="#2A1E16" />;
          return (
            <g key={i}>
              {fall > 0 ? <circle cx={KC[0]} cy={y0} r={9} fill="#2A1E16" /> : null}
              <g transform={`translate(${fall * 9} ${fall * fall * 2.2})`}><Screw x={KC[0]} y={y0} out={out} turn={-turn * (out > 0 && fall === 0 ? 1 : 0)} /></g>
            </g>
          );
        })}
      </g>
      {/* the knob (front view), rattling, then pulled off toward camera */}
      <g transform={`translate(${KC[0] + jig - 170 * off} ${KC[1] + 150 * off}) scale(${1 + 0.45 * off})`}>
        <circle r={110} {...inked("#E0B850", 7)} />
        <circle r={78} fill="none" stroke="#B8902E" strokeWidth={6} />
        <ellipse cx={-36} cy={-40} rx={30} ry={20} fill="#FFF3C0" />
      </g>
      {/* his hand: gripping the knob (rattle), then pulling it off */}
      {handOn || f >= T.POP - 2 ? (
        <g transform={`translate(${KC[0] + jig - 170 * off} ${KC[1] + 150 * off}) scale(${1 + 0.45 * off})`}>
          <path d="M -700 260 L -150 60" {...st(150)} /><path d="M -700 260 L -150 60" {...st(136, "#F3F0E8")} />
          <ellipse cx={-120} cy={40} rx={70} ry={80} {...inked(SKIN, 6)} />
          {[-70, -25, 20, 62].map((y, i) => (
            <g key={i}><path d={`M -110 ${y} Q -40 ${y - 30} ${10 + 8 * i} ${y - 10}`} {...st(36)} /><path d={`M -110 ${y} Q -40 ${y - 30} ${10 + 8 * i} ${y - 10}`} {...st(24, SKIN)} /></g>
          ))}
        </g>
      ) : null}
      {/* the screwdriver, big, from the lower right */}
      {driverIn > 0 ? (
        <g transform={`translate(${target[0] + 600 * (1 - driverIn)} ${target[1] + 600 * (1 - driverIn)}) rotate(${-135 + 3 * Math.sin(f * 0.9)}) scale(3.2) translate(-112 0)`}>
          <Screwdriver />
        </g>
      ) : null}
    </Shot>
  );
};

// 3d: the stare: him, the knob held up beside his face, the empty plate behind him
const LOCK: [number, number] = [1380, 640];
const StareShot: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Shot
      from={T.STARE}
      to={T.SILENT + 8}
      clamp={false}
      set={<ServiceStair handle={false} />}
      cam={[cut(T.STARE, V(1250, 560, 640)), push(T.STARE + 2, T.SILENT + 6 - T.STARE, V(1250, 480, 540), "smooth")]}
      fg={
        <g>
          <rect x={LOCK[0] - 30} y={LOCK[1] - 62} width={60} height={150} rx={12} fill="#B9943F" stroke={INK} strokeWidth={4} />
          <circle cx={LOCK[0]} cy={LOCK[1]} r={13} fill="#2A1E16" stroke={INK} strokeWidth={3} />
        </g>
      }
    >
      <Performer
        c={PERUGGIA} x={1090} y={1040} s={1.55} f={1} seed="p9knob" idle={0.4}
        e={[
          { at: -1e9, e: xp(X.pale, { look: [1, -0.3], mouth: "wavy" }) },
          { at: T.STARE + 30, e: xp(X.pale, { look: [0.2, 0.1], mouth: "flat", lid: 0.35 }), take: true }, // ...to camera
        ]}
        arms={{ frontElbow: [130, -310], frontHand: [110, -450], backElbow: [-40, -300], backHand: [-30, -250], backHidden: true }}
        between={<g transform="translate(-60 -220) rotate(-8)"><Bundle w={180} h={260} /></g>}
        frontProp={<g transform={`rotate(${-10 + 4 * wobble(f, T.STARE, 20, 2)}) scale(1.6)`}><BrassHandle face /></g>}
        moves={[sweatDrop({ at: T.STARE + 20, len: 26 })]}
      />
    </Shot>
  );
};

// ------------------------------------------------------------------------------------------------ shots 4-7: footsteps, Mr. Sure, Proof, the freeze
const ShadowStage: React.FC = () => {
  const f = useCurrentFrame();
  const t = ramp(f, T.STEPS - 4, T.SHADOW_END, "out");
  const tEnd = ramp(f, T.END, T.END + 20, "smooth");
  const bob = f < T.SHADOW_END ? 10 * Math.abs(Math.sin((f - T.STEPS) / 5.5)) : 0;
  const stop = f >= T.SURE; // the world freezes once the cast talks over it
  return (
    <Shot
      from={T.SILENT + 8}
      to={T.TOTAL + 1}
      clamp={false}
      set={<ServiceStair handle={false} light="dim" />}
      cam={[
        cut(T.SILENT + 8, V(1400, 600, 620)),
        push(T.STEPS, T.SHADOW_END - T.STEPS, V(1420, 560, 540), "smooth"), // the slow tension push
        push(T.END, 24, V(1380, 600, 640), "smooth"), // ease back for the freeze + folder
      ]}
    >
      <StairShadow t={Math.min(1, t * 0.85 + 0.15 * tEnd)} bob={bob} o={0.45 + 0.1 * tEnd} />
      <Performer
        c={PERUGGIA} x={PX} y={PY} s={1.55} f={-1} seed="p9steps" lean={-6} idle={stop ? 0 : 0.6} blinks={!stop}
        e={[
          { at: -1e9, e: xp(X.pale, { look: [-0.6, 0.2], mouth: "wavy" }) },
          { at: T.STEPS + 2, e: xp(X.panic, { look: [-1, -0.9], pupilScale: 0.4, mouth: "wavy", tremble: false }), take: true, dur: 10 },
          { at: T.TAPS[3], e: xp(X.panic, { look: [-1, -1], pupilScale: 0.3, mouth: "o", tremble: true }), dur: 4 },
        ]}
        arms={pressedArms}
        between={(ff) => <g transform="translate(-20 -230) rotate(8)"><Bundle w={190} h={270} peek={ff >= T.END} look={[1, -0.2]} /></g>}
        moves={[sweatDrop({ at: T.STEPS + 30, len: 28 }), freeze({ at: T.SURE, len: T.TOTAL - T.SURE + 2, intensity: 1 })]}
      />
    </Shot>
  );
};

// ------------------------------------------------------------------------------------------------ screen space
const mouthOf = (id: "S01" | "P01", f: number) => {
  const l = T.LINES.find((q) => q.id === id);
  if (!l || f < l.at || f > l.at + l.dur) return undefined;
  return mouthAtTime(CUES[id], (f - l.at) / 30);
};

const CastOverlay: React.FC = () => {
  const f = useCurrentFrame();
  if (f < T.SURE || f >= T.END + 8) return null;
  const out = ramp(f, T.END, T.END + 8, "in"); // both drop out of shot for the freeze
  const sureIn = interpolate(f - T.SURE, [0, 5, 8], [420, -30, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const proofIn = interpolate(f - T.PROOF, [0, 5, 8], [520, -30, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const caught = f >= T.DEFLATE;
  const sm = mouthOf("S01", f);
  const pm = mouthOf("P01", f);
  const sureScale = f < T.PROOF ? 2.1 : lerp(2.1, 1.8, ramp(f, T.PROOF, T.PROOF + 8, "smooth"));
  const sureX = f < T.PROOF ? 330 : lerp(330, 250, ramp(f, T.PROOF, T.PROOF + 8, "smooth"));
  return (
    <>
      <MrSure
        x={sureX} y={2050 + sureIn + 900 * out} scale={sureScale}
        pose={caught ? "caughtOut" : f < T.PROOF ? "point" : "resting"}
        brows={caught ? "worried" : f < T.PROOF ? "smug" : "raised"} eyes={caught ? "wide" : "half"}
        mouth={sm ?? (caught ? "F" : "X")} lookAt={caught ? { x: 1, y: 0.4 } : { x: 1, y: -0.2 }}
        curlProud={caught ? 0 : 0.8} curlWilt={caught ? 50 : 0} breathe={false} sweatAt={T.DEFLATE + 2 - T.SURE} blinkSeed="e9-sure"
      />
      {f >= T.PROOF ? (
        <Proof x={800} y={1980 + proofIn + 900 * out} scale={2.3} facing={-1} pose="stareCamera" lookAt={{ x: 0, y: 0 }}
          lid={0.62} mouth={pm} faceCamera={0.6} blinkSeed="e9-p" breathe={false} />
      ) : null}
    </>
  );
};

// house captions: 2-4 words at a time, word-synced, hot words in colour
const pagesOf = (words: { text: string }[]) => {
  const pages: { words: string[]; first: number }[] = [];
  let cur: string[] = [];
  let first = 0;
  words.forEach((w, i) => {
    if (!cur.length) first = i;
    cur.push(w.text);
    const left = words.length - i - 1;
    if ((cur.length >= 3 && left !== 1) || cur.length === 4 || cur.join(" ").length > 18 || /[.?!…,]$/.test(w.text) && cur.length >= 2 || /[.?!…]$/.test(w.text) || !left) {
      pages.push({ words: cur, first });
      cur = [];
    }
  });
  return pages;
};
const CAP_COLOR: Record<string, { bg: string; hot: string }> = {
  narrator: { bg: "#F7F3E9", hot: "#E4572E" },
  sure: { bg: "#FFF4D6", hot: "#E4572E" },
  proof: { bg: "#E8F1F1", hot: "#1F6F78" },
};
const CUTS = [T.FB_A, T.FB_B, T.FB_C, T.DOOR, T.STARE, T.SILENT + 8];
const Captions: React.FC<{ f: number; y?: number }> = ({ f, y = 1440 }) => {
  const l = [...T.LINES].reverse().find((q) => f >= q.at && f < q.at + Math.round((WORDS[q.id][WORDS[q.id].length - 1]?.end ?? 0) * 30) + 10);
  if (!l) return null;
  const lastEnd = l.at + Math.round((WORDS[l.id][WORDS[l.id].length - 1]?.end ?? 0) * 30);
  if (CUTS.some((c) => c > lastEnd && f >= c)) return null;
  const words = WORDS[l.id];
  const tt = (f - l.at) / 30;
  let wi = 0;
  words.forEach((w, i) => { if (tt >= w.start - 0.03) wi = i; });
  const pages = pagesOf(words);
  const page = pages.find((p) => wi >= p.first && wi < p.first + p.words.length) ?? pages[0];
  const start = l.at + Math.round(words[page.first].start * 30);
  const pop = interpolate(f - start, [0, 5], [0.8, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.2, 1.6, 0.4, 1) });
  const size = 70;
  const text = page.words.join(" ");
  const width = Math.max(240, text.length * size * 0.5 + 96);
  const col = CAP_COLOR[ROLE[l.id]] ?? CAP_COLOR.narrator;
  return (
    <g transform={`translate(540 ${y}) scale(${pop})`}>
      <rect x={-width / 2} y={-size * 0.95} width={width} height={size * 1.75} rx={size * 0.87} fill={col.bg} stroke={INK} strokeWidth={5} />
      <text x={0} y={size * 0.33} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={size}>
        {page.words.map((w, i) => (
          <tspan key={i} fill={l.hot.includes(w) ? col.hot : INK} opacity={page.first + i <= wi ? 1 : 0.4}>{(i ? " " : "") + w}</tspan>
        ))}
      </text>
    </g>
  );
};

/** Comic lettering in screen space. */
const Sfx: React.FC<{ x: number; y: number; text: string; size?: number; rot?: number; o?: number }> = ({ x, y, text, size = 80, rot = 0, o = 1 }) => (
  <text x={x} y={y} opacity={o} transform={`rotate(${rot} ${x} ${y})`} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={size} fill="#E6E0D2" stroke={INK} strokeWidth={size * 0.09} paintOrder="stroke" strokeLinejoin="round">{text}</text>
);

const DIPS: [number, string][] = [[T.FB_A, "#2A2018"], [T.FB_B, "#E9DCC0"], [T.FB_C, "#E9DCC0"], [T.DOOR, "#2A2018"], [T.STARE, "#2A2018"], [T.SILENT + 8, "#141014"]];
const Overlay: React.FC = () => {
  const f = useCurrentFrame();
  const dim = f >= T.SURE && f < T.END + 8 ? 0.18 * ramp(f, T.SURE, T.SURE + 6) * (1 - ramp(f, T.END, T.END + 8)) : 0;
  const frz = ramp(f, T.END, T.END + 10);
  const arrow = ramp(f, T.END + 24, T.END + 34, "out");
  return (
    <g>
      {dim > 0 ? <rect width={W} height={H} fill="#1B1410" opacity={dim} /> : null}
      {/* freeze frame: a warm paper wash, the world stopped */}
      {frz > 0 ? <rect width={W} height={H} fill="#B9A27A" opacity={0.14 * frz} /> : null}
      {/* tap... tap... TAP (each word on its step) */}
      {T.TAPS.slice(0, 3).map((at, i) => f >= at && f < T.SURE ? (
        <Sfx key={i} x={230 + 100 * i} y={560 + 130 * i} text={i < 2 ? "tap" : "TAP"} size={60 + 16 * i} rot={-12 + 4 * i} o={Math.min(1, (f - at) / 3)} />
      ) : null)}
      {/* the arrow to the Related-video link (bottom left, above the title) */}
      {arrow > 0 ? (
        <g opacity={arrow} transform={`translate(${-20 * (1 - arrow)} ${20 * (1 - arrow)})`}>
          <path d="M 150 1190 Q 70 1380 120 1600" {...st(18)} />
          <path d="M 150 1190 Q 70 1380 120 1600" {...st(9, "#F7F3E9")} />
          <path d="M 70 1556 L 120 1612 L 168 1552" {...st(16)} />
          <path d="M 70 1556 L 120 1612 L 168 1552" {...st(7, "#F7F3E9")} />
        </g>
      ) : null}
      {/* soft dips on every cut (no white flashes): the sequence glides instead of jolting */}
      {DIPS.map(([at, c], i) => {
        const o = 0.32 * Math.max(0, 1 - Math.abs(f - at + 0.5) / 5);
        return o > 0 ? <rect key={i} width={W} height={H} fill={c} opacity={o} /> : null;
      })}
      {/* portrait vignette (the landscape look's vignette sits outside the slice) */}
      <radialGradient id="e9vig" cx={540} cy={900} r={1150} gradientUnits="userSpaceOnUse">
        <stop offset="0.55" stopColor="#1B1430" stopOpacity={0} />
        <stop offset="1" stopColor="#1B1430" stopOpacity={0.32} />
      </radialGradient>
      <rect width={W} height={H} fill="url(#e9vig)" />
    </g>
  );
};

// ------------------------------------------------------------------------------------------------ sound
const VOICE_GAIN: Record<string, number> = { narrator: 1, sure: 1, proof: 1 };
const SFX: { at: number; file: string; gain: number; len?: number }[] = [
  { at: T.FB_A - 4, file: "sfx/whoosh.wav", gain: 0.18 },
  { at: T.FB_A, file: "episodes/005/sfx/shutter.wav", gain: 0.25 }, // one soft click into the past
  { at: T.LIFT + 12, file: "sfx/v2_squeak.wav", gain: 0.3 },
  { at: T.CLANG, file: "sfx/v2_clang.wav", gain: 0.22 }, // the frame hits the pile
  { at: T.DOOR - 4, file: "sfx/whoosh.wav", gain: 0.14 },
  ...T.RATTLE.map((at) => ({ at, file: "sfx/v2_cup_rattle.wav", gain: 0.4, len: 14 })), // the knob rattles, the door doesn't
  ...T.TURNS.map((at) => ({ at, file: "sfx/v2_squeak.wav", gain: 0.28 })),
  ...T.SCREWS.map((at) => ({ at: at + 4, file: "episodes/002/sfx/tweezers_tink.wav", gain: 0.45 })), // tink, tink
  { at: T.POP, file: "episodes/002/sfx/tin_ping.wav", gain: 0.55 }, // the film's signature clink
  // someone's footsteps, coming down the stone stairs: slow, echoing, getting closer, over a low dread drone
  { at: T.STEPS - 8, file: "episodes/009/sfx/dread.wav", gain: 0.16, len: T.SHADOW_END - T.STEPS + 8 },
  ...T.TAPS.map((at, i) => ({ at, file: `episodes/009/sfx/step_${(i % 3) + 1}.wav`, gain: 0.3 + 0.09 * i, len: 57 })),
  { at: T.SURE, file: "sfx/pop.wav", gain: 0.4 },
  { at: T.PROOF - 2, file: "sfx/cat_chirp.wav", gain: 0.35 },
  { at: T.DEFLATE + 6, file: "sfx/wrong_buzz.wav", gain: 0.25 },
  { at: T.END + 4, file: "episodes/003/sfx/paper_slide.wav", gain: 0.4 },
];
// music: the film's theft cue under the story (cut DEAD before the footsteps: silence is the suspense), the film's
// title theme under the closing line, so the Short sounds like the film it points to. Both ducked under voices.
const talkAmt = (f: number) => {
  let v = 0;
  for (const l of T.LINES) {
    const a = l.at - 4;
    const b = l.at + l.dur + 2;
    v = Math.max(v, Math.max(0, Math.min(1, (f - (a - 6)) / 6, (b + 6 - f) / 6)));
  }
  return v;
};
const MUSIC = 0.22;
const Sound: React.FC = () => (
  <>
    {T.LINES.map((l) => (
      <Sequence key={l.id} from={l.at} durationInFrames={l.dur + 4} layout="none" name={`VO ${l.id}`}>
        <Audio src={staticFile(`episodes/009/voice/${l.id}.wav`)} volume={l.gain * (VOICE_GAIN[ROLE[l.id]] ?? 1)} />
      </Sequence>
    ))}
    {SFX.map((s, i) => (
      <Sequence key={i} from={Math.max(0, s.at)} durationInFrames={s.len ?? 60} layout="none" name={`SFX ${s.file}`}>
        <Audio src={staticFile(s.file)} volume={s.gain} />
      </Sequence>
    ))}
    <Sequence from={0} durationInFrames={T.SILENT} layout="none" name="music: theft">
      <Audio src={staticFile("episodes/009/music/theft.wav")} volume={(f) => MUSIC * (1 - 0.5 * talkAmt(f)) * Math.min(1, (T.SILENT - f) / 3)} />
    </Sequence>
    <Sequence from={T.END + 2} durationInFrames={T.TOTAL - T.END} layout="none" name="music: title theme">
      <Audio src={staticFile("episodes/009/music/theme.wav")} volume={(f) => MUSIC * (1 - 0.45 * talkAmt(f + T.END + 2)) * Math.min(1, f / 8) * Math.min(1, (T.TOTAL - T.END - 2 - f) / 6)} />
    </Sequence>
  </>
);

// ------------------------------------------------------------------------------------------------ the reel
export const EPISODE009_FRAMES = T.TOTAL;

export const Episode009: React.FC<{ noCaptions?: boolean; coverTitle?: boolean }> = ({ noCaptions, coverTitle }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#141414" }}>
      <svg width={W} height={H} viewBox={SLICE} preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", left: 0, top: 0 }}>
        <FilmLookDefs />
        <FilmGrade>
          <HookShot />
          <FlashA />
          <FlashB />
          <FlashC />
          <KnobInsert />
          <StareShot />
          <ShadowStage />
        </FilmGrade>
        <FilmPaper />
      </svg>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <Overlay />
      </svg>
      <CastOverlay />
      {f >= T.END + 2 ? (
        <CaseFolder caseNumber={9} label="CASE #009" nextLabel="WHO OPENS THE DOOR?" tease="Watch full film" x={40} y={870} width={430} rotate={-3} cardOn="stamp" at={T.END + 2} />
      ) : null}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {noCaptions ? null : <Captions f={f} />}
        {coverTitle ? (
          // the cover banner (house style, as #008): kept inside the 3:4 grid crop (y 240-1680)
          <g transform="translate(540 1470) rotate(-2)">
            <rect x={-470} y={-112} width={940} height={232} rx={34} fill="#FFC857" stroke={INK} strokeWidth={8} />
            <text textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={72} fill={INK}>
              <tspan x={0} y={-12}>He stole the Mona Lisa...</tspan>
              <tspan x={0} y={74} fill="#C8323B">then the door was locked</tspan>
            </text>
          </g>
        ) : null}
      </svg>
      <Sound />
    </AbsoluteFill>
  );
};
