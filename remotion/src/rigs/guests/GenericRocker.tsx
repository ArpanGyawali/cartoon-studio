// GenericRocker: a made-up 1980s big-haired rock singer. NOT a caricature of any real person: stock
// teased hair, headband, star tee. Captions only, never a voice. Also used as a flat band silhouette
// (`mode="silhouette"`).
import React from "react";
import { colors, palette } from "../../theme";
import { inked } from "../RigFrame";
import { Person, type PersonLook, type PersonProps } from "./Person";

export const ROCKER_LOOK: PersonLook = {
  skin: "#EFC09A",
  skinShade: "#DBA47C",
  hair: "#C8622D",
  hairStyle: "big",
  top: "#7B4FA3",
  trousers: "#2F3138",
  shoes: "#E9EEF0",
};

const Headband: React.FC<{ color: string }> = ({ color }) => (
  <g>
    <path d="M -78 -588 Q 24 -622 124 -590" fill="none" stroke={palette.ink} strokeWidth={24} strokeLinecap="round" />
    <path d="M -78 -588 Q 24 -622 124 -590" fill="none" stroke={color} strokeWidth={15} strokeLinecap="round" />
  </g>
);

const StarTee: React.FC = () => (
  <g>
    <path d="M 14 -372 L 26 -340 L 60 -338 L 34 -316 L 43 -283 L 14 -302 L -15 -283 L -6 -316 L -32 -338 L 2 -340 Z" {...inked(colors.lamp, 3.5)} />
    <rect x={-80} y={-236} width={168} height={22} rx={6} {...inked(colors.lamp, 3.5)} />
  </g>
);

/** A generic electric guitar held by the neck. Origin = the hand on the neck; the body hangs along +y. */
export const Guitar: React.FC<{ angle?: number; color?: string; scale?: number }> = ({ angle = 0, color = colors.stamp, scale = 1 }) => (
  <g transform={`rotate(${angle}) scale(${scale})`}>
    <rect x={-9} y={-120} width={18} height={250} rx={4} {...inked("#7A4A32")} />
    <path d="M -22 -150 L 22 -150 L 14 -112 L -14 -112 Z" {...inked(palette.ink)} />
    <path d="M -54 120 C -84 150 -80 230 -40 250 C -10 262 16 262 44 250 C 84 230 84 150 56 120 C 40 104 24 132 0 132 C -24 132 -40 104 -54 120 Z" {...inked(color)} />
    <rect x={-22} y={170} width={44} height={14} rx={3} {...inked(colors.paper, 3)} />
    <rect x={-22} y={200} width={44} height={14} rx={3} {...inked(colors.paper, 3)} />
  </g>
);

export type GenericRockerProps = Omit<PersonProps, "look" | "torso" | "headwear"> & {
  hairColor?: string;
  topColor?: string;
  headband?: string | null;
};

export const GenericRocker: React.FC<GenericRockerProps> = ({ hairColor = ROCKER_LOOK.hair, topColor = ROCKER_LOOK.top, headband = colors.lamp, eyes = "open", mouth = "grin", brows = "up", seed = "rocker", ...rest }) => (
  <Person
    look={{ ...ROCKER_LOOK, hair: hairColor, top: topColor }}
    eyes={eyes}
    mouth={mouth}
    brows={brows}
    seed={seed}
    torso={<StarTee />}
    headwear={headband ? <Headband color={headband} /> : undefined}
    {...rest}
  />
);
