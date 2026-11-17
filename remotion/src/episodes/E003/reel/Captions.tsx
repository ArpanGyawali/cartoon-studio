// Case #003 v1: full spoken captions (style.md). One track over the whole reel, driven by the voice
// manifest's word times (timing.ts CAPTIONS): 2-4-word pages broken at punctuation and never across a cut,
// the spoken word highlighted, key words (script-v2.1's bold words) in the stamp colour. Paper pill, ink
// text, lower third inside the safe area; each page pops 0.8 -> 1.0 over 5 frames. Every line is
// captioned, Mr. Sure's too (his GUESS clouds carry the short guess, the caption the spoken words);
// Proof's verdict (P01) uses the solid style. Nothing over the punchline hold.
import React from "react";
import { Easing, interpolate, Sequence, useCurrentFrame } from "remotion";
import { colors, fonts, safeRect, stroke } from "../../../theme";
import { BEATS, CAPTIONS, type BeatId, type CapPage } from "./timing";

/** Caption centre line (y, px) per beat: moved off faces and key props. Default sits in the lower third. */
const DEFAULT_Y = 1390;
const CAP_Y: Partial<Record<BeatId, number>> = {
  b01: 1395, // under the place stamp: the poster and her peek stay clear
  b03b: 1440, // under the phone and the volunteer's face
  b11: 1385, // the folder and the photo stay clear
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
