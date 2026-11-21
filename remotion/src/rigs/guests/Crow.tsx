// American crow, house style (Case #005). Plain SVG <g>, feet at (0, 0), facing right, ~200 units
// tall perched. Parts: tail, back wing, legs (+ optional leg band), body, front wing, head (big,
// with tuft), eyes, block brows, two-part beak. Blue-black fills with lighter feather edges so the
// silhouette and the wing read on light skies; the eyes are big white cartoon eyes (the acting).
//   pose     perch | scream | fly | swoop | point | scratch
//   headTurn 1 = head faces the same way as the body, -1 = head turned back over the shoulder
//   brow     -1 worried .. 0 flat .. 1 furious (inner ends down); browRaise lifts both
//   boss     the crime-boss crow: shaggier tuft, notched crest, heavy lids, saturated yellow leg band, toothpick
// Crows scream and swoop past; they never strike anyone (episodes/005 script v4.1).
import React from "react";

const INK = "#1B1B1E";
export const CROW = {
  body: "#2A2E38",
  wing: "#3A4152",
  edge: "#5B6578",
  beak: "#4E5361",
  leg: "#3B3F49",
  mouth: "#B8404A",
  tongue: "#E57C86",
  brow: "#0D0E12",
};

export type CrowPose = "perch" | "scream" | "fly" | "swoop" | "point" | "scratch";

export type CrowProps = {
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  pose?: CrowPose;
  headTurn?: 1 | -1;
  /** Extra head rotation in degrees (+ = chin down / forward). */
  headTilt?: number;
  /** 0 closed .. 1 wide open (default comes from the pose). */
  beak?: number;
  lid?: number;
  /** Pupil direction, -1..1 each (x + = the way the head faces). */
  look?: [number, number];
  eyeScale?: number;
  pupilScale?: number;
  brow?: number;
  browRaise?: number;
  band?: string;
  /** 0..1: a small sparkle on the leg band (its first appearance). */
  bandGlint?: number;
  boss?: boolean;
  toothpick?: boolean;
  /** Something in the beak. */
  snack?: "fry";
  /** Feathers ruffled up (screaming, outraged). */
  ruffle?: boolean;
  /** Draw the whole bird as one flat colour (silhouette tests, distant flock). */
  flat?: string;
  /** Body rotation in degrees on top of the pose. */
  rotate?: number;
};

