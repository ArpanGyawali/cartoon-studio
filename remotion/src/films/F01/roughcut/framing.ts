// F01 rough cut: the picture for every script row. One or more shots per row; each shot shows one storyboard
// still (SBnn, rendered live from sb/act*.tsx) or a rough-cut card, with a simple camera move from `a` to `b`
// (focus x, y in the 1920x1080 still, zoom; 1 = the whole still). A shot runs from its anchor to the next shot
// (or the row's end). Cuts happen on the anchors, which come from timing.ts / words.json (anchors.ts).
// Simple moves only: slow push-ins, pans across wides, cuts, the odd punch-in on a punchline.
import type { Anchor } from "./anchors";

export type View = [number, number, number];
export type Shot = { sb: string; at?: Anchor; a: View; b?: View; card?: string }; // card: a period name card over the shot (rough-cut prop)

const W: View = [960, 540, 1];
const L = (line: string, off = -0.15): Anchor => ({ line, off });
const Wd = (line: string, word: number | string, off = -0.05, n = 0): Anchor => ({ line, word, off, n });
const E = (line: string, off = 0): Anchor => ({ line, end: true, off });

export const FRAMING: Record<string, Shot[]> = {
  // ---------------- COLD OPEN ----------------
  "1": [{ sb: "SB01", a: [1190, 454, 2.2], b: [900, 520, 1.12] }], // close on the screw, pull back to the stairwell
  "2": [{ sb: "SB01", a: [1190, 454, 1.8], b: [1190, 454, 2.1] }], // the handle comes off; his face in the brass
  "3": [{ sb: "SB02", a: W, b: [900, 560, 1.1] }],
  "4": [
    { sb: "SB02", at: L("r004_plumber", -0.3), a: [520, 430, 1.6], b: [540, 430, 1.7] },
    { sb: "SB02", at: L("r004_peruggia"), a: [990, 440, 1.65], b: [990, 440, 1.75] },
  ],
  "5": [{ sb: "SB03", a: [1250, 500, 1], b: [1250, 500, 1.12] }],
  "6": [{ sb: "SB03", a: [780, 760, 1.9], b: [780, 760, 2.05] }], // punch-in: her eyes peek out of the smock
  "7": [
    { sb: "SB03", a: [1100, 540, 1], b: [1150, 540, 1.08] }, // freeze on the doorway
    { sb: "SB03", at: L("r007_narrator_b"), a: [1600, 360, 1.9], b: [1600, 360, 2.0] }, // "The plumber held the door."
  ],
  "8": [
    { sb: "SB04", a: [1250, 460, 1.5], b: [1260, 460, 1.55] }, // "Photographers."
    { sb: "SB04", at: L("r008_narrator"), a: [960, 540, 1], b: [800, 420, 1.3] }, // slow push to the hooks
  ],
  "9": [{ sb: "TITLE", a: W, b: [960, 520, 1.1] }],
  // ---------------- ACT 1 ----------------
  "10": [
    { sb: "SB06", a: W, b: [800, 480, 1.12] },
    { sb: "SB06", at: L("r010_narrator_b", -0.3), a: [660, 330, 1.7], b: [660, 330, 1.85] }, // "the worst idea in Paris"
    { sb: "SB06", at: L("r010_coworker"), a: [1400, 480, 1.6], b: [1400, 480, 1.7] },
    { sb: "SB06", at: E("r010_coworker", 0.15), a: [660, 300, 1.9], b: [660, 300, 2.05] }, // the wine fizzes
  ],
  "11": [{ sb: "SB07", a: [900, 540, 1.05], b: [640, 600, 1.7] }], // push onto his red ears; hold
  "12": [{ sb: "SB08", a: [620, 540, 1.3], b: [1300, 480, 1.3] }], // pan from him to his reflection
  "13": [
    { sb: "SB09", a: [485, 278, 2.0], b: [485, 278, 2.1] }, // CLOSED MONDAYS
    { sb: "SB09", at: Wd("r013_narrator", "inside"), a: [1424, 278, 2.0], b: [1424, 278, 2.1] }, // identical smocks
    { sb: "SB09", at: Wd("r013_narrator", "fewer"), a: [485, 807, 2.0], b: [485, 807, 2.2] }, // endless corridor
    { sb: "SB09", at: Wd("r013_narrator", "paintings"), a: W, b: [960, 540, 1.05] }, // the whole grid
    { sb: "SB09", at: Wd("r013_narrator", "photographers"), a: [1424, 807, 2.0], b: [1424, 807, 2.1] },
  ],
  "14": [
    { sb: "SB10", a: W, b: [1100, 480, 1.1] },
    { sb: "SB10", at: L("r014_official"), a: [700, 420, 1.4], b: [700, 420, 1.6] }, // push in on his smug face
    { sb: "SB10", at: Wd("r014_official", "towers"), a: [1100, 420, 1.15], b: [1150, 420, 1.2] }, // the towers behind him
    { sb: "SB10", at: L("r014_narrator_b", -0.3), a: [640, 330, 2.1], b: [640, 330, 2.2] }, // "Yeah... about that."
  ],
  "15": [
    { sb: "SB11", a: W, b: [960, 540, 1.05] },
    { sb: "SB11", at: Wd("r015_narrator", "either"), a: [490, 560, 1.8], b: [490, 560, 1.9] },
    { sb: "SB11", at: Wd("r015_narrator", "or,"), a: [1416, 560, 1.8], b: [1416, 560, 1.9] },
  ],
  "16": [{ sb: "SB12", a: W, b: [1250, 520, 1.25] }],
  "17": [{ sb: "SB12", a: [770, 470, 1.8], b: [770, 470, 2.3] }], // she glances at the man stepping in
  "18": [{ sb: "SB13", a: W, b: [930, 600, 1.35] }],
  "19": [{ sb: "SB14", a: [960, 540, 1], b: [1200, 560, 1.22] }],
  "20": [
    { sb: "SB01", a: [1150, 600, 1.4], b: [1190, 560, 1.6] }, // the door. Locked. Squeak, squeak...
    { sb: "SB03", at: L("r020_narrator_b", -0.45), a: [1600, 340, 2.1], b: [1600, 340, 2.1] }, // flash: that smile
  ],
  "21": [
    { sb: "SB15", a: [600, 560, 1.4], b: [1250, 520, 1.4] }, // through the gate, to the witness
    { sb: "SB15", at: L("r021_narrator_b"), a: [1050, 810, 2.0], b: [1050, 810, 2.15] }, // "The door handle."
  ],
  "22": [{ sb: "SB15", a: [600, 600, 1.6], b: [760, 600, 1.5] }], // a man with a flat bundle walks; nobody looks
  "23": [{ sb: "SB16", a: [900, 540, 1.05], b: [1300, 600, 1.35] }],
  "24": [{ sb: "SB17", a: W, b: [1000, 560, 1.15] }],
  "25": [
    { sb: "SB18", a: W, b: [960, 540, 1.05] },
    { sb: "SB18", at: L("r025_guard"), a: [1600, 600, 1.6], b: [1600, 600, 1.65] }, // same thumb, again
  ],
  "26": [
    { sb: "SB18", a: [1600, 600, 1.7], b: [1600, 600, 1.9] }, // pale: "...They don't have her."
    { sb: "SB18", at: L("r026_narrator"), a: [700, 360, 1.7], b: [700, 360, 1.95] }, // the four hooks
  ],
  "26b": [
    { sb: "SB19", a: W, b: [1000, 400, 1.25] },
    { sb: "SB19", at: Wd("r026b_curator", "worthless"), a: [1020, 330, 1.7], b: [1020, 330, 1.8] },
  ],
  // ---------------- ACT 2 ----------------
  "27": [{ sb: "SB20", a: W, b: [960, 540, 1.15] }],
  "28": [
    { sb: "SB21", a: [560, 460, 1.4], b: [560, 460, 1.5] },
    { sb: "SB21", at: Wd("r028_newsboy", "insane"), a: [1336, 430, 1.55], b: [1336, 430, 1.65] }, // offended gent
  ],
  "29": [{ sb: "SB22", a: [650, 450, 1.3], b: [650, 450, 1.5] }],
  "30": [
    { sb: "SB22", a: [800, 560, 1.3], b: [1400, 600, 1.35] }, // the drawer slides out and out
    { sb: "SB22", at: L("r030_narrator_b", -0.3), a: [1500, 620, 1.9], b: [1560, 620, 2.0] }, // "...no search bar."
  ],
  "31": [{ sb: "SB23", a: [500, 520, 1.4], b: [1000, 400, 1.4] }], // pan across the rumour bubbles
  "32": [{ sb: "SB23", a: [1450, 600, 1.6], b: [1450, 600, 1.8] }], // Mr. Sure
  "33": [{ sb: "SB24", a: W, b: [1250, 430, 1.3] }], // her eyes under the cloth
  "34": [{ sb: "SB25", a: [800, 560, 1.15], b: [760, 520, 1.35] }],
  "35": [{ sb: "SB25", a: [1535, 210, 2.4], b: [1535, 210, 2.7] }], // the sepia inset
  "36": [{ sb: "SB26", a: W, b: [900, 540, 1.25] }],
  "37": [
    { sb: "SB27", a: [1550, 500, 1.6], b: [1550, 500, 1.65] },
    { sb: "SB27", at: L("r037_picasso", -0.6), a: [960, 520, 1.6], b: [960, 520, 1.7] }, // looks anywhere but at him
    { sb: "SB27", at: E("r037_picasso", 0.1), a: [620, 520, 1.8], b: [620, 520, 1.95] }, // Apollinaire's jaw: "Friendship. Beautiful thing."
  ],
  "38": [{ sb: "SB27", a: [960, 540, 1.2], b: W }],
  "39": [
    { sb: "SB28", a: [480, 540, 1.9], b: [480, 560, 2.0] }, // queue, flowers, Kafka
    { sb: "SB28", at: L("r039_narrator_b"), a: [1400, 540, 1.9], b: [1400, 540, 2.05] }, // the cabaret
  ],
  "40": [{ sb: "SB29", a: W, b: [700, 500, 1.1] }],
  "41": [
    { sb: "SB29", a: [900, 460, 1.5], b: [900, 460, 1.55] },
    { sb: "SB29", at: L("r041_peruggia"), a: [1400, 560, 1.3], b: [1400, 560, 1.35] },
  ],
  "42": [{ sb: "SB29", a: [420, 500, 1.6], b: [420, 500, 1.9] }], // hand on the storeroom latch
  "43": [{ sb: "SB30", a: W, b: [1200, 450, 1.2] }],
  "44": [{ sb: "SB31", a: [961, 430, 2.0], b: W }], // MIDPOINT: slow pull back
  // ---------------- ACT 3 ----------------
  "45": [
    { sb: "SB32", a: W, b: [960, 540, 1.05] }, // "Two years went by."
    { sb: "SB32", at: L("r045_narrator_b", -0.3), a: [800, 420, 1.8], b: [800, 420, 1.9] }, // "Same room. Same roommate."
    { sb: "SB32", at: L("r045_narrator_c"), a: [1000, 600, 1.1], b: [1000, 600, 1.25] },
  ],
  "46": [{ sb: "SB33", a: W, b: [980, 420, 1.25] }],
  "47": [
    { sb: "SB34", a: W, b: [800, 500, 1.2] },
    { sb: "SB34", at: L("r047_narrator_b", -0.3), a: [1230, 420, 1.9], b: [1230, 420, 2.0] }, // "did not take the advice"
  ],
  "48": [
    { sb: "SB35", a: [1394, 340, 1.8], b: [1394, 340, 1.9] }, // the advert
    { sb: "SB35", at: L("r048_peruggia"), a: [900, 520, 1.15], b: [950, 560, 1.3] },
    { sb: "SB35", at: L("r048_narrator_b"), a: [1000, 620, 1.5], b: [1000, 620, 1.65] }, // the signature
    { sb: "SB35", at: L("r048_narrator_c", -0.3), a: [420, 330, 2.0], b: [420, 330, 2.1] }, // "A discount. On the Mona Lisa."
  ],
  "49": [
    { sb: "SB36", a: [500, 480, 1.6], b: [500, 480, 1.65] },
    { sb: "SB36", at: L("r049_poggi"), a: [1250, 450, 1.6], b: [1250, 450, 1.65] },
  ],
  "49b": [{ sb: "SB35", a: [1500, 650, 2.0], b: [1500, 650, 2.2] }], // the ROMA letter
  "50": [{ sb: "SB37", a: W, b: [960, 540, 1.12] }],
  "51": [
    { sb: "SB37", a: [1300, 520, 1.5], b: [1300, 520, 1.55] },
    { sb: "SB37", at: L("r051_peruggia"), a: [650, 600, 1.5], b: [650, 600, 1.55] },
    { sb: "SB37", at: L("r051_geri_b", -1.0), a: [1300, 500, 1.7], b: [1300, 500, 1.75] }, // Geri doesn't blink
  ],
  "52": [{ sb: "SB38", a: [420, 340, 1.8], b: [440, 340, 1.85] }], // the two men on the bed (mandolin kept out)
  "53": [
    { sb: "SB38", a: [1400, 743, 1.6], b: [1300, 743, 1.6] }, // things out of the trunk
    { sb: "SB38", at: -2.2, a: W, b: W }, // the mandolin: twang
  ],
  "54": [{ sb: "SB39", a: W, b: [1030, 420, 1.25] }], // played straight
  "55": [{ sb: "SB40", a: [480, 560, 1.8], b: [480, 560, 1.95] }],
  "56": [{ sb: "SB40", a: [1440, 560, 1.8], b: [1440, 560, 1.95] }],
  "57": [{ sb: "SB41", a: [466, 620, 1.6], b: [466, 600, 1.75] }],
  "57b": [{ sb: "SB41", a: [1421, 529, 1.8], b: [1421, 529, 1.95] }],
  "58": [
    { sb: "SB42", a: [700, 560, 1.7], b: [700, 560, 1.75] }, // "Me?"
    { sb: "SB42", at: L("r058_narrator_a"), a: W, b: [960, 540, 1.08] },
    { sb: "SB42", at: L("r058_narrator_b"), a: [900, 700, 1.6], b: [900, 700, 1.7] }, // cuffs
  ],
  // ---------------- ACT 4 ----------------
  "59": [
    { sb: "SB39", a: [1030, 330, 2.4], b: [1030, 330, 2.55], card: "LA GIOCONDA" }, // on tour in Italy
    { sb: "SB31", at: L("r059_narrator_b", -0.2), a: [180, 160, 3.0], b: [180, 160, 3.1], card: "LA JOCONDE" },
    { sb: "SB12", at: L("r059_narrator_c", -0.2), a: [770, 470, 2.4], b: [770, 470, 2.5], card: "THE MONA LISA" },
    { sb: "SB43", at: L("r059_narrator_d", -0.2), a: [482, 513, 1.8], b: [482, 540, 1.95] }, // back on the wall: 867
  ],
  "60": [{ sb: "SB43", a: [1437, 513, 1.8], b: [1437, 600, 1.9] }],
  "61": [{ sb: "SB31", a: [300, 300, 1.7], b: [1620, 780, 1.7] }], // her face everywhere: pan the leaflet wall
  "62": [{ sb: "SB45", a: W, b: [960, 540, 1.1] }],
  "63": [
    { sb: "SB45", a: [930, 300, 1.8], b: [930, 300, 1.85] }, // the judge
    { sb: "SB44", at: L("r063_peruggia"), a: [480, 380, 1.6], b: [480, 380, 1.7] },
  ],
  "64": [{ sb: "SB44", a: [1150, 450, 1.2], b: [1150, 450, 1.4] }], // Francis I raised
  "64b": [
    { sb: "SB45", a: [930, 300, 1.8], b: [930, 300, 1.85] },
    { sb: "SB44", at: L("r064b_peruggia_a"), a: [480, 380, 1.6], b: [480, 380, 1.75] },
    { sb: "SB44", at: L("r064b_narrator", -0.3), a: [470, 330, 2.1], b: [470, 330, 2.2] }, // "Patriotism. Travel size."
  ],
  "65": [
    { sb: "SB44", a: [1350, 500, 1.6], b: [1350, 500, 1.65] },
    { sb: "SB44", at: L("r065_peruggia_a"), a: [480, 380, 1.6], b: [480, 380, 1.7] },
    { sb: "SB45", at: E("r065_peruggia_b", 0.05), a: W, b: [1000, 560, 1.08] }, // the courtroom laughs
  ],
  "66": [{ sb: "SB45", a: [960, 540, 1.05], b: [1300, 700, 1.25] }],
  "67": [
    { sb: "SB46", a: W, b: [960, 540, 1.08] },
    { sb: "SB46", at: L("r067_narrator_b"), a: [1400, 560, 1.6], b: [1400, 560, 1.7] },
    { sb: "SB46", at: L("r067_narrator_c", -0.3), a: W, b: W }, // "You decide." hold
  ],
  "68": [{ sb: "SB47", a: [466, 537, 1.8], b: [466, 537, 1.95] }],
  "68b": [{ sb: "SB47", a: [1421, 420, 1.8], b: [1421, 440, 1.95] }],
  // ---------------- PAYOFF ----------------
  "69": [
    { sb: "SB48", a: W, b: [960, 540, 1.08] },
    { sb: "SB48", at: Wd("r069_narrator", "renamed"), a: [830, 330, 1.6], b: [830, 330, 1.7] }, // HOTEL LA GIOCONDA
    { sb: "SB48", at: Wd("r069_narrator", "staff"), a: [900, 560, 1.35], b: [900, 560, 1.4] }, // folded arms
    { sb: "SB48", at: Wd("r069_narrator", "lawyers"), a: [1520, 820, 2.4], b: [1520, 820, 2.5] }, // tiny lawyers
  ],
  "70": [{ sb: "SB49", a: W, b: [1100, 520, 1.3] }],
  "71": [{ sb: "SB49", a: W, b: W }], // end scene (payoff/endscene.tsx)
};
