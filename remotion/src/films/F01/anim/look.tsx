// Look v2.1 for the F01 film (2026-11-27, approved on Sketch #008 v1.6; rules in brand/motion.md + playbook 1d).
// Default ON; render the v7 look with --props '{"look":"v1"}' (camera.ts reads the same flag).
//  - every f01 set registers its scene light with useSetLook(preset) (key/shade on the cast, light pools, vignette, one
//    blurred foreground prop); a shot with no registered set gets NEUTRAL
//  - <Plane k blur> inside a set: multiplane parallax relative to the shot's OPENING view (so the first frame of every
//    shot is exactly the composed still) + optional far blur. Only what is seen THROUGH something (window views, the
//    gallery beyond the door, a far skyline) goes on a plane: walls the cast touches stay at k=1 and sharp.
//  - <PerformerLight>: Lit gradient (key side / violet shade side, ink excluded) + a soft floor contact shadow
//  - <ShotAtmos>: Atmosphere pools + vignette and the near foreground prop, screen space, under the captions
import React, { createContext, useContext, useId } from "react";
import { Atmosphere, LANDSCAPE, Lit, LookDefs, Paper, type SceneLight } from "../../../lib/look";
import { CAM_V2, type CamState, type View } from "../../../rigs/moves/camera";

export const F01_V21 = CAM_V2;
/** LookDefs id shared by the whole film (filters: far, near, grade, mottle, grain). */
export const LK = "f01lk";

export type ForeProp = "rope" | "rail" | "lamp" | "plant" | "bedpost" | "heads" | "post" | "none";
export type SetLook = {
  light: SceneLight;
  /** Which side the key light comes from (screen-ish: the stage is never mirrored). */
  side: 1 | -1;
  pools?: { x: number; y: number; r: number; color: string; amt: number }[];
  vignette?: { color: string; amt: number };
  fore?: ForeProp;
  /** Paper texture amount (default 1). */
  paper?: number;
  /** No soft cast shadow on the wall behind the cast (exteriors: it would land on the sky / far buildings). */
  noWall?: boolean;
};

const L = (key: string, shade: string, keyAmt: number, shadeAmt: number, op = 0.34): SceneLight => ({ key, shade, keyAmt, shadeAmt, cast: { dx: 0, dy: 0, blur: 0, opacity: op } });

