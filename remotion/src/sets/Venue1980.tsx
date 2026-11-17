// Story-world sets for a 1980s concert tour (first used in Case #002). Each set is an SVG group in
// 1080x1920 frame px, flat fills, for use inside a full-frame <svg> layer. Palettes are warm and
// earthy so they never read as the teal night office.
//   BackstageBench  - a dark backstage corner with a road-case workbench and a lamp pool
//   PromoterOffice  - wood-panelled office with a big window (children are clipped into the window)
//   GymInterior     - a university gym: cream wall, stripe, wood floor, hoop
//   GymDoors        - the gym's double doors from outside, brick wall, sign above
//   DressingRoom    - backstage dressing room: wallpaper, bulb mirror, door on the right
//   ConcertStage    - a dark stage with coloured spot beams
import React, { useId } from "react";
import { colors, fonts, palette } from "../theme";
import { inked } from "../rigs/RigFrame";

const W = 1080;
const H = 1920;

export const BACKSTAGE = { wall: "#3B2C35", wallLight: "#4D3A45", pool: "#F6D98A", poolPale: "#FBEBB8", caseBlack: "#2F3138", edge: "#C9CED3" } as const;

/** Flat lamp pool (two rings) for characters to stand in front of. */
export const LampPool: React.FC<{ cx: number; cy: number; r: number }> = ({ cx, cy, r }) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill="#E9B94F" />
    <circle cx={cx} cy={cy} r={r * 0.82} fill={BACKSTAGE.pool} />
    <circle cx={cx - r * 0.05} cy={cy - r * 0.06} r={r * 0.56} fill={BACKSTAGE.poolPale} />
  </g>
);

/** The wall of a dark backstage corner (draw first). */
export const BackstageWall: React.FC<{ pool?: { cx: number; cy: number; r: number } }> = ({ pool }) => (
  <g>
    <rect x={0} y={0} width={W} height={H} fill={BACKSTAGE.wall} />
    {[90, 330, 570, 810, 1050].map((x) => (
      <rect key={x} x={x} y={0} width={10} height={H} fill={BACKSTAGE.wallLight} opacity={0.6} />
    ))}
    {/* a cable looped along the wall */}
    <path d="M -20 250 C 200 330 420 190 640 260 C 820 320 980 230 1100 270" fill="none" stroke={BACKSTAGE.wallLight} strokeWidth={10} />
    {pool ? <LampPool {...pool} /> : null}
  </g>
);

/** A road case used as a workbench: its top edge is at `y`; it fills the frame below (draw last). */
export const RoadCaseBench: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <rect x={-20} y={y + 30} width={W + 40} height={H - y} {...inked(BACKSTAGE.caseBlack, 5)} />
    <rect x={-20} y={y} width={W + 40} height={34} {...inked(BACKSTAGE.edge, 5)} />
    <rect x={-20} y={y + 120} width={W + 40} height={16} fill="#3F424B" />
    {[150, 930].map((x) => (
      <g key={x}>
        <rect x={x - 46} y={y + 60} width={92} height={70} rx={8} {...inked(BACKSTAGE.edge, 4)} />
        <rect x={x - 22} y={y + 78} width={44} height={34} rx={5} {...inked("#8C949A", 3.5)} />
      </g>
    ))}
  </g>
);

/**
 * A wood-panelled 1980 office. The window spans `win`; `children` (the view outside) are clipped
 * into it. The desk is not part of the set.
 */
export const PromoterOffice: React.FC<{ win?: { x: number; y: number; w: number; h: number }; floorY?: number; sky?: string; children?: React.ReactNode }> = ({
  win = { x: 110, y: 290, w: 860, h: 420 },
  floorY = 1420,
  sky = "#4A3A63",
  children,
}) => {
  const id = `win${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <g>
      <rect x={0} y={0} width={W} height={H} fill="#B98558" />
      {Array.from({ length: 10 }).map((_, i) => (
        <rect key={i} x={i * 120 + 54} y={0} width={8} height={floorY} fill="#A47247" />
      ))}
      <rect x={0} y={floorY} width={W} height={H - floorY} fill="#6E7B4E" />
      <rect x={0} y={floorY - 26} width={W} height={28} {...inked("#7A4A32", 4)} />
      <defs>
        <clipPath id={id}>
          <rect x={win.x} y={win.y} width={win.w} height={win.h} />
        </clipPath>
      </defs>
      <rect x={win.x} y={win.y} width={win.w} height={win.h} fill={sky} />
      <g clipPath={`url(#${id})`}>{children}</g>
      <rect x={win.x} y={win.y} width={win.w} height={win.h} fill="none" stroke={palette.ink} strokeWidth={26} />
      <rect x={win.x} y={win.y} width={win.w} height={win.h} fill="none" stroke="#F3E6C8" strokeWidth={16} />
      <rect x={win.x - 30} y={win.y + win.h + 4} width={win.w + 60} height={30} rx={6} {...inked("#F3E6C8", 4)} />
    </g>
  );
};

