// WORKAROUND (reported): words.json has no usable times for words 0-23 of r044_narrator_a (the aligner put them all on
// the first frame), so the house caption sat on "He couldn't even" for ten seconds. Until that line is re-aligned, spread
// each sentence's words over its measured speech span (loudness of the wav). A no-op once words.json is fixed.
import { WORDS_OF } from "../../roughcut/anchors";
import { FPS, LINE } from "../../roughcut/timing";

const ID = "r044_narrator_a";
/** [word count, from, to] per sentence, global frames. */
const SPANS: [number, number, number][] = [[5, 8995, 9028], [8, 9051, 9123], [4, 9145, 9182], [4, 9189, 9218], [6, 9236, 9290]];
const words = WORDS_OF[ID].words;
export const WORDS_BROKEN = words.length === 32 && words[20].start - words[0].start < 0.01;
if (WORDS_BROKEN) {
  let i = 0;
  for (const [n, a, b] of SPANS) {
    const ws = words.slice(i, i + n);
    const len = ws.reduce((s, w) => s + w.text.length + 1, 0);
    const at = (c: number) => (a + ((b - a) * c) / len - LINE[ID].at) / FPS;
    let acc = 0;
    for (const w of ws) {
      w.start = at(acc);
      acc += w.text.length + 1;
      w.end = at(acc);
    }
    i += n;
  }
}