/** Scene light per set (key 0.12-0.18: above 0.2 washes out ink and faces). */
export const LOOKS = {
  neutral: { light: L("#FFF2DC", "#4A3E80", 0.12, 0.2), side: -1, vignette: { color: "#3A2E5A", amt: 0.28 } },
  salonDay: { light: L("#F4F6FF", "#3F3A86", 0.15, 0.24), side: -1, pools: [{ x: 960, y: -80, r: 900, color: "#EAF0FF", amt: 0.14 }], vignette: { color: "#3A2A5A", amt: 0.3 }, fore: "rope" },
  /** the empty wall: the gallery goes colder (story light) */
  salonEmpty: { light: L("#DDE6FF", "#35357E", 0.13, 0.3), side: -1, pools: [{ x: 960, y: 280, r: 520, color: "#C9D6FF", amt: 0.12 }], vignette: { color: "#26305E", amt: 0.4 }, fore: "rope" },
  salonDawn: { light: L("#FFE2A8", "#5A3A8A", 0.16, 0.24), side: -1, pools: [{ x: 640, y: 120, r: 800, color: "#FFD58A", amt: 0.16 }], vignette: { color: "#4A2E5A", amt: 0.3 }, fore: "rope" },
  salonEvening: { light: L("#FFC9A0", "#3E3480", 0.13, 0.3), side: 1, pools: [{ x: 1500, y: 200, r: 700, color: "#FFB98A", amt: 0.12 }], vignette: { color: "#2A2458", amt: 0.42 }, fore: "rope" },
  salonNight: { light: L("#CFE0FF", "#2E2A70", 0.13, 0.32), side: -1, pools: [{ x: 960, y: 200, r: 700, color: "#9FB8FF", amt: 0.14 }], vignette: { color: "#1E2050", amt: 0.5 }, fore: "rope" },
  stairMorning: { light: L("#FFEFC8", "#3A2D78", 0.15, 0.28), side: -1, pools: [{ x: 470, y: 0, r: 760, color: "#FFE9B0", amt: 0.15 }], vignette: { color: "#2E2458", amt: 0.42 }, fore: "rail" },
  stairDim: { light: L("#E2D6FF", "#2E2668", 0.12, 0.32), side: -1, pools: [{ x: 470, y: 0, r: 600, color: "#BFAEFF", amt: 0.1 }], vignette: { color: "#221C4A", amt: 0.5 }, fore: "rail" },
  roomDay: { light: L("#FFF0D0", "#4A3A86", 0.14, 0.24), side: -1, pools: [{ x: 850, y: 360, r: 620, color: "#FFF2D0", amt: 0.14 }], vignette: { color: "#3E2E5A", amt: 0.34 }, fore: "bedpost" },
  roomLamp: { light: L("#FFD49A", "#5B3A8A", 0.16, 0.28), side: 1, pools: [{ x: 1300, y: 560, r: 700, color: "#FFC98A", amt: 0.16 }], vignette: { color: "#3A2450", amt: 0.48 }, fore: "bedpost" },
  street: { light: L("#E8F0F8", "#4B4F8A", 0.13, 0.22), side: 1, pools: [{ x: 1500, y: 0, r: 900, color: "#F4F8FF", amt: 0.12 }], vignette: { color: "#34385E", amt: 0.28 }, fore: "post", noWall: true },
  streetSun: { light: L("#FFEAB8", "#4E4288", 0.16, 0.22), side: 1, pools: [{ x: 1500, y: 0, r: 900, color: "#FFF0C0", amt: 0.15 }], vignette: { color: "#3E3460", amt: 0.26 }, fore: "post", noWall: true },
  streetNight: { light: L("#CFDCFF", "#26285E", 0.13, 0.32), side: 1, pools: [{ x: 1500, y: 200, r: 700, color: "#9FB0FF", amt: 0.12 }], vignette: { color: "#181C44", amt: 0.5 }, fore: "post", noWall: true },
  office: { light: L("#FFF0D6", "#45397E", 0.14, 0.24), side: -1, pools: [{ x: 300, y: 260, r: 700, color: "#FFF2D8", amt: 0.12 }], vignette: { color: "#38284E", amt: 0.34 }, fore: "lamp" },
  florence: { light: L("#FFE0A8", "#5A3C86", 0.16, 0.24), side: -1, pools: [{ x: 420, y: 200, r: 760, color: "#FFD99A", amt: 0.15 }], vignette: { color: "#44284E", amt: 0.36 }, fore: "plant" },
  florenceDim: { light: L("#FFD8A0", "#40307A", 0.13, 0.3), side: -1, pools: [{ x: 420, y: 260, r: 600, color: "#FFC98A", amt: 0.12 }], vignette: { color: "#2E2048", amt: 0.48 }, fore: "plant" },
  court: { light: L("#FFE8BC", "#4E3A80", 0.15, 0.24), side: -1, pools: [{ x: 600, y: 0, r: 900, color: "#FFEFC8", amt: 0.15 }], vignette: { color: "#3E2848", amt: 0.36 }, fore: "none" },
  /** graphic inserts (title card, newsreel, map, newspaper): grade + paper only, no cast light */
  graphic: { light: L("#FFFFFF", "#4A3E80", 0, 0), side: -1, fore: "none", paper: 0.7, noWall: true },
} satisfies Record<string, SetLook>;
export type LookName = keyof typeof LOOKS;

type ShotRec = { c: CamState; v0: View; look?: SetLook };
const ShotCtx = createContext<ShotRec | null>(null);
export const ShotLookProvider = ShotCtx.Provider;

