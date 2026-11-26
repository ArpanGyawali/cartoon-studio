// Set 2: the service stairwell inside the Louvre. Narrow stone stair coming down from the left,
// a high window with morning light, and at the bottom right a plain wooden door with a brass
// handle. Open, the door shows a long, quiet ground-floor gallery INSIDE the museum (not the street).
import React from "react";
import { Glow, L, Veil, W } from "./common";
import { Plane, useSetLook } from "../../films/F01/anim/look";

export const STAIR = {
  floorY: 930,
  door: { x: 1340, y: 290, w: 330, h: 640 },
  handle: { x: 1380, y: 640 },
  /** Top of step i (0 = top-left), and its x range. */
  step: (i: number) => ({ x0: -40 + i * 112, x1: 72 + i * 112, y: 520 + i * 41 }),
} as const;

const Gallery: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => {
  const vx = x + w * 0.52;
  const vy = y + h * 0.48;
  return (
    <g>
      <clipPath id="stairGal"><rect x={x} y={y} width={w} height={h} /></clipPath>
      <g clipPath="url(#stairGal)">
        <Plane k={0.45} far>
        <rect x={x - 200} y={y - 200} width={w + 400} height={h + 400} fill="#E9D6B0" />
        <path d={`M ${x} ${y + h} L ${vx - 30} ${vy + 20} L ${vx + 30} ${vy + 20} L ${x + w} ${y + h} Z`} fill="#D2A774" />
        <path d={`M ${x} ${y} L ${vx - 30} ${vy - 70} L ${vx + 30} ${vy - 70} L ${x + w} ${y} Z`} fill="#F4E8CC" />
        <path d={`M ${x} ${y} L ${vx - 30} ${vy - 70} L ${vx - 30} ${vy + 20} L ${x} ${y + h} Z`} fill="#DCC49A" />
        <path d={`M ${x + w} ${y} L ${vx + 30} ${vy - 70} L ${vx + 30} ${vy + 20} L ${x + w} ${y + h} Z`} fill="#E2CCA2" />
        <rect x={vx - 30} y={vy - 70} width={60} height={90} fill="#FFF6DC" />
        {/* receding frames on both walls, a plinth with a bust: it is a museum gallery */}
        {[0.15, 0.4, 0.62].map((t, i) => {
          const lx = x + (vx - 30 - x) * t;
          const sh = (1 - t) * 0.9 + 0.1;
          return (
            <g key={i}>
              <rect x={lx + 6} y={y + 90 * sh + (vy - 70 - y) * t} width={44 * sh} height={70 * sh} fill="#B98A5A" stroke="#8A6A48" strokeWidth={2} />
              <rect x={x + w - (x + w - vx - 30) * t - 50 * sh} y={y + 96 * sh + (vy - 70 - y) * t} width={44 * sh} height={60 * sh} fill="#9AA58A" stroke="#8A6A48" strokeWidth={2} />
            </g>
          );
        })}
        <rect x={x + w * 0.66} y={y + h * 0.6} width={34} height={70} fill="#EFE6D2" stroke="#8A7A66" strokeWidth={2} />
        <ellipse cx={x + w * 0.66 + 17} cy={y + h * 0.6 - 16} rx={14} ry={18} fill="#EFE6D2" stroke="#8A7A66" strokeWidth={2} />
        <path d={`M ${vx} ${vy + 20} L ${vx} ${y + h}`} stroke="#C29866" strokeWidth={3} />
        <Glow id="galGlow" cx={vx} cy={vy} r={240} color="#FFFFFF" o={0.5} />
        </Plane>
      </g>
    </g>
  );
};

