// Sitcom-style living room for the joke sketches (1080x1920 world), style B softened like SketchKitchen:
// muted colours, thin brown lines, so the 5 px-ink cast stays the focus. Layers: LivingRoomBack (walls,
// window, sofa, the wall extinguisher), then the characters, then LivingRoomFront (coffee table).
// The red extinguisher is a plant (Sketch #006): it is drawn brighter than the rest of the room on purpose.
import React from "react";
import { WallExtinguisher } from "../sketch/kit";

export const L = { stroke: "#6B5A4C", strokeWidth: 3.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export const LR = {
  window: { x: 40, y: 400, w: 420, h: 640 },
  extinguisher: { x: 850, y: 1010 },
  tableTop: 1440,
} as const;

/** What the window shows: the neighbour's house corner, roses, the kerb. `children` adds things (her car). */
export const WindowStreet: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const { x, y, w, h } = LR.window;
  return (
    <g>
      <clipPath id="lrwin"><rect x={x} y={y} width={w} height={h} /></clipPath>
      <g clipPath="url(#lrwin)">
        <rect x={x} y={y} width={w} height={h} fill="#F4C79A" />
        <circle cx={x + 90} cy={y + 150} r={48} fill="#FBE2B0" />
        {/* the neighbour's house, perfectly fine */}
        <rect x={x + 170} y={y + 210} width={300} height={300} fill="#C9B6A0" {...L} />
        <path d={`M ${x + 150} ${y + 222} L ${x + 330} ${y + 100} L ${x + 500} ${y + 222} Z`} fill="#A86B5B" {...L} />
        <rect x={x + 220} y={y + 270} width={80} height={80} fill="#F6E5B8" {...L} />
        <path d={`M ${x + 260} ${y + 270} L ${x + 260} ${y + 350} M ${x + 220} ${y + 310} L ${x + 300} ${y + 310}`} {...L} />
        <rect x={x + 340} y={y + 360} width={70} height={150} fill="#7E8C9A" {...L} />
        {/* roses */}
        {[[x + 200, y + 490], [x + 250, y + 480], [x + 300, y + 495]].map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={30} fill="#86A877" {...L} />
            <circle cx={cx - 8} cy={cy - 10} r={8} fill="#D9606A" />
            <circle cx={cx + 12} cy={cy + 4} r={7} fill="#D9606A" />
          </g>
        ))}
        <rect x={x} y={y + 510} width={w} height={60} fill="#B4C79C" />
        <rect x={x} y={y + 570} width={w} height={14} fill="#CFC6B8" {...L} />
        <rect x={x} y={y + 584} width={w} height={80} fill="#9A9A9E" />
        {children}
      </g>
    </g>
  );
};