/**
 * A nested set camera (sets/f01/common.tsx <Cam>: translate(960 540) scale(zc) translate(-cc)) re-expresses the shot
 * camera in its inner coordinates, so <Plane> inside it stays exact. The light registration goes to the outer shot.
 */
export const NestCam: React.FC<{ cx: number; cy: number; zoom: number; children: React.ReactNode }> = ({ cx, cy, zoom, children }) => {
  const rec = useContext(ShotCtx);
  if (!rec) return <>{children}</>;
  const inner = (v: { cx: number; cy: number; zoom: number }) => ({ cx: cx + (v.cx - 960) / zoom, cy: cy + (v.cy - 540) / zoom, zoom: v.zoom * zoom });
  const ci = inner(rec.c);
  const vi = inner({ cx: rec.v0[0], cy: rec.v0[1], zoom: rec.v0[2] });
  const nested: ShotRec = {
    c: { ...rec.c, ...ci },
    v0: [vi.cx, vi.cy, vi.zoom],
    get look() { return rec.look; },
    set look(v) { rec.look = v; },
  };
  return <ShotCtx.Provider value={nested}>{children}</ShotCtx.Provider>;
};

/** Called by an f01 set while it renders: the enclosing Shot's cast, atmosphere and foreground use this light. */
export const useSetLook = (name: LookName) => {
  const rec = useContext(ShotCtx);
  if (rec && F01_V21 && !rec.look) rec.look = LOOKS[name];
};

/** A set layer at depth k (far 0.25-0.5, foreground 1.3-1.6). Identity on the shot's opening view. */
export const Plane: React.FC<{ k: number; far?: boolean; children: React.ReactNode }> = ({ k, far, children }) => {
  const rec = useContext(ShotCtx);
  if (!rec || !F01_V21) return <>{children}</>;
  const { c, v0 } = rec;
  const zk = v0[2] * Math.pow(c.zoom / v0[2], k);
  const kx = v0[0] + (c.cx - v0[0]) * k;
  const ky = v0[1] + (c.cy - v0[1]) * k;
  const s = zk / c.zoom;
  const xf = `translate(${c.cx} ${c.cy}) scale(${s}) translate(${-kx} ${-ky})`;
  return <g transform={xf}>{far ? <g filter={`url(#${LK}-far)`}>{children}</g> : children}</g>;
};

