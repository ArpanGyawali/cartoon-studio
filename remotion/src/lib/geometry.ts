// Small 2D helpers for rigs: two-bone IK for limbs, tapered strokes for tails, smooth paths.

export type Pt = { x: number; y: number };

export const pt = (x: number, y: number): Pt => ({ x, y });
export const add = (a: Pt, b: Pt): Pt => ({ x: a.x + b.x, y: a.y + b.y });
export const sub = (a: Pt, b: Pt): Pt => ({ x: a.x - b.x, y: a.y - b.y });
export const mul = (a: Pt, k: number): Pt => ({ x: a.x * k, y: a.y * k });
export const len = (a: Pt) => Math.hypot(a.x, a.y);
export const lerpPt = (a: Pt, b: Pt, t: number): Pt => ({
  x: a.x + (b.x - a.x) * t,
  y: a.y + (b.y - a.y) * t,
});
export const deg = (r: number) => (r * 180) / Math.PI;
export const rad = (d: number) => (d * Math.PI) / 180;

/** Rotate p around c by `degrees` (SVG convention: positive = clockwise on screen). */
export const rotate = (p: Pt, c: Pt, degrees: number): Pt => {
  const a = rad(degrees);
  const dx = p.x - c.x;
  const dy = p.y - c.y;
  return { x: c.x + dx * Math.cos(a) - dy * Math.sin(a), y: c.y + dx * Math.sin(a) + dy * Math.cos(a) };
};

/**
 * Two-bone IK. Returns the elbow position for a limb from `root` reaching `target` with segment
 * lengths l1, l2. `bend` = 1 or -1 picks which side the elbow bends to. Unreachable targets are
 * clamped to full extension.
 */
export const ik2 = (root: Pt, target: Pt, l1: number, l2: number, bend: 1 | -1): { elbow: Pt; hand: Pt } => {
  const d = sub(target, root);
  let dist = len(d);
  const maxD = l1 + l2 - 0.001;
  const minD = Math.abs(l1 - l2) + 0.001;
  const clamped = Math.min(maxD, Math.max(minD, dist));
  const dir = dist > 0 ? mul(d, 1 / dist) : pt(0, 1);
  dist = clamped;
  const hand = add(root, mul(dir, dist));
  const a = (l1 * l1 - l2 * l2 + dist * dist) / (2 * dist);
  const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const mid = add(root, mul(dir, a));
  const perp = pt(-dir.y * bend, dir.x * bend);
  return { elbow: add(mid, mul(perp, h)), hand };
};

/** Catmull-Rom spline through points -> smooth SVG path (open or closed). */
export const smoothPath = (pts: Pt[], closed = false, tension = 1): string => {
  if (pts.length < 2) return "";
  const p = (i: number) =>
    closed ? pts[(i + pts.length) % pts.length] : pts[Math.max(0, Math.min(pts.length - 1, i))];
  const n = closed ? pts.length : pts.length - 1;
  let d = `M ${f(pts[0].x)} ${f(pts[0].y)}`;
  for (let i = 0; i < n; i++) {
    const p0 = p(i - 1);
    const p1 = p(i);
    const p2 = p(i + 1);
    const p3 = p(i + 2);
    const c1 = { x: p1.x + ((p2.x - p0.x) / 6) * tension, y: p1.y + ((p2.y - p0.y) / 6) * tension };
    const c2 = { x: p2.x - ((p3.x - p1.x) / 6) * tension, y: p2.y - ((p3.y - p1.y) / 6) * tension };
    d += ` C ${f(c1.x)} ${f(c1.y)} ${f(c2.x)} ${f(c2.y)} ${f(p2.x)} ${f(p2.y)}`;
  }
  return closed ? d + " Z" : d;
};

const f = (n: number) => Math.round(n * 100) / 100;

/**
 * A chain of segments from `base`, starting at `angle` (degrees, 0 = +x, SVG y-down) and turning
 * by `bends[i]` degrees at each joint. Used for tails.
 */
export const chain = (base: Pt, angle: number, segLen: number, bends: number[]): Pt[] => {
  const out: Pt[] = [base];
  let a = angle;
  let cur = base;
  for (const b of bends) {
    a += b;
    cur = add(cur, pt(Math.cos(rad(a)) * segLen, Math.sin(rad(a)) * segLen));
    out.push(cur);
  }
  return out;
};

/** Closed outline of a stroke along `spine` whose width tapers from w0 to w1 (pointed tip if w1=0). */
export const taperedOutline = (spine: Pt[], w0: number, w1: number, tipRound = false): string => {
  const left: Pt[] = [];
  const right: Pt[] = [];
  for (let i = 0; i < spine.length; i++) {
    const a = spine[Math.max(0, i - 1)];
    const b = spine[Math.min(spine.length - 1, i + 1)];
    const t = sub(b, a);
    const l = len(t) || 1;
    const nrm = pt(-t.y / l, t.x / l);
    const u = i / (spine.length - 1);
    // keep width full for most of the length, taper towards the tip
    const w = (w0 + (w1 - w0) * Math.pow(u, 1.6)) / 2;
    left.push(add(spine[i], mul(nrm, w)));
    right.push(add(spine[i], mul(nrm, -w)));
  }
  const tip = spine[spine.length - 1];
  const pts = tipRound ? [...left, ...right.reverse()] : [...left.slice(0, -1), tip, ...right.slice(0, -1).reverse()];
  return smoothPath(pts, true, 0.9);
};

/** Ellipse as a path (handy for interpolatePath morphs). */
export const ellipsePath = (cx: number, cy: number, rx: number, ry: number) =>
  `M ${cx - rx} ${cy} C ${cx - rx} ${cy - ry * 0.552} ${cx - rx * 0.552} ${cy - ry} ${cx} ${cy - ry} C ${cx + rx * 0.552} ${cy - ry} ${cx + rx} ${cy - ry * 0.552} ${cx + rx} ${cy} C ${cx + rx} ${cy + ry * 0.552} ${cx + rx * 0.552} ${cy + ry} ${cx} ${cy + ry} C ${cx - rx * 0.552} ${cy + ry} ${cx - rx} ${cy + ry * 0.552} ${cx - rx} ${cy} Z`;
