// Sitcom-style kitchen for the joke sketches (1080x1920 world). Softened on purpose: muted colours and
// thin brown lines, so the house-style cast (5 px ink) stays the focus. Two layers: KitchenBack, then the
// characters, then KitchenFront (counter + things on it) so a character can stand behind the counter.
import React from "react";

const L = { stroke: "#6B5A4C", strokeWidth: 3.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export const COUNTER_TOP = 1180;

export const KitchenBack: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill="#EBDDBF" />
    <rect width={1080} height={56} fill="#F4EAD3" {...L} />
    {/* window, evening */}
    <rect x={80} y={470} width={320} height={390} fill="#F2C08C" {...L} />
    <circle cx={300} cy={600} r={46} fill="#FBE6B2" />
    <path d="M 80 760 L 400 760 L 400 860 L 80 860 Z" fill="#E7B07F" />
    <path d="M 240 470 L 240 860 M 80 665 L 400 665" stroke="#F4EAD3" strokeWidth={12} />
    <rect x={80} y={470} width={320} height={390} fill="none" {...L} />
    <path d="M 70 690 L 410 690 L 410 800 Q 375 830 340 800 Q 305 830 270 800 Q 240 830 205 800 Q 170 830 140 800 Q 105 830 70 800 Z" fill="#D98E7E" {...L} />
    <rect x={62} y={856} width={356} height={20} rx={6} fill="#F4EAD3" {...L} />
    {/* clock */}
    <circle cx={240} cy={330} r={58} fill="#FBF6EA" {...L} />
    <path d="M 240 330 L 240 292 M 240 330 L 266 342" {...L} strokeWidth={5} />
    {/* fridge */}
    <rect x={-20} y={640} width={232} height={830} rx={22} fill="#DDE3E0" {...L} />
    <path d="M -20 920 L 212 920" {...L} />
    <rect x={180} y={720} width={12} height={130} rx={5} fill="#B9C2BE" {...L} />
    <rect x={180} y={960} width={12} height={170} rx={5} fill="#B9C2BE" {...L} />
    <rect x={40} y={980} width={80} height={100} fill="#FBF6EA" {...L} transform="rotate(-6 80 1030)" />
    <path d="M 56 1050 L 80 1010 L 104 1050 Z M 66 1050 L 66 1072 L 94 1072 L 94 1050" fill="none" {...L} transform="rotate(-6 80 1030)" />
    <rect x={30} y={760} width={34} height={24} rx={4} fill="#E9A35B" />
    <circle cx={120} cy={800} r={13} fill="#7FB0C9" />
    {/* upper cabinets */}
    <rect x={470} y={430} width={620} height={390} fill="#A9C2B8" {...L} />
    <path d="M 676 430 L 676 820 M 882 430 L 882 820" {...L} />
    <circle cx={655} cy={790} r={8} fill="#D9C7A0" {...L} />
    <circle cx={697} cy={790} r={8} fill="#D9C7A0" {...L} />
    <circle cx={903} cy={790} r={8} fill="#D9C7A0" {...L} />
    {/* backsplash tiles */}
    <rect x={470} y={820} width={620} height={COUNTER_TOP - 820} fill="#F3E9D4" {...L} />
    {[880, 940, 1000, 1060, 1120].map((y) => <path key={y} d={`M 470 ${y} L 1080 ${y}`} stroke="#E0D2B4" strokeWidth={2} />)}
    {[530, 590, 650, 710, 770, 830, 890, 950, 1010, 1070].map((x) => <path key={x} d={`M ${x} 820 L ${x} ${COUNTER_TOP}`} stroke="#E0D2B4" strokeWidth={2} />)}
    {/* pendant lamp */}
    <path d="M 760 0 L 760 250" {...L} />
    <path d="M 700 320 Q 760 220 820 320 Z" fill="#E7C27A" {...L} />
    {/* floor */}
    <rect x={0} y={1460} width={1080} height={460} fill="#C4997A" {...L} />
    {[1560, 1690, 1850].map((y) => <path key={y} d={`M 0 ${y} L 1080 ${y}`} stroke="#B38868" strokeWidth={3} />)}
  </g>
);

export const KitchenFront: React.FC = () => (
  <g>
    {/* things on the counter, kept clear of the middle where a character stands */}
    <rect x={500} y={1100} width={34} height={80} rx={6} fill="#F3E9D4" {...L} />
    <rect x={500} y={1092} width={34} height={14} rx={3} fill="#C9553E" {...L} />
    <rect x={542} y={1112} width={30} height={68} rx={6} fill="#F3E9D4" {...L} />
    <rect x={542} y={1104} width={30} height={12} rx={3} fill="#E0A12F" {...L} />
    <rect x={580} y={1120} width={28} height={60} rx={6} fill="#F3E9D4" {...L} />
    <rect x={580} y={1112} width={28} height={12} rx={3} fill="#5E8F5A" {...L} />
    <path d="M 950 1180 L 960 1090 L 1060 1090 L 1070 1180 Z" fill="#BFC5CA" {...L} />
    <rect x={970} y={1066} width={80} height={26} rx={8} fill="#9AA1A8" {...L} />
    <path d="M 1010 1066 L 1010 1040" {...L} strokeWidth={8} />
    {/* worktop and cabinets */}
    <rect x={455} y={COUNTER_TOP} width={640} height={34} fill="#CFAE8A" {...L} />
    <rect x={470} y={COUNTER_TOP + 34} width={620} height={1470 - COUNTER_TOP - 34} fill="#9DBAAF" {...L} />
    <path d="M 676 1214 L 676 1470 M 882 1214 L 882 1470" {...L} />
    <rect x={630} y={1250} width={30} height={10} rx={4} fill="#D9C7A0" {...L} />
    <rect x={692} y={1250} width={30} height={10} rx={4} fill="#D9C7A0" {...L} />
    <rect x={898} y={1250} width={30} height={10} rx={4} fill="#D9C7A0" {...L} />
  </g>
);
