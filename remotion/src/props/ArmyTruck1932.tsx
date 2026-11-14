// ArmyTruck1932: a generic 1930s army lorry in plain drab (no insignia) with a mounted Lewis-style
// light machine gun on the bed. `TruckDrive` moves it along keyed x positions, spins the wheels from
// the real speed, bounces it on rough ground and trails a dust cloud that clears on its own.
import React from "react";
import { noise2D } from "@remotion/noise";
import { Easing, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { palette } from "../theme";
import { inked, RigFrame, type RigPlacement } from "../rigs/RigFrame";

const C = {
  drab: "#5E6B3F",
  drabDark: "#454F2E",
  drabLight: "#77854F",
  wood: "#8A6A44",
  woodDark: "#6C5134",
  metal: "#3B3B3B",
  tyre: "#262626",
  glass: "#BFD9D4",
  lamp: "#FFE3A3",
  dust: "#E6CFA0",
  dustDark: "#D2B67F",
};

/** A Lewis-style light machine gun: finned barrel shroud, flat pan magazine on top, stock. Generic. */
export const LewisGun: React.FC<{ x?: number; y?: number; scale?: number; rotate?: number }> = ({ x = 0, y = 0, scale = 1, rotate = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
    {/* stock */}
    <path d="M -150 -6 L -96 -12 L -96 10 L -150 20 Z" {...inked(C.wood)} />
    {/* receiver */}
    <rect x={-100} y={-16} width={70} height={30} rx={5} {...inked(C.metal)} />
    {/* finned shroud */}
    <rect x={-34} y={-20} width={150} height={36} rx={14} {...inked("#4A4A48")} />
    {[-14, 6, 26, 46, 66, 86].map((fx) => (
      <path key={fx} d={`M ${fx} -18 L ${fx} 14`} stroke={palette.ink} strokeWidth={3} />
    ))}
    {/* muzzle */}
    <rect x={114} y={-8} width={44} height={12} rx={4} {...inked(C.metal)} />
    {/* pan magazine */}
    <ellipse cx={-60} cy={-28} rx={46} ry={11} {...inked("#55554F")} />
    <ellipse cx={-60} cy={-30} rx={12} ry={4} fill={palette.ink} />
    {/* grip */}
    <path d="M -84 12 L -76 44 L -62 44 L -66 12 Z" {...inked(C.wood)} />
  </g>
);

/** Tiny faceless crew silhouette (head, slouch hat, shoulders) for the back of the truck. */
const Crew: React.FC<{ x: number; y: number; salute?: boolean }> = ({ x, y, salute }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -26 0 C -26 -30 26 -30 26 0 Z" {...inked("#7C6E48", 3)} />
    <circle cx={0} cy={-40} r={14} {...inked("#C9966E", 3)} />
    <ellipse cx={2} cy={-52} rx={26} ry={5} {...inked("#7C6B4A", 3)} />
    <path d="M -10 -54 C -10 -68 12 -70 14 -54 Z" {...inked("#7C6B4A", 3)} />
    <path d="M -22 -54 L -26 -70 L -16 -56 Z" {...inked("#7C6B4A", 2.5)} />
    {salute ? <path d="M 18 -18 L 30 -40 L 16 -50" fill="none" stroke={palette.ink} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /> : null}
  </g>
);

const Wheel: React.FC<{ cx: number; cy: number; angle: number }> = ({ cx, cy, angle }) => (
  <g transform={`translate(${cx} ${cy})`}>
    <circle r={54} {...inked(C.tyre)} />
    <circle r={34} {...inked(C.drabDark)} />
    <g transform={`rotate(${angle})`}>
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <path key={a} d="M 0 0 L 0 -30" transform={`rotate(${a})`} stroke={palette.ink} strokeWidth={6} strokeLinecap="round" />
      ))}
    </g>
    <circle r={10} {...inked(C.drabLight, 3)} />
  </g>
);

export type ArmyTruckProps = RigPlacement & {
  /** Wheel rotation in degrees (TruckDrive derives it from distance travelled). */
  wheelAngle?: number;
  /** Body bounce offset in rig units. */
  bounce?: number;
  /** Body pitch in degrees (+ = nose down). */
  pitch?: number;
  /** Number of crew silhouettes on the bed (0-3). */
  crew?: number;
  crewSalute?: boolean;
  /** A small pennant on the cab (heroic version only). */
  flag?: boolean;
  flagWave?: number;
  /** Extra content drawn on the bed in rig units. */
  bedContent?: React.ReactNode;
  /** Swivel the gun to point over the tailgate instead of over the cab. */
  gunReverse?: boolean;
};

