// Townsfolk: generic present-day small-town people for story worlds, all built on Person. None is a
// likeness of a real person; none is ever voiced or named. Homeowner (cardigan, glasses), Volunteer
// (animal-sanctuary volunteer: green tee, cap, ponytail; no logo), Deputy (tan shirt, campaign hat,
// star), Officer (navy uniform, peaked cap), SpcaWorker (teal polo, paw-print patch, no text).
import React from "react";
import { colors, palette } from "../../theme";
import { inked } from "../RigFrame";
import { Person, type PersonLook, type PersonProps } from "./Person";

type Preset = Omit<PersonProps, "look" | "torso" | "headwear">;

// ---------------------------------------------------------------- Homeowner
const HOMEOWNER_LOOK: PersonLook = { skin: "#EDBE98", skinShade: "#D6A27A", hair: "#B9A48C", hairStyle: "bob", top: "#B5677A", sleeves: "long", trousers: "#55627A" };
export const Homeowner: React.FC<Preset> = ({ seed = "homeowner", faceItem, ...rest }) => (
  <Person
    look={HOMEOWNER_LOOK}
    seed={seed}
    faceItem={
      faceItem ?? (
        <g fill="none" stroke={palette.ink} strokeWidth={4}>
          <circle cx={42} cy={-528} r={24} />
          <circle cx={96} cy={-526} r={20} />
          <path d="M 66 -530 L 76 -530" />
        </g>
      )
    }
    torso={<path d="M 6 -420 L 14 -214 M -10 -330 L -10 -330" stroke={palette.ink} strokeWidth={4} />}
    {...rest}
  />
);

// ---------------------------------------------------------------- Volunteer
const VOLUNTEER_LOOK: PersonLook = { skin: "#C68B5E", skinShade: "#AE7448", hair: "#3A2418", hairStyle: "bob", top: "#5A9A4A", trousers: "#3E4552" };
export const Volunteer: React.FC<Preset> = ({ seed = "volunteer", ...rest }) => (
  <Person
    look={VOLUNTEER_LOOK}
    seed={seed}
    torso={
      <g>
        {/* a little sprout patch, no text */}
        <circle cx={-26} cy={-350} r={20} {...inked(colors.paper, 3.5)} />
        <path d="M -26 -338 L -26 -356 M -26 -352 C -40 -364 -40 -366 -34 -368 M -26 -356 C -14 -368 -12 -368 -18 -372" fill="none" stroke="#3E7C3A" strokeWidth={4} strokeLinecap="round" />
      </g>
    }
    headwear={
      <g>
        <path d="M -80 -580 C -82 -642 -24 -668 30 -664 C 88 -660 124 -626 120 -580 Z" {...inked("#3E7C3A")} />
        <path d="M 96 -586 C 140 -590 178 -578 192 -562 C 152 -558 120 -560 96 -566 Z" {...inked("#2E5E2A")} />
        <path d="M -78 -560 C -120 -540 -128 -500 -116 -470" fill="none" stroke={palette.ink} strokeWidth={30} strokeLinecap="round" />
        <path d="M -78 -560 C -120 -540 -128 -500 -116 -470" fill="none" stroke="#3A2418" strokeWidth={20} strokeLinecap="round" />
      </g>
    }
    {...rest}
  />
);

