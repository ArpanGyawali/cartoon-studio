// Rabbit: tiny cheerful guest (Case #001 v2, the rabbits coming through the knocked-down fence).
// 5 parts: back ear, body + white scut, head with front ear, eye and nose, front paw (waves).
// Facing right. Poses: hop (mid-air, legs tucked), sit, wave (sitting up, front paw waving).
import React from "react";
import { random, useCurrentFrame } from "remotion";
import { colors, palette } from "../../theme";
import { inked, RigFrame, type RigPlacement } from "../RigFrame";

export type RabbitPose = "hop" | "sit" | "wave";

const FUR = ["#9C8670", "#8A7560", "#A8957E"];
const BOUNDS: [number, number, number, number] = [-140, -300, 300, 320];
export const RABBIT_HEIGHT = 250;

export const Rabbit: React.FC<RigPlacement & { pose?: RabbitPose; seed?: string }> = ({ pose = "hop", seed = "rabbit", ...placement }) => {
  const frame = useCurrentFrame();
  const fur = FUR[Math.floor(random(`${seed}-fur`) * FUR.length)];
  const hop = pose === "hop";
  const up = pose === "wave";
  const lift = hop ? -40 : 0;
  const bodyRot = hop ? -16 : up ? -38 : 0;
  const wave = Math.sin(frame / 3) * 18;
  return (
    <RigFrame {...placement} bounds={BOUNDS} name="Rabbit">
      <g transform={`translate(0 ${lift})`}>
        {/* hind foot */}
        <ellipse cx={hop ? -40 : -10} cy={hop ? -14 : -10} rx={42} ry={14} transform={hop ? "rotate(24 -40 -14)" : undefined} {...inked(fur)} />
        <g transform={`rotate(${bodyRot} -20 -40)`}>
          {/* back ear */}
          <path d="M 34 -150 C 10 -220 14 -270 30 -276 C 46 -270 54 -214 50 -150 Z" {...inked(fur)} />
          {/* body */}
          <ellipse cx={-10} cy={-70} rx={70} ry={58} {...inked(fur)} />
          <circle cx={-76} cy={-80} r={20} {...inked(colors.paper)} />
          {/* head */}
          <ellipse cx={48} cy={-128} rx={46} ry={40} {...inked(fur)} />
          {/* front ear with pink inside */}
          <path d="M 52 -152 C 50 -230 66 -268 84 -268 C 98 -260 94 -210 74 -152 Z" {...inked(fur)} />
          <path d="M 64 -170 C 66 -220 76 -248 84 -248 C 88 -232 82 -200 72 -170 Z" fill="#E8A9A0" />
          {/* eye: big and cheerful */}
          <circle cx={62} cy={-136} r={12} fill={colors.paper} stroke={palette.ink} strokeWidth={3.5} />
          <circle cx={66} cy={-136} r={6} fill={palette.ink} />
          <circle cx={68} cy={-139} r={2} fill={colors.paper} />
          <circle cx={92} cy={-120} r={6} fill="#C9786E" stroke={palette.ink} strokeWidth={2.5} />
          <path d="M 76 -106 Q 84 -98 92 -106" fill="none" stroke={palette.ink} strokeWidth={3.5} strokeLinecap="round" />
          {/* front paw */}
          {up ? (
            <g transform={`rotate(${-60 + wave} 30 -80)`}>
              <path d="M 30 -80 L 30 -150" stroke={palette.ink} strokeWidth={22} strokeLinecap="round" />
              <path d="M 30 -80 L 30 -150" stroke={fur} strokeWidth={14} strokeLinecap="round" />
            </g>
          ) : (
            <ellipse cx={hop ? 50 : 34} cy={hop ? -30 : -14} rx={20} ry={11} {...inked(fur)} />
          )}
        </g>
      </g>
    </RigFrame>
  );
};