const BOUNDS: [number, number, number, number] = [-360, -420, 720, 440];
export const TRUCK_LENGTH = 640;

export const ArmyTruck1932: React.FC<ArmyTruckProps> = ({
  wheelAngle = 0,
  bounce = 0,
  pitch = 0,
  crew = 2,
  crewSalute = false,
  flag = false,
  flagWave = 0,
  bedContent,
  gunReverse = false,
  ...placement
}) => (
  <RigFrame {...placement} bounds={BOUNDS} name="ArmyTruck1932">
    <g>
      <g transform={`translate(0 ${bounce}) rotate(${pitch} 0 -100)`}>
        {/* chassis */}
        <rect x={-300} y={-104} width={600} height={18} rx={6} {...inked(C.drabDark)} />
        {/* bed with slatted wooden sides */}
        <rect x={-300} y={-176} width={330} height={76} rx={6} {...inked(C.wood)} />
        {[-150, -126, -102].map((yy) => (
          <path key={yy} d={`M -296 ${yy + 0} L 26 ${yy + 0}`} stroke={C.woodDark} strokeWidth={4} />
        ))}
        {[-230, -130, -30].map((xx) => (
          <rect key={xx} x={xx} y={-180} width={14} height={84} {...inked(C.drabDark, 3)} />
        ))}
        {/* gun post and gun */}
        <rect x={-140} y={-236} width={16} height={64} {...inked(C.metal)} />
        <g transform={gunReverse ? "translate(-264 0) scale(-1 1)" : undefined}>
          <LewisGun x={-120} y={-246} scale={0.92} />
        </g>
        {/* crew */}
        {crew >= 1 ? <Crew x={-220} y={-170} salute={crewSalute} /> : null}
        {crew >= 2 ? <Crew x={-50} y={-170} salute={crewSalute} /> : null}
        {crew >= 3 ? <Crew x={-280} y={-170} salute={crewSalute} /> : null}
        {bedContent}
        {/* cab */}
        <path d="M 30 -96 L 30 -244 Q 30 -262 50 -262 L 150 -262 Q 170 -262 172 -240 L 180 -96 Z" {...inked(C.drab)} />
        <path d="M 56 -236 L 148 -236 L 154 -170 L 56 -170 Z" {...inked(C.glass)} />
        {/* faceless driver silhouette */}
        <circle cx={104} cy={-194} r={16} fill={C.drabDark} />
        <ellipse cx={106} cy={-208} rx={26} ry={5} fill={C.drabDark} />
        <rect x={84} y={-180} width={44} height={14} rx={6} fill={C.drabDark} />
        {/* bonnet and radiator */}
        <path d="M 176 -200 L 290 -186 Q 304 -184 304 -170 L 304 -100 L 178 -100 Z" {...inked(C.drab)} />
        {[196, 216, 236, 256].map((xx) => (
          <path key={xx} d={`M ${xx} -176 L ${xx} -126`} stroke={C.drabDark} strokeWidth={4} strokeLinecap="round" />
        ))}
        <rect x={296} y={-184} width={20} height={86} rx={6} {...inked(C.metal)} />
        <circle cx={292} cy={-198} r={14} {...inked(C.lamp, 3.5)} />
        {/* sweeping 1930s mudguards and running board */}
        <path d="M 110 -96 C 120 -150 236 -150 248 -96 L 316 -96 L 316 -84 L 100 -84 Z" {...inked(C.drabDark)} />
        <path d="M -260 -96 C -250 -146 -138 -146 -128 -96 Z" {...inked(C.drabDark)} />
        <rect x={-110} y={-90} width={220} height={12} rx={4} {...inked(C.drabDark, 3)} />
        {flag ? (
          <g transform="translate(160 -262)">
            <path d="M 0 0 L 0 -90" stroke={palette.ink} strokeWidth={5} />
            <path d={`M 0 -90 Q 30 ${-96 + flagWave} 62 ${-84 + flagWave * 0.5} Q 32 ${-70 - flagWave * 0.5} 0 -62 Z`} {...inked(palette.stamp, 3)} />
          </g>
        ) : null}
      </g>
      <Wheel cx={-194} cy={-54} angle={wheelAngle} />
      <Wheel cx={180} cy={-54} angle={wheelAngle} />
    </g>
  </RigFrame>
);

export type DriveKey = { at: number; x: number };

