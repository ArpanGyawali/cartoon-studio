// Speech-bubble positions (final-frame px: the bubble's centre, `to` = the mouth) for the cold open's character lines.
import type { BubbleMap } from "../../anim/Shot";

export const BUBBLES: BubbleMap = {
  r004_plumber: { x: 1420, y: 200, to: { x: 900, y: 590 }, maxW: 560 },
  r004_peruggia: { x: 1520, y: 290, to: { x: 880, y: 640 } },
  r005_plumber: { x: 540, y: 190, to: { x: 1130, y: 380 }, hold: 8 }, // gone as the door opens
  r008_guard: { x: 1600, y: 230, to: { x: 1190, y: 520 }, maxW: 530, hold: 4 },
};
