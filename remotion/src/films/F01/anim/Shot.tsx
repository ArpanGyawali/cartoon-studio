// Shot and act scaffolding for the F01 animation (16:9, 1920x1080, global film frames).
//  <Film>       the act/scene root: <svg>, clock offset, captions, voices and SFX for a frame range
//  <Shot>       visible on [from, to): a stage (set + actors, laid out in 1920x1080 stage space like a storyboard
//               still) under one camera (keys + fx), plus foreground and screen-space overlay; own SFX cues
//  <Voices>     every timing.ts line whose file starts in [from, to), at its timing (the act's dialogue track)
//  <Sfx>        one sound at a global frame (composition-safe)
import React, { createContext, useContext, useMemo } from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { camAt, camTransform, clampView, type CamFx, type CamKey } from "../../../rigs/moves/camera";
import type { BubbleMap } from "../roughcut/Bubbles";
import { Captions } from "../roughcut/Captions";
import { CUES } from "../roughcut/sfx";
import { resolve } from "../roughcut/anchors";
import { LINES } from "../roughcut/timing";
import { FilmClock, useFilmFrame, useFilmOffset } from "./clock";
import { FilmGrade, FilmLookDefs, FilmPaper, ShotAtmos, ShotLookProvider } from "./look";

export type { BubbleMap, BubblePos, BubbleSpec, BubbleTail } from "../roughcut/Bubbles";

// The last hard cut at the frame being rendered, written by the visible <Shot> and read by the caption layer (which
// comes after the Shots in the tree, so it renders after them): a speech bubble must not outlive its picture.
const CutContext = createContext<{ f: number; at: number } | null>(null);

export type SfxCue = { at: number; file: string; gain?: number; len?: number };

/** One sound at a global frame. `file` is relative to remotion/public. */
export const Sfx: React.FC<SfxCue> = ({ at, file, gain = 0.6, len = 90 }) => {
  const off = useFilmOffset();
  const from = at - off;
  if (from + len < 0) return null;
  return (
    <Sequence from={from} durationInFrames={len} layout="none" name={`SFX ${file}`}>
      <Audio src={staticFile(file)} volume={gain} />
    </Sequence>
  );
};

/** Dialogue / narration for lines whose files start in [from, to). */
export const Voices: React.FC<{ from: number; to: number; gain?: number }> = ({ from, to, gain = 1 }) => {
  const off = useFilmOffset();
  return (
    <>
      {LINES.filter((l) => l.at >= from && l.at < to).map((l) => (
        <Sequence key={l.id} from={l.at - off} durationInFrames={l.fileFrames + 2} layout="none" name={`VO ${l.id}`}>
          <Audio src={staticFile(l.file)} volume={gain} />
        </Sequence>
      ))}
    </>
  );
};

/** The rough cut's SFX cues for these rows (roughcut/sfx.ts stays the single list; add act-only cues with <Sfx>). */
export const RowSfx: React.FC<{ rows: string[]; skip?: string[] }> = ({ rows, skip = [] }) => (
  <>
    {CUES.filter((c) => rows.includes(c.row) && !skip.some((s) => c.note.includes(s))).map((c, i) => (
      <Sfx key={i} at={Math.max(0, resolve(c.row, c.at))} file={c.file} gain={c.gain} />
    ))}
  </>
);

export type ShotProps = {
  from: number;
  to: number;
  /** Camera keys over the stage (first key = the opening view). */
  cam: CamKey[];
  camFx?: CamFx[];
  /** Keep the stage filling the frame (default true). Turn off for stages bigger than 1920x1080. */
  clamp?: boolean;
  stageW?: number;
  stageH?: number;
  /** The set (stage space). Actors go in children (stage space, drawn over the set). */
  set: React.ReactNode;
  children?: React.ReactNode;
  /** Foreground in stage space, over the actors (table edges, door frames). */
  fg?: React.ReactNode;
  /** Screen space, over everything (titles, DAYS MISSING card). */
  overlay?: React.ReactNode;
  sfx?: SfxCue[];
  name?: string;
};

