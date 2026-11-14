// Case #001 v2 reel: the office, one continuous set on the GLOBAL frame (StoryScreen hosts it).
// Four stagings: the guess (wide, s2), the sip (two-shot punch-in, s9), the count (close, s14),
// caught out + Proof chalks the tally (wide, s17). The camera is always back at the wide shot when
// a push or pull happens, so the wall screen lines up with the story picture.
import React from "react";
import { continueRender, delayRender, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Camera, REEL_ZOOM, REEL_ZOOM_ORIGIN, reelToScreen } from "../../../camera/Camera";
import { NightOffice, screenTileRect, SET, STORY_TILE } from "../../../sets/NightOffice";
import { MrSure, type SurePoseName } from "../../../rigs/MrSure";
import { Proof, type ProofPoseName } from "../../../rigs/Proof";
import { Emu } from "../../../rigs/guests/Emu";
import { CaseFolder } from "../../../props/CaseFolder";
import { mouthAtFrame, type MouthCue, type MouthShape } from "../../../lib/lipsync";
import { colors, palette } from "../../../theme";
import { Layer } from "../sb";
import { G, L, M, PUSHES } from "./timing";
import { ip, lin, sp } from "./anim";
import S01 from "../../../../public/episodes/001v2/lipsync/S01.json";
import S02 from "../../../../public/episodes/001v2/lipsync/S02.json";
import S03 from "../../../../public/episodes/001v2/lipsync/S03.json";
import S04 from "../../../../public/episodes/001v2/lipsync/S04.json";

export type Shot = { zoom: number; origin: [number, number] };
const WIDE: Shot = { zoom: REEL_ZOOM, origin: REEL_ZOOM_ORIGIN };
const TWO: Shot = { zoom: 1.5, origin: [540, 1406] };
const CLOSE: Shot = { zoom: 1.5, origin: [400, 1798] };
const ENDING: Shot = { zoom: 1.24, origin: [600, 1200] };
/** Proof's verdict by the tally: close enough that her mouth reads on a phone. */
const VERDICT: Shot = { zoom: 1.5, origin: [780, 880] };

const mix = (a: Shot, b: Shot, t: number): Shot => ({
  zoom: a.zoom + (b.zoom - a.zoom) * t,
  origin: [a.origin[0] + (b.origin[0] - a.origin[0]) * t, a.origin[1] + (b.origin[1] - a.origin[1]) * t],
});
const inOut = (f: number, a: number, b: number) =>
  interpolate(f, [a, a + 9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) }) -
  interpolate(f, [b - 9, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });

/** The office camera at a global frame. */
export const officeShot = (f: number): Shot => {
  if (f >= M.s9 && f < M.s10) return mix(WIDE, TWO, inOut(f, M.s9 + 9, PUSHES[1].at - 1));
  if (f >= M.s14 && f < M.s15) return mix(WIDE, CLOSE, inOut(f, M.s14 + 9, PUSHES[2].at - 1));
  if (f >= M.s17) {
    const base = mix(WIDE, ENDING, inOut(f, G.caughtOut - 6, PUSHES[3].at - 1));
    return mix(base, VERDICT, inOut(f, L.P02.start - 8, G.hopDown + 4));
  }
  return WIDE;
};
export const toScreen = (s: Shot, x: number, y: number) => reelToScreen(x, y, s.zoom, s.origin);
/** Where the story tile is on screen at a global frame (for StoryScreen). */
export const screenRectAt = (f: number) => {
  const s = officeShot(f);
  const r = screenTileRect(STORY_TILE);
  const tl = toScreen(s, r.x, r.y);
  return { x: tl.x, y: tl.y, w: r.w * s.zoom, h: r.h * s.zoom };
};

