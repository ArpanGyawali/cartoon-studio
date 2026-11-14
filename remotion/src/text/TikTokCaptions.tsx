// TikTok-style caption pages built on createTikTokStyleCaptions: 2-4-word pages, active word
// highlighted, each page pops in. Captions are in @remotion/captions `Caption` format (ms).
import React, { useMemo } from "react";
import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";
import { Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { CaptionPill } from "./CaptionPill";

const Page: React.FC<{ startMs: number; tokens: { text: string; fromMs: number; toMs: number }[]; y?: number }> = ({
  startMs,
  tokens,
  y,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nowMs = startMs + (frame / fps) * 1000;
  return (
    <CaptionPill
      y={y}
      words={tokens.map((t) => ({ text: t.text.trim(), active: nowMs >= t.fromMs && nowMs < t.toMs }))}
    />
  );
};

export const TikTokCaptions: React.FC<{
  captions: Caption[];
  /** Words closer than this are combined into one page. ~900-1200 ms gives 2-4 words. */
  combineMs?: number;
  y?: number;
}> = ({ captions, combineMs = 1000, y }) => {
  const { fps } = useVideoConfig();
  const { pages } = useMemo(
    () => createTikTokStyleCaptions({ captions, combineTokensWithinMilliseconds: combineMs }),
    [captions, combineMs],
  );
  return (
    <>
      {pages.map((page, i) => {
        const next = pages[i + 1];
        const from = Math.round((page.startMs / 1000) * fps);
        const endMs = next ? next.startMs : page.startMs + page.durationMs;
        const dur = Math.max(1, Math.round((endMs / 1000) * fps) - from);
        return (
          <Sequence key={i} from={from} durationInFrames={dur} name={`Caption: ${page.text.trim()}`} layout="none">
            <Page startMs={page.startMs} tokens={page.tokens} y={y} />
          </Sequence>
        );
      })}
    </>
  );
};
