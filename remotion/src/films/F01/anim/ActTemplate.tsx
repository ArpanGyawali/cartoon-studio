// ACT TEMPLATE + quality reference: Film F01 rows 3-6, the cold-open plumber door gag (storyboard SB02-SB03).
// Copy this file's pattern for each act (Act1.tsx ...):
//  1. Frames come ONLY from roughcut/timing.ts through clock.tsx (rowFrom, lineOn, lineOff, A(row, anchor)).
//     Never type a frame number that a line or a word can give you; small offsets (+6) are fine.
//  2. A "stage" = one storyboard still's layout (set inside <Cam>, cast in 1920x1080 still space). Shots put a
//     camera over a stage: cut / push / punchIn / whip / shake from rigs/moves/camera. Faces stay big: wides
//     only for geography, close two-shots and singles for every line, a punch-in for the punchline.
//  3. Every on-screen speaker is a <Performer speaker="..."> (lip sync + blinks + brow anticipation for free).
//     Expressions change with exprKeys (take: true for big takes), moves add the physical comedy, and every
//     punchline gets a punchlineHold (30-45 frames, no blinks).
//  4. <Film> plays the act's voices, the rough cut's SFX for its rows (+ act-only cues) and the captions.
//  5. Character lines are speech bubbles: give every one a position in <Film bubbles> (final-frame px): on the empty
//     side by the speaker's head, `to` = the mouth. Never over a face, a key prop or the bottom band.
import React from "react";
import { Cam } from "../../../sets/f01/common";
import { ServiceStair } from "../../../sets/f01/ServiceStair";
import { INK } from "../../../sketch/kit";
import { clamp01, cut, EASE, freeze, headTilt, hop, lerp, punchIn, punchlineHold, push, ramp, shrug, sweatDrop, tiptoe, walkCycle } from "../../../rigs/moves";
import { ARMS, X, xp } from "../cast/Person";
import { PERUGGIA, PLUMBER } from "../cast/cast";
import { BrassHandle, Key, Palm, Toolbag } from "../props";
import { lineOff, lineOn, rowFrom, rowTo, useFilmFrame } from "./clock";
import type { ArmsX } from "./face";
import { reachFront } from "./ik";
import { Performer } from "./Performer";
import { Film, Shot } from "./Shot";
import { PeekBundle, StairWithDoor, doorEdge } from "./stagecraft";