/** A shot. Its `sfx` are played by the enclosing <Film> (Shots must be direct children of <Film>). */
export const Shot: React.FC<ShotProps> = ({ from, to, cam, camFx = [], clamp = true, stageW = 1920, stageH = 1080, set, children, fg, overlay }) => {
  const f = useFilmFrame();
  const visible = f >= from && f < to;
  const cutRec = useContext(CutContext);
  const cuts = [
    ...cam.filter((k) => (k.dur ?? 0) <= 0).map((k) => k.at),
    ...camFx.filter((e) => e.kind === "whip").map((e) => (e as { at: number }).at),
  ].filter((at) => at <= f);
  const last = Math.max(from, ...cuts);
  if (visible && cutRec) {
    cutRec.at = cutRec.f === f ? Math.max(cutRec.at, last) : last;
    cutRec.f = f;
  }
  let c = camAt(f, cam, camFx);
  if (clamp) c = clampView(c, stageW, stageH);
  // look v2.1: the view at the last hard cut anchors parallax (the cut's first frame = the composed still)
  let c0 = camAt(Math.max(last, cam[0]?.at ?? last), cam, []);
  if (clamp) c0 = clampView(c0, stageW, stageH);
  const rec = { c, v0: [c0.cx, c0.cy, c0.zoom] as [number, number, number], look: undefined };
  const id = `shotblur${from}`;
  if (!visible) return null;
  return (
        <ShotLookProvider value={rec}>
        <g>
          {c.blur > 0.5 ? (
            <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation={`${c.blur} 0`} />
            </filter>
          ) : null}
          <g transform={camTransform(c)} filter={c.blur > 0.5 ? `url(#${id})` : undefined}>
            {set}
            {children}
            {fg}
          </g>
          <ShotAtmos id={`at${from}`} />
          {overlay}
        </g>
        </ShotLookProvider>
  );
};

/** SFX of the Shots among `children` (audio has to live outside the <svg>). */
const shotSfx = (children: React.ReactNode): SfxCue[] =>
  React.Children.toArray(children).flatMap((ch) =>
    React.isValidElement(ch) && ch.type === Shot ? ((ch.props as ShotProps).sfx ?? []) : [],
  );

/**
 * Act/scene root. Renders `children` (Shots) inside a 1920x1080 svg with the house captions, and the audio
 * (Voices for [from, to), RowSfx for the rows, plus `sfx`) outside it. `offset` = the global frame of the
 * composition's frame 0 (an act composition: its first frame; the full film: 0).
 */
export const Film: React.FC<{
  offset: number;
  from: number;
  to: number;
  rows?: string[];
  sfx?: SfxCue[];
  captions?: boolean;
  /**
   * Where each CHARACTER line's speech bubble sits, by line id: the bubble's centre in final-frame 1920x1080 px, the
   * tail, and the widest it may get (roughcut/Bubbles.tsx). No entry: top-centre. The narrator's pill is not affected.
   */
  bubbles?: BubbleMap;
  /** SFX notes from roughcut/sfx.ts to leave out (replaced by act-specific cues). */
  skipSfx?: string[];
  children: React.ReactNode;
}> = ({ offset, from, to, rows = [], sfx = [], captions = true, bubbles, skipSfx, children }) => (
  <FilmClock offset={offset}>
    <CutScope>
    <AbsoluteFill style={{ background: "#141414" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <clipPath id="f01anim"><rect width={1920} height={1080} /></clipPath>
        <FilmLookDefs />
        <g clipPath="url(#f01anim)"><FilmGrade>{children}</FilmGrade><FilmPaper /></g>
        {captions ? <CaptionLayer bubbles={bubbles} /> : null}
      </svg>
      <Voices from={from} to={to} />
      <RowSfx rows={rows} skip={skipSfx} />
      {[...sfx, ...shotSfx(children)].map((c, i) => <Sfx key={i} {...c} />)}
    </AbsoluteFill>
    </CutScope>
  </FilmClock>
);

const CutScope: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const rec = useMemo(() => ({ f: -1, at: -1 }), []);
  return <CutContext.Provider value={rec}>{children}</CutContext.Provider>;
};

const CaptionLayer: React.FC<{ bubbles?: BubbleMap }> = ({ bubbles }) => {
  const f = useFilmFrame();
  const rec = useContext(CutContext);
  return <Captions f={f} bubbles={bubbles} cutFrom={rec && rec.f === f ? rec.at : -1} />;
};
