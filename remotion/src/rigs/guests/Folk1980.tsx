// Folk1980: generic supporting people for 1980s story worlds, all built on Person. None is a likeness
// of a real person; none is ever voiced. Promoter (brown suit, wide tie, moustache), Caterer (chef hat,
// apron), StudentCrew (three varied students in college tees), Caretaker (grey coverall, cap, ruler).
import React from "react";
import { colors, palette } from "../../theme";
import { inked } from "../RigFrame";
import { Person, type PersonLook, type PersonProps } from "./Person";

type Preset = Omit<PersonProps, "look" | "torso" | "headwear" | "faceItem">;

const Moustache: React.FC<{ color: string }> = ({ color }) => (
  <path d="M 44 -486 C 60 -500 84 -500 112 -488 C 100 -474 84 -474 76 -480 C 66 -472 52 -474 44 -486 Z" {...inked(color, 3.5)} />
);

// ---------------------------------------------------------------- Promoter
const PROMOTER_LOOK: PersonLook = { skin: "#E9B58F", skinShade: "#D49A72", hair: "#6B4A32", hairStyle: "bald", top: "#8A5A3B", sleeves: "long", trousers: "#6B4428", build: 1.12 };
export const Promoter: React.FC<Preset> = ({ eyes = "wide", mouth = "o", brows = "up", seed = "promoter", ...rest }) => (
  <Person
    look={PROMOTER_LOOK}
    eyes={eyes}
    mouth={mouth}
    brows={brows}
    seed={seed}
    faceItem={<Moustache color={PROMOTER_LOOK.hair} />}
    torso={
      <g>
        <path d="M -8 -424 L 26 -330 L 60 -424 Z" {...inked(colors.paper, 3.5)} />
        <path d="M 12 -412 L 40 -412 L 50 -310 L 26 -286 L 4 -310 Z" {...inked("#E0892B", 3.5)} />
        <path d="M -14 -424 L 22 -300 L -30 -372 Z" {...inked("#6B4428", 3.5)} />
        <path d="M 66 -424 L 30 -300 L 82 -372 Z" {...inked("#6B4428", 3.5)} />
      </g>
    }
    {...rest}
  />
);

// ---------------------------------------------------------------- Caterer
const CATERER_LOOK: PersonLook = { skin: "#C68B5E", skinShade: "#AE7448", hair: "#2B211C", hairStyle: "bob", top: "#5FA08E", trousers: "#3E4552" };
export const Caterer: React.FC<Preset> = ({ eyes = "happy", mouth = "laugh", brows = "up", seed = "caterer", ...rest }) => (
  <Person
    look={CATERER_LOOK}
    eyes={eyes}
    mouth={mouth}
    brows={brows}
    seed={seed}
    torso={
      <g>
        <path d="M -40 -416 L -52 -214 L 74 -214 L 62 -416 Z" {...inked(colors.paper)} />
        <path d="M -40 -416 L -10 -432 M 62 -416 L 36 -432" stroke={palette.ink} strokeWidth={6} strokeLinecap="round" />
        <rect x={-14} y={-300} width={52} height={40} rx={6} fill="none" stroke={palette.ink} strokeWidth={3.5} />
      </g>
    }
    headwear={
      <g>
        <path d="M -62 -626 C -110 -650 -100 -730 -40 -722 C -30 -770 60 -776 76 -724 C 140 -734 150 -652 104 -628 Z" {...inked(colors.paper)} />
        <rect x={-66} y={-640} width={174} height={36} rx={8} {...inked(colors.paper)} />
      </g>
    }
    {...rest}
  />
);

// ---------------------------------------------------------------- Student crew
const STUDENT_LOOKS: PersonLook[] = [
  { skin: "#F0C7A0", skinShade: "#DCA97E", hair: "#8A5A2B", hairStyle: "side", top: "#D9A441", trousers: "#55627A" },
  { skin: "#A56B43", skinShade: "#8C5632", hair: "#2B211C", hairStyle: "curly", top: "#3E7C74", trousers: "#6B4428" },
  { skin: "#E3B089", skinShade: "#CB9468", hair: "#C9A24A", hairStyle: "mullet", top: "#B5562B", trousers: "#55627A" },
];
/** `variant` 0..2 picks one of three students (hair, skin, tee colour). */
export const StudentCrew: React.FC<Preset & { variant?: number }> = ({ variant = 0, eyes = "happy", mouth = "laugh", brows = "up", seed, ...rest }) => (
  <Person
    look={STUDENT_LOOKS[((variant % 3) + 3) % 3]}
    eyes={eyes}
    mouth={mouth}
    brows={brows}
    seed={seed ?? `student-${variant}`}
    torso={<path d="M -40 -320 L 60 -324" stroke={colors.paper} strokeWidth={16} strokeLinecap="round" />}
    {...rest}
  />
);

// ---------------------------------------------------------------- Caretaker
const CARETAKER_LOOK: PersonLook = { skin: "#E3B089", skinShade: "#CB9468", hair: "#B9B4AC", hairStyle: "none", top: "#7E8C8D", sleeves: "long", trousers: "#7E8C8D", build: 1.08 };
/** A folding ruler held in a fist, pointing up (rotate with `angle`). Origin = hand. */
export const Ruler: React.FC<{ angle?: number; len?: number }> = ({ angle = 0, len = 230 }) => (
  <g transform={`rotate(${angle})`}>
    <rect x={-13} y={-len + 30} width={26} height={len} rx={3} {...inked(colors.lamp)} />
    {Array.from({ length: Math.floor(len / 22) }).map((_, i) => (
      <path key={i} d={`M -13 ${-len + 44 + i * 22} L ${i % 2 ? -3 : 2} ${-len + 44 + i * 22}`} stroke={palette.ink} strokeWidth={3} />
    ))}
  </g>
);
export const Caretaker: React.FC<Preset> = ({ eyes = "half", mouth = "flat", brows = "up", seed = "caretaker", ...rest }) => (
  <Person
    look={CARETAKER_LOOK}
    eyes={eyes}
    mouth={mouth}
    brows={brows}
    seed={seed}
    faceItem={<Moustache color={CARETAKER_LOOK.hair} />}
    torso={
      <g>
        <path d="M 12 -424 L 16 -214" stroke={palette.ink} strokeWidth={4} />
        <rect x={-52} y={-360} width={44} height={40} rx={5} fill="none" stroke={palette.ink} strokeWidth={3.5} />
        <rect x={-76} y={-250} width={166} height={18} rx={5} {...inked("#5E6B6C", 3.5)} />
      </g>
    }
    headwear={
      <g>
        <path d="M -88 -572 C -90 -640 -30 -668 24 -664 C 86 -660 124 -624 122 -574 Z" {...inked("#2B5E66")} />
        <path d="M 96 -580 C 140 -584 176 -572 190 -556 C 150 -552 120 -554 96 -560 Z" {...inked("#1E474E")} />
      </g>
    }
    {...rest}
  />
);