export const ServiceStair: React.FC<{ door?: "shut" | "open"; handle?: boolean; pile?: boolean; shadow?: boolean; light?: "morning" | "dim" }> = ({ door = "shut", handle = true, pile, shadow, light = "morning" }) => {
  const d = STAIR.door;
  useSetLook(light === "dim" ? "stairDim" : "stairMorning");
  return (
    <g>
      <rect x={-400} y={-400} width={W + 800} height={2000} fill="#CFC5B3" />
      {/* a few big stone blocks, no texture */}
      {[180, 420, 660].map((y) => <path key={y} d={`M -400 ${y} L ${W + 400} ${y}`} stroke="#BDB29E" strokeWidth={3} />)}
      {[[200, 180], [700, 180], [1100, 180], [460, 420], [940, 420], [1760, 420], [200, 660], [1800, 660]].map(([x, y], i) => <path key={i} d={`M ${x} ${y} L ${x} ${y + 240}`} stroke="#BDB29E" strokeWidth={3} />)}
      {/* high arched window */}
      <path d="M 380 60 L 380 -80 Q 470 -170 560 -80 L 560 60 Z" fill="#FFF0C8" {...L} />
      <path d="M 470 -150 L 470 60" stroke="#CFC5B3" strokeWidth={8} />
      {light === "morning" ? <path d="M 380 60 L 560 60 L 1200 900 L 820 900 Z" fill="#FFE9B0" opacity={0.35} /> : null}
      {/* the stair: big plain steps down from the left */}
      {Array.from({ length: 11 }).map((_, i) => {
        const s = STAIR.step(i);
        return (
          <g key={i}>
            <rect x={s.x0} y={s.y} width={s.x1 - s.x0 + 600} height={44} fill={i % 2 ? "#B5AA96" : "#BCB19D"} />
            <path d={`M ${s.x0} ${s.y} L ${s.x1} ${s.y}`} stroke="#8F846F" strokeWidth={3} />
          </g>
        );
      })}
      <path d="M -60 500 L 1240 990 L 1240 1200 L -60 1200 Z" fill="#AFA48F" />
      {Array.from({ length: 11 }).map((_, i) => {
        const s = STAIR.step(i);
        return <path key={i} d={`M ${s.x0} ${s.y} L ${s.x0} ${s.y + 41} L ${s.x1} ${s.y + 41}`} fill="none" stroke="#8F846F" strokeWidth={3} />;
      })}
      {/* iron handrail on the wall */}
      <path d="M -60 330 L 1240 820" stroke="#3E3A36" strokeWidth={10} strokeLinecap="round" />
      {[100, 500, 900].map((x) => <path key={x} d={`M ${x} ${390 + (x + 60) * 0.377 - 60} l 0 30`} stroke="#3E3A36" strokeWidth={6} />)}
      {/* landing floor */}
      <rect x={1100} y={STAIR.floorY} width={1200} height={400} fill="#B9AE99" {...L} />
      {/* door frame */}
      <rect x={d.x - 30} y={d.y - 30} width={d.w + 60} height={d.h + 30} fill="#A89D88" {...L} />
      {door === "open" ? (
        <g>
          <Gallery x={d.x} y={d.y} w={d.w} h={d.h} />
          {/* the door swung in towards us on its right hinge */}
          <path d={`M ${d.x + d.w} ${d.y} L ${d.x + d.w + 150} ${d.y - 40} L ${d.x + d.w + 150} ${d.y + d.h + 40} L ${d.x + d.w} ${d.y + d.h} Z`} fill="#8A6A48" {...L} />
          <path d={`M ${d.x + d.w + 30} ${d.y + 40} L ${d.x + d.w + 120} ${d.y + 20} L ${d.x + d.w + 120} ${d.y + 300} L ${d.x + d.w + 30} ${d.y + 300} Z`} fill="none" stroke="#6E5236" strokeWidth={3} />
          <path d={`M ${d.x} ${d.y + d.h} L ${d.x - 260} ${d.y + d.h + 150} L ${d.x + d.w + 60} ${d.y + d.h + 150} L ${d.x + d.w} ${d.y + d.h} Z`} fill="#FFF3D0" opacity={0.35} />
        </g>
      ) : (
        <g>
          <rect x={d.x} y={d.y} width={d.w} height={d.h} fill="#8A6A48" {...L} />
          <rect x={d.x + 40} y={d.y + 40} width={d.w - 80} height={240} fill="none" stroke="#6E5236" strokeWidth={4} />
          <rect x={d.x + 40} y={d.y + 340} width={d.w - 80} height={240} fill="none" stroke="#6E5236" strokeWidth={4} />
          <rect x={STAIR.handle.x - 16} y={STAIR.handle.y - 40} width={32} height={80} rx={6} fill="#B08A3E" {...L} />
          {handle ? (
            <g>
              <circle cx={STAIR.handle.x} cy={STAIR.handle.y} r={24} fill="#D9B45A" stroke="#6B5A4C" strokeWidth={3} />
              <circle cx={STAIR.handle.x - 7} cy={STAIR.handle.y - 7} r={6} fill="#FFF0B8" />
            </g>
          ) : (
            <rect x={STAIR.handle.x - 6} y={STAIR.handle.y - 6} width={12} height={12} fill="#3A2E26" />
          )}
        </g>
      )}
      {pile ? (
        <g transform="translate(560 772) rotate(20)">
          {/* the abandoned box, brace and frame, stacked tidily on the steps */}
          <rect x={-120} y={-30} width={260} height={34} fill="#C9A04A" stroke="#6B5A4C" strokeWidth={3} />
          <rect x={-100} y={-64} width={230} height={34} fill="#DCE8EA" stroke="#7E8C90" strokeWidth={3} opacity={0.95} />
          <path d="M -90 -60 L 40 -60" stroke="#FFFFFF" strokeWidth={5} opacity={0.8} />
          <rect x={-80} y={-92} width={200} height={28} fill="#8A6A48" stroke="#6B5A4C" strokeWidth={3} />
          {[-60, 0, 60].map((x) => <circle key={x} cx={x} cy={-104} r={5} fill="#7E8C90" />)}
        </g>
      ) : null}
      {shadow ? <path d="M 120 120 Q 220 60 300 140 L 290 420 Q 210 470 130 420 Z" fill="#3A332E" opacity={0.28} /> : null}
      {light === "dim" ? <rect x={-400} y={-400} width={W + 800} height={2000} fill="#2E2A3A" opacity={0.25} /> : null}
      <Veil />
    </g>
  );
};
