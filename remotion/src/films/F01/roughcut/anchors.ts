// Anchors: turn "row start + 2 s", "the word 'Picasso' in r035_narrator" or "end of a line" into a global frame,
// always from timing.ts (generated) and the voice files' words.json, never from guessed numbers.
import { FPS, LINE, ROW } from "./timing";
import WORDS from "../../../../public/films/F01/voice/words.json";

export type Word = { text: string; start: number; end: number };
export const WORDS_OF = WORDS as unknown as Record<string, { duration: number; words: Word[] }>;

/**
 * number            -> seconds from the row's start (negative = from the row's end)
 * { line }          -> the line's speech onset
 * { line, word }    -> the start of that word (index, or first word whose text contains the string; `n` = nth hit)
 * { line, end }     -> the line's speech offset
 * off               -> extra seconds
 */
export type Anchor = number | { line: string; word?: number | string; n?: number; end?: boolean; off?: number };

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9'-]/g, "");

export const wordFrame = (id: string, word: number | string, n = 0): number => {
  const l = LINE[id];
  const ws = WORDS_OF[id].words;
  let w: Word | undefined;
  if (typeof word === "number") w = ws[word];
  else w = ws.filter((x) => norm(x.text).includes(norm(word)))[n];
  if (!w) throw new Error(`anchor: no word ${word} in ${id}`);
  return Math.max(l.speechOn, l.at + Math.round(w.start * FPS));
};

export const resolve = (row: string, a: Anchor | undefined): number => {
  const r = ROW[row];
  if (a === undefined) return r.from;
  if (typeof a === "number") return a >= 0 ? r.from + Math.round(a * FPS) : r.to + Math.round(a * FPS);
  const l = LINE[a.line];
  if (!l) throw new Error(`anchor: no line ${a.line}`);
  const off = Math.round((a.off ?? 0) * FPS);
  if (a.end) return l.speechOff + off;
  if (a.word !== undefined) return wordFrame(a.line, a.word, a.n) + off;
  return l.speechOn + off;
};