export const LivingRoomBack: React.FC<{ windowExtra?: React.ReactNode; extinguisher?: "on" | "gleam" | "gone" }> = ({ windowExtra, extinguisher = "on" }) => {
  const { x, y, w, h } = LR.window;
  return (
    <g>
      <rect width={1080} height={1920} fill="#E6D3BB" />
      {/* soft wallpaper stripes */}
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 96 + 30} y={56} width={30} height={1300} fill="#DFCBB1" />)}
      <rect width={1080} height={56} fill="#F1E4CC" {...L} />
      <rect x={0} y={1180} width={1080} height={22} fill="#F1E4CC" {...L} />
      {/* window + curtains */}
      <rect x={x - 18} y={y - 18} width={w + 36} height={h + 36} fill="#F1E4CC" {...L} />
      <WindowStreet>{windowExtra}</WindowStreet>
      <path d={`M ${x + w / 2} ${y} L ${x + w / 2} ${y + h} M ${x} ${y + h * 0.45} L ${x + w} ${y + h * 0.45}`} stroke="#F1E4CC" strokeWidth={14} />
      <rect x={x} y={y} width={w} height={h} fill="none" {...L} />
      <rect x={x - 30} y={y + h + 14} width={w + 60} height={22} rx={6} fill="#F1E4CC" {...L} />
      <path d={`M ${x - 40} ${y - 50} L ${x + w + 40} ${y - 50}`} {...L} strokeWidth={8} />
      <path d={`M ${x - 40} ${y - 46} L ${x + 50} ${y - 46} Q ${x + 30} ${y + 300} ${x + 60} ${y + h + 60} L ${x - 40} ${y + h + 60} Z`} fill="#B98C95" {...L} />
      <path d={`M ${x + w + 40} ${y - 46} L ${x + w - 50} ${y - 46} Q ${x + w - 30} ${y + 300} ${x + w - 60} ${y + h + 60} L ${x + w + 40} ${y + h + 60} Z`} fill="#B98C95" {...L} />
      {/* framed picture (a heart, he is trying) */}
      <rect x={560} y={330} width={190} height={150} fill="#F7EFE0" {...L} />
      <rect x={575} y={345} width={160} height={120} fill="#D9A9A9" />
      <path d="M 655 440 C 615 412 620 372 655 392 C 690 372 695 412 655 440 Z" fill="#F7EFE0" />
      {/* shelf with a plant */}
      <rect x={800} y={560} width={220} height={16} fill="#C8A47E" {...L} />
      <path d="M 870 560 L 878 500 L 942 500 L 950 560 Z" fill="#C97F5E" {...L} />
      <path d="M 910 500 q -30 -60 -60 -70 M 910 500 q 10 -70 40 -90 M 910 500 q 40 -30 80 -30" stroke="#7FA273" strokeWidth={12} strokeLinecap="round" fill="none" />
      {/* floor lamp */}
      <path d="M 1010 760 L 1010 1380" {...L} strokeWidth={6} />
      <path d="M 950 760 L 1070 760 L 1040 660 L 980 660 Z" fill="#F2D49B" {...L} />
      {/* the plant: red extinguisher on the wall */}
      {extinguisher !== "gone" ? <WallExtinguisher x={LR.extinguisher.x} y={LR.extinguisher.y} s={1} gleam={extinguisher === "gleam"} /> : <WallExtinguisher x={LR.extinguisher.x} y={LR.extinguisher.y} empty />}
      {/* sofa behind the actor */}
      <rect x={100} y={1110} width={680} height={190} rx={40} fill="#8FA3AE" {...L} />
      <rect x={70} y={1220} width={110} height={190} rx={34} fill="#8299A5" {...L} />
      <rect x={700} y={1220} width={110} height={190} rx={34} fill="#8299A5" {...L} />
      <rect x={170} y={1280} width={540} height={110} rx={20} fill="#9BB0BB" {...L} />
      <rect x={210} y={1150} width={130} height={110} rx={26} fill="#E2B05C" {...L} transform="rotate(-8 275 1205)" />
      {/* floor + rug */}
      <rect x={0} y={1400} width={1080} height={520} fill="#B98F6C" {...L} />
      {[1500, 1640, 1820].map((yy) => <path key={yy} d={`M 0 ${yy} L 1080 ${yy}`} stroke="#A98060" strokeWidth={3} />)}
      <ellipse cx={560} cy={1600} rx={480} ry={110} fill="#C78A80" {...L} />
      <ellipse cx={560} cy={1600} rx={400} ry={78} fill="none" stroke="#E2B3A6" strokeWidth={6} />
    </g>
  );
};

/** Coffee table in front of the actor (the candle is placed by the shot, on top of this). */
export const LivingRoomFront: React.FC<{ x?: number }> = ({ x = 560 }) => (
  <g>
    <rect x={x} y={LR.tableTop} width={500} height={34} rx={8} fill="#A9744E" {...L} />
    <rect x={x + 20} y={LR.tableTop + 34} width={460} height={60} fill="#8E5F3E" {...L} />
    <path d={`M ${x + 40} ${LR.tableTop + 94} L ${x + 40} ${LR.tableTop + 200} M ${x + 460} ${LR.tableTop + 94} L ${x + 460} ${LR.tableTop + 200}`} {...L} strokeWidth={14} />
  </g>
);