const st = (w: number, c = INK) => ({ fill: "none", stroke: c, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

// ---------- timing (all from timing.ts) ----------
const R3 = rowFrom("3");
const R5 = rowFrom("5");
const R6 = rowFrom("6");
const END = rowTo("6");
const P1 = "r004_plumber"; // "Lost your handle?"
const G1 = "r004_peruggia"; // "It fell off."
const P2 = "r005_plumber"; // "There you go."
const CUT_PLUMBER = lineOn(P1) - 8;
const CUT_PERUGGIA = lineOn(G1) - 5;
const UNLOCK = lineOff(P2) + 3; // the clunk (roughcut sfx: line end + 0.1 s)
const SWING = UNLOCK + 4; // the door swings with the creak
const SWING_END = SWING + 16;
const SNEAK = R6; // Peruggia tiptoes through
const SNEAK_END = R6 + 34;
const PEEK = SNEAK_END + 2; // the smock slips: her eyes
const LOOK_US = PEEK + 14; // she looks at us
const PUNCH = LOOK_US + 6; // punch-in on her eyes

// ---------- stage A: SB02 (stairwell, he sits "on his break"; the plumber rounds the turn) ----------
const SA = { cx: 900, cy: 620, z: 1.25 };
const peruggiaSitArms: ArmsX = { frontElbow: [120, -330], frontHand: [170, -300], backElbow: [60, -300], backHand: [150, -290], backHidden: true };

const StageA: React.FC = () => (
  <Shot
    from={R3}
    to={R5}
    set={<Cam cx={SA.cx} cy={SA.cy} zoom={SA.z}><ServiceStair handle={false} /></Cam>}
    cam={[
      cut(R3, [960, 540, 1]),
      push(R3 + 6, 50, [900, 560, 1.1]),
      cut(CUT_PLUMBER, [520, 440, 1.6]), // "Lost your handle?": a big kind face
      push(CUT_PLUMBER + 1, 40, [540, 440, 1.72]),
      cut(CUT_PERUGGIA, [975, 520, 1.62]), // "It fell off.": the sweating thief
      push(CUT_PERUGGIA + 1, 40, [975, 505, 1.76]),
    ]}
    fg={<rect x={720} y={860} width={640} height={260} fill="#B5AA96" stroke="#8F846F" strokeWidth={4} />}
  >
    {/* the plumber walks down into shot, notices him, asks kindly */}
    <Performer
      c={PLUMBER} x={-280} y={950} s={1.2} f={1} speaker="plumber" seed="plumberA" mouthStyle="smile"
      path={[{ at: R3, x: 430, y: 1010, dur: 46, ease: "out", gait: "walk" }]}
      e={[
        { at: -1e9, e: xp(X.smile, { look: [1, 0.25] }) },
        { at: R3 + 46, e: xp(X.kind, { look: [1, 0.35], brows: [[0.7, 0.75], [0.7, 0.75]] }), take: true }, // "oh, hello!"
        { at: lineOn(P1) - 2, e: xp(X.kind, { look: [1, 0.5] }) }, // looks at the handle
        { at: lineOff(P1) + 2, e: xp(X.kind, { look: [1, 0.4], tilt: -10, mouth: "smile" }), dur: 12 },
      ]}
      arms={{ ...ARMS.down, backHand: [-60, -200] }}
      backProp={<Toolbag />}
      lean={4}
      moves={[headTilt({ at: lineOff(P1) + 2, deg: -6, len: 40 })]}
    />
    {/* Peruggia sits on the step with the bundle across his lap and the handle in his hand */}
    <Performer
      c={PERUGGIA} x={980} y={1160} s={1.45} f={-1} stance="sit" speaker="peruggia" seed="perA"
      e={[
        { at: -1e9, e: xp(X.casual, { look: [-0.6, -0.9], mouth: "o", sweat: false, tilt: 10 }) }, // whistling at the ceiling
        { at: R3 + 26, e: xp(X.casual, { look: [1, -0.1], mouth: "o", sweat: false }), dur: 3, take: true }, // footsteps!
        { at: R3 + 50, e: xp(X.casual, { look: [1, -0.15], mouth: "forced" }), take: true }, // the big innocent grin
        { at: CUT_PERUGGIA, e: xp(X.casual, { look: [1, 0.1], mouth: "forced" }) },
        { at: lineOff(G1) + 2, e: xp(X.casual, { look: [1, -0.2], mouth: "forced", tilt: 12 }) },
      ]}
      arms={peruggiaSitArms}
      between={<g transform="translate(130 -290) rotate(-78)"><PeekBundle w={150} h={220} id="sa" /></g>}
      frontProp={<BrassHandle a={-30} />}
      propOver
      moves={[
        freeze({ at: R3 + 24, len: 14, intensity: 0.8 }),
        sweatDrop({ at: lineOn(G1) + 4, len: 26 }),
        shrug({ at: lineOn(G1) + 14, len: 20, intensity: 0.9 }),
        hop({ at: lineOff(G1) + 8, height: 60, air: 11 }), // springs to his feet: "well, must get on"
      ]}
      pose={[{ at: lineOff(G1) + 16, p: { stance: "stand", dy: -40 }, dur: 0 }]}
    />
  </Shot>
);

// ---------- stage B: SB03 (the plumber opens the door and holds it, beaming; he walks the Mona Lisa through) ----------
const SB = { cx: 1560, cy: 600, z: 1.3 };
const toStage = (setX: number, setY: number): [number, number] => [(setX - SB.cx) * SB.z + 960, (setY - SB.cy) * SB.z + 540];
const PLUMBER_Y = 1120;
const PLUMBER_S = 1.5;
const LOCK = toStage(1380, 640);

/** The door swing 0..1 (with a little bounce at the end). */
const swingAt = (f: number) => (f < SWING ? 0 : f >= SWING_END + 8 ? 1 : EASE.settle(clamp01((f - SWING) / (SWING_END - SWING))));

const PlumberB: React.FC = () => {
  const f = useFilmFrame();
  const sw = swingAt(f);
  const edge = doorEdge(sw);
  const edgeX = toStage(edge.x, 0)[0];
  const grab = ramp(f, UNLOCK, SWING + 3);
  // the hand: on the key in the lock, then on the door's edge as it swings round (he walks with it)
  const hand: [number, number] = [lerp(LOCK[0] + 150, edgeX + 22, grab), lerp(LOCK[1] + 8, 618, grab)];
  const reach = lerp(250, 292, ramp(f, SWING, SWING_END));
  const x = hand[0] + reach;
  const p = { x, y: PLUMBER_Y, s: PLUMBER_S, f: -1 as const, c: PLUMBER };
  const front = reachFront(p, hand);
  // the wave: back hand up beside his head, palm waggling him through
  const waveOn = ramp(f, SWING_END - 2, SWING_END + 8, "settle");
  const wag = Math.sin((f - SWING_END) * 0.42) * waveOn;
  const arms = {
    ...front,
    backElbow: [lerp(-46, -150, waveOn), lerp(-282, -250, waveOn)] as [number, number],
    backHand: [lerp(-60, -152 + 16 * wag, waveOn), lerp(-200, -385 + 6 * Math.abs(wag), waveOn)] as [number, number],
  };
  return (
    <Performer
      c={PLUMBER} x={x} y={PLUMBER_Y} s={PLUMBER_S} f={-1} speaker="plumber" seed="plumberB" mouthStyle="smile"
      e={[
        { at: -1e9, e: xp(X.kind, { look: [0.7, 0.45] }) }, // eyes on the lock
        { at: UNLOCK, e: xp(X.kind, { look: [1, 0.25] }), dur: 6 }, // to him: "after you"
        { at: SWING_END, e: xp(X.beam, { lid: 0.9, blush: true, tilt: -8 }), take: true },
      ]}
      arms={arms}
      frontProp={f < UNLOCK + 2 ? <g transform={`rotate(${172 + 28 * ramp(f, lineOff(P2) - 6, UNLOCK, "pop")}) scale(1 ${1 - 1.6 * ramp(f, lineOff(P2) - 6, UNLOCK, "pop")})`}><Key /></g> : undefined}
      propOver
      backProp={waveOn > 0.3 ? <Palm a={-15 + 14 * wag} skin="#EDB48C" /> : undefined}
      backPropOver
      lean={-6}
      moves={[
        walkCycle({ at: SWING, len: SWING_END - SWING + 4, steps: 3 }),
        punchlineHold({ at: SWING_END + 6, len: 45 }), // the held beam: the cold-open image
      ]}
    />
  );
};

/** The fingers wrapped round the door's edge (over the door, as in SB03). */
const DoorFingers: React.FC = () => {
  const f = useFilmFrame();
  if (f < SWING + 3) return null;
  const ex = toStage(doorEdge(swingAt(f)).x, 0)[0];
  return (
    <g>
      {[596, 616, 636, 654].map((y, i) => <rect key={y} x={ex - 28 + (i === 3 ? 6 : 0)} y={y - 9} width={40} height={18} rx={9} fill="#EDB48C" stroke={INK} strokeWidth={4} />)}
    </g>
  );
};

/** Little wave marks beside the waving palm. */
const WaveMarks: React.FC = () => {
  const f = useFilmFrame();
  if (f < SWING_END + 4) return null;
  const o = 0.5 + 0.5 * Math.sin((f - SWING_END) * 0.42);
  return <path d="M 1880 420 q 18 18 18 46 M 1800 420 q -18 18 -18 46" {...st(5)} opacity={o} />;
};

const peruggiaStandArms: ArmsX = { frontElbow: [70, -230], frontHand: [-20, -170], backElbow: [-46, -282], backHand: [-56, -198], backHidden: true };

const PeruggiaB: React.FC = () => (
  <Performer
    c={PERUGGIA} x={430} y={1130} s={1.5} f={1} speaker="peruggia" seed="perB"
    e={[
      { at: -1e9, e: xp(X.casual, { look: [1, -0.1] }) }, // the grin, sweating, eyes on the plumber
      { at: SWING + 2, e: xp(X.shocked, { look: [1, -0.05], mouth: "o", brows: [[0.9, 0.9], [0.9, 0.9]] }), dur: 3, take: true }, // it's OPEN
      { at: SNEAK, e: xp(X.sidelong, { look: [1, -0.2], mouth: "tiny" }) },
      { at: SNEAK_END, e: xp(X.casual, { look: [1, -0.3], mouth: "forced", tilt: 8 }), take: true }, // "merci!"
    ]}
    arms={peruggiaStandArms}
    between={(f) => (
      <g transform="translate(-40 -215) rotate(-6)">
        <PeekBundle
          w={190} h={270} id="sb"
          open={ramp(f, PEEK, PEEK + 7, "pop")}
          look={[lerp(lerp(-0.5, 1, ramp(f, PEEK + 4, PEEK + 7)), 0, ramp(f, LOOK_US - 2, LOOK_US + 7, "slow")), lerp(0.1, 0, ramp(f, LOOK_US - 2, LOOK_US + 7))]}
          lids={lerp(0.25, 0.5, ramp(f, LOOK_US + 2, LOOK_US + 12))}
        />
      </g>
    )}
    lean={-4}
    path={[{ at: SNEAK, x: 880, dur: SNEAK_END - SNEAK, ease: "soft", gait: "none" }]}
    moves={[
      freeze({ at: SWING + 2, len: 12, intensity: 0.7 }),
      tiptoe({ at: SNEAK, len: SNEAK_END - SNEAK, hands: false, steps: 2.6 }),
      sweatDrop({ at: SNEAK_END + 4, len: 30 }),
      punchlineHold({ at: SNEAK_END + 6, len: 40 }),
    ]}
  />
);

const StageB: React.FC = () => {
  const f = useFilmFrame();
  return (
    <Shot
      from={R5}
      to={END}
      set={<Cam cx={SB.cx} cy={SB.cy} zoom={SB.z}><StairWithDoor swing={swingAt(f)} /></Cam>}
      cam={[
        cut(R5, [960, 560, 1.12]), // "There you go." two-shot: the plumber at the lock, him waiting
        push(R5 + 2, 34, [900, 545, 1.22]),
        push(SWING - 2, 20, [1031, 540, 1.08], "smooth"), // pull back as the door swings: the cold-open image
        cut(SNEAK_END, [872, 610, 1.72]), // him + the bundle: two faces
        push(SNEAK_END + 1, PUNCH - SNEAK_END, [860, 640, 1.8]),
        push(PUNCH + 6, END - PUNCH - 6, [852, 668, 1.92]), // creep in on her stare
      ]}
      camFx={[punchIn(PUNCH, 1.75, [819, 757])]} // her eyes, looking at us
      fg={<><DoorFingers /><WaveMarks /></>}
    >
      <g transform="translate(1480 1062) scale(1.5)"><Toolbag /></g>
      <PeruggiaB />
      <PlumberB />
    </Shot>
  );
};

// ---------- the act root (an act file exports one of these) ----------
export const F01_ANIM_DEMO_FROM = R3;
export const F01_ANIM_DEMO_FRAMES = END - R3;

export const F01AnimDemo: React.FC = () => (
  <Film
    offset={R3}
    from={R3}
    to={END}
    rows={["3", "4", "5", "6"]}
    skipSfx={["plucked"]}
    bubbles={{
      [P1]: { x: 1420, y: 200, to: { x: 900, y: 590 }, maxW: 560 },
      [G1]: { x: 1520, y: 290, to: { x: 880, y: 640 } },
      [P2]: { x: 540, y: 190, to: { x: 1130, y: 380 }, hold: 8 }, // gone as the door opens
    }}
    sfx={[
      { at: LOOK_US + 1, file: "sfx/v2_plink.wav", gain: 0.5 }, // her eyes land on us
      { at: lineOff(G1) + 12, file: "sfx/v2_boing.wav", gain: 0.22 }, // the hop up
    ]}
  >
    <StageA />
    <StageB />
  </Film>
);
