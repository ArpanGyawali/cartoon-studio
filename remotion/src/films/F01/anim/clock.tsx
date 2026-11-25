// The F01 film clock. Every animation value in anim/ and the acts is keyed to GLOBAL film frames (the frames of
// roughcut/timing.ts), so an act or a demo can render on its own and still use the single timing source.
// A composition that starts mid-film wraps its tree in <FilmClock offset={firstGlobalFrame}>.
import React, { createContext, useContext } from "react";
import { useCurrentFrame } from "remotion";
import { resolve, type Anchor } from "../roughcut/anchors";
import { LINE, ROW } from "../roughcut/timing";

const Offset = createContext(0);

export const FilmClock: React.FC<{ offset: number; children: React.ReactNode }> = ({ offset, children }) => (
  <Offset.Provider value={offset}>{children}</Offset.Provider>
);

/** Global film frame (composition frame + the clock offset). */
export const useFilmFrame = () => useCurrentFrame() + useContext(Offset);
/** The clock offset (to place <Sequence>s: composition frame = global - offset). */
export const useFilmOffset = () => useContext(Offset);

/** Anchor -> global frame: A("4", { line: "r004_plumber", word: "handle" }). Same rules as the rough cut. */
export const A = (row: string, a?: Anchor) => resolve(row, a);
/** Row start / end (global frames). */
export const rowFrom = (row: string) => ROW[row].from;
export const rowTo = (row: string) => ROW[row].to;
/** Line speech onset / offset (global frames). */
export const lineOn = (id: string) => LINE[id].speechOn;
export const lineOff = (id: string) => LINE[id].speechOff;
