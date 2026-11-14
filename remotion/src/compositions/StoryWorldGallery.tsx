// StoryWorldGallery: a reference sheet of every Case #001 piece, labelled. Animated (the rigs move),
// so scrub it in Studio or render a few frames.
import React from "react";
import { AbsoluteFill } from "remotion";
import { colors, fonts } from "../theme";
import { Emu, type EmuAction } from "../rigs/guests/Emu";
import { GenericSoldier, type SoldierPose } from "../rigs/guests/GenericSoldier";
import { MrSure } from "../rigs/MrSure";
import { TruckDrive } from "../props/ArmyTruck1932";
import { CalendarTile, Crate1932, MapTag, RoundsCounter } from "../props/Case001Props";
import { Stamp } from "../text/Stamp";
import { ThoughtBubble } from "../text/ThoughtBubble";
import { WheatField1932 } from "../sets/WheatField1932";
import { EmuStandoff } from "../episodes/E001/StoryWorld";

const Label: React.FC<{ x: number; y: number; children: React.ReactNode }> = ({ x, y, children }) => (
  <div style={{ position: "absolute", left: x - 120, top: y, width: 240, textAlign: "center", fontFamily: fonts.mono, fontWeight: 800, fontSize: 22, color: colors.ink }}>
    {children}
  </div>
);

const Cell: React.FC<{ x: number; y: number; w: number; h: number; bg?: string }> = ({ x, y, w, h, bg = "#F7F3E9" }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: bg, borderRadius: 12 }} />
);

const EMU_ACTIONS: EmuAction[] = ["stand", "walk", "run", "peck", "chew", "look", "scatter"];
const SOLDIER_POSES: SoldierPose[] = ["stand", "salute", "aim", "shrug"];

export const StoryWorldGallery: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#E6E1D3" }}>
    <div style={{ position: "absolute", left: 30, top: 20, fontFamily: fonts.display, fontWeight: 800, fontSize: 44, color: colors.ink }}>
      Case #001 story world
    </div>
    {/* emu actions: two rows of four (last cell = pop-up) */}
    {EMU_ACTIONS.map((a, i) => {
      const cx = 135 + (i % 4) * 270;
      const cy = 330 + Math.floor(i / 4) * 330;
      return (
        <React.Fragment key={a}>
          <Cell x={cx - 128} y={cy - 250} w={256} h={290} />
          <Emu x={cx - 10} y={cy} scale={0.36} action={a} seed={`g-${a}`} />
          <Label x={cx} y={cy + 4}>
            {`emu: ${a}`}
          </Label>
        </React.Fragment>
      );
    })}
    <Cell x={945 - 128} y={660 - 250} w={256} h={290} bg="#E3B54F" />
    <Emu x={935} y={660} scale={0.36} popUp={10} seed="g-pop" />
    <div style={{ position: "absolute", left: 817, top: 590, width: 256, height: 80, background: "#E3B54F" }} />
    <Label x={945} y={664}>
      emu: pop-up
    </Label>
    {/* soldiers */}
    {SOLDIER_POSES.map((p, i) => {
      const cx = 135 + i * 270;
      return (
        <React.Fragment key={p}>
          <Cell x={cx - 128} y={720} w={256} h={290} />
          <GenericSoldier x={cx - 20} y={980} scale={0.55} pose={p} seed={`gs${i}`} />
          <Label x={cx} y={984}>
            {`soldier: ${p}`}
          </Label>
        </React.Fragment>
      );
    })}
    {/* truck with dust, driving */}
    <Cell x={20} y={1040} w={640} h={300} bg="#F1D49A" />
    <TruckDrive keys={[{ at: 0, x: 120 }, { at: 60, x: 420 }]} y={1300} scale={0.7} crew={2} />
    <Label x={340} y={1306}>
      ArmyTruck1932 + dust
    </Label>
    {/* Mr. Sure in the general's hat */}
    <Cell x={680} y={1040} w={380} h={300} />
    <MrSure x={870} y={1330} scale={0.36} pose="catchphrase" hat="general" blinkSeed="g-hat" />
    <Label x={870} y={1306}>
      GeneralHat
    </Label>
    {/* props */}
    <Crate1932 x={150} y={1560} scale={0.5} openAt={8} guns />
    <MapTag x={420} y={1380} scale={0.62} />
    <CalendarTile x={470} y={1480} scale={0.55} pages={[{ at: 0, top: "NOV", big: "13" }, { at: 40, top: "DEC", big: "10" }]} />
    <div style={{ position: "absolute", left: 600, top: 1450, width: 480, height: 300, scale: "0.5", transformOrigin: "0 0" }}>
      <RoundsCounter x={300} y={170} frames={20} />
    </div>
    <Stamp variant="withdrawn" at={4} x={860} y={1640} rotate={-6} size={0.6} />
    {/* thought bubbles: plain and heroic */}
    <ThoughtBubble x={30} y={1640} w={330} h={240} variant="plain" at={0}>
      <WheatField1932 />
    </ThoughtBubble>
    <ThoughtBubble x={380} y={1640} w={330} h={240} variant="heroic" at={0}>
      <EmuStandoff />
    </ThoughtBubble>
    <Label x={195} y={1886}>
      bubble: plain
    </Label>
    <Label x={545} y={1886}>
      bubble: heroic
    </Label>
  </AbsoluteFill>
);
