// StoryScreen: how every reel enters and leaves the story world. The office pushes in on a wall
// screen (or the case folder) while the story picture grows out of that screen until it fills the
// frame; pulling out reverses it. The story is cover-fitted into the growing rect, so the picture at
// the end of the push is exactly the full-frame story: no jump at the hand-off.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { reelToScreen, REEL_ZOOM } from "./Camera";
import { screenTileRect, STORY_TILE } from "../sets/NightOffice";

export type Rect = { x: number; y: number; w: number; h: number };

/** Where the story tile sits on screen under the default reel camera zoom. */
export const defaultStoryScreenRect = (): Rect => {
  const r = screenTileRect(STORY_TILE);
  const tl = reelToScreen(r.x, r.y);
  return { x: tl.x, y: tl.y, w: r.w * REEL_ZOOM, h: r.h * REEL_ZOOM };
};

export type Transition = { at: number; frames?: number };

export type StoryScreenProps = {
  /** The office shot (usually a <Camera> with <NightOffice> inside). */
  office: React.ReactNode;
  /** The full-frame story world. */
  story: React.ReactNode;
  /** Screen rect on the frame (defaults to the story tile under the reel zoom). */
  screen?: Rect;
  /** Push-ins (office -> story) and pull-outs (story -> office), in frames relative to this element. */
  pushes?: Transition[];
  pulls?: Transition[];
  /** Show the story live on the screen while in the office. */
  live?: boolean;
  /** Start inside the story (frame 0 = full-frame story), e.g. to open on the hook image. */
  startIn?: boolean;
};

const ease = Easing.bezier(0.7, 0, 0.25, 1);

/** 0 = office, 1 = story. */
const progressAt = (frame: number, pushes: Transition[], pulls: Transition[], startIn = false) => {
  const events = [
    ...pushes.map((p) => ({ ...p, dir: 1 })),
    ...pulls.map((p) => ({ ...p, dir: -1 })),
  ].sort((a, b) => a.at - b.at);
  let v = startIn ? 1 : 0;
  for (const e of events) {
    const n = e.frames ?? 14;
    const k = interpolate(frame, [e.at, e.at + n], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
    v = e.dir === 1 ? v + (1 - v) * k : v * (1 - k);
  }
  return v;
};

export const StoryScreen: React.FC<StoryScreenProps> = ({ office, story, screen, pushes = [], pulls = [], live = true, startIn = false }) => {
  const frame = useCurrentFrame();
  const { width: W, height: H } = useVideoConfig();
  const s = screen ?? defaultStoryScreenRect();
  const p = progressAt(frame, pushes, pulls, startIn);
  const cx = s.x + s.w / 2;
  const cy = s.y + s.h / 2;
  // office zooms towards the screen until the screen is bigger than the frame
  const kMax = Math.max(W / s.w, H / s.h) * 1.15;
  const k = Math.pow(kMax, p); // exponential zoom feels linear
  const tx = (W / 2 - cx) * p;
  const ty = (H / 2 - cy) * p;
  // the screen's rect after the office transform
  const sr: Rect = {
    x: W / 2 * p + cx * (1 - p) - (s.w * k) / 2,
    y: H / 2 * p + cy * (1 - p) - (s.h * k) / 2,
    w: s.w * k,
    h: s.h * k,
  };
  // the story rect hugs the screen early, then opens to the full frame
  const q = Math.pow(p, 2.2);
  const R: Rect = {
    x: sr.x + (0 - sr.x) * q,
    y: sr.y + (0 - sr.y) * q,
    w: sr.w + (W - sr.w) * q,
    h: sr.h + (H - sr.h) * q,
  };
  const fit = Math.max(R.w / W, R.h / H);
  const showOffice = p < 0.999;
  const showStory = live || p > 0.001;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {showOffice ? (
        <AbsoluteFill style={{ transformOrigin: `${cx}px ${cy}px`, scale: String(k), translate: `${tx}px ${ty}px` }}>{office}</AbsoluteFill>
      ) : null}
      {showStory ? (
        <div
          style={{
            position: "absolute",
            left: R.x,
            top: R.y,
            width: R.w,
            height: R.h,
            overflow: "hidden",
            borderRadius: 10 * (1 - q) * k,
          }}
        >
          <div
            style={{
              position: "absolute",
              width: W,
              height: H,
              left: (R.w - W * fit) / 2,
              top: (R.h - H * fit) / 2,
              scale: String(fit),
              transformOrigin: "0 0",
            }}
          >
            {story}
          </div>
          {/* screen glass sheen fades as we go through */}
          <div style={{ position: "absolute", inset: 0, background: "rgba(143,211,199,0.18)", opacity: 1 - q }} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
