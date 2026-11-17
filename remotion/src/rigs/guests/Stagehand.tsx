// Stagehand: the deadpan crew member (Case #002's scene-stealer). A Person in a charcoal tee with a
// headset, a jeweller's loupe that magnifies one eye hugely, and tweezers or a torch in hand.
// Generic: not a likeness of anyone. Never voiced. Expression lives in the loupe eye and the flat mouth.
import React from "react";
import { colors, palette } from "../../theme";
import { type Pt } from "../../lib/geometry";
import { inked } from "../RigFrame";
import { Candy, type CandyColor } from "../../props/Candy";
import { Person, type PersonLook, type PersonProps } from "./Person";

export const STAGEHAND_LOOK: PersonLook = {
  skin: "#D9A074",
  skinShade: "#C1875A",
  hair: "#2B211C",
  hairStyle: "crop",
  top: "#3A3D45",
  trousers: "#55627A",
};

/** Tweezers held in a fist, pointing up (rotate with `angle`). Optionally pinching one candy. Origin = hand. */
export const Tweezers: React.FC<{ angle?: number; holding?: CandyColor; len?: number; candyR?: number }> = ({ angle = 0, holding, len = 120, candyR = 22 }) => (
  <g transform={`rotate(${angle})`}>
    <path d={`M -9 14 L -3 ${-len} M 9 14 L 3 ${-len}`} fill="none" stroke={palette.ink} strokeWidth={10} strokeLinecap="round" />
    <path d={`M -9 14 L -3 ${-len} M 9 14 L 3 ${-len}`} fill="none" stroke="#C9CED3" strokeWidth={4.5} strokeLinecap="round" />
    {holding ? <Candy x={0} y={-len - candyR * 0.7} r={candyR} color={holding} rotate={-12} /> : null}
  </g>
);

/** A hand torch pointing up (rotate with `angle`), with an optional flat beam. Origin = hand. */
export const Torch: React.FC<{ angle?: number; beam?: number; beamWidth?: number }> = ({ angle = 0, beam = 0, beamWidth = 150 }) => (
  <g transform={`rotate(${angle})`}>
    {beam > 0 ? <path d={`M -20 -92 L ${-beamWidth / 2} ${-92 - beam} L ${beamWidth / 2} ${-92 - beam} L 20 -92 Z`} fill="#FFF3C4" opacity={0.6} /> : null}
    <rect x={-13} y={-60} width={26} height={96} rx={8} {...inked("#55627A")} />
    <path d="M -15 -58 L -24 -92 L 24 -92 L 15 -58 Z" {...inked("#8C949A")} />
    <ellipse cx={0} cy={-92} rx={24} ry={7} {...inked(palette.lampPale, 3.5)} />
  </g>
);

const Headset: React.FC = () => (
  <g>
    <path d="M -84 -548 C -92 -640 -16 -668 34 -660" fill="none" stroke={palette.ink} strokeWidth={17} strokeLinecap="round" />
    <path d="M -84 -548 C -92 -640 -16 -668 34 -660" fill="none" stroke="#6A7078" strokeWidth={9} strokeLinecap="round" />
    <path d="M -70 -492 C -44 -436 6 -430 36 -442" fill="none" stroke={palette.ink} strokeWidth={7} strokeLinecap="round" />
    <ellipse cx={-80} cy={-516} rx={30} ry={38} {...inked("#3A3F47")} />
    <ellipse cx={-80} cy={-516} rx={15} ry={21} fill="#6A7078" />
    <circle cx={40} cy={-444} r={12} {...inked("#3A3F47")} />
  </g>
);

const Loupe: React.FC<{ look: Pt; lid: number; skin: string }> = ({ look, lid, skin }) => {
  const cx = 98;
  const cy = -532;
  const R = 46;
  const cut = cy - 32 + 64 * lid;
  return (
    <g>
      {/* strap up to the headband */}
      <path d={`M ${cx - 10} ${cy - R} C 70 -630 50 -650 30 -656`} fill="none" stroke={palette.ink} strokeWidth={8} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={R + 8} {...inked("#8C949A")} />
      <circle cx={cx} cy={cy} r={R - 3} fill={skin} stroke={palette.ink} strokeWidth={4} />
      {/* the magnified eye */}
      <ellipse cx={cx} cy={cy + 2} rx={33} ry={32} fill={colors.paper} stroke={palette.ink} strokeWidth={4} />
      <circle cx={cx + look.x * 13} cy={cy + 2 + look.y * 12 + lid * 6} r={15} fill={palette.ink} />
      <circle cx={cx + look.x * 13 + 5} cy={cy - 4 + look.y * 12 + lid * 6} r={4.5} fill={colors.paper} />
      {lid > 0.02 ? <path d={`M ${cx - 36} ${cut} L ${cx + 36} ${cut} L ${cx + 36} ${cy - 38} L ${cx - 36} ${cy - 38} Z`} fill={skin} /> : null}
      {lid > 0.02 ? <path d={`M ${cx - 34} ${cut} L ${cx + 34} ${cut}`} stroke={palette.ink} strokeWidth={6} strokeLinecap="round" /> : null}
      <circle cx={cx} cy={cy} r={R - 3} fill="none" stroke={palette.ink} strokeWidth={4} />
      <path d={`M ${cx - 30} ${cy - 22} Q ${cx - 16} ${cy - 38} ${cx + 4} ${cy - 38}`} fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.9} />
    </g>
  );
};

/** The crew pass on a lanyard (no text: the rig can be mirrored). */
const Pass: React.FC = () => (
  <g>
    <path d="M -22 -420 L 24 -330 L 60 -422" fill="none" stroke={colors.stamp} strokeWidth={6} strokeLinejoin="round" />
    <rect x={2} y={-338} width={46} height={58} rx={5} {...inked(colors.paper, 3.5)} />
    <rect x={8} y={-330} width={34} height={14} fill={colors.lamp} />
    <path d="M 10 -304 L 40 -304 M 10 -292 L 32 -292" stroke={palette.ink} strokeWidth={3} strokeLinecap="round" />
  </g>
);

export type StagehandProps = Omit<PersonProps, "look" | "torso" | "headwear" | "faceItem"> & {
  /** The loupe over his leading eye (on by default). */
  loupe?: boolean;
  /** Where the magnified eye looks, each axis -1..1. */
  loupeLook?: Pt;
  /** Lid on the magnified eye, 0 (wide) .. 0.6 (deadpan). */
  loupeLid?: number;
};

export const Stagehand: React.FC<StagehandProps> = ({ loupe = true, loupeLook = { x: 0.6, y: 0 }, loupeLid = 0.38, eyes = "half", mouth = "flat", brows = "flat", seed = "stagehand", ...rest }) => (
  <Person
    look={STAGEHAND_LOOK}
    eyes={eyes}
    mouth={mouth}
    brows={brows}
    seed={seed}
    torso={<Pass />}
    headwear={<Headset />}
    faceItem={loupe ? <Loupe look={loupeLook} lid={loupeLid} skin={STAGEHAND_LOOK.skin} /> : undefined}
    {...rest}
  />
);