/** Ease between keyed x positions; returns x, speed (px/frame) and distance travelled. */
export const driveAt = (frame: number, keys: DriveKey[]) => {
  const xs = keys.map((k) => k.x);
  const fs = keys.map((k) => k.at);
  const xAt = (f: number) =>
    keys.length === 1
      ? xs[0]
      : interpolate(f, fs, xs, { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) });
  return { x: xAt(frame), speed: xAt(frame + 1) - xAt(frame), xAt };
};

/**
 * Dust: puffs emitted behind the rear wheel while the truck moves. Each puff grows, drifts back and
 * up, and fades over `life` frames, so the cloud clears by itself once the truck stops or leaves.
 */
export const DustCloud: React.FC<{
  keys: DriveKey[];
  y: number;
  scale: number;
  facing: 1 | -1;
  life?: number;
  every?: number;
}> = ({ keys, y, scale, facing, life = 44, every = 2 }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const { xAt } = driveAt(frame, keys);
  const puffs: React.ReactNode[] = [];
  for (let e = Math.max(0, frame - life); e <= frame; e += 1) {
    if (e % every !== 0) continue;
    const v = xAt(e + 1) - xAt(e);
    if (Math.abs(v) < 0.6) continue;
    const age = (frame - e) / life;
    // emit behind the rear wheel relative to the direction of travel
    const dir = Math.sign(v) || facing;
    const rearX = xAt(e) - dir * 200 * scale;
    for (let k = 0; k < 2; k++) {
      const r0 = random(`dust-${e}-${k}`);
      const r1 = random(`dust-${e}-${k}-b`);
      const px = rearX - dir * (age * 120 + r0 * 40) * scale + (r1 - 0.5) * 40 * scale;
      const py = y - (20 + age * 90 + r1 * 30) * scale;
      const r = (24 + age * 80 + r0 * 20) * scale * Math.min(1, Math.abs(v) / 6 + 0.4);
      const op = (1 - age) * 0.9;
      puffs.push(<circle key={`${e}-${k}`} cx={px} cy={py} r={r} fill={k ? C.dustDark : C.dust} opacity={op} />);
    }
  }
  return (
    <svg width={width} height={height} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
      {puffs}
    </svg>
  );
};

export type TruckDriveProps = {
  keys: DriveKey[];
  /** Ground line in px. */
  y: number;
  scale?: number;
  /** Which way the nose points; defaults to the direction of travel of the first move. */
  facing?: 1 | -1;
  dust?: boolean;
  crew?: number;
  crewSalute?: boolean;
  flag?: boolean;
  bedContent?: React.ReactNode;
  /** Bounce amplitude multiplier (heroic version is smoother). */
  rough?: number;
  /** Draw only the truck or only the dust (to layer dust in front of the wheat). */
  layer?: "all" | "truck" | "dust";
  gunReverse?: boolean;
};

export const TruckDrive: React.FC<TruckDriveProps> = ({
  keys,
  y,
  scale = 1,
  facing,
  dust = true,
  crew = 2,
  crewSalute = false,
  flag = false,
  bedContent,
  rough = 1,
  layer = "all",
  gunReverse = false,
}) => {
  const frame = useCurrentFrame();
  const { x, speed } = driveAt(frame, keys);
  const travelled = driveAt(frame, keys).x - keys[0].x;
  const face: 1 | -1 = facing ?? (keys.length > 1 && keys[keys.length - 1].x < keys[0].x ? -1 : 1);
  const moving = Math.abs(speed) > 0.3;
  const bounce = moving ? noise2D("truck-bounce", frame / 3, 0) * 6 * rough : 0;
  const pitch = moving ? noise2D("truck-pitch", frame / 5, 0) * 1.5 * rough + Math.sign(speed) * face * -0.8 : 0;
  // wheel angle from distance (r = 54 units)
  const wheelAngle = ((travelled / scale) / 54) * (180 / Math.PI) * face;
  return (
    <>
      {layer !== "dust" ? (
        <ArmyTruck1932
          x={x}
          y={y}
          scale={scale}
          facing={face}
          wheelAngle={wheelAngle}
          bounce={bounce}
          pitch={pitch}
          crew={crew}
          crewSalute={crewSalute}
          flag={flag}
          flagWave={Math.sin(frame / 3) * 10}
          bedContent={bedContent}
          gunReverse={gunReverse}
          rim={false}
        />
      ) : null}
      {dust && layer !== "truck" ? <DustCloud keys={keys} y={y} scale={scale} facing={face} /> : null}
    </>
  );
};
