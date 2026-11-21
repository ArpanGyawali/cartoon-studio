// Silhouette test for the Case #005 guests (rig-builder skill): Dave (masks, key poses), the crow
// (every pose + the banded boss) and the chick. Rows: (a) colour on the campus sky, (b) solid black,
// (c) greyscale, (d) 98 px tall black. No two poses may be confused at 98 px.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fonts } from "../theme";
import { Dave, DAVE_ARMS, DAVE_EXPR } from "../rigs/guests/Dave";
import { Crow, type CrowPose } from "../rigs/guests/Crow";
import { CrowChick, type ChickPose } from "../rigs/guests/CrowChick";

type Cell = { name: string; vb: [number, number, number, number]; art: React.ReactNode };

const daveAt = { x: 0, y: 0, scale: 1, facing: 1 as const };
const crowVB: [number, number, number, number] = [-200, -300, 400, 320];
const chickVB: [number, number, number, number] = [-90, -170, 190, 190];

export const E005_CELLS: Cell[] = [
  { name: "Dave frozen (caveman)", vb: [-260, -740, 560, 760], art: <Dave {...daveAt} expr={DAVE_EXPR.frozenUp} arms={DAVE_ARMS.frozen} items={[{ kind: "clipboard", hand: "front", angle: -8 }]} /> },
  { name: "Dave duck (panic)", vb: [-260, -740, 560, 760], art: <Dave {...daveAt} expr={DAVE_EXPR.panic} arms={DAVE_ARMS.duck} sink={20} lean={10} /> },
  { name: "Dave plain mask", vb: [-260, -740, 560, 760], art: <Dave {...daveAt} mask="plain" expr={DAVE_EXPR.smugPeek} arms={DAVE_ARMS.holdMask} items={[{ kind: "caveman", hand: "front", angle: 10 }]} /> },
  { name: "Dave peanuts", vb: [-260, -740, 620, 760], art: <Dave {...daveAt} expr={DAVE_EXPR.hopeful} arms={DAVE_ARMS.offer} items={[{ kind: "peanuts", hand: "front", size: 0.8, offset: [-20, 90] }]} /> },
  { name: "Dave offended", vb: [-260, -740, 620, 760], art: <Dave {...daveAt} expr={DAVE_EXPR.offended} arms={DAVE_ARMS.point} /> },
  ...(["perch", "scream", "fly", "swoop", "point", "scratch"] as CrowPose[]).map((p) => ({ name: `Crow ${p}`, vb: crowVB, art: <Crow x={0} y={0} pose={p} /> })),
  { name: "Boss (band)", vb: crowVB, art: <Crow x={0} y={0} pose="perch" boss band="#FFC857" toothpick /> },
  { name: "Head turned back", vb: crowVB, art: <Crow x={0} y={0} pose="perch" headTurn={-1} /> },
  ...(["sit", "scream", "cling"] as ChickPose[]).map((p) => ({ name: `Chick ${p}`, vb: chickVB, art: <CrowChick x={0} y={0} pose={p} /> })),
];

const COLS = 8;
const CW = 300;
const ROWS = [
  { key: "a", label: "(a) colour", filter: undefined as string | undefined, bg: "#D4E6EC", h: 340 },
  { key: "b", label: "(b) black", filter: "brightness(0)", bg: "#F7F3E9", h: 340 },
  { key: "c", label: "(c) grey", filter: "grayscale(1)", bg: "#BDBDBD", h: 340 },
  { key: "d", label: "(d) 98 px", filter: "brightness(0)", bg: "#F7F3E9", h: 98 },
];

export const SilhouetteE005: React.FC = () => {
  const groups = [E005_CELLS.slice(0, COLS), E005_CELLS.slice(COLS)];
  let top = 20;
  const out: React.ReactNode[] = [];
  groups.forEach((cells, gi) => {
    out.push(<div key={`n${gi}`} style={{ position: "absolute", left: 200, top, display: "flex", fontFamily: fonts.display, fontWeight: 800, fontSize: 24 }}>{cells.map((c) => <div key={c.name} style={{ width: CW, textAlign: "center" }}>{c.name}</div>)}</div>);
    top += 40;
    for (const r of ROWS) {
      out.push(<div key={`l${gi}${r.key}`} style={{ position: "absolute", left: 20, top: top + r.h / 2 - 16, fontFamily: fonts.display, fontWeight: 800, fontSize: 26 }}>{r.label}</div>);
      cells.forEach((c, i) => {
        const [vx, vy, vw, vh] = c.vb;
        const h = r.key === "d" ? 98 : Math.min(r.h - 20, (CW - 20) * (vh / vw));
        const w = (h * vw) / vh;
        out.push(
          <div key={`${gi}${r.key}${i}`} style={{ position: "absolute", left: 200 + i * CW, top, width: CW - 10, height: r.h, background: r.bg, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
            <svg viewBox={`${vx} ${vy} ${vw} ${vh}`} width={w} height={h} style={{ filter: r.filter, overflow: "visible" }}>{c.art}</svg>
          </div>,
        );
      });
      top += r.h + 10;
    }
    top += 30;
  });
  return <AbsoluteFill style={{ background: "#FFFFFF" }}>{out}</AbsoluteFill>;
};
