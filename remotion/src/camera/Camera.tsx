// <Camera>: cheap ways to change the picture without a new shot (brand/motion.md "Camera").
// - punchIn: scale 1.0 -> 1.15-1.25 over 4-6 frames, snap spring
// - whip: 6-8 frame pan, motion blur ON THOSE FRAMES ONLY (CameraMotionBlur is expensive)
// - drift: slow 20-40 px parallax drift; sets read it with useParallax(depth) (0.3 / 0.6 / 1.0)
// - stampShake: 12-16 px decaying offset over 6-8 frames on each thud
import React, { createContext, useContext } from "react";
import { CameraMotionBlur } from "@remotion/motion-blur";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { noise2D } from "@remotion/noise";
import { FRAMES, springAt } from "../lib/springs";

export type PunchIn = {
  at: number;
  /** 1.15-1.25 */
  scale?: number;
  frames?: number;
  /** Focus point in px (defaults to the frame centre). */
  origin?: [number, number];
  /** Frame at which to snap back out (optional). */
  until?: number;
};
export type Whip = {
  at: number;
  /** Total pan in px (+ = content moves left, the camera pans right). */
  dx: number;
  frames?: number;
};
export type CameraProps = {
  punchIns?: PunchIn[];
  whips?: Whip[];
  /** Frames of stamp thuds. */
  shakes?: number[];
  /** Parallax drift amplitude in px (20-40). 0 disables. */
  drift?: number;
  /** Drift period in seconds. */
  driftPeriod?: number;
  /** Motion blur samples on whip frames. */
  blurSamples?: number;
  /**
   * Base zoom of the whole shot. Defaults to REEL_ZOOM (1.2x) for vertical reels so faces read on
   * phones, and 1 for landscape. Punch-ins multiply on top.
   */
  zoom?: number;
  /** Fixed point of the base zoom, in frame px. Defaults to REEL_ZOOM_ORIGIN for reels. */
  zoomOrigin?: [number, number];
  children: React.ReactNode;
};

/** Default reel zoom and its fixed point: the desk top (set y 1466) lands just under the bottom
 * safe line (y 1478 on screen) and the wall above set y ~445 falls into the top band. */
export const REEL_ZOOM = 1.2;
export const REEL_ZOOM_ORIGIN: [number, number] = [540, 1406];

/** Where a point in reel set coordinates lands on screen under the default reel zoom. */
export const reelToScreen = (x: number, y: number, zoom = REEL_ZOOM, origin = REEL_ZOOM_ORIGIN) => ({
  x: origin[0] + (x - origin[0]) * zoom,
  y: origin[1] + (y - origin[1]) * zoom,
});

type CameraState = { driftX: number; driftY: number };
const CameraContext = createContext<CameraState>({ driftX: 0, driftY: 0 });

/** Offset for a parallax plane. depth 0.3 = wall, 0.6 = desk, 1.0 = foreground props. */
export const useParallax = (depth: number) => {
  const { driftX, driftY } = useContext(CameraContext);
  return { x: driftX * depth, y: driftY * depth };
};

/** Decaying stamp-shake offset (px) at `frame` for a thud at `hit`. */
export const stampShake = (frame: number, hit: number, amp = 14, frames: number = FRAMES.stampShake) => {
  const f = frame - hit;
  if (f < 0 || f > frames) return { x: 0, y: 0 };
  const decay = 1 - f / frames;
  return {
    x: noise2D("shake-x", hit, f * 0.9) * amp * decay * 1.3,
    y: noise2D("shake-y", hit, f * 0.9) * amp * decay,
  };
};

const whipOffset = (frame: number, whips: Whip[]) => {
  let x = 0;
  for (const w of whips) {
    const n = w.frames ?? FRAMES.whip;
    x += interpolate(frame, [w.at, w.at + n], [0, -w.dx], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.7, 0, 0.3, 1),
    });
  }
  return x;
};

const punchScale = (frame: number, fps: number, p: PunchIn) => {
  const target = (p.scale ?? 1.2) - 1;
  const n = p.frames ?? FRAMES.punchIn;
  let v = target * springAt(frame, fps, p.at, "snap", n);
  if (p.until !== undefined) v -= target * springAt(frame, fps, p.until, "snap", n);
  return v;
};

const Rig: React.FC<Omit<CameraProps, "blurSamples">> = ({
  punchIns = [],
  whips = [],
  shakes = [],
  drift = 30,
  driftPeriod = 8,
  zoom,
  zoomOrigin,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isReel = height > width;
  const baseZoom = zoom ?? (isReel ? REEL_ZOOM : 1);
  const baseOrigin = zoomOrigin ?? (isReel ? REEL_ZOOM_ORIGIN : [width / 2, height / 2]);
  let scale = 1;
  let ox = width / 2;
  let oy = height / 2;
  for (const p of punchIns) {
    const d = punchScale(frame, fps, p);
    if (Math.abs(d) > 0.0001 && p.origin) [ox, oy] = p.origin;
    scale += d;
  }
  let sx = 0;
  let sy = 0;
  for (const h of shakes) {
    const o = stampShake(frame, h);
    sx += o.x;
    sy += o.y;
  }
  const wx = whipOffset(frame, whips);
  const t = (frame / fps / driftPeriod) * Math.PI * 2;
  const driftX = drift * Math.sin(t) * 0.5;
  const driftY = drift * Math.sin(t * 0.5) * 0.18;
  return (
    <CameraContext.Provider value={{ driftX: -driftX, driftY: -driftY }}>
      <AbsoluteFill
        style={{
          transformOrigin: `${ox}px ${oy}px`,
          scale: String(scale),
          translate: `${wx + sx}px ${sy}px`,
        }}
      >
        <AbsoluteFill style={{ transformOrigin: `${baseOrigin[0]}px ${baseOrigin[1]}px`, scale: String(baseZoom) }}>
          {children}
        </AbsoluteFill>
      </AbsoluteFill>
    </CameraContext.Provider>
  );
};

export const Camera: React.FC<CameraProps> = ({ blurSamples = 14, ...props }) => {
  const frame = useCurrentFrame();
  const inWhip = (props.whips ?? []).some((w) => frame >= w.at && frame <= w.at + (w.frames ?? FRAMES.whip));
  if (!inWhip) return <Rig {...props} />;
  return (
    <AbsoluteFill>
      <CameraMotionBlur shutterAngle={240} samples={blurSamples}>
        <Rig {...props} />
      </CameraMotionBlur>
    </AbsoluteFill>
  );
};
