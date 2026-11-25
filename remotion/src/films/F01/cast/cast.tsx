// Film F01 cast: house-style caricatures in period costume (Paris 1911, Florence 1913-14).
// Real people keep one or two recognisable traits each (see STORYBOARD.md); nothing photoreal.
// Silhouettes are kept distinct by height, build and hat.
import React from "react";
import { MrSure } from "../../../rigs/MrSure";
import { Proof } from "../../../rigs/Proof";
import { Hat } from "./costume";
import type { CastMember } from "./Person";

const OLIVE = "#D7A276";
const OLIVE_SH = "#BD8658";
const PINK = "#EDBB98";
const PINK_SH = "#D79F7A";
const TAN = "#E3AE84";
const TAN_SH = "#C99266";

// ---- the hero: small (0.84), thin, waxed moustache, white smock (later his best suit) ----
export const PERUGGIA: CastMember = {
  look: { skin: OLIVE, skinShade: OLIVE_SH, hair: "short", hairColor: "#2A1C14", top: "#F3F0E8", bottom: "#4D4640", shoes: "#2B2420", kurta: true },
  outfit: "smock", shirt: "#E2DCCD", stache: "waxed", height: 0.84, lines: true,
};
export const PERUGGIA_SUIT: CastMember = {
  // his one good suit: cheap brown, a size too big (sleeves to the knuckles)
  look: { skin: OLIVE, skinShade: OLIVE_SH, hair: "short", hairColor: "#2A1C14", top: "#7A5638", bottom: "#6E4E34", shoes: "#2B2420" },
  outfit: "suit", shirt: "#F6F3EC", tie: "#B5443A", stache: "waxed", height: 0.84, hat: "bowler", hatColor: "#2E2B2A", sleeve: 0.97, lines: true,
};
/** In shirt sleeves (the smock is wrapped round the panel). */
export const PERUGGIA_SHIRT: CastMember = {
  look: { skin: OLIVE, skinShade: OLIVE_SH, hair: "short", hairColor: "#2A1C14", top: "#E9E2D0", bottom: "#4D4640", shoes: "#2B2420" },
  outfit: "waistcoat", trim: "#5E5247", stache: "waxed", height: 0.84, lines: true,
};
/** Generic Louvre workman in a white smock (the "hi-vis vest" gag). */
export const SMOCKMAN: CastMember = {
  look: { skin: TAN, skinShade: TAN_SH, hair: "short", hairColor: "#4A3426", top: "#F3F0E8", bottom: "#4D4640", shoes: "#2B2420", kurta: true },
  outfit: "smock", stache: "bushy", height: 0.95,
};
// ---- Louvre staff ----
export const PLUMBER: CastMember = {
  look: { skin: "#EDB48C", skinShade: "#D49870", hair: "bald", hairColor: "#8A7A6A", top: "#4F6F95", bottom: "#46658A", shoes: "#3A2A20" },
  outfit: "overalls", trim: "#5C7EA6", hat: "workCap", height: 1.06, belly: 0.6,
};
export const GUARD: CastMember = {
  look: { skin: PINK, skinShade: PINK_SH, hair: "short", hairColor: "#4A3A2E", top: "#2E3A55", bottom: "#2E3A55", shoes: "#1B1B1E" },
  outfit: "uniform", trim: "#B83A3A", stache: "bushy", hat: "kepi", height: 1.04,
};
export const GUARD_PALE: CastMember = { ...GUARD, look: { ...GUARD.look, skin: "#E4E2C8", skinShade: "#CFCDB0" } };
export const CHIEF: CastMember = {
  look: { skin: TAN, skinShade: TAN_SH, hair: "bald", hairColor: "#B8B0A6", top: "#EFE8D8", bottom: "#5E5247", shoes: "#2B2420" },
  outfit: "waistcoat", trim: "#7A5A3A", tie: "#2E3A55", stache: "walrus", stacheColor: "#C9C2B8", height: 1.0, belly: 0.4,
};
export const BEROUD: CastMember = {
  look: { skin: PINK, skinShade: PINK_SH, hair: "messy", hairColor: "#F0EDE6", top: "#7B5B47", bottom: "#4E4440", shoes: "#2B2420" },
  outfit: "suit", shirt: "#F4F1EA", tie: "#2C3E66", beard: "full", stacheColor: "#F0EDE6", hat: "beret", hatColor: "#3B3550",
};
export const CURATOR: CastMember = {
  look: { skin: PINK, skinShade: PINK_SH, hair: "bald", hairColor: "#6A5A50", top: "#2A2A30", bottom: "#3A3A40", shoes: "#1B1B1E", glasses: true },
  outfit: "frock", tie: "#3A3A40", beard: "pointed", stacheColor: "#6A5A50", height: 1.02,
};
export const OFFICIAL: CastMember = {
  look: { skin: "#E9A98C", skinShade: "#D08C70", hair: "short", hairColor: "#5A463A", top: "#2A2A30", bottom: "#3A3A40", shoes: "#1B1B1E" },
  outfit: "frock", tie: "#F4F1EA", stache: "waxed", stacheColor: "#5A463A", hat: "topHat", belly: 0.7, height: 1.05,
};
export const CLERK_PARIS: CastMember = {
  look: { skin: PINK, skinShade: PINK_SH, hair: "short", hairColor: "#C27A3C", top: "#5A5E6A", bottom: "#3A3A40", shoes: "#1B1B1E" },
  outfit: "suit", tie: "#2E3A55", height: 0.95,
};
export const COWORKER_A: CastMember = {
  look: { skin: PINK, skinShade: PINK_SH, hair: "short", hairColor: "#C27A3C", top: "#E9E2D2", bottom: "#7A8DA6", shoes: "#3A2A20" },
  outfit: "overalls", trim: "#7A8DA6", hat: "flatCap", hatColor: "#5E5A52", stache: "droop", stacheColor: "#C27A3C", height: 1.12,
};
export const COWORKER_B: CastMember = {
  look: { skin: TAN, skinShade: TAN_SH, hair: "short", hairColor: "#2B211C", top: "#D9CBB0", bottom: "#6C6050", shoes: "#3A2A20" },
  outfit: "apron", trim: "#F1ECE0", hat: "beret", hatColor: "#5A4E70", stache: "bushy", height: 1.1, belly: 0.5,
};
export const SUPERVISOR: CastMember = {
  look: { skin: PINK, skinShade: PINK_SH, hair: "short", hairColor: "#6A5A50", top: "#4B4A52", bottom: "#3A3A40", shoes: "#1B1B1E", glasses: true },
  outfit: "suit", tie: "#7B2D35", hat: "bowler", stache: "neat",
};
export const PHOTOGRAPHER: CastMember = {
  look: { skin: TAN, skinShade: TAN_SH, hair: "short", hairColor: "#3A2A22", top: "#EFE8D8", bottom: "#5E5247", shoes: "#2B2420" },
  outfit: "waistcoat", trim: "#3F5A4A", hat: "flatCap", hatColor: "#3F4A40", stache: "neat",
};
export const CLEANER: CastMember = {
  look: { skin: PINK, skinShade: PINK_SH, hair: "bun", hairColor: "#6A5A50", top: "#6D7C8C", bottom: "#6D7C8C", shoes: "#2B2420" },
  outfit: "dress", trim: "#F4F1EA", hat: "headscarf",
};
export const WORKMAN: CastMember = {
  look: { skin: TAN, skinShade: TAN_SH, hair: "short", hairColor: "#3A2A22", top: "#EFE8D8", bottom: "#6C6050", shoes: "#2B2420" },
  outfit: "apron", trim: "#C9B79A", hat: "flatCap", stache: "bushy",
};
// ---- the hunt ----
export const NEWSBOY: CastMember = {
  look: { skin: TAN, skinShade: TAN_SH, hair: "messy", hairColor: "#8A4E2A", top: "#9C6B4A", bottom: "#5E5247", shoes: "#3A2A20" },
  outfit: "waistcoat", trim: "#6B4E3A", hat: "flatCap", hatColor: "#6E6152", height: 0.82,
};
export const GENT: CastMember = {
  look: { skin: PINK, skinShade: PINK_SH, hair: "bald", hairColor: "#9A8A80", top: "#4A4458", bottom: "#3A3A40", shoes: "#1B1B1E", glasses: true },
  outfit: "frock", tie: "#7B2D35", hat: "topHat", beard: "mutton", stacheColor: "#9A8A80", belly: 0.5,
};
export const BERTILLON: CastMember = {
  look: { skin: PINK, skinShade: PINK_SH, hair: "bald", hairColor: "#9C9690", top: "#2E2D33", bottom: "#3A3A40", shoes: "#1B1B1E" },
  outfit: "frock", tie: "#2E2D33", beard: "goatee", stache: "neat", stacheColor: "#A8A39C", height: 0.98,
};
export const DETECTIVE: CastMember = {
  look: { skin: TAN, skinShade: TAN_SH, hair: "short", hairColor: "#2B211C", top: "#5C5446", bottom: "#4A443A", shoes: "#1B1B1E" },
  outfit: "suit", tie: "#2B2A30", hat: "bowler", stache: "bushy", height: 1.08,
};
export const DETECTIVE_B: CastMember = {
  look: { skin: PINK, skinShade: PINK_SH, hair: "short", hairColor: "#7A4A2A", top: "#4E5560", bottom: "#3E4450", shoes: "#1B1B1E" },
  outfit: "suit", tie: "#7B2D35", hat: "bowler", hatColor: "#4A3A30", stache: "walrus", stacheColor: "#7A4A2A", height: 1.12, belly: 0.5,
};
export const POLICE: CastMember = {
  look: { skin: PINK, skinShade: PINK_SH, hair: "short", hairColor: "#4A3A2E", top: "#26304A", bottom: "#26304A", shoes: "#1B1B1E" },
  outfit: "uniform", trim: "#B83A3A", hat: "kepi", hatColor: "#26304A", stache: "bushy", height: 1.06,
};
export const MAGISTRATE: CastMember = {
  look: { skin: PINK, skinShade: PINK_SH, hair: "bald", hairColor: "#5A4A40", top: "#2A2A30", bottom: "#3A3A40", shoes: "#1B1B1E", glasses: true },
  outfit: "frock", tie: "#F4F1EA", beard: "full", stacheColor: "#5A4A40", belly: 0.3,
};
/** Picasso, 1911 (aged 30): stocky adult, heavy dark lock across the forehead, intense dark eyes, striped shirt. */
export const PICASSO: CastMember = {
  look: { skin: "#D5A07A", skinShade: "#BC855E", hair: "short", hairColor: "#18130F", top: "#F4F1EA", bottom: "#3B3A42", shoes: "#1B1B1E" },
  outfit: "stripes", trim: "#2C3E66", fringe: "lock", height: 1.0, belly: 0.35, sleeve: 0.6, lines: true,
};
/** Apollinaire: big round (pear) head, heavy build. */
export const APOLLINAIRE: CastMember = {
  look: { skin: "#EBC0A0", skinShade: "#D3A282", hair: "short", hairColor: "#4A3426", top: "#5A5148", bottom: "#4A443A", shoes: "#1B1B1E" },
  outfit: "suit", tie: "#2C3E66", headScale: 1.24, belly: 0.9, height: 1.05, lines: true,
};
/** Kafka: thin, dark hair, big ears, bowler. */
export const KAFKA: CastMember = {
  look: { skin: "#E7C2A4", skinShade: "#CFA586", hair: "short", hairColor: "#141210", top: "#2E2D33", bottom: "#2E2D33", shoes: "#1B1B1E" },
  outfit: "suit", tie: "#141210", hat: "bowler", hatColor: "#1E1D22", height: 1.06, ears: 1.6,
};
export const LADY: CastMember = {
  look: { skin: PINK, skinShade: PINK_SH, hair: "bun", hairColor: "#7A4A2A", top: "#8A6F9A", bottom: "#8A6F9A", shoes: "#2B2420" },
  outfit: "dress", trim: "#F4F1EA", hat: "ladyHat", hatColor: "#5E6B8A", height: 0.95,
};
/** J.P. Morgan: heavy, big white moustache, top hat. */
export const MORGAN: CastMember = {
  look: { skin: "#ECB096", skinShade: "#D4937A", hair: "bald", hairColor: "#E8E4DC", top: "#26252B", bottom: "#33323A", shoes: "#1B1B1E" },
  outfit: "frock", tie: "#E8E4DC", stache: "walrus", stacheColor: "#F4F1EA", hat: "topHat", belly: 1, height: 1.06,
};
export const SPY: CastMember = {
  look: { skin: PINK, skinShade: PINK_SH, hair: "short", hairColor: "#D9C27A", top: "#4A5A48", bottom: "#3E4A3C", shoes: "#1B1B1E", glasses: true },
  outfit: "uniform", trim: "#8A2A2A", stache: "waxed", stacheColor: "#D9C27A",
};
// ---- Florence and London ----
/** Geri: neat, sly dealer. Cream suit, slicked hair, pencil moustache (half-lidded eyes set per frame). */
export const GERI: CastMember = {
  look: { skin: "#DDA882", skinShade: "#C48D66", hair: "short", hairColor: "#141010", top: "#E6DCC4", bottom: "#DCD0B4", shoes: "#5A3A26" },
  outfit: "suit", shirt: "#F8F5EE", tie: "#2F5A46", stache: "pencil", fringe: "slick", lines: true,
};
/** Poggi: tall and polite, round spectacles, clean-shaven, dark academic frock coat, a slight stoop (lean per frame). */
export const POGGI: CastMember = {
  look: { skin: "#E6B894", skinShade: "#CD9B76", hair: "short", hairColor: "#6A5A4E", top: "#2C3240", bottom: "#3A3E48", shoes: "#1B1B1E", glasses: true },
  outfit: "frock", tie: "#F4F1EA", height: 1.16, lines: true,
};
export const DUVEEN: CastMember = {
  look: { skin: PINK, skinShade: PINK_SH, hair: "short", hairColor: "#3A2A22", top: "#2A2A30", bottom: "#5A5A60", shoes: "#1B1B1E" },
  outfit: "frock", tie: "#C9A54A", stache: "neat", hat: "topHat", height: 1.1,
};
export const HOTEL_CLERK: CastMember = {
  look: { skin: "#DDA882", skinShade: "#C48D66", hair: "short", hairColor: "#1F1814", top: "#EFE8D8", bottom: "#3A3A40", shoes: "#1B1B1E" },
  outfit: "waistcoat", trim: "#7B2D35", tie: "#1B1B1E", fringe: "parted", stache: "neat",
};
export const JUDGE: CastMember = {
  look: { skin: PINK, skinShade: PINK_SH, hair: "bald", hairColor: "#C9C2B8", top: "#1F1E24", bottom: "#1F1E24", shoes: "#1B1B1E", glasses: true },
  outfit: "robe", beard: "full", stacheColor: "#C9C2B8", hat: "tocco",
};
export const PROSECUTOR: CastMember = {
  look: { skin: TAN, skinShade: TAN_SH, hair: "short", hairColor: "#1F1814", top: "#1F1E24", bottom: "#1F1E24", shoes: "#1B1B1E" },
  outfit: "robe", stache: "bushy", height: 1.08,
};
export const LAWYER: CastMember = {
  look: { skin: PINK, skinShade: PINK_SH, hair: "messy", hairColor: "#7A6A5A", top: "#1F1E24", bottom: "#1F1E24", shoes: "#1B1B1E", glasses: true },
  outfit: "robe", stache: "bushy", stacheColor: "#7A6A5A", belly: 0.4,
};
/** Florence police, 1913, in plain clothes: bowler and dark overcoat. */
export const ITALIAN_POLICE: CastMember = {
  look: { skin: TAN, skinShade: TAN_SH, hair: "short", hairColor: "#1F1814", top: "#23406A", bottom: "#1E2C48", shoes: "#1B1B1E" },
  outfit: "uniform", trim: "#D9DDE2", hat: "kepi", hatColor: "#23406A", stache: "bushy", height: 1.08,
};
export const ITALIAN_POLICE_B: CastMember = {
  look: { skin: PINK, skinShade: PINK_SH, hair: "short", hairColor: "#5A4636", top: "#23406A", bottom: "#1E2C48", shoes: "#1B1B1E" },
  outfit: "uniform", trim: "#D9DDE2", hat: "kepi", hatColor: "#23406A", stache: "walrus", stacheColor: "#5A4636", height: 1.12,
};
export const BUTLER: CastMember = {
  look: { skin: PINK, skinShade: PINK_SH, hair: "bald", hairColor: "#B8B0A6", top: "#1F1E24", bottom: "#1F1E24", shoes: "#1B1B1E" },
  outfit: "frock", tie: "#F4F1EA", beard: "mutton", stacheColor: "#B8B0A6", height: 1.1,
};
export const DINER: CastMember = {
  look: { skin: PINK, skinShade: PINK_SH, hair: "bald", hairColor: "#6A5A50", top: "#26252B", bottom: "#33323A", shoes: "#1B1B1E" },
  outfit: "frock", tie: "#F4F1EA", stache: "walrus", stacheColor: "#6A5A50", belly: 0.6,
};
export const SINGER: CastMember = {
  look: { skin: PINK, skinShade: PINK_SH, hair: "bun", hairColor: "#3A2A22", top: "#C44A5A", bottom: "#C44A5A", shoes: "#1B1B1E" },
  outfit: "dress", trim: "#F4D27A", height: 0.98,
};

