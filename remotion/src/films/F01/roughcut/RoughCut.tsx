// Film F01 (The Mona Lisa Job) ROUGH CUT / animatic, stage 6 of the film skill. 1920x1080, 30 fps.
// Picture: the approved storyboard stills (sb/act*.tsx scenes rendered live, look unchanged) with simple camera
// moves per row (framing.ts). Timing: timing.ts (generated from the final voice files; single source). Sound: every
// final voice line at its timing + the key SFX from the licensed kit (sfx.ts); no music (none licensed yet).
// Captions: house pill, 16:9 lower third (Captions.tsx). Rough-cut-only overlays: a small row/SB/timecode label
// (top left) and the mid-roll markers (top right); turn both off with {review: false}.
// Render through Slurm: scripts/render-f01-roughcut.sh
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { fonts } from "../../../theme";
import { SCENES_A } from "../sb/actA";
import { SCENES_B } from "../sb/actB";
import { SCENES_C } from "../sb/actC";
import { SCENES_D } from "../sb/actD";
import { Cam, periodFont } from "../../../sets/f01/common";
import { SalonCarre } from "../../../sets/f01/SalonCarre";
import { TitleCard } from "../../../sets/f01/Inserts";
import { resolve } from "./anchors";
import { FRAMING, type View } from "./framing";
import { CUES } from "./sfx";
import { Captions } from "./Captions";
import { LINES, MIDROLLS, ROWS, TOTAL_FRAMES } from "./timing";

export const F01_ROUGHCUT_FRAMES = TOTAL_FRAMES;
const BLACK_TAIL = 30; // row 70: "cut to black" (END_BLACK in the timing generator)

const SCENES: Record<string, React.FC> = { ...SCENES_A, ...SCENES_B, ...SCENES_C, ...SCENES_D };

// Row 9: the empty wall with the title card fading up (SB05 without the card, then the card).
const TitleScene: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Cam cx={960} cy={420} zoom={1.6}><SalonCarre spot="empty" /></Cam>
    <g opacity={interpolate(t, [12, 42], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
      <TitleCard title="THE MONA LISA JOB" sub="PARIS · 1911" />
    </g>
  </g>
);

// Row 59 "three passports": a period name card over each cut (rough-cut framing prop).
const NameCard: React.FC<{ text: string; t: number }> = ({ text, t }) => {
  const k = interpolate(t, [0, 5], [0.8, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.2, 1.6, 0.4, 1) });
  const w = text.length * 46 + 120;
  return (
    <g transform={`translate(960 150) scale(${k}) rotate(-2)`}>
      <rect x={-w / 2} y={-62} width={w} height={124} rx={6} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={5} />
      <rect x={-w / 2 + 12} y={-50} width={w - 24} height={100} rx={3} fill="none" stroke="#3A2E26" strokeWidth={2} />
      <text x={0} y={26} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={72} letterSpacing={4} fill="#9A2E2A">{text}</text>
    </g>
  );
};

type FlatShot = { row: string; sb: string; from: number; to: number; a: View; b: View; card?: string };
const SHOTS: FlatShot[] = (() => {
  const out: FlatShot[] = [];
  for (const r of ROWS) {
    const shots = FRAMING[r.row];
    if (!shots) throw new Error(`framing: no shots for row ${r.row}`);
    const starts = shots.map((s, i) => (i === 0 ? r.from : Math.min(r.to - 1, Math.max(r.from, resolve(r.row, s.at)))));
    shots.forEach((s, i) => {
      out.push({ row: r.row, sb: s.sb, from: starts[i], to: i + 1 < shots.length ? starts[i + 1] : r.to, a: s.a, b: s.b ?? s.a, card: s.card });
    });
  }
  return out.filter((s) => s.to > s.from);
})();
export const F01_SHOTS = SHOTS;

/** Camera transform for focus (cx, cy) at zoom z, clamped so the still always fills the frame. */
const camTransform = (cx: number, cy: number, z: number) => {
  const zz = Math.max(1, z);
  const hw = 960 / zz;
  const hh = 540 / zz;
  const x = Math.min(1920 - hw, Math.max(hw, cx));
  const y = Math.min(1080 - hh, Math.max(hh, cy));
  return `translate(960 540) scale(${zz}) translate(${-x} ${-y})`;
};

const mmss = (f: number) => {
  const s = f / 30;
  return `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, "0")}`;
};

export const F01RoughCut: React.FC<{ review?: boolean }> = ({ review = true }) => {
  const f = useCurrentFrame();
  const black = f >= TOTAL_FRAMES - BLACK_TAIL;
  const shot = SHOTS.find((s) => f >= s.from && f < s.to) ?? SHOTS[SHOTS.length - 1];
  const p = interpolate(f, [shot.from, Math.max(shot.from + 1, shot.to - 1)], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.sin),
  });
  const cx = shot.a[0] + (shot.b[0] - shot.a[0]) * p;
  const cy = shot.a[1] + (shot.b[1] - shot.a[1]) * p;
  // zoom interpolated in log space so push-ins feel even
  const z = Math.exp(Math.log(shot.a[2]) + (Math.log(shot.b[2]) - Math.log(shot.a[2])) * p);
  const Scene = SCENES[shot.sb];
  return (
    <AbsoluteFill style={{ background: "#141414" }}>
      {black ? null : (
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <clipPath id="f01rc"><rect width={1920} height={1080} /></clipPath>
          <g clipPath="url(#f01rc)">
            <g transform={camTransform(cx, cy, z)}>
              {shot.sb === "TITLE" ? <TitleScene t={f - shot.from} /> : Scene ? <Scene /> : (
                <text x={960} y={540} textAnchor="middle" fill="#fff" fontSize={60}>{shot.sb} missing</text>
              )}
            </g>
          </g>
          {shot.card ? <NameCard text={shot.card} t={f - shot.from} /> : null}
          <Captions f={f} shotFrom={shot.from} />
          {review ? (
            <g opacity={0.72}>
              <rect x={16} y={16} width={360} height={40} rx={8} fill="#1B1B1E" opacity={0.7} />
              <text x={30} y={45} fontFamily={fonts.mono} fontWeight={800} fontSize={22} fill="#FFC857">
                {`${mmss(f)}  row ${shot.row}  ${shot.sb === "TITLE" ? "SB05" : shot.sb}`}
              </text>
            </g>
          ) : null}
          {review
            ? MIDROLLS.filter((m) => f >= m.at - 45 && f < m.at + 90).map((m) => (
              <g key={m.label}>
                <rect x={1484} y={16} width={420} height={56} rx={10} fill="#E4572E" stroke="#1B1B1E" strokeWidth={4} />
                <text x={1694} y={55} textAnchor="middle" fontFamily={fonts.mono} fontWeight={800} fontSize={28} fill="#F7F3E9">
                  {`${m.label} @ ${mmss(m.at)}`}
                </text>
              </g>
            ))
            : null}
        </svg>
      )}
      {LINES.map((l) => (
        <Sequence key={l.id} from={l.at} durationInFrames={l.fileFrames + 2} layout="none" name={`VO ${l.id}`}>
          <Audio src={staticFile(l.file)} volume={1} />
        </Sequence>
      ))}
      {CUES.map((c, i) => (
        <Sequence key={i} from={Math.max(0, resolve(c.row, c.at))} durationInFrames={90} layout="none" name={`SFX ${c.row} ${c.note}`}>
          <Audio src={staticFile(c.file)} volume={c.gain} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