const CUES: { start: number; cues: MouthCue[]; dur: number }[] = [
  { start: L.S01.start, cues: S01.mouthCues, dur: S01.metadata.duration },
  { start: L.S02.start, cues: S02.mouthCues, dur: S02.metadata.duration },
  { start: L.S03.start, cues: S03.mouthCues, dur: S03.metadata.duration },
  { start: L.S04.start, cues: S04.mouthCues.map((c) => (c.value === "F" ? { ...c, value: "C" } : c)), dur: S04.metadata.duration },
];
const mouthAt = (f: number, fps: number): MouthShape | undefined => {
  for (const l of CUES) if (f >= l.start && f < l.start + l.dur * fps) return mouthAtFrame(l.cues, f, fps, l.start);
  return undefined;
};

// ---------------------------------------------------------------- Proof's voice (P01, P02)
type Cues = { P01: MouthCue[]; P02: MouthCue[] };
let cueCache: Cues | null = null;
/** Loads Proof's Rhubarb files at render time (they may not exist yet: then no cues). */
const useProofCues = (): Cues => {
  const [cues, setCues] = React.useState<Cues | null>(cueCache);
  const [handle] = React.useState(() => (cueCache ? null : delayRender("Proof lipsync")));
  React.useEffect(() => {
    if (cueCache) return;
    const get = (id: string) =>
      fetch(staticFile(`episodes/001v2/lipsync/${id}.json`))
        .then((r) => (r.ok ? r.json() : { mouthCues: [] }))
        .then((j: { mouthCues?: MouthCue[] }) => j.mouthCues ?? [])
        .catch(() => [] as MouthCue[]);
    Promise.all([get("P01"), get("P02")]).then(([P01, P02]) => {
      cueCache = { P01, P02 };
      setCues(cueCache);
      if (handle !== null) continueRender(handle);
    });
  }, [handle]);
  return cues ?? { P01: [], P02: [] };
};
/** Proof's mouth at a global frame: real cues if present, else a placeholder chatter while the line plays. */
const proofMouth = (f: number, fps: number, cues: Cues): string | undefined => {
  for (const id of ["P01", "P02"] as const) {
    const l = L[id];
    if (f < l.start || f >= l.end) continue;
    if (cues[id].length) return mouthAtFrame(cues[id], f, fps, l.start);
    const k = Math.floor((f - l.start) / 3) % 4;
    return f > l.end - 4 ? "X" : ["B", "C", "B", "X"][k];
  }
  return undefined;
};

export const SURE_X = 330;
export const sureHead = { x: SURE_X + 40, y: SET.standY - 520 };

const Sure: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const keys: { at: number; value: SurePoseName }[] = [
    { at: 0, value: "resting" },
    { at: G.tieAdjust, value: "tieAdjust" },
    { at: G.easy, value: "catchphrase" },
    { at: M.s3, value: "resting" },
    { at: G.sip, value: "sip" },
    { at: L.S02.end + 4, value: "resting" },
    { at: M.s14 - 2, value: "count" },
    { at: M.s15, value: "resting" },
    { at: M.s17, value: "catchphrase" },
    { at: G.caughtOut, value: "caughtOut" },
  ];
  const proud = Math.max(0, sp(f, G.easy, "pop") - sp(f, M.s3, "snap"), f >= M.s17 ? sp(f, M.s17 + 2, "pop") - sp(f, G.caughtOut, "snap") : 0);
  const wilt = f >= M.s14 && f < M.s15 ? lin(f, L.S03.start + 6, L.S03.end, 0, 84) : f >= G.caughtOut ? lin(f, G.caughtOut, G.caughtOut + 20, 0, 34) : 0;
  const holding = f >= G.sip - 2 && f < L.S02.end + 4;
  const look =
    f >= L.P01.start && f < M.s3 ? { x: 1, y: 0.25 } : f < M.s3 ? { x: 0.3, y: -0.6 } : f < M.s14 ? { x: 0.9, y: -0.2 } : f < M.s15 ? { x: 1, y: 0.7 } : f < G.caughtOut ? { x: 0.3, y: -0.6 } : { x: 0.1, y: -0.9 };
  return (
    <MrSure
      x={SURE_X}
      y={SET.standY}
      poseKeys={keys}
      mouth={mouthAt(f, fps)}
      brows={f >= M.s14 && f < M.s15 ? "worried" : undefined}
      hits={[G.buzz, G.withdrawn1, G.withdrawn2, L.S03.start + 28, G.cloudPop]}
      curlProud={proud}
      curlWilt={wilt}
      glassesDrop={f >= M.s14 && f < M.s15 ? 8 : f >= G.caughtOut ? 12 * sp(f, G.caughtOut, "pop") : 0}
      sweatAt={f >= M.s14 && f < M.s15 ? L.S03.start + 18 : undefined}
      handTap={f >= M.s14 && f < M.s15 ? 10 : 0}
      holding={holding ? "mug" : undefined}
      lookAt={look}
      blinkSeed="v2-sure"
    />
  );
};