// ---- channel cast (existing rigs, wrapped, never edited) ----
/** Mr. Sure hosted inside an SVG scene, optionally in a 1911 straw boater. Ground point at x, y. */
export const SureAt: React.FC<{ x: number; y: number; s: number; boater?: boolean } & Omit<React.ComponentProps<typeof MrSure>, "x" | "y" | "scale">> = ({ x, y, s, boater, facing = 1, ...rest }) => (
  <g>
    <svg x={x - 320 * s} y={y - 820 * s} width={640 * s} height={850 * s} overflow="visible">
      <MrSure x={0} y={0} scale={s} breathe={false} facing={facing} {...rest} />
    </svg>
    {boater ? (
      <g transform={`translate(${x + facing * 6 * s} ${y - 560 * s}) scale(${s * 1.02 * facing} ${s * 1.02})`}>
        <Hat kind="boater" />
      </g>
    ) : null}
  </g>
);

/** Proof hosted inside an SVG scene. Ground point at x, y. */
export const ProofAt: React.FC<{ x: number; y: number; s: number } & Omit<React.ComponentProps<typeof Proof>, "x" | "y" | "scale">> = ({ x, y, s, ...rest }) => (
  <svg x={x - 320 * s} y={y - 520 * s} width={640 * s} height={550 * s} overflow="visible">
    <Proof x={0} y={0} scale={s} breathe={false} rim={false} {...rest} />
  </svg>
);
