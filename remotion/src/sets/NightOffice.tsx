// The night office. Same room every time. Three parallax planes (motion.md):
//   wall 0.3x  |  desk 0.6x  |  foreground props 1.0x   of the <Camera> drift.
// Characters stand in front of the lamp pool, never on bare night wall (style.md contrast).
// Designed in 1080x1920 space; other aspect ratios use "slice" scaling.
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { useParallax } from "../camera/Camera";
import { palette } from "../theme";
import { inked } from "../rigs/RigFrame";
import { DeskLamp, InTray, Mug, RubberStamp, ScreenWall, Shelf, Tally, type ShelfItem } from "../props/OfficeProps";

export const SET = {
  width: 1080,
  height: 1920,
  /** y of the desk surface where props and Proof sit */
  deskY: 1466,
  /** where Mr. Sure's feet go (hidden behind the desk front) */
  standY: 1530,
  lampPool: { cx: 560, cy: 1100, rx: 500, ry: 430 },
  /** Screen wall: top-left of the first tile, tile size and gap (set units). */
  screens: { x: 62, y: 480, cellW: 110, cellH: 84, gap: 14, cols: 3, rows: 2 },
} as const;

/** Inner picture rect of a wall screen tile, in set units (0 = top-left tile, row-major). */
export const screenTileRect = (index: number) => {
  const S = SET.screens;
  const col = index % S.cols;
  const row = Math.floor(index / S.cols);
  return {
    x: S.x + col * (S.cellW + S.gap) + 9,
    y: S.y + row * (S.cellH + S.gap) + 9,
    w: S.cellW - 18,
    h: S.cellH - 18,
  };
};
/** The tile the story world plays on (top middle). */
export const STORY_TILE = 1;

type PlaneProps = { depth: number; children: React.ReactNode; name: string };

/** One parallax plane: an SVG in set space, offset by the camera drift times `depth`. */
const Plane: React.FC<PlaneProps> = ({ depth, children, name }) => {
  const { width, height } = useVideoConfig();
  const o = useParallax(depth);
  // "slice" fit, with an 800-unit apron on each side so whips and drift never reveal an edge
  // (SVG content outside its own viewport is clipped in renders, so the viewport itself is wide).
  const k = Math.max(width / SET.width, height / SET.height);
  const pad = 800;
  return (
    <AbsoluteFill style={{ translate: `${o.x}px ${o.y}px` }} data-plane={name}>
      <svg
        viewBox={`${-pad} 0 ${SET.width + 2 * pad} ${SET.height}`}
        width={(SET.width + 2 * pad) * k}
        height={SET.height * k}
        style={{
          position: "absolute",
          left: (width - SET.width * k) / 2 - pad * k,
          top: (height - SET.height * k) / 2,
          overflow: "visible",
        }}
      >
        {children}
      </svg>
    </AbsoluteFill>
  );
};

/** A full-frame picture cover-fitted into a rect (a wall screen, a thought bubble...). */
export const ScreenInset: React.FC<{
  rect: { x: number; y: number; w: number; h: number };
  radius?: number;
  children: React.ReactNode;
}> = ({ rect, radius = 10, children }) => {
  const { width, height } = useVideoConfig();
  const k = Math.max(rect.w / width, rect.h / height);
  return (
    <div
      style={{
        position: "absolute",
        left: rect.x,
        top: rect.y,
        width: rect.w,
        height: rect.h,
        overflow: "hidden",
        borderRadius: radius,
      }}
    >
      <div
        style={{
          position: "absolute",
          width,
          height,
          left: (rect.w - width * k) / 2,
          top: (rect.h - height * k) / 2,
          scale: String(k),
          transformOrigin: "0 0",
        }}
      >
        {children}
      </div>
    </div>
  );
};

/** HTML layer that moves with a plane (for rigs and other DOM-positioned things). */
export const PlaneLayer: React.FC<{ depth: number; children: React.ReactNode }> = ({ depth, children }) => {
  const o = useParallax(depth);
  return <AbsoluteFill style={{ translate: `${o.x}px ${o.y}px` }}>{children}</AbsoluteFill>;
};

export type NightOfficeProps = {
  /** Characters standing behind the desk (Mr. Sure). Moves at 0.5x. */
  behindDesk?: React.ReactNode;
  /** Things on the desk surface (Proof, the case folder). Moves at 0.6x. */
  onDesk?: React.ReactNode;
  /** Extra foreground props. Moves at 1.0x. */
  foreground?: React.ReactNode;
  /** Wall tally. */
  tally?: { sure?: number; proof: number };
  shelf?: ShelfItem[];
  lampOn?: boolean;
  /** Hide desk props that an episode wants to animate itself. */
  hide?: ("stamp" | "mug" | "tray" | "lamp" | "tally")[];
  /** Live picture on the story screen tile (rendered at full frame size, cover-fitted). */
  screenContent?: React.ReactNode;
  /** Extra wall-plane art in set units (e.g. a window), drawn over the shelves. */
  wallExtra?: React.ReactNode;
};