const PROOF_DESK = { x: 770, y: SET.deskY + 2, s: 0.9 };
const PROOF_SHELF = { x: 762, y: 742, s: 0.6 };
const PROOF_FILE = { x: 770, y: SET.deskY + 2, s: 0.9 };
const ProofActor: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cues = useProofCues();
  const mouth = proofMouth(f, fps, cues);
  // dry delivery: a slow little head tilt while she talks
  const talking = mouth !== undefined;
  const tilt = talking ? Math.sin((f / fps) * Math.PI * 0.9) * 5 : 0;
  if (f >= M.s14 && f < M.s15) return null; // off frame in the close shot anyway
  if (f < G.proofHop) {
    // s2: side-eye at him during the guess, "He's sure." to him (profile), "Let's check the file." to camera
    const inS2 = f < M.s3 + 10;
    const toCam = inS2 ? ip(f, G.proofToCamera - 3, G.proofToCamera + 5, 0, 1, Easing.inOut(Easing.cubic)) : 0;
    const atHim = inS2 && f >= G.proofSideEye && f < G.proofToCamera + 2;
    const pose: ProofPoseName = atHim ? "look" : f >= M.s9 && f >= G.proofTurn && f < M.s10 + 4 ? "look" : "sit";
    return (
      <Proof
        x={PROOF_DESK.x - (f >= M.s9 && f < M.s10 ? 80 : 0)}
        y={PROOF_DESK.y}
        scale={PROOF_DESK.s}
        facing={-1}
        pose={pose}
        mouth={mouth}
        headTilt={inS2 ? tilt + 6 * toCam : 0}
        faceCamera={toCam}
        lookAt={toCam > 0.5 ? { x: 0, y: 0.05 } : atHim ? { x: 1, y: -0.15 } : pose === "look" ? { x: 1, y: -0.35 } : { x: 0.2, y: 0.1 }}
        lid={toCam > 0.5 ? 0.55 : atHim ? 0.6 : pose === "look" ? 0.55 : undefined}
        slowBlinkAt={inS2 ? G.proofToCamera + 10 : G.proofTurn + 14}
        blinkSeed="v2-proof"
      />
    );
  }
  if (f < G.hopDown) {
    // up to the shelf beside the tally, deliver the verdict to camera, chalk the tick on "The emus stayed."
    const u = ip(f, G.proofHop, G.proofHop + 12, 0, 1, Easing.inOut(Easing.quad));
    const x = PROOF_DESK.x + (PROOF_SHELF.x - PROOF_DESK.x) * u;
    const y = PROOF_DESK.y + (PROOF_SHELF.y - PROOF_DESK.y) * u - Math.sin(u * Math.PI) * 160;
    const sc = PROOF_DESK.s + (PROOF_SHELF.s - PROOF_DESK.s) * u;
    const chalking = f >= G.tick - 6 && f < G.tick + 12;
    return (
      <Proof
        x={x}
        y={y}
        scale={sc}
        facing={-1}
        pose={u < 1 ? "walkOut" : chalking ? "pawTap" : "sit"}
        walking={false}
        mouth={mouth}
        headTilt={tilt}
        faceCamera={u >= 1 && !chalking ? 1 : 0}
        lookAt={chalking ? { x: 0.6, y: -0.4 } : { x: 0, y: 0.05 }}
        lid={0.55}
        slowBlinkAt={L.P02.start + 26}
        blinkSeed="v2-proof"
      />
    );
  }
  // hop down onto the case file and sit on it (reaction #5), one satisfied tail flick on the chirp
  const u = ip(f, G.hopDown, G.hopDown + 12, 0, 1, Easing.inOut(Easing.quad));
  const x = PROOF_SHELF.x + (PROOF_FILE.x - PROOF_SHELF.x) * u;
  const y = PROOF_SHELF.y + (PROOF_FILE.y - PROOF_SHELF.y) * u - Math.sin(u * Math.PI) * 140;
  const sc = PROOF_SHELF.s + (PROOF_FILE.s - PROOF_SHELF.s) * u;
  return (
    <Proof
      x={x}
      y={y}
      scale={sc}
      facing={-1}
      pose={u < 1 ? "walkOut" : "sitOnFile"}
      walking={false}
      lookAt={{ x: 0.1, y: 0.1 }}
      lid={0.6}
      tailFlickAt={G.chirp}
      slowBlinkAt={G.sitOnFile + 6}
      blinkSeed="v2-proof"
    />
  );
};

