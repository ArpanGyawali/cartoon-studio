// Act 4 speech-bubble positions (final-frame 1920x1080 px: centre + the mouth it points at). Narrator lines keep the pill.
import { A } from "../../anim/clock";
import type { BubbleMap } from "../../anim/Shot";

const P = { x: 700, y: 655 }; // Peruggia's mouth in the cage single
const KING = A("64", { line: "r064_prosecutor", word: "King" }) - 6;
const FOUR = A("64", { line: "r064_prosecutor", word: "Four" }) - 6;
const WEEP = A("66", { line: "r066_lawyer", word: "found" }) - 2;
export const BUBBLES: BubbleMap = {
  r057b_official: { x: 520, y: 190, maxW: 600 }, // V.O., over the statement
  r063_judge: { x: 420, y: 230, to: { x: 800, y: 630 }, maxW: 520 },
  r063_peruggia: { x: 1400, y: 195, to: P, maxW: 620 },
  r064_prosecutor: (f) => (f < KING ? { x: 580, y: 320, to: { x: 1130, y: 620 }, maxW: 560 } : f < FOUR + 6 ? { x: 580, y: 180, to: { x: 1125, y: 610 }, maxW: 560 } : { x: 1010, y: 165, to: { x: 1390, y: 535 }, maxW: 600 }),
  r064b_judge: { x: 420, y: 230, to: { x: 800, y: 630 }, maxW: 520 },
  r064b_peruggia_a: { x: 1400, y: 195, to: P, maxW: 620 },
  r064b_peruggia_b: { x: 1400, y: 195, to: P, maxW: 620, hold: 2 },
  r065_prosecutor: { x: 430, y: 300, to: { x: 1080, y: 625 }, maxW: 560 },
  r065_peruggia_a: { x: 1400, y: 300, to: P, maxW: 620 },
  r065_peruggia_b: { x: 1400, y: 300, to: P, maxW: 620, hold: 2 },
  r066_lawyer: (f) => (f < WEEP + 3 ? { x: 500, y: 290, to: { x: 1150, y: 690 }, maxW: 600 } : { x: 840, y: 190, to: { x: 1370, y: 590 }, maxW: 560 }),
};