// ---------------------------------------------------------------- Deputy (county sheriff's office)
const DEPUTY_LOOK: PersonLook = { skin: "#E3B089", skinShade: "#CB9468", hair: "#6B4A32", hairStyle: "crop", top: "#C9A86A", sleeves: "long", trousers: "#5E4A32", build: 1.1 };
export const Star: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M 0 -22 L 6 -7 L 22 -7 L 9 3 L 14 19 L 0 9 L -14 19 L -9 3 L -22 -7 L -6 -7 Z" {...inked(colors.lamp, 3.5)} />
);
export const CampaignHat: React.FC = () => (
  <g>
    <path d="M -118 -598 C -60 -586 100 -586 158 -600 C 140 -574 -96 -572 -118 -598 Z" {...inked("#8A6A3A")} />
    <path d="M -60 -596 L -30 -676 L 14 -654 L 56 -678 L 90 -596 Z" {...inked("#8A6A3A")} />
    <path d="M -58 -604 L 88 -604" stroke="#5E4A32" strokeWidth={8} />
  </g>
);
export const Deputy: React.FC<Preset> = ({ seed = "deputy", ...rest }) => (
  <Person
    look={DEPUTY_LOOK}
    seed={seed}
    torso={
      <g>
        <Star x={-30} y={-360} s={1.1} />
        <rect x={-80} y={-236} width={176} height={22} rx={6} {...inked("#3A2E22", 3.5)} />
      </g>
    }
    headwear={<CampaignHat />}
    {...rest}
  />
);

// ---------------------------------------------------------------- Officer (city police)
const OFFICER_LOOK: PersonLook = { skin: "#A56B43", skinShade: "#8C5632", hair: "#1E1A18", hairStyle: "crop", top: "#2E3E66", sleeves: "short", trousers: "#232B44", build: 1.05 };
export const PoliceCap: React.FC = () => (
  <g>
    <path d="M -82 -594 C -86 -650 -30 -672 26 -668 C 92 -664 128 -636 126 -594 Z" {...inked("#232B44")} />
    <path d="M -82 -594 L 126 -594 L 126 -578 L -82 -578 Z" {...inked("#1A1F33", 4)} />
    <path d="M 96 -584 C 136 -588 166 -578 178 -566 C 146 -562 118 -566 96 -572 Z" {...inked("#111")} />
    <path d="M 22 -640 L 30 -624 L 22 -608 L 14 -624 Z" {...inked(colors.lamp, 3)} />
  </g>
);
export const Officer: React.FC<Preset> = ({ seed = "officer", ...rest }) => (
  <Person
    look={OFFICER_LOOK}
    seed={seed}
    torso={
      <g>
        <path d="M -40 -372 L -26 -380 L -12 -372 L -16 -350 L -36 -350 Z" {...inked(colors.lamp, 3.5)} />
        <rect x={-80} y={-236} width={176} height={22} rx={6} {...inked(palette.ink, 3.5)} />
      </g>
    }
    headwear={<PoliceCap />}
    {...rest}
  />
);

// ---------------------------------------------------------------- SPCA worker
const SPCA_LOOK: PersonLook = { skin: "#F0C7A0", skinShade: "#DCA97E", hair: "#C9A24A", hairStyle: "side", top: "#3E7C74", trousers: "#55627A" };
export const SpcaWorker: React.FC<Preset> = ({ seed = "spca", ...rest }) => (
  <Person
    look={SPCA_LOOK}
    seed={seed}
    torso={
      <g transform="translate(-26 -352)" fill={colors.paper} stroke={palette.ink} strokeWidth={3}>
        <ellipse cx={0} cy={6} rx={14} ry={11} />
        <circle cx={-13} cy={-10} r={5} />
        <circle cx={-3} cy={-16} r={5} />
        <circle cx={8} cy={-16} r={5} />
        <circle cx={16} cy={-8} r={5} />
      </g>
    }
    {...rest}
  />
);

/** A phone held in a hand (Person item slot): screen shows `screen` (rig space, 70x120 box at origin). */
export const HandPhone: React.FC<{ screen?: React.ReactNode; angle?: number; s?: number }> = ({ screen, angle = -10, s = 1 }) => (
  <g transform={`rotate(${angle}) scale(${s})`}>
    <rect x={-40} y={-140} width={80} height={140} rx={12} {...inked("#2E3138", 5)} />
    <rect x={-32} y={-130} width={64} height={110} rx={6} fill="#BFE3F2" />
    <g transform="translate(-32 -130)">{screen}</g>
  </g>
);
