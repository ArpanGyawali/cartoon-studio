// Set 4: Peruggia's one room, Rue de l'Hôpital Saint-Louis. Peeling wallpaper, iron bed, the small
// shabby storeroom door beside the bed, one window onto Paris roofs, small table, coal stove.
// Variants: light (day / night / candle), the window view (roofs, rain, snow, spring), and the
// exterior pull-back used at the midpoint (RoomExterior).
import React from "react";
import { Glow, L, Veil, W } from "./common";
import { Plane, useSetLook } from "../../films/F01/anim/look";
import { MonaLisa } from "./Paintings";

export const ROOM = {
  floorY: 870,
  table: { x: 1080, y: 640, w: 520 },
  window: { x: 700, y: 170, w: 300, h: 380 },
  door: { x: 400, y: 330, w: 200, h: 540 },
  latch: { x: 420, y: 610 },
  /** The small storeroom door variant: two-thirds height, bottom on the floor. */
  smallDoor: { x: 410, y: 510, w: 180, h: 360 },
  smallLatch: { x: 432, y: 690 },
} as const;

export type RoomWindow = "roofs" | "rain" | "snow" | "spring" | "night" | "leaflets";

const WindowView: React.FC<{ view: RoomWindow }> = ({ view }) => {
  const { x, y, w, h } = ROOM.window;
  const night = view === "night" || view === "leaflets";
  return (
    <g>
      <clipPath id="roomWin"><rect x={x} y={y} width={w} height={h} /></clipPath>
      <g clipPath="url(#roomWin)">
        <Plane k={0.3} far>
        <rect x={x - 200} y={y - 200} width={w + 400} height={h + 400} fill={night ? "#2A3A5E" : view === "rain" ? "#9AA6B2" : view === "snow" ? "#D6DEE6" : view === "spring" ? "#CFE3E6" : "#C6DAE2"} />
        <path d={`M ${x} ${y + 240} L ${x + 60} ${y + 180} L ${x + 140} ${y + 180} L ${x + 180} ${y + 220} L ${x + 260} ${y + 160} L ${x + w} ${y + 200} L ${x + w} ${y + h} L ${x} ${y + h} Z`} fill={night ? "#1A2540" : "#8E97A3"} />
        {[[x + 90, y + 140], [x + 220, y + 120]].map(([cx, cy], i) => <rect key={i} x={cx} y={cy} width={22} height={50} fill={night ? "#1A2540" : "#9A7A66"} />)}
        {night ? [[x + 40, y + 280], [x + 200, y + 300], [x + 120, y + 330]].map(([a, b], i) => <rect key={i} x={a} y={b} width={18} height={24} fill="#F2D88A" />) : null}
        {view === "rain" ? Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${x + (i * 47) % w} ${y + (i * 83) % h} l -12 34`} stroke="#E6EEF4" strokeWidth={3} />) : null}
        {view === "snow" ? Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={x + (i * 53) % w} cy={y + (i * 71) % h} r={6} fill="#FFFFFF" />) : null}
        {view === "spring" ? <circle cx={x + 230} cy={y + 70} r={40} fill="#FFE9A0" /> : null}
        </Plane>
      </g>
      <rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} fill="none" stroke="#E8DCC4" strokeWidth={14} />
      <path d={`M ${x + w / 2} ${y} L ${x + w / 2} ${y + h} M ${x} ${y + h * 0.45} L ${x + w} ${y + h * 0.45}`} stroke="#E8DCC4" strokeWidth={10} />
      <rect x={x - 30} y={y + h + 10} width={w + 60} height={20} fill="#D8C8A8" {...L} />
    </g>
  );
};

export const PeruggiaRoom: React.FC<{ light?: "day" | "night" | "candle"; view?: RoomWindow; cloth?: boolean; table?: boolean; doorAjar?: boolean; bed?: boolean; smallDoor?: boolean }> = ({ light = "day", view = "roofs", cloth = false, table = true, doorAjar, bed = true, smallDoor }) => {
  const { floorY, table: t, door } = ROOM;
  const sd = ROOM.smallDoor;
  useSetLook(light === "day" ? "roomDay" : "roomLamp");
  return (
    <g>
      <rect x={-400} y={-400} width={W + 800} height={2000} fill="#B9C2A4" />
      {/* faded wallpaper: a few wide soft stripes, two peeling patches */}
      {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={-380 + i * 170} y={-400} width={60} height={1400} fill="#AEB898" />)}
      <path d="M 1240 150 L 1380 120 L 1420 260 Q 1360 230 1330 300 Q 1290 230 1240 260 Z" fill="#D9CDB0" {...L} />
      <path d="M 1380 120 Q 1420 170 1400 210" fill="none" {...L} />
      <path d="M 120 120 L 220 110 L 200 210 Q 160 180 120 200 Z" fill="#D9CDB0" {...L} />
      <WindowView view={view} />
      {/* the storeroom door: small, shabby, beside the bed */}
      {smallDoor ? (
        <g>
          <rect x={sd.x - 14} y={sd.y - 14} width={sd.w + 28} height={sd.h + 14} fill="#7E6E52" {...L} />
          <rect x={sd.x} y={sd.y} width={sd.w} height={sd.h} fill="#9C8462" {...L} />
          {[0.3, 0.62].map((k) => <path key={k} d={`M ${sd.x + sd.w * k} ${sd.y + 12} L ${sd.x + sd.w * k} ${sd.y + sd.h - 8}`} stroke="#86704E" strokeWidth={3} />)}
          {/* crooked cross-brace, peeling patch, a crack, scuffed foot */}
          <path d={`M ${sd.x + 10} ${sd.y + sd.h - 40} L ${sd.x + sd.w - 10} ${sd.y + 60}`} stroke="#7A6446" strokeWidth={12} />
          <path d={`M ${sd.x + 20} ${sd.y + 20} L ${sd.x + 70} ${sd.y + 16} L ${sd.x + 60} ${sd.y + 70} L ${sd.x + 24} ${sd.y + 80} Z`} fill="#C2AE88" />
          <path d={`M ${sd.x + 130} ${sd.y + 180} l 14 24 l -10 22 l 12 26`} stroke="#5A4028" strokeWidth={3} fill="none" />
          <rect x={sd.x} y={sd.y + sd.h - 30} width={sd.w} height={30} fill="#5A4028" opacity={0.3} />
          <rect x={sd.x + sd.w - 20} y={sd.y + 40} width={26} height={14} fill="#3E3A36" transform={`rotate(10 ${sd.x + sd.w - 7} ${sd.y + 47})`} />
          <rect x={sd.x + sd.w - 20} y={sd.y + sd.h - 60} width={26} height={14} fill="#3E3A36" />
          <rect x={ROOM.smallLatch.x - 12} y={ROOM.smallLatch.y - 8} width={52} height={16} rx={5} fill="#3E3A36" {...L} />
          <circle cx={ROOM.smallLatch.x - 4} cy={ROOM.smallLatch.y} r={6} fill="#6A6660" />
        </g>
      ) : (<g>
      <rect x={door.x - 16} y={door.y - 16} width={door.w + 32} height={door.h + 16} fill="#8A7A5E" {...L} />
      {doorAjar ? <rect x={door.x} y={door.y} width={door.w} height={door.h} fill="#2A241E" /> : null}
      <rect x={door.x + (doorAjar ? 40 : 0)} y={door.y} width={door.w} height={door.h} fill="#9C8462" {...L} />
      {[0.25, 0.55, 0.85].map((k) => <path key={k} d={`M ${door.x + door.w * k + (doorAjar ? 40 : 0)} ${door.y + 20} L ${door.x + door.w * k + (doorAjar ? 40 : 0)} ${door.y + door.h - 10}`} stroke="#86704E" strokeWidth={3} />)}
      <rect x={ROOM.latch.x - 10 + (doorAjar ? 40 : 0)} y={ROOM.latch.y - 8} width={48} height={14} rx={4} fill="#3E3A36" />
      </g>)}
      {/* coal stove + pipe */}
      <path d="M 1770 -100 L 1770 420 L 1820 470" fill="none" stroke="#3E3A36" strokeWidth={30} />
      <rect x={1700} y={470} width={200} height={400} rx={18} fill="#4A4642" {...L} />
      <rect x={1740} y={620} width={120} height={80} rx={8} fill={light === "day" ? "#5E5852" : "#E58A3A"} {...L} />
      {/* skirting + floorboards */}
      <rect x={-400} y={floorY - 20} width={W + 800} height={20} fill="#8A7A5E" />
      <rect x={-400} y={floorY} width={W + 800} height={600} fill="#A88A64" {...L} />
      {[floorY + 60, floorY + 140].map((y) => <path key={y} d={`M -400 ${y} L ${W + 400} ${y}`} stroke="#977A56" strokeWidth={3} />)}
      {/* iron bed */}
      {bed ? (
        <g>
          <path d="M -60 380 L -60 900 M 60 380 L 60 900" stroke="#3E3A36" strokeWidth={10} />
          <path d="M -60 420 Q 0 370 60 420 M -60 500 L 60 500" stroke="#3E3A36" strokeWidth={8} fill="none" />
          <rect x={-80} y={640} width={460} height={120} rx={20} fill="#E8E0CC" {...L} />
          <rect x={30} y={600} width={350} height={130} rx={18} fill="#A86B5B" {...L} />
          <path d="M 380 640 L 380 900" stroke="#3E3A36" strokeWidth={10} />
        </g>
      ) : null}
      {/* table */}
      {table ? (
        <g>
          <rect x={t.x} y={t.y} width={t.w} height={26} rx={6} fill="#8E6440" {...L} />
          <path d={`M ${t.x + 30} ${t.y + 26} L ${t.x + 30} ${floorY + 20} M ${t.x + t.w - 30} ${t.y + 26} L ${t.x + t.w - 30} ${floorY + 20}`} stroke="#6E4A2E" strokeWidth={16} />
          {cloth ? (
            <g>
              <path d={`M ${t.x + 220} ${t.y} L ${t.x + 240} ${t.y - 18} L ${t.x + 500} ${t.y - 18} L ${t.x + 515} ${t.y} Z`} fill="#E8E0CC" {...L} />
              <path d={`M ${t.x + 260} ${t.y - 18} Q ${t.x + 330} ${t.y - 10} ${t.x + 420} ${t.y - 18}`} fill="none" stroke="#C9BFA8" strokeWidth={3} />
            </g>
          ) : null}
        </g>
      ) : null}
      {light === "night" ? <rect x={-400} y={-400} width={W + 800} height={2000} fill="#1E2848" opacity={0.42} /> : null}
      {light === "candle" ? (
        <g>
          <rect x={-400} y={-400} width={W + 800} height={2000} fill="#1A1620" opacity={0.5} />
          <Glow id="candleGlow" cx={t.x + 300} cy={t.y - 120} r={700} color="#FFB85A" o={0.45} />
        </g>
      ) : null}
      <Veil o={0.12} />
    </g>
  );
};

/** Midpoint pull-back: his building at night; his lit window (big, readable) and, on every wall
 *  outside, leaflets with her face. Children = what we see inside the window (scene-drawn). */
export const RoomExterior: React.FC<{ children?: React.ReactNode; win: { x: number; y: number; w: number; h: number } }> = ({ children, win }) => (
  <g>
    <rect x={-400} y={-400} width={W + 800} height={2000} fill="#26324E" />
    <circle cx={1700} cy={110} r={46} fill="#F2E8C8" />
    <rect x={-400} y={60} width={W + 800} height={1100} fill="#6A6A7A" {...L} />
    <path d="M -400 60 L -360 -20 L 2280 -20 L 2320 60 Z" fill="#3E4660" />
    {/* dark neighbouring windows */}
    {[[160, 160], [1560, 160], [160, 600], [1560, 600]].map(([x, y], i) => <rect key={i} x={x} y={y} width={180} height={260} fill="#2E3650" {...L} />)}
    {/* his window */}
    <rect x={win.x - 24} y={win.y - 24} width={win.w + 48} height={win.h + 48} fill="#4E4E5E" {...L} />
    <clipPath id="extWin"><rect x={win.x} y={win.y} width={win.w} height={win.h} /></clipPath>
    <g clipPath="url(#extWin)">{children}</g>
    <path d={`M ${win.x + win.w / 2} ${win.y} L ${win.x + win.w / 2} ${win.y + win.h}`} stroke="#4E4E5E" strokeWidth={12} />
    <Glow id="extGlow" cx={win.x + win.w / 2} cy={win.y + win.h / 2} r={700} color="#FFC870" o={0.22} />
    {/* leaflets everywhere: her face, REWARD */}
    {[[60, 90, -6], [430, 120, 4], [70, 450, 5], [420, 470, -3], [1430, 470, 4], [1800, 90, -4], [1440, 90, 3], [1800, 440, 6], [250, 860, -2], [1600, 850, 3], [880, 900, -3], [1150, 880, 5], [620, 880, 2], [-30, 780, 6], [1880, 760, -5]].map(([x, y, r], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
        <rect x={0} y={0} width={130} height={176} fill="#EFE6CC" stroke="#3A2E26" strokeWidth={3} />
        <MonaLisa cx={65} cy={84} w={70} frame="none" sepia look={[0.6, 0]} />
        <text x={65} y={164} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={18} fill="#3A2E26">RÉCOMPENSE</text>
      </g>
    ))}
    <Veil color="#1A2440" o={0.1} />
  </g>
);
