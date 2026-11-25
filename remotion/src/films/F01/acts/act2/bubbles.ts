// Speech-bubble positions (final-frame px) for Act 2's character lines.
import type { BubbleMap } from "../../roughcut/Bubbles";
import { wordFrame } from "../../roughcut/anchors";

const INSANE = wordFrame("r028_newsboy", "insane");
const ABD = wordFrame("r028_newsboy", "abduction");
export const BUBBLES: BubbleMap = {
  // two-shot -> the gentleman's close-up (the boy shouts from off left) -> back to the boy
  r028_newsboy: (f) =>
    f < INSANE - 5 ? { x: 1380, y: 330, to: { x: 900, y: 480 }, maxW: 560 }
      : f < ABD - 5 ? { x: 360, y: 260, to: { x: -200, y: 420 }, maxW: 480 }
        : { x: 1000, y: 180, to: { x: 700, y: 380 }, maxW: 520, hold: 10 },
  r032_sure: { x: 1600, y: 300, to: { x: 1330, y: 560 }, maxW: 440 },
  r037_magistrate: { x: 890, y: 180, to: { x: 1390, y: 600 }, maxW: 520, hold: 2 },
  r037_picasso: { x: 1640, y: 190, to: { x: 1330, y: 560 }, maxW: 380, hold: 4 },
  r039_singers: { x: 960, y: 165, to: { x: 960, y: 330 }, maxW: 760, hold: 8 },
  r041_detective: { x: 440, y: 180, to: { x: 720, y: 520 }, maxW: 440 },
  r041_peruggia: { x: 430, y: 230, to: { x: 1060, y: 560 }, maxW: 520 },
  r043_peruggia: { x: 930, y: 190, tail: "none", maxW: 420 },
};
