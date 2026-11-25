// House captions adapted for 16:9 (film): the paper pill with ink text from the reels (E005 parts.tsx /
// text/CaptionPill.tsx), as a lower third. 2-4 words on screen (pages of 3, 4 -> 2 + 2, never across a sentence
// end), synced word by word from words.json, key words (numbers, names, the strange thing) in stamp red. Spoken
// words full ink; upcoming words faint, and an upcoming KEY word is hidden until it is spoken (sound.md: captions
// must not reveal a punch word early).
// The pill is the NARRATOR's. Every character line (Mr. Sure included) is a comic speech bubble: Bubbles.tsx.
import React from "react";
import { Easing, interpolate } from "remotion";
import { fonts } from "../../../theme";
import { Bubble, bubbleAt, type BubbleMap, type Page } from "./Bubbles";
import { WORDS_OF, type Word } from "./anchors";
import { LINES, type LineT } from "./timing";

const INK = "#1B1B1E";
const STAMP = "#E4572E";
const PAPER = "#F7F3E9";
const CAP_Y = 968; // centre line of the pill (lower third, inside a 1920x1080 title-safe area)

const pagesOf = (words: Word[]): Page[] => {
  // split into sentences/clauses first, then into pages of up to 3 words (4 -> 2 + 2)
  const groups: number[][] = [];
  let cur: number[] = [];
  words.forEach((w, i) => {
    cur.push(i);
    if (/[.?!:;…]$/.test(w.text) || (/,$/.test(w.text) && cur.length >= 2)) {
      groups.push(cur);
      cur = [];
    }
  });
  if (cur.length) groups.push(cur);
  const out: Page[] = [];
  for (const g of groups) {
    let left = g.length;
    let i = g[0];
    while (left > 0) {
      const k = left === 4 ? 2 : left === 1 ? 1 : Math.min(3, left);
      out.push({ first: i, n: k });
      i += k;
      left -= k;
    }
  }
  // fold a lone single-word page into its neighbour when that keeps it at <= 4 words
  for (let j = 0; j < out.length; j++) {
    if (out[j].n === 1 && out.length > 1) {
      const prev = out[j - 1];
      const next = out[j + 1];
      if (next && next.n <= 3 && next.first === out[j].first + 1 && !/[.?!:;…]$/.test(words[out[j].first].text)) {
        next.first -= 1; next.n += 1; out.splice(j, 1); j--;
      } else if (prev && prev.n <= 3 && !/[.?!…]$/.test(words[prev.first + prev.n - 1].text)) {
        prev.n += 1; out.splice(j, 1); j--;
      }
    }
  }
  return out;
};
const PAGES: Record<string, Page[]> = Object.fromEntries(LINES.map((l) => [l.id, pagesOf(WORDS_OF[l.id].words)]));

const BUBBLE_HOLD = 14; // frames a bubble stays after its last word
/** First frame a caption is gone: after its hold, and never into the next line (so pill and bubble never overlap). */
const endOf = (l: LineT, i: number, hold = BUBBLE_HOLD) =>
  Math.min(l.speechOff + (l.speaker === "narrator" ? 10 : hold), (LINES[i + 1]?.speechOn ?? 1e9) - 4);

export const Captions: React.FC<{
  f: number;
  shotFrom?: number;
  /** Where each character line's bubble sits (final-frame px); lines without an entry go top-centre. */
  bubbles?: BubbleMap;
  /** First frame of the current picture (last hard cut), for bubbles only (default shotFrom): a bubble never outlives its shot. */
  cutFrom?: number;
}> = ({ f, shotFrom = -1, bubbles, cutFrom = shotFrom }) => {
  // a caption holds 10 frames after its line, but never past the next line's start, and never across a cut that
  // comes after its last word (shotFrom = first frame of the current shot)
  const holdOf = (l: LineT) => bubbleAt(bubbles?.[l.id], f)?.hold;
  const live = LINES.filter((l, i) => {
    const cut = l.speaker === "narrator" ? shotFrom : cutFrom;
    return f >= l.speechOn - 2 && f < endOf(l, i, holdOf(l)) && !(cut > l.speechOff - 2 && f >= cut);
  });
  const l: LineT | undefined = live[live.length - 1];
  if (!l) return null;
  if (l.speaker !== "narrator") {
    return <Bubble l={l} f={f} end={endOf(l, LINES.indexOf(l), holdOf(l))} pages={PAGES[l.id]} spec={bubbles?.[l.id]} />;
  }
  const words = WORDS_OF[l.id].words;
  const t = (f - l.at) / 30;
  let wi = 0;
  words.forEach((w, i) => {
    if (t >= w.start - 0.02) wi = i;
  });
  const pages = PAGES[l.id];
  const page = pages.find((p) => wi >= p.first && wi < p.first + p.n) ?? pages[pages.length - 1];
  const pageStart = Math.max(l.speechOn - 2, l.at + Math.round(words[page.first].start * 30));
  const k = interpolate(f - pageStart, [0, 5], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.2, 1.6, 0.4, 1) });
  const shown = Array.from({ length: page.n }, (_, j) => page.first + j);
  const text = shown.map((i) => words[i].text).join(" ");
  const size = text.length > 26 ? 52 : 58;
  const width = Math.max(240, text.length * size * 0.47 + 90);
  return (
    <g transform={`translate(960 ${CAP_Y}) scale(${k})`}>
      <rect x={-width / 2 + 6} y={-size * 0.95 + 8} width={width} height={size * 1.75} rx={size * 0.87} fill="rgba(0,0,0,0.35)" />
      <rect x={-width / 2} y={-size * 0.95} width={width} height={size * 1.75} rx={size * 0.87} fill={PAPER} stroke={INK} strokeWidth={5} />
      <text x={0} y={size * 0.33} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={size}>
        {shown.map((idx, j) => {
          const hot = l.hot.includes(idx);
          const spoken = idx <= wi;
          return (
            <tspan key={j} fill={hot ? STAMP : INK} opacity={spoken ? 1 : hot ? 0 : 0.4}>
              {(j ? " " : "") + words[idx].text}
            </tspan>
          );
        })}
      </text>
    </g>
  );
};
