// Generic small-town service vehicles (side view, facing right, SVG-native; ground point = between the
// wheels at road level). Text is generic only: POLICE, SHERIFF, SPCA. No real department livery or
// logos. Light bars flash on `t`. Use `facing={-1}`: the side text is counter-flipped to stay readable.
import React from "react";
import { colors, fonts, palette } from "../theme";
import { inked } from "../rigs/RigFrame";

type VehicleProps = { x: number; y: number; scale?: number; facing?: 1 | -1; t?: number; lights?: boolean; wheelSpin?: number };

const Wheel: React.FC<{ cx: number; spin: number }> = ({ cx, spin }) => (
  <g transform={`translate(${cx} -34) rotate(${spin})`}>
    <circle r={38} {...inked(palette.ink)} />
    <circle r={18} {...inked("#B9BEC6", 4)} />
    <path d="M -14 0 L 14 0 M 0 -14 L 0 14" stroke={palette.ink} strokeWidth={4} />
  </g>
);

const LightBar: React.FC<{ x: number; y: number; t: number; on: boolean; a?: string; b?: string }> = ({ x, y, t, on, a = "#E4572E", b = "#3C7DD9" }) => {
  const phase = Math.floor(t / 4) % 2 === 0;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-60} y={-22} width={120} height={24} rx={8} {...inked("#2E3138", 4)} />
      <rect x={-54} y={-18} width={50} height={16} rx={5} fill={on && phase ? a : "#7A3A30"} />
      <rect x={4} y={-18} width={50} height={16} rx={5} fill={on && !phase ? b : "#2A3E5E"} />
      {on ? <circle cx={phase ? -30 : 30} cy={-10} r={34} fill={phase ? a : b} opacity={0.28} /> : null}
    </g>
  );
};

const SideText: React.FC<{ x: number; y: number; text: string; size: number; facing: 1 | -1; fill: string }> = ({ x, y, text, size, facing, fill }) => (
  <g transform={`translate(${x} ${y}) scale(${facing} 1)`}>
    <text x={0} y={0} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={size} fill={fill} stroke={palette.ink} strokeWidth={3} paintOrder="stroke">
      {text}
    </text>
  </g>
);

/** Sedan body shared by the police and sheriff cars. */
const Sedan: React.FC<VehicleProps & { body: string; lower: string; text: string; textFill: string; star?: boolean }> = ({ x, y, scale = 1, facing = 1, t = 0, lights = true, wheelSpin = 0, body, lower, text, textFill, star }) => (
  <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`}>
    <path d="M -230 -40 L -230 -110 C -230 -130 -214 -138 -196 -140 L -120 -144 L -70 -210 L 80 -210 L 136 -146 L 210 -136 C 232 -132 240 -118 240 -96 L 240 -40 Z" {...inked(body, 6)} />
    <path d="M -230 -40 L -230 -100 L 240 -100 L 240 -40 Z" fill={lower} stroke={palette.ink} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -100 -146 L -60 -196 L 4 -196 L 4 -146 Z M 20 -146 L 20 -196 L 72 -196 L 116 -146 Z" {...inked("#BFE3F2", 5)} />
    <rect x={226} y={-128} width={18} height={18} rx={4} fill={colors.lamp} stroke={palette.ink} strokeWidth={3} />
    <rect x={-234} y={-124} width={14} height={20} rx={3} fill={colors.stamp} stroke={palette.ink} strokeWidth={3} />
    <LightBar x={4} y={-210} t={t} on={lights} />
    <SideText x={4} y={-56} text={text} size={40} facing={facing} fill={textFill} />
    {star ? (
      <g transform="translate(-160 -76)">
        <path d="M 0 -22 L 6 -7 L 22 -7 L 9 3 L 14 19 L 0 9 L -14 19 L -9 3 L -22 -7 L -6 -7 Z" {...inked(colors.lamp, 3)} />
      </g>
    ) : null}
    <Wheel cx={-140} spin={wheelSpin} />
    <Wheel cx={150} spin={wheelSpin} />
  </g>
);

export const PoliceCar: React.FC<VehicleProps> = (p) => <Sedan {...p} body={colors.paper} lower="#23262B" text="POLICE" textFill={colors.paper} />;
export const SheriffCar: React.FC<VehicleProps> = (p) => <Sedan {...p} body="#E9DFC9" lower="#4E6B3A" text="SHERIFF" textFill={colors.lamp} star />;

/** A white animal-welfare van: text "SPCA" only, a paw print, no real organisation's logo. */
export const SpcaVan: React.FC<VehicleProps> = ({ x, y, scale = 1, facing = 1, wheelSpin = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`}>
    <path d="M -250 -40 L -250 -240 C -250 -256 -240 -262 -224 -262 L 130 -262 C 160 -262 176 -250 190 -224 L 240 -150 C 252 -130 254 -110 254 -90 L 254 -40 Z" {...inked(colors.paper, 6)} />
    <path d="M 140 -244 L 176 -244 L 220 -160 L 140 -160 Z" {...inked("#BFE3F2", 5)} />
    <path d="M -250 -78 L 254 -78" stroke="#3E7C74" strokeWidth={22} />
    <SideText x={-50} y={-150} text="SPCA" size={78} facing={facing} fill="#3E7C74" />
    <g transform="translate(70 -170) scale(0.9)" fill="#3E7C74" stroke={palette.ink} strokeWidth={3}>
      <ellipse cx={0} cy={6} rx={18} ry={14} />
      <circle cx={-16} cy={-14} r={7} />
      <circle cx={-4} cy={-22} r={7} />
      <circle cx={10} cy={-22} r={7} />
      <circle cx={20} cy={-12} r={7} />
    </g>
    <rect x={236} y={-120} width={18} height={18} rx={4} fill={colors.lamp} stroke={palette.ink} strokeWidth={3} />
    <Wheel cx={-150} spin={wheelSpin} />
    <Wheel cx={160} spin={wheelSpin} />
  </g>
);