const Cartridge: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-8} y={-44} width={16} height={44} rx={2} fill="#C9A24A" stroke={palette.ink} strokeWidth={3.5} />
    <path d="M -8 -44 Q 0 -66 8 -44 Z" fill="#B07A3A" stroke={palette.ink} strokeWidth={3.5} />
  </g>
);

export const Office: React.FC = () => {
  const f = useCurrentFrame();
  const shot = officeShot(f);
  const inCount = f >= M.s14 && f < M.s15;
  const tick = ip(f, G.tick, G.tick + 8, 0, 1, (t) => t);
  const paw = { x: PROOF_SHELF.x - 132 * PROOF_SHELF.s, y: PROOF_SHELF.y - 300 * PROOF_SHELF.s };
  return (
    <Camera drift={14} zoom={shot.zoom} zoomOrigin={shot.origin}>
      <NightOffice
        tally={{ sure: 0, proof: f >= G.tick + 4 ? 1 : 0 }}
        shelf={["trophy"]}
        hide={f >= G.sip - 2 && f < L.S02.end + 4 ? ["mug"] : inCount ? ["mug", "stamp"] : []}
        behindDesk={<Sure />}
        onDesk={
          <>
            {f >= M.s17 ? <CaseFolder caseNumber={1} tease="Why no brown?" x={120} y={1236} width={370} rotate={-3} cardOn="stamp" at={M.s17 + 6} /> : null}
            {f >= G.tick - 4 ? (
              <Layer>
                <path d="M 650 548 L 666 566 L 698 520" fill="none" stroke={colors.paper} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="90" strokeDashoffset={90 * (1 - tick)} />
                {f >= G.tick - 6 && f < G.tick + 16 ? (
                  <g>
                    <path d={`M ${paw.x + 4} ${paw.y - 2} L ${paw.x - 30} ${paw.y - 32}`} stroke={palette.ink} strokeWidth={13} strokeLinecap="round" />
                    <path d={`M ${paw.x + 4} ${paw.y - 2} L ${paw.x - 30} ${paw.y - 32}`} stroke={colors.paper} strokeWidth={7} strokeLinecap="round" />
                  </g>
                ) : null}
                {tick > 0.5 && f < G.tick + 20 ? [[706, 512], [714, 530], [700, 500]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy - (f - G.tick) * 0.6} r={3.5} fill={colors.paper} />) : null}
              </Layer>
            ) : null}
            <ProofActor />
          </>
        }
        foreground={
          inCount ? (
            <>
              <Layer>
                {Array.from({ length: 10 }).map((_, i) => (
                  <Cartridge key={i} x={466 + i * 22} y={SET.deskY - 2} k={sp(f, L.S03.start - 4 + i * 3, "pop")} />
                ))}
              </Layer>
              {f >= L.S03.start + 30 ? <Emu x={704} y={SET.deskY - 2} scale={0.26 * sp(f, L.S03.start + 30, "pop")} facing={-1} action="stand" lookAt={{ x: 0, y: 0.3 }} seed="toy" lid={0.55} /> : null}
            </>
          ) : null
        }
      />
    </Camera>
  );
};