/** A university gym interior. `floorY` = where the wall meets the floor. */
export const GymInterior: React.FC<{ floorY?: number; hoop?: { x: number; y: number } | null }> = ({ floorY = 1150, hoop = { x: 840, y: 520 } }) => (
  <g>
    <rect x={0} y={0} width={W} height={floorY} fill="#EAD9B0" />
    <rect x={0} y={floorY - 250} width={W} height={70} fill="#3E7C74" />
    <rect x={0} y={floorY - 172} width={W} height={18} fill="#C4553B" />
    {/* folded bleachers */}
    {Array.from({ length: 6 }).map((_, i) => (
      <rect key={i} x={-10} y={floorY - 130 + i * 22} width={W + 20} height={14} fill="#C9B88A" />
    ))}
    {hoop ? (
      <g transform={`translate(${hoop.x} ${hoop.y})`}>
        <rect x={-110} y={-80} width={220} height={150} rx={6} {...inked(colors.paper, 5)} />
        <rect x={-44} y={-10} width={88} height={64} fill="none" stroke={colors.stamp} strokeWidth={6} />
        <ellipse cx={0} cy={72} rx={56} ry={12} fill="none" stroke={palette.ink} strokeWidth={11} />
        <ellipse cx={0} cy={72} rx={56} ry={12} fill="none" stroke={colors.stamp} strokeWidth={5} />
        <path d="M -50 80 L -30 150 L 30 150 L 50 80 M -24 84 L -10 150 M 24 84 L 10 150 M -40 112 L 40 112" fill="none" stroke={palette.ink} strokeWidth={3} opacity={0.55} />
      </g>
    ) : null}
    {/* wood floor */}
    <rect x={0} y={floorY} width={W} height={H - floorY} fill="#D9A05B" />
    {Array.from({ length: 12 }).map((_, i) => (
      <rect key={i} x={0} y={floorY + 40 + i * 64} width={W} height={4} fill="#C18A46" />
    ))}
    {Array.from({ length: 30 }).map((_, i) => (
      <rect key={i} x={(i * 197) % W} y={floorY + 44 + (i % 12) * 64} width={4} height={60} fill="#C18A46" />
    ))}
    <rect x={0} y={floorY - 4} width={W} height={8} fill={palette.ink} />
  </g>
);

/** The gym's double doors from the street. The doors span x 170..910 from `top` to `bottom`. */
export const GymDoors: React.FC<{ top?: number; bottom?: number; sign?: string }> = ({ top = 430, bottom = 1500, sign = "GYMNASIUM" }) => (
  <g>
    <rect x={0} y={0} width={W} height={H} fill="#B86F4C" />
    {Array.from({ length: 34 }).map((_, r) => (
      <g key={r}>
        <rect x={0} y={r * 58} width={W} height={5} fill="#9C5A3B" />
        {Array.from({ length: 8 }).map((__, c) => (
          <rect key={c} x={c * 150 + (r % 2) * 75} y={r * 58} width={5} height={58} fill="#9C5A3B" />
        ))}
      </g>
    ))}
    <rect x={0} y={bottom} width={W} height={H - bottom} fill="#A9A294" />
    <rect x={0} y={bottom - 4} width={W} height={8} fill={palette.ink} />
    {/* frame, doors */}
    <rect x={140} y={top - 30} width={800} height={bottom - top + 30} {...inked("#F3E6C8", 5)} />
    <rect x={170} y={top} width={366} height={bottom - top} {...inked("#3E7C74", 5)} />
    <rect x={544} y={top} width={366} height={bottom - top} {...inked("#3E7C74", 5)} />
    {[240, 720].map((x) => (
      <g key={x}>
        <rect x={x} y={top + 60} width={120} height={170} rx={6} {...inked("#BFE3F2", 4)} />
        <path d={`M ${x} ${top + 116} L ${x + 120} ${top + 116} M ${x} ${top + 172} L ${x + 120} ${top + 172} M ${x + 40} ${top + 60} L ${x + 40} ${top + 230} M ${x + 80} ${top + 60} L ${x + 80} ${top + 230}`} stroke={palette.ink} strokeWidth={2} opacity={0.45} />
      </g>
    ))}
    <rect x={470} y={bottom - 520} width={50} height={22} rx={8} {...inked("#C9CED3", 4)} />
    <rect x={560} y={bottom - 520} width={50} height={22} rx={8} {...inked("#C9CED3", 4)} />
    {/* sign */}
    <rect x={220} y={top - 150} width={640} height={96} rx={8} {...inked(colors.paper, 5)} />
    <text x={540} y={top - 80} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={70} fill={colors.ink} letterSpacing={6}>
      {sign}
    </text>
  </g>
);

