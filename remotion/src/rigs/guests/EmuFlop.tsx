// EmuFlop: the emu rolling on its back in the wheat "like a dog on a lawn" (Case #001 v2, scene 6).
// Same colours and deadpan face as rigs/guests/Emu.tsx, but blissed out: eye shut in a happy arc,
// legs kicking in the air, neck flopped along the ground, a stalk still in the beak.
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { palette } from "../../theme";
import { inked, RigFrame, type RigPlacement } from "../RigFrame";

const C = {
  feather: "#5B4A3C",
  featherDark: "#3F332A",
  featherLight: "#7A6652",
  neck: "#7FA6B8",
  head: "#3A2F28",
  beak: "#4A4440",
  leg: "#7A746A",
};

const BOUNDS: [number, number, number, number] = [-360, -420, 760, 440];

const Leg: React.FC<{ hip: [number, number]; knee: [number, number]; foot: [number, number] }> = ({ hip, knee, foot }) => (
  <g>
    <path d={`M ${hip[0]} ${hip[1]} L ${knee[0]} ${knee[1]} L ${foot[0]} ${foot[1]}`} fill="none" stroke={palette.ink} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
    <path d={`M ${hip[0]} ${hip[1]} L ${knee[0]} ${knee[1]} L ${foot[0]} ${foot[1]}`} fill="none" stroke={C.leg} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
    {[-30, 0, 30].map((a) => (
      <g key={a} transform={`translate(${foot[0]} ${foot[1]}) rotate(${a - 90})`}>
        <path d="M 0 0 L 36 0" stroke={palette.ink} strokeWidth={14} strokeLinecap="round" />
        <path d="M 0 0 L 36 0" stroke={C.leg} strokeWidth={7} strokeLinecap="round" />
      </g>
    ))}
  </g>
);

export const EmuFlop: React.FC<RigPlacement & { seed?: string }> = ({ seed = "flop", ...placement }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const kick = Math.sin(t * 7 + (seed.length % 5)) * 14;
  const roll = Math.sin(t * 3) * 5;
  return (
    <RigFrame {...placement} bounds={BOUNDS} name="EmuFlop">
      <g transform={`rotate(${roll} 0 -90)`}>
        {/* legs up in the air, kicking */}
        <Leg hip={[-40, -150]} knee={[-70 + kick, -270]} foot={[-30 + kick, -360]} />
        <Leg hip={[20, -150]} knee={[50 - kick, -280]} foot={[100 - kick, -350]} />
        {/* neck flopped along the ground to the right */}
        <path d="M 100 -80 C 170 -60 230 -30 290 -40" fill="none" stroke={palette.ink} strokeWidth={50} strokeLinecap="round" />
        <path d="M 100 -80 C 170 -60 230 -30 290 -40" fill="none" stroke={C.neck} strokeWidth={40} strokeLinecap="round" />
        {/* shaggy body on its back, belly up */}
        <path d="M -170 -60 C -180 -150 -90 -200 0 -196 C 100 -192 160 -140 150 -60 C 120 -20 -130 -20 -170 -60 Z" {...inked(C.feather)} />
        <path d="M -130 -150 L -150 -180 L -112 -164 L -100 -200 L -76 -170 L -60 -206 L -40 -172 L -14 -208 L 4 -174 L 34 -204 L 44 -170 L 80 -194 L 82 -160 L 116 -170 L 108 -140" fill="none" stroke={palette.ink} strokeWidth={4} strokeLinejoin="round" />
        <path d="M -120 -110 Q -10 -134 100 -108" fill="none" stroke={C.featherLight} strokeWidth={5} strokeLinecap="round" />
        <path d="M -140 -76 Q -10 -96 120 -74" fill="none" stroke={C.featherDark} strokeWidth={5} strokeLinecap="round" />
        {/* tail tuft */}
        <path d="M -168 -70 L -224 -90 L -190 -54 L -230 -40 L -172 -40 Z" {...inked(C.featherDark)} />
        {/* head on the ground, upside-down bliss */}
        <g transform="translate(320 -54) rotate(160) scale(1.6)">
          <path d="M 18 2 C 34 6 50 8 58 6 C 52 14 34 16 18 12 Z" {...inked("#6E6660", 3.5)} />
          <path d="M -30 0 C -32 -30 -10 -38 8 -36 C 30 -34 40 -18 38 2 C 34 22 6 30 -12 26 C -28 22 -30 12 -30 0 Z" {...inked(C.head)} />
          <path d="M -18 -32 L -24 -50 L -8 -38 L -2 -54 L 6 -38 L 20 -48 L 16 -32 Z" {...inked(C.head, 3)} />
          <path d="M 16 -10 C 36 -14 54 -8 62 2 C 52 8 34 8 16 6 Z" {...inked(C.beak, 3.5)} />
          {/* eye shut in a blissful arc (upside down = a smile) */}
          <circle cx={2} cy={-8} r={17} fill={palette.paper} stroke={palette.ink} strokeWidth={4} />
          <path d="M -12 -12 Q 2 6 16 -12" fill={C.head} stroke={palette.ink} strokeWidth={4} />
          <path d="M 40 8 L 110 30" stroke={palette.ink} strokeWidth={7} strokeLinecap="round" />
          <path d="M 40 8 L 110 30" stroke="#E3B54F" strokeWidth={3.5} strokeLinecap="round" />
          <ellipse cx={116} cy={32} rx={12} ry={5} transform="rotate(18 116 32)" {...inked("#E3B54F", 2.5)} />
        </g>
      </g>
    </RigFrame>
  );
};
