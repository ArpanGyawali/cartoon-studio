// Case #003 storyboard: one key frame per scene of script-v2.1.md (11 scenes), taken from the reel
// itself (the same components, captions and cards), so what the creator approves is what animates.
// render-case003.sh storyboard renders Case003 at each SB_SCENES[N].frame (global frame).
import { B, M } from "./reel/timing";

export const SB_SCENES: { id: string; scene: number; beat: string; frame: number; title: string }[] = [
  { id: "01", scene: 1, beat: "b01", frame: M.b01 + B.b01.peek + 8, title: "HOOK: WANTED poster, the convoy rolls in and stops, she peeks out" },
  { id: "02", scene: 2, beat: "b02", frame: M.b02 + B.b02.flap + 4, title: "Mr. Sure lunges; she sidesteps; he hugs the pole; the poster flaps onto his face" },
  { id: "03", scene: 3, beat: "b03b", frame: M.b03b + B.b03b.flip + 6, title: "The yard 'goat' -> the sanctuary checks the photo: GOAT? flips to SHEEP!" },
  { id: "04", scene: 4, beat: "b04", frame: M.b04 + B.b04.cloud + 16, title: "THE INTERRUPTION: Mr. Sure on the fence, SHE'LL COME HOME" },
  { id: "05", scene: 5, beat: "b05a", frame: M.b05a + B.b05a.fail + 6, title: "The fails: food -> a sheep-shaped dust cloud (FOOD: FAILED), decoys, the deputy" },
  { id: "06", scene: 6, beat: "b06b", frame: M.b06b + B.b06b.reported + 6, title: "The event card; seen by the chicken shop (REPORTED); the drone chases her back" },
  { id: "07", scene: 7, beat: "b07b", frame: M.b07b + B.b07b.cat + 8, title: "NEED A ROPER! The teen roper, back-lit; the horse's nameplate swings: CAT" },
  { id: "08", scene: 8, beat: "b08a", frame: M.b08a + B.b08a.miss[0] + 4, title: "The chase: hairpin turns, MISS! MISS!, HOURS LATER, the rope lands" },
  { id: "09", scene: 9, beat: "b09", frame: M.b09 + 12, title: "PUNCHLINE (silent 30 frames): she sits calmly, the search party flat, Proof on the saddle" },
  { id: "10", scene: 10, beat: "b10", frame: M.b10 + B.b10.tag + 12, title: "The princess palace: cushion, fairy lights, tiny crown, name tag (icon only)" },
  { id: "11", scene: 11, beat: "b11", frame: M.b11 + B.b11.settle + 8, title: "Office: the photo, the verdict, the lasso pins him; SURE 0 - PROOF 3; CASE #003" },
];
