// Act 3 speech bubbles: centres in final-frame 1920x1080 px; tails aim at the speaker's mouth through the shot's camera.
import type { BubbleMap } from "../../anim/Shot";
import { toScreen, viewAt, type CamKey } from "../../../../rigs/moves/camera";
import type { CastMember } from "../../cast/Person";
import { headOf, type Pt } from "./parts";
import { CAM_49A, CAM_49B, CAM_SHOP, GE, PO, SG, SP } from "./rows48_51";
import { CAM_55, G5, LETS, O5 } from "./rows52_55";
import { C6, CAM_56, P8, CAM_58 } from "./rows56_58";

type Who = { c: CastMember; x: number; y: number; s: number };
const mouth = (w: Who, f: 1 | -1): Pt => {
  const k = w.s * (w.c.height ?? 1);
  const h = headOf(w.c, w.x, w.y, w.s, f);
  return [h[0] + f * 48 * k, h[1] + 62 * k];
};
const to = (cam: CamKey[], w: Who, f: 1 | -1) => (n: number) => {
  const s = toScreen(viewAt(n, cam), mouth(w, f));
  return { x: s[0], y: s[1] };
};
const at = (x: number, y: number, t: (n: number) => { x: number; y: number }, maxW: number, hold?: number) => (n: number) => ({ x, y, to: t(n), maxW, hold });

export const BUBBLES: BubbleMap = {
  r045_sure: { x: 1705, y: 325, maxW: 470, to: { x: 1590, y: 700 }, hold: 6 },
  r048_peruggia: { x: 1330, y: 190, maxW: 640, hold: 4 }, // V.O., above the letter
  r049_geri: at(1330, 250, to(CAM_49A, GE, 1), 560),
  r049_poggi: at(900, 190, to(CAM_49B, PO, -1), 520),
  r050_peruggia: at(880, 200, to(CAM_SHOP, SP, -1), 480),
  r051_geri_a: at(1240, 260, to(CAM_SHOP, SG, 1), 480),
  r051_peruggia: at(600, 250, to(CAM_SHOP, SP, -1), 560),
  r051_geri_b: at(1330, 260, to(CAM_SHOP, SG, 1), 560),
  r054_geri: { x: 440, y: 170, maxW: 560, hold: 8 }, // V.O., clear of her
  r055_poggi: (n: number) => ({ x: 640, y: 190, to: to(CAM_55, O5, n < LETS - 12 ? 1 : -1)(n), maxW: 560 }),
  r055_geri: at(1200, 210, to(CAM_55, G5, 1), 520, 8),
  r056_clerk: at(1060, 170, to(CAM_56, C6, 1), 620, 4),
  r058_peruggia: at(930, 190, to(CAM_58, P8, 1), 300, 4),
};