export const NightOffice: React.FC<NightOfficeProps> = ({
  behindDesk,
  onDesk,
  foreground,
  tally = { sure: 0, proof: 14 },
  shelf = ["globe", "duck", "trophy"],
  lampOn = true,
  hide = [],
  screenContent,
  wallExtra,
}) => {
  const frame = useCurrentFrame();
  const P = SET.lampPool;
  return (
    <AbsoluteFill style={{ backgroundColor: palette.night }}>
      {/* ---------- wall plane (0.3x) ---------- */}
      <Plane depth={0.3} name="wall">
        <rect x={-800} y={-200} width={2680} height={2320} fill={palette.night} />
        {/* wall panelling */}
        {[-560, -300, -40, 220, 480, 740, 1000, 1260].map((x) => (
          <rect key={x} x={x} y={1150} width={230} height={330} rx={10} fill="none" stroke={palette.nightLight} strokeWidth={6} />
        ))}
        <rect x={-800} y={1120} width={2680} height={14} fill={palette.nightLight} />
        {/* lamp pool: flat rings, no gradient */}
        {lampOn ? (
          <g>
            <ellipse cx={P.cx} cy={P.cy} rx={P.rx} ry={P.ry} fill={palette.lampDeep} />
            <ellipse cx={P.cx} cy={P.cy} rx={P.rx * 0.84} ry={P.ry * 0.84} fill={palette.lamp} />
            <ellipse cx={P.cx - 20} cy={P.cy - 30} rx={P.rx * 0.58} ry={P.ry * 0.56} fill={palette.lampPale} />
          </g>
        ) : (
          <ellipse cx={P.cx} cy={P.cy} rx={P.rx} ry={P.ry} fill={palette.nightLight} />
        )}
        <ScreenWall
          x={SET.screens.x}
          y={SET.screens.y}
          frame={frame}
          cols={SET.screens.cols}
          rows={SET.screens.rows}
          cellW={SET.screens.cellW}
          cellH={SET.screens.cellH}
          lit={[0, 2, 4, 5]}
        />
        {hide.includes("tally") ? (
          // the board has been taken down: a nail and the clean patch it left on the wall
          <g>
            <rect x={470} y={474} width={242} height={186} rx={8} fill={palette.nightLight} opacity={0.55} />
            <circle cx={591} cy={470} r={7} {...inked(palette.paper, 3)} />
          </g>
        ) : (
          <Tally x={478} y={482} scale={0.9} sure={tally.sure} proof={tally.proof} />
        )}
        <Shelf x={730} y={575} width={230} items={["binders", "bottle"]} />
        <Shelf x={730} y={740} width={230} items={shelf} />
        {wallExtra}
      </Plane>

      {screenContent ? (
        <PlaneLayer depth={0.3}>
          <ScreenInset rect={screenTileRect(STORY_TILE)}>{screenContent}</ScreenInset>
        </PlaneLayer>
      ) : null}

      {/* ---------- characters behind the desk (0.5x) ---------- */}
      {behindDesk ? <PlaneLayer depth={0.5}>{behindDesk}</PlaneLayer> : null}

      {/* ---------- desk plane (0.6x) ---------- */}
      <Plane depth={0.6} name="desk">
        {/* desk top and front */}
        <path d={`M -700 ${SET.deskY - 26} L 1800 ${SET.deskY - 26} L 1800 ${SET.deskY + 22} L -700 ${SET.deskY + 22} Z`} {...inked(palette.deskTop)} />
        <rect x={-700} y={SET.deskY + 22} width={2500} height={700} {...inked(palette.desk)} />
        <rect x={-700} y={SET.deskY + 22} width={2500} height={26} fill={palette.deskDark} />
        {hide.includes("lamp") ? null : <DeskLamp x={952} y={SET.deskY} on={lampOn} />}
        {hide.includes("tray") ? null : <InTray x={104} y={SET.deskY} />}
      </Plane>

      {onDesk ? <PlaneLayer depth={0.6}>{onDesk}</PlaneLayer> : null}

      {/* ---------- foreground plane (1.0x) ---------- */}
      <Plane depth={1} name="foreground">
        {hide.includes("stamp") ? null : <RubberStamp x={520} y={SET.deskY + 4} />}
        {hide.includes("mug") ? null : <Mug x={608} y={SET.deskY + 6} />}
      </Plane>
      {foreground ? <PlaneLayer depth={1}>{foreground}</PlaneLayer> : null}
    </AbsoluteFill>
  );
};
