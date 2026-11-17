// Case #002 v2: full spoken captions (style.md, 2026-11-17). One track over the whole reel, driven by
// the voice manifest's word times (timing.ts CAPTIONS): 2-4-word pages broken at punctuation, the
// spoken word highlighted, key words (script-v2's bold words) in the stamp colour. Paper pill, ink
// text, centre-lower third inside the safe area; each page pops 0.8 -> 1.0 over 5 frames.
// Proof's verdict (P01) uses the solid fact-pill style. GUESS-cloud lines (S01, S02) are not doubled.
import React from "react";
import { Easing, interpolate, Sequence, useCurrentFrame } from "remotion";
import { colors, fonts, safeRect, stroke } from "../../../theme";
import { BEATS, CAPTIONS, type BeatId, type CapPage } from "./timing";

/** Caption centre line (y, px) per beat: moved off faces and key props. Default sits in the lower third. */
const DEFAULT_Y = 1300;
const CAP_Y: Partial<Record<BeatId, number>> = {
  b01: 1415, // under the bench edge: the BROWN tin stays clear
  b02: 1415,
  b02b: 1415, // the DANGER tin stays clear
  b07: 760, // above the crew's heads: the page and the plane stay clear
  b11: 1420, // the poster guitarist stays clear
  b15: 1385, // the mug and the folder stay clear
};

const r = safeRect(1080, 1920);
const Page: React.FC<{ page: CapPage; y: number }> = ({ page, y }) => {
  const f = useCurrentFrame();
  const now = page.from + f;
  const pop = interpolate(f, [0, 5], [0.8, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.2, 1.6, 0.4, 1) });
  const solid = page.solid;
  return (
    <div style={{ position: "absolute", left: r.left + 40, width: r.right - r.left - 80, top: y, display: "flex", justifyContent: "center", translate: "0px -50%" }}>
      <div
        style={{
          scale: String(pop),
          background: solid ? colors.ink : colors.paper,
          border: `${stroke.ink}px solid ${solid ? colors.paper : colors.ink}`,
          borderRadius: 999,
          padding: "10px 34px 14px",
          fontFamily: fonts.display,
          fontWeight: 800,
          fontSize: 66,
          lineHeight: 1.05,
          color: solid ? colors.paper : colors.ink,
          display: "flex",
          gap: "0.28em",
          flexWrap: "wrap",
          justifyContent: "center",
          boxShadow: "6px 8px 0 rgba(0,0,0,0.35)",
        }}
      >
        {page.words.map((w, i) => {
          const active = now >= w.from - 1 && now < (page.words[i + 1]?.from ?? page.to) - 1;
          const keyCol = solid ? colors.lamp : colors.stamp;
          return (
            <span
              key={i}
              style={{
                background: active ? (solid ? colors.stamp : colors.lamp) : "transparent",
                color: active ? (solid ? colors.paper : colors.ink) : w.key ? keyCol : undefined,
                borderRadius: 14,
                padding: "0 0.12em",
                margin: "0 -0.12em",
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

const beatAt = (frame: number) => BEATS.find((b) => frame >= b.from && frame < b.to)?.id;

export const CaptionTrack: React.FC = () => (
  <>
    {CAPTIONS.map((p, i) => {
      const beat = beatAt(p.from);
      const y = (beat && CAP_Y[beat]) ?? DEFAULT_Y;
      return (
        <Sequence key={i} from={p.from} durationInFrames={Math.max(1, p.to - p.from)} layout="none" name={`caption: ${p.words.map((w) => w.text).join(" ")}`}>
          <Page page={p} y={y} />
        </Sequence>
      );
    })}
  </>
);