/** A backstage dressing room. The doorway is on the right (x 730..1010); `floorY` = wall/floor line. */
export const DressingRoom: React.FC<{ floorY?: number; doorTop?: number }> = ({ floorY = 1400, doorTop = 640 }) => (
  <g>
    <rect x={0} y={0} width={W} height={floorY} fill="#E3B27A" />
    {Array.from({ length: 12 }).map((_, i) => (
      <rect key={i} x={i * 96 + 20} y={0} width={30} height={floorY} fill="#D9A268" />
    ))}
    <rect x={0} y={floorY} width={W} height={H - floorY} fill="#8A5A3B" />
    <rect x={0} y={floorY - 4} width={W} height={8} fill={palette.ink} />
    {/* bulb mirror */}
    <rect x={40} y={300} width={300} height={360} rx={10} {...inked("#7A4A32", 5)} />
    <rect x={70} y={330} width={240} height={300} rx={6} {...inked("#CFE6E3", 4)} />
    <path d="M 100 590 L 250 360 M 150 600 L 290 390" stroke="#FFFFFF" strokeWidth={10} opacity={0.6} />
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <circle cx={55} cy={350 + i * 86} r={13} {...inked(colors.lamp, 3.5)} />
        <circle cx={325} cy={350 + i * 86} r={13} {...inked(colors.lamp, 3.5)} />
      </g>
    ))}
    {/* doorway: dark corridor, frame, the door leaf swung inwards on the right */}
    <rect x={720} y={doorTop - 24} width={310} height={floorY - doorTop + 24} {...inked("#F3E6C8", 5)} />
    <rect x={746} y={doorTop} width={258} height={floorY - doorTop} {...inked("#3B2C35", 5)} />
  </g>
);

/** The door leaf of DressingRoom, drawn over whoever stands in the doorway. `open` 0 (shut) .. 1. */
export const DressingRoomDoor: React.FC<{ floorY?: number; doorTop?: number; open?: number }> = ({ floorY = 1400, doorTop = 640, open = 0.7 }) => {
  const x0 = 1004 - 258 * (1 - open);
  return (
    <g>
      <path d={`M ${x0} ${doorTop + 14 * open} L 1004 ${doorTop} L 1004 ${floorY} L ${x0} ${floorY + 18 * open} Z`} {...inked("#5FA08E", 5)} />
      <circle cx={x0 + 26} cy={(doorTop + floorY) / 2 + 30} r={13} {...inked(colors.lamp)} />
    </g>
  );
};

/** A dark concert stage with three coloured spot beams. `stageY` = top of the stage deck. */
export const ConcertStage: React.FC<{ stageY?: number; beams?: boolean }> = ({ stageY = 1300, beams = true }) => (
  <g>
    <rect x={0} y={0} width={W} height={H} fill="#3A2A4A" />
    {beams ? (
      <g opacity={0.5}>
        <path d={`M 120 0 L 220 0 L 620 ${stageY} L 60 ${stageY} Z`} fill="#7B4FA3" />
        <path d={`M 860 0 L 960 0 L 1040 ${stageY} L 480 ${stageY} Z`} fill="#C4553B" />
        <path d={`M 490 0 L 590 0 L 860 ${stageY} L 220 ${stageY} Z`} fill="#E9B94F" />
      </g>
    ) : null}
    <rect x={-10} y={stageY} width={W + 20} height={H - stageY} {...inked("#2F3138", 5)} />
    <rect x={-10} y={stageY} width={W + 20} height={30} {...inked("#7A4A32", 5)} />
  </g>
);
