// Starting points for episodes: the reel (1080x1920, default) and the long-video preset (1920x1080).
// scene-composer copies one of these into src/episodes/NNN/.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera } from "../camera/Camera";
import { NightOffice, SET } from "../sets/NightOffice";
import { MrSure } from "../rigs/MrSure";
import { Proof } from "../rigs/Proof";
import { PaperGrain } from "../text/PaperGrain";
import { SafeZone } from "../lib/SafeZone";
import { brand, colors, fonts } from "../theme";

export type TemplateProps = { showSafeZone: boolean };

export const ReelTemplate: React.FC<TemplateProps> = ({ showSafeZone }) => (
  <AbsoluteFill style={{ backgroundColor: colors.night }}>
    <Camera drift={30}>
      <NightOffice
        behindDesk={<MrSure x={330} y={SET.standY} scale={1} pose="resting" />}
        onDesk={<Proof x={770} y={SET.deskY + 2} scale={0.9} facing={-1} pose="sit" />}
      />
    </Camera>
    <PaperGrain />
    <SafeZone show={showSafeZone} />
  </AbsoluteFill>
);

/** Long-video preset. The set is designed for 9:16 and is sliced to 16:9 here; characters are re-placed. */
export const LongTemplate: React.FC<TemplateProps> = ({ showSafeZone }) => (
  <AbsoluteFill style={{ backgroundColor: colors.night }}>
    <Camera drift={30}>
      <NightOffice />
      <AbsoluteFill>
        <MrSure x={720} y={1000} scale={0.9} pose="catchphrase" />
        <Proof x={1250} y={930} scale={0.62} facing={-1} pose="look" />
      </AbsoluteFill>
    </Camera>
    <div
      style={{
        position: "absolute",
        left: 60,
        top: 50,
        fontFamily: fonts.display,
        fontWeight: 800,
        fontSize: 56,
        color: colors.paper,
      }}
    >
      {brand.channelName}
    </div>
    <PaperGrain />
    <SafeZone show={showSafeZone} />
  </AbsoluteFill>
);
