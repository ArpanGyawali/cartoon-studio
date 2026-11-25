// F01 upload thumbnails (1920x1080 stills). A = the plumber holds the door (locked pair A); B = the empty wall (Test & Compare).
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK } from "../../sketch/kit";
import { Glow } from "../../sets/f01/common";
import { Hooks, MonaLisa } from "../../sets/f01/Paintings";
import { Person, xp, X } from "./cast/Person";
import { GUARD, PERUGGIA, PLUMBER } from "./cast/cast";
import { Palm, ThumbFist } from "./props";

const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill><svg viewBox="0 0 1920 1080" width={1920} height={1080}>{children}</svg></AbsoluteFill>
);

// The hidden painting on the side AWAY from the plumber: a straight-edged panel (thin wood-gold edge; the big gilt frame stayed
// on the stairs) with the cloth slipping off it. Her face looks at us, big enough to be recognised at 160 px.
const HiddenBundle: React.FC = () => (
  <g>
    <g transform="translate(330 760) rotate(-10)">
      <rect x={-250} y={-310} width={500} height={760} fill="#B9832F" stroke={INK} strokeWidth={11} strokeLinejoin="miter" />
      <rect x={-236} y={-296} width={472} height={740} fill="#E3B552" />
      <clipPath id="herpanel"><rect x={-212} y={-272} width={424} height={720} /></clipPath>
      <g clipPath="url(#herpanel)"><g transform="translate(0 236)"><MonaLisa cx={0} cy={0} w={820} frame="none" look={[0.15, 0.1]} smile={0.9} /></g></g>
      <rect x={-212} y={-272} width={424} height={720} fill="none" stroke={INK} strokeWidth={8} />
      {/* the cloth: one corner still over the top, the rest wrapped round the lower half */}
      <path d="M -272 -330 L -110 -330 Q -150 -270 -176 -222 Q -222 -190 -272 -120 Z" fill="#F3EAD2" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d="M -278 92 Q -210 150 -110 176 Q 20 214 120 168 Q 200 130 272 120 L 280 480 L -280 480 Z" fill="#F3EAD2" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d="M -190 -300 Q -205 -240 -246 -200 M -190 190 Q -175 260 -196 340 M 60 214 Q 78 290 60 360 M 200 168 Q 186 240 206 320" fill="none" stroke="#C9B88E" strokeWidth={9} strokeLinecap="round" />
    </g>
    {/* his near arm, over the bundle */}
    <path d="M 640 735 Q 655 930 470 985 L 300 1010" fill="none" stroke={INK} strokeWidth={136} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 640 735 Q 655 930 470 985 L 300 1010" fill="none" stroke="#F3F0E8" strokeWidth={116} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={262} cy={1012} r={62} fill="#D8A273" stroke={INK} strokeWidth={10} />
  </g>
);

export const F01ThumbA: React.FC = () => (
  <Frame>
    <rect width={1920} height={1080} fill="#F0A92E" />
    <Glow id="tAg" cx={900} cy={420} r={1000} color="#FFD873" o={0.9} />
    <rect x={130} y={-40} width={930} height={1200} fill="#7CC7E8" stroke="#8A5A1E" strokeWidth={14} />
    <Glow id="tAs" cx={600} cy={420} r={640} color="#E8F7FF" o={0.9} />
    <path d="M 1060 -60 L 1215 -60 L 1215 1160 L 1060 1160 Z" fill="#7A4A26" stroke={INK} strokeWidth={9} />
    <Person c={PERUGGIA} x={735} y={1420} s={2.5} f={1} e={xp(X.casual, { look: [0.95, -0.1], eyeScale: 1.4, lid: 0 })}
      arms={{ frontElbow: [40, -250], frontHand: [-20, -190], backElbow: [-46, -282], backHand: [-56, -198], frontHidden: true, backHidden: true }} lean={-7} />
    <HiddenBundle />
    <Person c={PLUMBER} x={1440} y={1640} s={2.2} f={-1} e={xp(X.beam, { lid: 0, look: [0.8, 0], eyeScale: 1.15, blush: true })}
      arms={{ frontElbow: [100, -330], frontHand: [152, -330], backElbow: [-150, -270], backHand: [-168, -400] }}
      backProp={<Palm a={-15} skin="#EDB48C" />} backPropOver lean={-6} />
    {[756, 786, 816, 844].map((y, i) => <rect key={y} x={1078 + (i === 3 ? 10 : 0)} y={y - 13} width={64} height={27} rx={13} fill="#EDB48C" stroke={INK} strokeWidth={7} />)}
  </Frame>
);

export const F01ThumbB: React.FC = () => (
  <Frame>
    <rect width={1920} height={1080} fill="#B5322C" />
    <Glow id="tBg" cx={620} cy={480} r={900} color="#E0584A" o={0.8} />
    <rect y={990} width={1920} height={90} fill="#7C201D" />
    <rect x={240} y={210} width={640} height={780} fill="#F3B79F" opacity={0.75} />
    <Hooks cx={560} y={170} spread={500} s={2.2} pale={{ w: 640, h: 780 }} />
    <Person c={GUARD} x={1390} y={1620} s={2.4} f={1} e={xp(X.smug, { look: [-0.2, 0.1], lid: 0.4 })}
      arms={{ frontElbow: [128, -300], frontHand: [76, -236], backElbow: [-175, -300], backHand: [-160, -440] }}
      backProp={<g transform="scale(1.3)"><ThumbFist a={-40} /></g>} backPropOver lean={-4} />
  </Frame>
);
