// Set 1: the Salon Carré (Louvre, 1911). A few strong shapes: red-brown wall, cornice and skylight
// glow, two big anonymous gilt frames, parquet; the Mona Lisa between them on four iron hooks.
// Variants: light (dawn/day/evening/night), her spot (on / empty with hooks / the Raphael / none).
import React from "react";
import { Glow, L, Veil, W } from "./common";
import { useSetLook } from "../../films/F01/anim/look";
import { Canvas, Castiglione, Hooks, MonaLisa } from "./Paintings";

export const SC = {
  floorY: 880,
  monaCx: 960,
  monaCy: 470,
  monaW: 200,
  hookY: 300,
} as const;

export type SalonProps = {
  light?: "dawn" | "day" | "evening" | "night";
  spot?: "mona" | "empty" | "raphael" | "none";
  monaLook?: [number, number];
  bench?: boolean;
  flowers?: boolean;
};

export const SalonCarre: React.FC<SalonProps> = ({ light = "day", spot = "mona", monaLook, bench, flowers }) => {
  const { floorY, monaCx, monaCy, monaW, hookY } = SC;
  // look v2.1: the gallery's light follows the story (the empty wall goes colder)
  useSetLook(light === "dawn" ? "salonDawn" : light === "evening" ? "salonEvening" : light === "night" ? "salonNight" : spot === "empty" ? "salonEmpty" : "salonDay");
  return (
    <g>
      <rect x={-400} y={-400} width={W + 800} height={2000} fill="#B0624F" />
      {/* cornice + skylight band */}
      <rect x={-400} y={-400} width={W + 800} height={470} fill="#E4D3AE" />
      <rect x={-400} y={70} width={W + 800} height={26} fill="#C9A86A" {...L} />
      <Glow id="scSky" cx={960} cy={-60} r={900} color="#FFF4D6" o={0.55} />
      {/* wall panels */}
      {[-300, 1760].map((x) => <rect key={x} x={x} y={150} width={460} height={640} fill="none" stroke="#9A5444" strokeWidth={4} />)}
      {/* the two big neighbours (anonymous, simple shapes) */}
      <Canvas x={270} y={210} w={420} h={330} kind="landscape" />
      <Canvas x={1270} y={180} w={380} h={460} kind="figure" />
      <Canvas x={-380} y={250} w={300} h={380} kind="dark" />
      <Canvas x={2000} y={250} w={300} h={380} kind="sea" />
      {/* dado + parquet */}
      <rect x={-400} y={floorY - 110} width={W + 800} height={110} fill="#8A4A3C" {...L} />
      <rect x={-400} y={floorY} width={W + 800} height={900} fill="#C4935F" {...L} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M -400 ${floorY + 50 + i * 70} L ${W + 400} ${floorY + 50 + i * 70}`} stroke="#B07F50" strokeWidth={3} />)}
      {/* her spot */}
      {spot === "mona" ? (
        <g>
          <Hooks cx={monaCx} y={hookY} spread={monaW + 52} />
          <MonaLisa cx={monaCx} cy={monaCy} w={monaW} frame="box" look={monaLook} />
        </g>
      ) : null}
      {spot === "empty" ? <Hooks cx={monaCx} y={hookY} spread={monaW + 52} s={1.2} pale={{ w: monaW + 80, h: 360 }} /> : null}
      {spot === "raphael" ? (
        <g>
          <Hooks cx={monaCx} y={hookY} spread={monaW + 52} />
          <Castiglione cx={monaCx} cy={monaCy + 10} w={230} frame="gilt" />
        </g>
      ) : null}
      {flowers ? (
        <g transform={`translate(${monaCx} ${floorY - 8})`}>
          {[-60, -20, 30, 70].map((dx, i) => (
            <g key={dx} transform={`translate(${dx} 0) rotate(${(i - 1.5) * 12})`}>
              <path d="M 0 0 L 0 -60" stroke="#5E7E4A" strokeWidth={5} />
              <circle cx={0} cy={-66} r={14} fill={["#F2D0D4", "#F4F1EA", "#E9A4AE", "#F2D27A"][i]} stroke="#6B5A4C" strokeWidth={2.5} />
            </g>
          ))}
        </g>
      ) : null}
      {bench ? (
        <g>
          <rect x={720} y={floorY - 6} width={480} height={50} rx={10} fill="#6E3A34" {...L} />
          <rect x={740} y={floorY + 44} width={20} height={60} fill="#4A2A24" />
          <rect x={1160} y={floorY + 44} width={20} height={60} fill="#4A2A24" />
        </g>
      ) : null}
      {light === "dawn" ? <rect x={-400} y={-400} width={W + 800} height={2000} fill="#FFC86A" opacity={0.2} /> : null}
      {light === "dawn" ? (
        <g opacity={0.22}>
          <path d="M 500 -100 L 760 -100 L 1100 1000 L 640 1000 Z" fill="#FFF1C2" />
          <path d="M 1200 -100 L 1340 -100 L 1640 1000 L 1360 1000 Z" fill="#FFF1C2" />
        </g>
      ) : null}
      {light === "evening" ? <rect x={-400} y={-400} width={W + 800} height={2000} fill="#4A3E78" opacity={0.3} /> : null}
      {light === "night" ? <rect x={-400} y={-400} width={W + 800} height={2000} fill="#1E2848" opacity={0.5} /> : null}
      <Veil />
    </g>
  );
};