/** Key/shade light + floor contact shadow around one performer (stage space; y = the ground under the feet). */
export const PerformerLight: React.FC<{ x: number; y: number; k: number; sc: number; lifted: number; shadow?: boolean; children: React.ReactNode }> = ({ x, y, k, sc, lifted, shadow = true, children }) => {
  const rec = useContext(ShotCtx);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  if (!rec || !F01_V21) return <>{children}</>;
  const lk: SetLook = rec.look ?? LOOKS.neutral;
  if (lk.light.keyAmt <= 0) return <>{children}</>;
  const h = 640 * k * sc;
  const w = 170 * k * sc;
  const side = lk.side;
  const lift = Math.max(0, lifted);
  const so = lk.light.cast.opacity * Math.max(0, 1 - lift / (300 * k));
  // subtle cast shadow on the wall behind (creator, 2026-11-27: "just some subtle shadows"): soft body + head blobs,
  // offset away from the key, cut off at the floor line under the feet (plain geometry, no copy of the character)
  const wallOp = lk.noWall || !shadow ? 0 : 0.17;
  const by = y - lift;
  const wdx = -side * 95 * k * sc;
  const blobs = [
    { cx: x + wdx, cy: by - 300 * k * sc, rx: 175 * k * sc, ry: 230 * k * sc },
    { cx: x + wdx + 10 * k, cy: by - 500 * k * sc, rx: 135 * k * sc, ry: 125 * k * sc },
  ];
  const floorCut = y - 4 * k;
  return (
    <g>
      {wallOp > 0
        ? blobs.map((b, i) => {
            const y1 = Math.min(b.cy + b.ry, floorCut);
            return y1 > b.cy - b.ry ? (
              <g key={i}>
                <radialGradient id={`${uid}-w${i}`} gradientUnits="userSpaceOnUse" cx={0} cy={0} r={1} gradientTransform={`translate(${b.cx} ${b.cy}) scale(${b.rx} ${b.ry})`}>
                  <stop offset="0" stopColor={lk.light.shade} stopOpacity={wallOp} />
                  <stop offset="0.55" stopColor={lk.light.shade} stopOpacity={wallOp * 0.7} />
                  <stop offset="1" stopColor={lk.light.shade} stopOpacity={0} />
                </radialGradient>
                <rect x={b.cx - b.rx} y={b.cy - b.ry} width={2 * b.rx} height={y1 - (b.cy - b.ry)} fill={`url(#${uid}-w${i})`} />
              </g>
            ) : null;
          })
        : null}
      {shadow && so > 0.02 ? (
        <g>
          <radialGradient id={`${uid}-cs`} gradientUnits="userSpaceOnUse" cx={0} cy={0} r={1} gradientTransform={`translate(${x - side * 36 * k} ${y + 4 * k}) scale(${(150 + lift * 0.2) * k} ${24 * k})`}>
            <stop offset="0" stopColor={lk.light.shade} stopOpacity={so} />
            <stop offset="0.6" stopColor={lk.light.shade} stopOpacity={so * 0.6} />
            <stop offset="1" stopColor={lk.light.shade} stopOpacity={0} />
          </radialGradient>
          <rect x={x - side * 36 * k - (160 + lift * 0.2) * k} y={y - 26 * k} width={(320 + lift * 0.4) * k} height={56 * k} fill={`url(#${uid}-cs)`} />
        </g>
      ) : null}
      <Lit id={`${uid}lit`} on light={lk.light} from={[x + side * w, y - h]} to={[x - side * w, y]} frame={LANDSCAPE}>
        {children}
      </Lit>
    </g>
  );
};

/** Screen-space atmosphere + the near foreground prop for the shot (drawn after the stage, before the overlay). */
export const ShotAtmos: React.FC<{ id: string }> = ({ id }) => {
  const rec = useContext(ShotCtx);
  if (!rec || !F01_V21) return null;
  const lk: SetLook = rec.look ?? LOOKS.neutral;
  const { c, v0 } = rec;
  // the foreground prop only on wide and medium shots (never over a close-up face), drifting 1.5x the stage
  const fore = lk.fore && lk.fore !== "none" && v0[2] <= 1.2 ? lk.fore : null;
  // It must never cover the story (creator, 2026-11-27: the rope crossed the title banner on a push-in). So: it scales
  // about the FRAME CENTRE (a push-in carries it out past the corner, like a real near object), never shrinks back in,
  // and pans may move it outwards freely but inwards by 40 px at most.
  const right = fore === "rail" || fore === "post";
  const out = right ? 1 : -1;
  const rawDx = -(c.cx - v0[0]) * c.zoom * 0.5;
  const dx = out * Math.max(-40, Math.min(400, rawDx * out));
  const dy = Math.max(-20, Math.min(160, -(c.cy - v0[1]) * c.zoom * 0.3));
  const s = Math.max(1, Math.pow(c.zoom / v0[2], 1.5));
  return (
    <g>
      <Atmosphere id={`${id}-at`} on pools={lk.pools?.map((p) => ({ ...p, x: 960 + (p.x - c.cx) * c.zoom, y: 540 + (p.y - c.cy) * c.zoom, r: p.r * c.zoom }))} vignette={lk.vignette} frame={LANDSCAPE} />
      {fore ? (
        <g filter={`url(#${LK}-near)`} transform={`translate(${dx} ${dy})`}>
          <g transform={`translate(960 540) scale(${s}) translate(-960 -540)`}>
            <Fore kind={fore} />
          </g>
        </g>
      ) : null}
    </g>
  );
};