const ink = (fill: string, w = 4.5) => ({ fill, stroke: INK, strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
const line = (w: number, color = INK) => ({ fill: "none", stroke: color, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

const BODY = "M 44 -122 C 22 -156 -58 -146 -74 -104 C -88 -66 -68 -30 -30 -26 C 12 -22 50 -50 56 -88 C 58 -102 54 -114 44 -122 Z";
const TAIL = "M -58 -66 L -138 -12 L -126 0 L -112 -8 L -104 8 L -90 -2 L -80 10 L -38 -40 Z";
const WING_FOLD = "M 36 -108 C 0 -122 -52 -104 -80 -62 L -126 -22 C -100 -30 -86 -24 -70 -34 C -50 -26 -30 -40 -6 -50 C 22 -62 38 -82 36 -108 Z";
// raised (screaming): the folded wing lifted out from the shoulder
const WING_UP = "M 30 -112 C 0 -150 -50 -168 -96 -176 L -84 -160 L -108 -152 L -86 -140 L -104 -128 L -76 -122 L -88 -106 C -50 -100 -10 -86 14 -82 C 30 -88 36 -100 30 -112 Z";
// spread (flying): a big fan up and back
const WING_SPREAD = "M 18 -110 C 0 -190 -70 -262 -150 -284 L -128 -258 L -160 -250 L -126 -232 L -152 -218 L -114 -206 L -134 -186 L -94 -178 L -104 -158 L -60 -144 C -36 -126 -8 -112 18 -110 Z";
// swept back (swooping)
const WING_BACK = "M 30 -112 C -10 -140 -90 -150 -180 -130 L -156 -116 L -186 -102 L -148 -94 L -170 -78 L -128 -76 L -140 -60 L -88 -66 C -40 -72 0 -84 30 -112 Z";
// pointing: the wing held forward like an arm, primaries as fingers
const WING_POINT = "M 30 -110 C 50 -112 90 -104 128 -100 L 168 -102 L 150 -92 L 174 -88 L 150 -80 L 166 -72 L 130 -72 C 92 -70 50 -66 10 -60 C -10 -70 4 -100 30 -110 Z";

const HEAD = { x: 38, y: -142, rx: 52, ry: 48 };

const Eye: React.FC<{ cx: number; cy: number; rx: number; ry: number; lid: number; look: [number, number]; pupil: number; flat?: string }> = ({ cx, cy, rx, ry, lid, look, pupil, flat }) => {
  if (flat) return null;
  if (lid >= 0.92) return <path d={`M ${cx - rx} ${cy} Q ${cx} ${cy + ry * 0.6} ${cx + rx} ${cy}`} {...line(4)} stroke="#EDEFF3" />;
  const pr = 8 * pupil * (rx / 16);
  const px = cx + look[0] * (rx - pr) * 0.85;
  const py = cy + look[1] * (ry - pr) * 0.7 + lid * ry * 0.3;
  const cut = cy - ry + 2 * ry * lid;
  const hw = rx * Math.sqrt(Math.max(0, 1 - ((cut - cy) / ry) ** 2));
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#FFFFFF" />
      <circle cx={px} cy={py} r={pr} fill={INK} />
      <circle cx={px + pr * 0.35} cy={py - pr * 0.38} r={Math.max(1.5, pr * 0.3)} fill="#FFFFFF" />
      {lid > 0.02 ? <path d={`M ${cx - hw} ${cut} A ${rx} ${ry} 0 ${cut > cy ? 1 : 0} 1 ${cx + hw} ${cut} Z`} {...ink(CROW.body, 3.5)} /> : null}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} {...line(3.5)} />
    </g>
  );
};

/**
 * Brow acting without floating bars (v2, 2026-11-21: block brows over the white eyes read as glasses).
 *   brow > 0  angry: a slanted upper lid in body colour cuts across the eye, inner end low (a glare)
 *   brow < 0  worried: the slant flips (inner end high)
 *   raise     a thin light arc floats above the eye (surprise); it never touches the other eye
 * innerDir: +1 when the inner end (towards the beak side / the other eye) is to the right.
 */
const BrowLid: React.FC<{ cx: number; cy: number; rx: number; ry: number; innerDir: 1 | -1; brow: number; raise: number; flat?: string }> = ({ cx, cy, rx, ry, innerDir, brow, raise, flat }) => {
  const id = React.useId().replace(/:/g, "");
  if (flat) return null;
  const out: React.ReactNode[] = [];
  const b = Math.max(-1, Math.min(1, brow)) * Math.max(0, 1 - raise * 0.9);
  if (Math.abs(b) > 0.05) {
    // the cut line: through the eye's upper part, slanted by brow
    const mid = cy - ry * (0.62 - Math.abs(b) * 0.36);
    const slope = b * ry * 0.75;
    const ix = cx + innerDir * rx * 1.3;
    const ox = cx - innerDir * rx * 1.3;
    const iy = mid + slope * 0.5;
    const oy = mid - slope * 0.5;
    out.push(
      <clipPath key="c" id={`cb${id}`}>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} />
      </clipPath>,
      <path key="l" d={`M ${ox} ${oy} L ${ix} ${iy} L ${ix} ${cy - ry - 4} L ${ox} ${cy - ry - 4} Z`} fill={CROW.body} clipPath={`url(#cb${id})`} />,
      <path key="e" d={`M ${ox} ${oy} L ${ix} ${iy}`} {...line(6)} clipPath={`url(#cb${id})`} />,
    );
  }
  if (raise > 0.15) {
    const ay = cy - ry - 10 - raise * 10;
    out.push(<path key="r" d={`M ${cx - rx * 0.8} ${ay + 6} Q ${cx} ${ay - 8} ${cx + rx * 0.8} ${ay + 6}`} {...line(4, "#8A93A6")} />);
  }
  return <g>{out}</g>;
};

export const Crow: React.FC<CrowProps> = ({
  x, y, scale = 1, facing = 1, pose = "perch", headTurn = 1, headTilt = 0, beak, lid, look = [0.5, 0], eyeScale = 1, pupilScale = 1,
  brow, browRaise = 0, band, bandGlint = 0, boss, toothpick, snack, ruffle, flat, rotate = 0,
}) => {
  const P = {
    perch: { rot: 0, head: [0, 0], tilt: 0, beak: 0, wing: WING_FOLD, back: null as string | null, legs: true, lid: 0.1, brow: 0.2 },
    scream: { rot: -6, head: [14, 6], tilt: 10, beak: 1, wing: WING_UP, back: null, legs: true, lid: 0, brow: 1 },
    fly: { rot: -12, head: [8, 4], tilt: 6, beak: 0.15, wing: WING_SPREAD, back: WING_SPREAD, legs: false, lid: 0, brow: 0.5 },
    swoop: { rot: 24, head: [12, 0], tilt: -8, beak: 1, wing: WING_BACK, back: WING_BACK, legs: false, lid: 0, brow: 1 },
    point: { rot: 8, head: [22, 6], tilt: 4, beak: 0.15, wing: WING_POINT, back: null, legs: true, lid: 0.35, brow: 0.8 },
    scratch: { rot: -4, head: [-2, 2], tilt: -18, beak: 0, wing: WING_FOLD, back: null, legs: true, lid: 0.6, brow: -0.2 },
  }[pose];
  const fill = (c: string) => flat ?? c;
  const open = beak ?? P.beak;
  const lidV = lid ?? (boss ? 0.42 : P.lid);
  const browV = brow ?? (boss ? 0.9 : P.brow);
  const hx = HEAD.x + P.head[0];
  const hy = HEAD.y + P.head[1];
  const tilt = P.tilt + headTilt;
  const er = eyeScale;
  const frontEye = { cx: hx + 22, cy: hy - 8, rx: 16 * er, ry: 20 * er };
  const backEye = { cx: hx - 8, cy: hy - 10, rx: 12.5 * er, ry: 18 * er };
  const beakBase = { x: hx + 40, y: hy + 2 };
  const ang = open * 48;
  const tuft = boss
    ? `M ${hx - 40} ${hy - 26} L ${hx - 60} ${hy - 62} L ${hx - 34} ${hy - 50} L ${hx - 36} ${hy - 84} L ${hx - 14} ${hy - 56} L ${hx - 4} ${hy - 80} L ${hx + 4} ${hy - 62} L ${hx + 2} ${hy - 44} Z`
    : `M ${hx - 34} ${hy - 30} L ${hx - 46} ${hy - 58} L ${hx - 24} ${hy - 46} L ${hx - 16} ${hy - 66} L ${hx - 4} ${hy - 44} Z`;
  const head = (
    <g transform={`rotate(${tilt} ${hx - 10} ${hy + 30})`}>
      {/* beak: mouth interior behind, lower half rotates open, upper half fixed */}
      {open > 0.05 && !flat ? (
        <path d={`M ${beakBase.x - 4} ${beakBase.y - 12} L ${beakBase.x + 70} ${beakBase.y - 2} L ${beakBase.x - 4} ${beakBase.y + 14} Z`} transform={`rotate(${ang / 2} ${beakBase.x} ${beakBase.y})`} fill={CROW.mouth} />
      ) : null}
      <g transform={`rotate(${ang} ${beakBase.x} ${beakBase.y})`}>
        <path d={`M ${beakBase.x - 6} ${beakBase.y} Q ${beakBase.x + 34} ${beakBase.y - 2} ${beakBase.x + 64} ${beakBase.y + 2} Q ${beakBase.x + 34} ${beakBase.y + 16} ${beakBase.x - 6} ${beakBase.y + 14} Z`} {...ink(fill(CROW.beak))} />
        {open > 0.3 && !flat ? <path d={`M ${beakBase.x + 6} ${beakBase.y + 2} Q ${beakBase.x + 24} ${beakBase.y - 6} ${beakBase.x + 40} ${beakBase.y + 2}`} {...line(6, CROW.tongue)} /> : null}
      </g>
      {snack === "fry" && !flat ? (
        <g transform={`rotate(${ang * 0.5 - 8} ${beakBase.x + 40} ${beakBase.y})`}>
          <rect x={beakBase.x + 26} y={beakBase.y - 8} width={74} height={14} rx={3} {...ink("#F2C14E", 3.5)} />
        </g>
      ) : null}
      {/* head + tuft */}
      <path d={tuft} {...ink(fill(CROW.body))} />
      <ellipse cx={hx} cy={hy} rx={HEAD.rx} ry={HEAD.ry} {...ink(fill(CROW.body))} />
      {ruffle && !flat ? <path d={`M ${hx - 54} ${hy + 8} l -14 4 M ${hx - 50} ${hy - 18} l -16 -6 M ${hx + 8} ${hy - 50} l 2 -14`} {...line(4, CROW.edge)} /> : null}
      <path d={`M ${beakBase.x - 4} ${beakBase.y - 14} Q ${beakBase.x + 36} ${beakBase.y - 22} ${beakBase.x + 72} ${beakBase.y - 2} Q ${beakBase.x + 36} ${beakBase.y + 2} ${beakBase.x - 4} ${beakBase.y + 4} Z`} {...ink(fill(CROW.beak))} />
      {!flat ? <path d={`M ${beakBase.x + 10} ${beakBase.y - 12} q 18 -4 34 0`} {...line(3, "#7A8090")} /> : null}
      {toothpick && !flat ? <path d={`M ${beakBase.x + 6} ${beakBase.y + 4} L ${beakBase.x + 52} ${beakBase.y + 26}`} {...line(4.5, "#E3C38E")} /> : null}
      <Eye {...backEye} lid={lidV} look={look} pupil={pupilScale} flat={flat} />
      <Eye {...frontEye} lid={lidV} look={look} pupil={pupilScale} flat={flat} />
      {lidV < 0.92 ? (
        <g>
          <BrowLid {...backEye} innerDir={1} brow={browV} raise={browRaise} flat={flat} />
          <BrowLid {...frontEye} innerDir={-1} brow={browV} raise={browRaise} flat={flat} />
          {!flat ? <ellipse cx={backEye.cx} cy={backEye.cy} rx={backEye.rx} ry={backEye.ry} {...line(3.5)} /> : null}
          {!flat ? <ellipse cx={frontEye.cx} cy={frontEye.cy} rx={frontEye.rx} ry={frontEye.ry} {...line(3.5)} /> : null}
        </g>
      ) : null}
      {boss && !flat ? <path d={`M ${frontEye.cx + 4} ${frontEye.cy - frontEye.ry - 22} l 10 50`} {...line(3.5, "#8A93A6")} /> : null}
    </g>
  );
  const flipHead = headTurn === -1;
  return (
    <g transform={`translate(${x} ${y}) scale(${facing * scale} ${scale})`}>
      <g transform={`rotate(${P.rot + rotate} 0 -80)`}>
        {P.back ? <path d={P.back} transform="translate(26 -6) scale(0.92)" {...ink(fill(CROW.body))} /> : null}
        <path d={TAIL} {...ink(fill(CROW.wing))} />
        {P.legs ? (
          <g>
            {pose === "scratch" ? (
              <path d="M -6 -34 L -12 0" {...line(12)} />
            ) : (
              <path d="M -6 -34 L -12 0 M 16 -36 L 18 0" {...line(12)} />
            )}
            {pose === "scratch" ? (
              <path d="M -6 -34 L -12 0" {...line(6, fill(CROW.leg))} />
            ) : (
              <path d="M -6 -34 L -12 0 M 16 -36 L 18 0" {...line(6, fill(CROW.leg))} />
            )}
            <path d={pose === "scratch" ? "M -28 0 L 4 0 M -12 0 L -20 8" : "M -28 0 L 4 0 M -12 0 L -20 8 M 4 0 L 36 0 M 18 0 L 10 8"} {...line(5, fill(CROW.leg))} />
            {band ? (
              <g transform={pose === "scratch" ? "rotate(-60 31 -57) translate(13 -42)" : undefined}>
                <rect x={3} y={-30} width={30} height={22} rx={4} {...ink(flat ?? band, 5)} />
                {!flat ? <path d="M 8 -24 L 28 -24" {...line(3.5, "#FFF6C2")} /> : null}
                {!flat && bandGlint > 0 ? (
                  <g transform={`translate(38 -34) scale(${bandGlint})`}>
                    <path d="M 0 -26 L 5 -5 L 26 0 L 5 5 L 0 26 L -5 5 L -26 0 L -5 -5 Z" fill="#FFFFFF" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
                  </g>
                ) : null}
              </g>
            ) : null}
          </g>
        ) : (
          <path d="M -10 -34 L -40 -20 M 6 -36 L -26 -26" {...line(8, fill(CROW.leg))} />
        )}
        <path d={BODY} transform={ruffle ? "translate(-6 -80) scale(1.08) translate(6 80)" : undefined} {...ink(fill(CROW.body))} />
        {!flat ? <path d="M 30 -60 Q 0 -36 -36 -36" {...line(3, CROW.edge)} /> : null}
        <path d={P.wing} {...ink(fill(CROW.wing))} />
        {!flat && P.wing === WING_FOLD ? <path d="M -30 -60 L -96 -34 M -12 -74 L -80 -46" {...line(3, CROW.edge)} /> : null}
        {!flat && P.wing === WING_SPREAD ? <path d="M -20 -140 L -120 -238 M -40 -128 L -110 -190" {...line(3, CROW.edge)} /> : null}
        {pose === "scratch" ? (
          <g>
            <path d="M 10 -46 L 40 -70 L 64 -104" {...line(12)} />
            <path d="M 10 -46 L 40 -70 L 64 -104" {...line(6, fill(CROW.leg))} />
            <path d="M 64 -104 l 14 -8 M 64 -104 l 14 2 M 64 -104 l 6 12" {...line(5, fill(CROW.leg))} />
          </g>
        ) : null}
        {flipHead ? <g transform={`translate(${2 * (HEAD.x - 10)} 0) scale(-1 1)`}>{head}</g> : head}
        {!flat && band && !P.legs ? <rect x={-40} y={-34} width={26} height={19} rx={4} {...ink(band, 4.5)} /> : null}
      </g>
    </g>
  );
};

/** Scene position of a crow's head centre (approximate, perch pose, unrotated). */
export const crowHead = (c: { x: number; y: number; scale?: number; facing?: 1 | -1 }): [number, number] => [
  c.x + (c.facing ?? 1) * HEAD.x * (c.scale ?? 1),
  c.y + HEAD.y * (c.scale ?? 1),
];
