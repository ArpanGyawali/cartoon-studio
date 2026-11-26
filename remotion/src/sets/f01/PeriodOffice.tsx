// Shared interior (the "period office"): a panelled room with a desk and a window, re-dressed per
// scene with a few strong props: the acting head's office, Bertillon's lab, Apollinaire's flat, the
// magistrate, Geri's shop (blinds), the Uffizi director, Duveen's London gallery, a Paris dinner.
import React from "react";
import { Glow, L, SignText, Veil, W } from "./common";
import { Canvas } from "./Paintings";
import { Plane, useSetLook } from "../../films/F01/anim/look";

export type OfficeDress = "curator" | "lab" | "flat" | "magistrate" | "shop" | "uffizi" | "duveen" | "dinner";
export const OFFICE = { floorY: 880, desk: { x: 1000, y: 640, w: 760 } } as const;

const WALL: Record<OfficeDress, string> = {
  curator: "#9AA58A", lab: "#B7B9AA", flat: "#C49A6C", magistrate: "#A89A7E", shop: "#C9A27A", uffizi: "#B6A080", duveen: "#7E5A58", dinner: "#8E6A5E",
};

export const PeriodOffice: React.FC<{ dress: OfficeDress; desk?: boolean; blinds?: boolean }> = ({ dress, desk = true, blinds }) => {
  const d = OFFICE.desk;
  const f = OFFICE.floorY;
  useSetLook(dress === "dinner" ? "florenceDim" : "office");
  return (
    <g>
      <rect x={-400} y={-400} width={W + 800} height={2000} fill={WALL[dress]} />
      <rect x={-400} y={600} width={W + 800} height={280} fill="#6E4A30" opacity={0.55} />
      <path d={`M -400 600 L ${W + 400} 600`} {...L} />
      {[-200, 300, 800, 1300, 1800].map((x) => <rect key={x} x={x} y={640} width={360} height={200} fill="none" stroke="#5E3E28" strokeWidth={3} opacity={0.6} />)}
      {/* window */}
      {dress !== "duveen" && dress !== "dinner" ? (
        <g>
          <rect x={120} y={120} width={360} height={420} fill={dress === "shop" ? "#E9D6A8" : "#C6D6DE"} {...L} />
          {/* look v2.1: a soft roofline through the window, on a far plane (blurred, slow parallax) */}
          <clipPath id="offWin"><rect x={122} y={122} width={356} height={416} /></clipPath>
          <g clipPath="url(#offWin)">
            <Plane k={0.3} far>
              <path d="M -80 470 L 60 400 L 180 420 L 220 360 L 330 380 L 380 330 L 520 390 L 700 380 L 700 800 L -80 800 Z" fill={dress === "shop" ? "#CDB98A" : "#A9B6C0"} />
              <rect x={250} y={300} width={22} height={60} fill={dress === "shop" ? "#B8A070" : "#97A3AD"} />
            </Plane>
          </g>
          <path d="M 300 120 L 300 540 M 120 330 L 480 330" stroke="#E8DCC4" strokeWidth={10} />
          <rect x={100} y={100} width={400} height={460} fill="none" stroke="#E8DCC4" strokeWidth={14} />
          {blinds ? (
            <g>
              <rect x={112} y={110} width={376} height={440} fill="#D8C088" {...L} />
              {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M 112 ${150 + i * 40} L 488 ${150 + i * 40}`} stroke="#BFA470" strokeWidth={4} />)}
            </g>
          ) : null}
        </g>
      ) : null}
      {dress === "curator" ? (
        <g>
          <Canvas x={760} y={150} w={300} h={220} kind="landscape" />
          <Canvas x={1420} y={140} w={220} h={290} kind="figure" />
        </g>
      ) : null}
      {dress === "lab" ? (
        <g>
          {/* filing cabinets + a fingerprint chart */}
          {[700, 900].map((x) => (
            <g key={x}>
              <rect x={x} y={180} width={180} height={700} fill="#7A6450" {...L} />
              {Array.from({ length: 6 }).map((_, i) => (
                <g key={i}>
                  <rect x={x + 14} y={196 + i * 112} width={152} height={96} fill="#8E765E" {...L} />
                  <rect x={x + 70} y={238 + i * 112} width={40} height={10} rx={4} fill="#3E3A36" />
                </g>
              ))}
            </g>
          ))}
          <rect x={1300} y={140} width={420} height={300} fill="#F2EAD6" {...L} />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <ellipse cx={1360 + i * 76} cy={230} rx={28} ry={36} fill="none" stroke="#6B5A4C" strokeWidth={3} />
              <ellipse cx={1360 + i * 76} cy={230} rx={16} ry={22} fill="none" stroke="#6B5A4C" strokeWidth={2} />
            </g>
          ))}
          <SignText x={1510} y={380} size={30} color="#6B5A4C">SERVICE D'IDENTITÉ</SignText>
        </g>
      ) : null}
      {dress === "flat" ? (
        <g>
          {/* bookshelves */}
          <rect x={720} y={120} width={1100} height={480} fill="#6E4A30" {...L} />
          {[0, 1, 2].map((r) => (
            <g key={r}>
              <rect x={740} y={140 + r * 150} width={1060} height={130} fill="#4A3020" />
              {Array.from({ length: 22 }).map((_, i) => <rect key={i} x={748 + i * 48} y={150 + r * 150 + (i % 3) * 8} width={40} height={120 - (i % 3) * 8} fill={["#9A4A3A", "#4E6A5A", "#C9A04A", "#5A5A7A", "#8A6A48"][(i + r) % 5]} />)}
            </g>
          ))}
        </g>
      ) : null}
      {dress === "magistrate" ? (
        <g>
          <rect x={1300} y={160} width={480} height={420} fill="#6E4A30" {...L} />
          {[0, 1, 2].map((r) => Array.from({ length: 6 }).map((_, i) => <rect key={`${r}${i}`} x={1320 + i * 76} y={180 + r * 130} width={64} height={110} fill="#D8C8A0" {...L} />))}
          <SignText x={820} y={260} size={44} color="#5E4A36" spacing={6}>PALAIS DE JUSTICE</SignText>
        </g>
      ) : null}
      {dress === "shop" ? (
        <g>
          <SignText x={1100} y={150} size={56} color="#6E4A30" spacing={8}>A. GERI · ANTICHITÀ</SignText>
          <Canvas x={760} y={220} w={240} h={180} kind="landscape" />
          <Canvas x={1080} y={220} w={170} h={230} kind="figure" />
          <Canvas x={1330} y={210} w={260} h={200} kind="still" />
          <path d="M 1680 600 Q 1640 520 1680 440 Q 1720 380 1760 440 Q 1800 520 1760 600 Z" fill="#4E7A8A" {...L} />
        </g>
      ) : null}
      {dress === "uffizi" ? (
        <g>
          <SignText x={1150} y={140} size={46} color="#6E4A30" spacing={8}>R. GALLERIA DEGLI UFFIZI</SignText>
          <rect x={760} y={200} width={280} height={380} fill="none" stroke="#8A6A48" strokeWidth={4} />
          <path d="M 860 560 L 860 400 Q 900 330 940 400 L 940 560 Z" fill="#EDE6D6" {...L} />
          <ellipse cx={900} cy={360} rx={46} ry={56} fill="#EDE6D6" {...L} />
          <Canvas x={1240} y={200} w={300} h={380} kind="figure" />
        </g>
      ) : null}
      {dress === "duveen" ? (
        <g>
          {/* grand London gallery: big gilt frames, red damask, palm */}
          <Canvas x={160} y={120} w={480} h={380} kind="landscape" />
          <Canvas x={760} y={100} w={380} h={460} kind="figure" />
          <Canvas x={1260} y={140} w={480} h={360} kind="sea" />
          <SignText x={960} y={60} size={40} color="#E9D6A8" spacing={8}>DUVEEN BROTHERS · OLD BOND STREET</SignText>
        </g>
      ) : null}
      {dress === "dinner" ? (
        <g>
          <path d="M 960 -60 L 960 80" stroke="#6B5A4C" strokeWidth={5} />
          <ellipse cx={960} cy={130} rx={220} ry={50} fill="#D9B45A" {...L} />
          {[-160, -80, 0, 80, 160].map((x) => <g key={x}><path d={`M ${960 + x} 130 l 0 40`} stroke="#D9B45A" strokeWidth={6} /><circle cx={960 + x} cy={176} r={10} fill="#FFF0B8" /></g>)}
          <Glow id="chand" cx={960} cy={160} r={700} color="#FFD98A" o={0.3} />
          <Canvas x={160} y={160} w={360} h={280} kind="still" />
          <Canvas x={1400} y={160} w={360} h={280} kind="landscape" />
        </g>
      ) : null}
      <rect x={-400} y={f} width={W + 800} height={600} fill={dress === "duveen" ? "#5E3E3A" : "#8A6040"} {...L} />
      {desk ? (
        <g>
          <rect x={d.x} y={d.y} width={d.w} height={34} rx={6} fill="#5E3E28" {...L} />
          <rect x={d.x + 20} y={d.y + 34} width={d.w - 40} height={f - d.y - 14} fill="#6E4A30" {...L} />
          <rect x={d.x + 60} y={d.y + 70} width={260} height={150} fill="none" stroke="#5E3E28" strokeWidth={4} />
          <rect x={d.x + d.w - 320} y={d.y + 70} width={260} height={150} fill="none" stroke="#5E3E28" strokeWidth={4} />
        </g>
      ) : null}
      <Veil />
    </g>
  );
};