/** The near foreground props, screen space 1920x1080, hugging a lower corner (outside the faces' area). */
const Fore: React.FC<{ kind: ForeProp }> = ({ kind }) => {
  const ink = "#2A2230";
  switch (kind) {
    case "rope": // a brass stanchion and the red velvet rope, lower left
      return (
        <g>
          <path d="M -60 975 Q 90 1035 250 990" stroke="#8E2430" strokeWidth={22} fill="none" strokeLinecap="round" />
          <rect x={234} y={960} width={34} height={180} rx={12} fill="#C9A24A" stroke={ink} strokeWidth={4} />
          <circle cx={251} cy={954} r={26} fill="#D9B45A" stroke={ink} strokeWidth={4} />
        </g>
      );
    case "rail": // the stair's iron banister, lower right
      return (
        <g>
          <path d="M 1500 1130 L 1990 820" stroke="#3A3440" strokeWidth={34} strokeLinecap="round" />
          {[1580, 1700, 1820].map((x, i) => <rect key={x} x={x} y={1080 - (x - 1500) * 0.63 + 10} width={18} height={300} fill="#3A3440" transform={`rotate(${-4 + i * 0} ${x} 1000)`} />)}
        </g>
      );
    case "bedpost": // an iron bed knob, lower left
      return (
        <g>
          <rect x={20} y={900} width={40} height={240} fill="#4A4A58" stroke={ink} strokeWidth={4} />
          <circle cx={40} cy={890} r={34} fill="#C9A24A" stroke={ink} strokeWidth={4} />
        </g>
      );
    case "lamp": // a green desk-lamp shade and an inkwell, lower left
      return (
        <g>
          <path d="M -40 860 Q 140 790 300 870 L 280 900 L -20 900 Z" fill="#3F7A5A" stroke={ink} strokeWidth={4} />
          <ellipse cx={130} cy={900} rx={140} ry={16} fill="#FFE6A0" opacity={0.7} />
          <rect x={360} y={990} width={110} height={110} rx={14} fill="#2E3A5A" stroke={ink} strokeWidth={4} />
        </g>
      );
    case "plant": // a potted palm, lower left
      return (
        <g>
          <path d="M 0 1120 L 22 1010 L 172 1010 L 194 1120 Z" fill="#B0643E" stroke={ink} strokeWidth={4} />
          {[-60, -30, 0, 30, 60].map((a, i) => <path key={i} d={`M 97 1010 q ${a * 1.6} -80 ${a * 3.2} -110`} stroke="#4E7A44" strokeWidth={18} fill="none" strokeLinecap="round" />)}
        </g>
      );
    case "post": // a street lamp post, right edge
      return (
        <g>
          <rect x={1800} y={-40} width={46} height={1160} fill="#3A4048" stroke={ink} strokeWidth={4} />
          <rect x={1786} y={700} width={74} height={30} fill="#3A4048" stroke={ink} strokeWidth={4} />
        </g>
      );
    case "heads":
      return (
        <g>
          {[160, 420, 1500, 1760].map((x) => <ellipse key={x} cx={x} cy={1090} rx={150} ry={130} fill="#3A2C2A" />)}
        </g>
      );
    default:
      return null;
  }
};

/** Film-level defs + wrappers: the grade over the picture and the paper texture on top (both under the captions). */
export const FilmLookDefs: React.FC = () => (F01_V21 ? <LookDefs id={LK} far={7} near={14} frame={LANDSCAPE} /> : null);
export const FilmGrade: React.FC<{ children: React.ReactNode }> = ({ children }) =>
  F01_V21 ? <g filter={`url(#${LK}-grade)`}>{children}</g> : <>{children}</>;
export const FilmPaper: React.FC = () => (F01_V21 ? <Paper id={LK} amt={0.8} frame={LANDSCAPE} /> : null);

/** The same registration as a JSX child, for act-local sets written as expression components: <SetLook name="court" />. */
export const SetLook: React.FC<{ name: LookName }> = ({ name }) => {
  useSetLook(name);
  return null;
};
