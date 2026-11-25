// Cold open row 7: the doorway freezes into a photograph; red grease pencil finds the painting; then the plumber comes
// back to life in colour, still holding the door.
import React from "react";
import { useCurrentFrame } from "remotion";
import { Cam } from "../../../../sets/f01/common";
import { clamp01, cut, punchIn, push, ramp, wobble } from "../../../../rigs/moves";
import { Toolbag } from "../../props";
import { A, FilmClock, lineOn, rowFrom, rowTo, useFilmFrame } from "../../anim/clock";
import { Shot } from "../../anim/Shot";
import { StairWithDoor } from "../../anim/stagecraft";
import { ALIVE, DoorFingers, PeruggiaB, PlumberB, SB, WaveMarks } from "./doorGag";

const R7 = rowFrom("7");
const END = rowTo("7");
/** The moment in the photo: him in the doorway, the plumber mid-wave, her eyes out of the smock. */
const SNAP = R7 - 10;
const MONA = A("7", { line: "r007_narrator_a", word: "Mona" });
const B = lineOn("r007_narrator_b") - 5;
export const DOOR = A("7", { line: "r007_narrator_b", word: "door" });

/** Children see a stopped film clock. */
const Frozen: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => <FilmClock offset={at - useCurrentFrame()}>{children}</FilmClock>;

/** A hand-drawn red grease-pencil loop that draws itself on. */
const Loop: React.FC<{ d: string; len: number; at: number; dur?: number }> = ({ d, len, at, dur = 12 }) => {
  const f = useFilmFrame();
  if (f < at) return null;
  return <path d={d} fill="none" stroke="#D8372B" strokeWidth={13} strokeLinecap="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - ramp(f, at, at + dur, "soft"))} opacity={0.95} />;
};

const Scene: React.FC = () => {
  const f = useFilmFrame();
  const alive = f >= ALIVE - 1;
  const pale = clamp01(ramp(f, R7, R7 + 6));
  return (
    <g>
      <filter id="f01photo" x="0" y="0" width="1" height="1">
        <feColorMatrix type="matrix" values="0.62 0.5 0.12 0 -0.06  0.5 0.5 0.12 0 -0.05  0.38 0.42 0.14 0 -0.04  0 0 0 1 0" />
      </filter>
      <g filter={pale > 0.5 ? "url(#f01photo)" : undefined}>
        <Frozen at={SNAP}>
          <Cam cx={SB.cx} cy={SB.cy} zoom={SB.z}><StairWithDoor swing={1} /></Cam>
          <g transform="translate(1480 1062) scale(1.5)"><Toolbag /></g>
          <PeruggiaB />
          {alive ? null : <><PlumberB /><DoorFingers /><WaveMarks /></>}
        </Frozen>
      </g>
      {alive ? <><PlumberB /><DoorFingers /><WaveMarks /></> : null}
      <Loop at={MONA - 1} len={1000} d="M 712 800 C 690 690, 850 640, 945 690 C 1010 740, 985 850, 850 868 C 740 880, 690 820, 722 745" />
      <Loop at={MONA + 12} len={420} dur={8} d="M 460 600 Q 560 660 682 716 M 682 716 L 630 654 M 682 716 L 600 722" />
    </g>
  );
};

const Photo: React.FC = () => {
  const f = useFilmFrame();
  const t = ramp(f, R7 + 1, R7 + 12, "settle");
  return (
    <g>
      <rect x={-2000} y={-2000} width={6000} height={6000} fill="#4A3B30" />
      <path d="M -2000 200 L 4000 120 M -2000 560 L 4000 520 M -2000 930 L 4000 940" stroke="#433429" strokeWidth={8} />
      <g transform={`rotate(${-1.6 * t + 1.2 * wobble(f, R7 + 4, 20, 1.5)} 960 540)`}>
        <rect x={-36} y={-26} width={2020} height={1170} fill="#000" opacity={0.28} />
        <rect x={-48} y={-48} width={2016} height={1176} fill="#F4EEDF" />
        <clipPath id="f01photoclip"><rect width={1920} height={1080} /></clipPath>
        <g clipPath="url(#f01photoclip)"><Scene /></g>
      </g>
    </g>
  );
};

const Flash: React.FC = () => {
  const f = useFilmFrame();
  const o = f < R7 ? 0 : 1 - ramp(f, R7, R7 + 7, "out");
  return o > 0.01 ? <rect width={1920} height={1080} fill="#FFFDF4" opacity={o} /> : null;
};

export const PhotoStage: React.FC = () => (
  <Shot
    from={R7}
    to={END}
    clamp={false}
    set={<Photo />}
    cam={[
      cut(R7, [960, 540, 1]),
      push(R7 + 1, 11, [960, 560, 0.88], "settle"),
      push(R7 + 14, MONA - R7 - 16, [940, 580, 0.98]),
      push(MONA - 4, 16, [835, 735, 1.42], "smooth"), // the parcel
      push(MONA + 14, B - MONA - 14, [835, 735, 1.5]),
      cut(B, [1580, 430, 1.5]), // "The plumber..."
      push(B + 1, DOOR - B, [1590, 420, 1.62]),
    ]}
    camFx={[punchIn(DOOR + 1, 1.16, [1570, 430])]}
    overlay={<Flash />}
  />
);
