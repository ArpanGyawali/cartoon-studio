// Case #001: The Great Emu War (1932). 1080x1920, 30 fps, 26.13 s.
// Built from the kit and the story world; timing in ./timing.ts (also -> beats.final.json).
// Honesty (brief.md): never "the emus won"; on screen it is "withdrawn" and "withdrawn again";
// "10 bullets per emu" carries "Army's own count" + REPORTED; the heroic version is clearly framed
// as imagination (thought bubble); no real people shown.
import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Easing, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Camera, REEL_ZOOM, reelToScreen } from "../../camera/Camera";
import { StoryScreen } from "../../camera/StoryScreen";
import { LewisGun } from "../../props/ArmyTruck1932";
import { NightOffice, screenTileRect, SET, STORY_TILE } from "../../sets/NightOffice";
import { MrSure } from "../../rigs/MrSure";
import { Proof } from "../../rigs/Proof";
import { Stamp } from "../../text/Stamp";
import { QuestionCard } from "../../text/QuestionCard";
import { CaptionPill } from "../../text/CaptionPill";
import { GuessRing, GUESS_RING_FRAMES } from "../../text/GuessRing";
import { ThoughtBubble } from "../../text/ThoughtBubble";
import { PaperGrain } from "../../text/PaperGrain";
import { CaseFolder } from "../../props/CaseFolder";
import { CalendarTile, Crate1932, MapTag } from "../../props/Case001Props";
import { SafeZone } from "../../lib/SafeZone";
import { mouthAtFrame, type MouthCue, type MouthShape } from "../../lib/lipsync";
import { springAt } from "../../lib/springs";
import { colors, fonts } from "../../theme";
import { EmuField, EmuStandoff, HeroicFantasy } from "./StoryWorld";
import { CAPTIONS, F, LINES, LOOP_PUSH, PULLS, PUNCH_PUSH, PUSHES, START_IN_STORY } from "./timing";
import L01 from "../../../public/episodes/001/lipsync/L01.json";
import L02 from "../../../public/episodes/001/lipsync/L02.json";
import L03 from "../../../public/episodes/001/lipsync/L03.json";
import L04 from "../../../public/episodes/001/lipsync/L04.json";
import L05 from "../../../public/episodes/001/lipsync/L05.json";
import L06 from "../../../public/episodes/001/lipsync/L06.json";
import L07 from "../../../public/episodes/001/lipsync/L07.json";
import L08 from "../../../public/episodes/001/lipsync/L08.json";

export type Case001Props = { showSafeZone: boolean };

// L08: Rhubarb gives a puckered F for the breathy "huh"; hand-set to an open C (VOICE.md note).
const L08_FIXED: MouthCue[] = L08.mouthCues.map((c) => (c.value === "F" ? { ...c, value: "C" } : c));

const CUES: { start: number; cues: MouthCue[]; dur: number }[] = [
  { start: LINES.L01, cues: L01.mouthCues, dur: L01.metadata.duration },
  { start: LINES.L02, cues: L02.mouthCues, dur: L02.metadata.duration },
  { start: LINES.L03, cues: L03.mouthCues, dur: L03.metadata.duration },
  { start: LINES.L04, cues: L04.mouthCues, dur: L04.metadata.duration },
  { start: LINES.L05, cues: L05.mouthCues, dur: L05.metadata.duration },
  { start: LINES.L06, cues: L06.mouthCues, dur: L06.metadata.duration },
  { start: LINES.L07, cues: L07.mouthCues, dur: L07.metadata.duration },
  { start: LINES.L08, cues: L08_FIXED, dur: L08.metadata.duration },
];

/** The latest line that has started and not ended drives the mouth. */
const mouthAt = (frame: number, fps: number): MouthShape | undefined => {
  let shape: MouthShape | undefined;
  for (const l of CUES) {
    if (frame >= l.start && frame < l.start + l.dur * fps) shape = mouthAtFrame(l.cues, frame, fps, l.start);
  }
  return shape;
};

const Sure: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mouth = mouthAt(frame, fps);
  // comedy: the curl is his mood meter
  const proud = Math.max(
    0,
    springAt(frame, fps, LINES.L04 + 3, "pop") - springAt(frame, fps, F.withdrawn1 - 2, "snap"),
    springAt(frame, fps, F.fistPump, "pop") - springAt(frame, fps, F.shrink - 6, "snap"),
  );
  const wilt = frame < F.caughtOut ? interpolate(frame, [LINES.L07 + 2, LINES.L07 + 60], [0, 44], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  const glasses =
    frame < F.withdrawn1
      ? 0
      : frame < F.tie2 + 4
        ? 11 * springAt(frame, fps, F.withdrawn1, "pop")
        : frame < F.withdrawn2
          ? 11 * (1 - springAt(frame, fps, F.tie2 + 4, "snap"))
          : 16 * springAt(frame, fps, F.withdrawn2, "pop");
  return (
    <MrSure
      x={330}
      y={SET.standY}
      scale={1}
      poseKeys={[
        { at: 0, value: "resting" },
        { at: 96, value: "point" },
        { at: 160, value: "resting" },
        { at: F.tie1, value: "tieAdjust" },
        { at: F.catchphrase1, value: "catchphrase" },
        { at: F.withdrawn1 + 2, value: "shrug" },
        { at: F.tie2, value: "tieAdjust" },
        { at: F.fistPump, value: "catchphrase" },
        { at: F.shrink, value: "count" },
        { at: F.caughtOut, value: "caughtOut" },
      ]}
      mouth={mouth}
      brows={frame >= F.shrink && frame < F.caughtOut ? "worried" : undefined}
      hits={[F.withdrawn1, F.reported, F.withdrawn2]}
      curlProud={proud}
      curlWilt={wilt}
      tieDrape={[
        { from: F.withdrawn1, to: F.tie2 + 2 },
        { from: F.withdrawn2, to: F.caughtOut },
      ]}
      glassesDrop={glasses}
      sweatAt={F.withdrawn2 + 2}
      handTap={frame >= F.shrink && frame < F.withdrawn2 ? 12 : 0}
      lookAt={
        frame < 96
          ? { x: 0.2, y: -0.7 }
          : frame < 160
            ? { x: 1, y: 0.4 }
            : frame < F.caughtOut
              ? { x: 0.5, y: -0.5 }
              : { x: 1, y: 0.3 }
      }
      blinkSeed="case001-sure"
    />
  );
};

const ProofActor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < F.proofIn) return null;
  const k = Math.min(1, springAt(frame, fps, F.proofIn, "settle", F.proofStop - F.proofIn));
  const x = 1220 - (1220 - 690) * k;
  return (
    <Proof
      x={x}
      y={SET.deskY + 2}
      scale={0.9}
      facing={-1}
      walking={frame < F.proofStop}
      poseKeys={[
        { at: F.proofIn, value: "walkOut" },
        { at: F.proofSit, value: "sitOnFile" },
      ]}
      lookAt={frame < F.proofStop ? { x: 0.6, y: 0 } : frame < F.proofSit + 4 ? { x: 1, y: -0.3 } : { x: 0, y: 0 }}
      slowBlinkAt={F.proofBlink}
      tailFlickAt={F.chirpSync}
      blinkSeed="case001-proof"
    />
  );
};

/** "ARMY'S OWN COUNT" board for reveal2 (S7, reported: carries the REPORTED stamp). */
const CountBoard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = springAt(frame, fps, 0, "pop");
  return (
    <div
      style={{
        position: "absolute",
        left: 170,
        top: 330,
        width: 620,
        scale: String(0.6 + 0.4 * pop),
        opacity: Math.min(1, pop * 3),
        background: colors.paper,
        border: `6px solid ${colors.ink}`,
        borderRadius: 24,
        boxShadow: "8px 10px 0 rgba(0,0,0,0.35)",
        textAlign: "center",
        padding: "16px 20px 22px",
      }}
    >
      <div style={{ fontFamily: fonts.mono, fontWeight: 800, fontSize: 36, color: colors.ink, letterSpacing: 2 }}>ARMY&apos;S OWN COUNT</div>
      <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 150, lineHeight: 1, color: colors.ink }}>10</div>
      <div style={{ fontFamily: fonts.mono, fontWeight: 800, fontSize: 40, color: colors.ink }}>BULLETS PER EMU</div>
    </div>
  );
};

/** Office zoom: the reel default, a small push for caught out (hidden by the pull), then a slow
 * pull-back during Proof's reaction that lands on the opening desk shot (loop). */
const officeZoom = (frame: number) =>
  interpolate(frame, [692, 706, 788], [REEL_ZOOM, REEL_ZOOM * 1.06, REEL_ZOOM], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

const screenRectAt = (frame: number) => {
  const z = officeZoom(frame);
  const r = screenTileRect(STORY_TILE);
  const tl = reelToScreen(r.x, r.y, z);
  return { x: tl.x, y: tl.y, w: r.w * z, h: r.h * z };
};

/** Two Lewis-style guns that pop in on top of the crate (setup1: "2 guns"). */
const GunsPop: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springAt(frame, fps, 0, "pop");
  return (
    <svg viewBox="-180 -90 360 180" width={300} height={150} style={{ position: "absolute", left: x - 150, top: y - 150, overflow: "visible", scale: String(p), transformOrigin: "50% 100%" }}>
      <LewisGun x={0} y={-40} scale={0.95} rotate={-4} />
      <LewisGun x={10} y={26} scale={0.95} rotate={3} />
    </svg>
  );
};

const Office: React.FC = () => {
  const frame = useCurrentFrame();
  const crateOn = frame >= F.crateIn - 4 && frame < 160;
  const zoom = officeZoom(frame);
  return (
    <AbsoluteFill>
      <Camera drift={22} shakes={[F.withdrawn1, F.reported, F.withdrawn2]} zoom={zoom}>
        <NightOffice
          tally={{ sure: 0, proof: 1 }}
          shelf={["globe", "duck", "feather"]}
          hide={crateOn || frame >= F.proofIn - 6 ? ["mug", "stamp"] : []}
          behindDesk={<Sure />}
          onDesk={
            <>
              <Sequence durationInFrames={F.proofIn} layout="none" name="W. AUSTRALIA 1932 tab on the file">
                <MapTag x={110} y={1330} at={-30} scale={0.62} rotate={-4} />
              </Sequence>
              <Sequence from={F.calendar13Nov} durationInFrames={PUNCH_PUSH - F.calendar13Nov} layout="none" name="Calendar NOV 13 -> DEC 10">
                <CalendarTile
                  x={700}
                  y={820}
                  scale={0.8}
                  pages={[
                    { at: 0, top: "NOV", big: "13" },
                    { at: F.calendarDec - F.calendar13Nov, top: "DEC", big: "10" },
                  ]}
                />
              </Sequence>
              <Sequence from={F.folderIn} layout="none" name="Case folder: CASE #001 + tease">
                <CaseFolder caseNumber={1} tease="Why no brown?" x={130} y={1232} width={360} rotate={-4} cardOn="tab" />
              </Sequence>
              <ProofActor />
            </>
          }
        />
      </Camera>
      {/* crate + guns pop above the caption band (office layer: zooms away with the push) */}
      <Sequence from={F.crateIn} durationInFrames={160 - F.crateIn} layout="none" name="Crate + two guns">
        <Crate1932 x={790} y={1300} scale={0.75} rounds={10000} at={0} openAt={F.crateOpen - F.crateIn} />
        <Sequence from={F.crateOpen - F.crateIn + 2} layout="none">
          <GunsPop x={790} y={1080} />
        </Sequence>
      </Sequence>
      {/* stamps on the file (office layer, so they zoom away with the push) */}
      <Sequence from={F.withdrawn1 - 4} durationInFrames={PUNCH_PUSH - (F.withdrawn1 - 4) + 14} layout="none" name="WITHDRAWN #1">
        <Stamp variant="withdrawn" at={4} x={225} y={1185} rotate={-7} size={0.7} />
      </Sequence>
      <Sequence from={F.countBoard} durationInFrames={PUNCH_PUSH - F.countBoard + 14} layout="none" name="Army's own count + REPORTED">
        <CountBoard />
        <Stamp variant="reported" at={F.reported - F.countBoard} x={672} y={468} rotate={8} size={0.45} />
      </Sequence>
      <Sequence from={F.withdrawn2 - 4} durationInFrames={PUNCH_PUSH - F.withdrawn2 + 18} layout="none" name="WITHDRAWN #2">
        <Stamp variant="withdrawn" at={4} x={610} y={1190} rotate={5} size={0.7} />
      </Sequence>
    </AbsoluteFill>
  );
};

/** Gentle punch-in on the emu field for the punchline (the empty sky reads thin). */
const PunchIn: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [F.punchInStart - PUNCH_PUSH, F.punchInEnd - PUNCH_PUSH], [1, 1.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 0, 0.2, 1),
  });
  return <AbsoluteFill style={{ transformOrigin: "540px 1320px", scale: String(s) }}>{children}</AbsoluteFill>;
};

const Story: React.FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={159} name="Standoff (frame-1 anchor)">
      <EmuStandoff />
    </Sequence>
    <Sequence from={159} durationInFrames={F.withdrawn1 - 159} name="setup2: the field fills with emus">
      <EmuField popAt={F.emusFill - 159} />
    </Sequence>
    <Sequence from={F.withdrawn1} durationInFrames={F.tie2 - F.withdrawn1} name="reveal1: truck leaves, emus scatter">
      <EmuField
        truck={[
          { at: 0, x: 560 },
          { at: F.truckLeaves1 - F.withdrawn1, x: 560 },
          { at: F.truckLeaves1 - F.withdrawn1 + 54, x: -560 },
        ]}
        truckFacing={-1}
        action="scatter"
        duckAt={F.emusScatter - F.withdrawn1 + 10}
      />
    </Sequence>
    <Sequence from={F.tie2} durationInFrames={PUNCH_PUSH - F.tie2} name="doubleDown: truck reverses back in">
      <EmuField
        truck={[
          { at: 0, x: -560 },
          { at: F.truckBack - F.tie2, x: -560 },
          { at: F.truckBack - F.tie2 + 40, x: 560 },
        ]}
        truckFacing={-1}
        duckAt={F.emusDuck2 - F.tie2}
      />
    </Sequence>
    <Sequence from={F.proofIn} name="Loop: the standoff is back on the wall tile">
      <EmuStandoff />
    </Sequence>
    <Sequence from={PUNCH_PUSH} durationInFrames={F.proofIn - PUNCH_PUSH} name="Punchline: truck out, dust clears, every emu pops back">
      <PunchIn>
        <EmuField
          truck={[
            { at: 0, x: 560 },
            { at: F.truckOut - PUNCH_PUSH, x: 560 },
            { at: F.truckOut - PUNCH_PUSH + 22, x: 1700 },
          ]}
          truckFacing={1}
          popAt={F.emusPop - PUNCH_PUSH}
          chewer="e7"
          chewerBlinks={[F.holdStart - PUNCH_PUSH + 8]}
        />
      </PunchIn>
    </Sequence>
  </AbsoluteFill>
);

const Sfx: React.FC<{ at: number; src: string; volume: number; name: string }> = ({ at, src, volume, name }) => (
  <Sequence from={at} name={name} layout="none">
    <Audio src={staticFile(`sfx/${src}.wav`)} volume={volume} />
  </Sequence>
);

export const Case001: React.FC<Case001Props> = ({ showSafeZone }) => {
  const frame = useCurrentFrame();
  return (
  <AbsoluteFill style={{ backgroundColor: colors.night }}>
    <StoryScreen office={<Office />} story={<Story />} pushes={PUSHES} pulls={PULLS} screen={screenRectAt(frame)} startIn={START_IN_STORY} />

    {/* ---------- graphics in screen space ---------- */}
    <Sequence durationInFrames={F.questionCardEnd} name="Question card (frame 1)" layout="none">
      <QuestionCard text="Machine guns vs. emus. Who won?" />
    </Sequence>
    <Sequence from={F.ring} durationInFrames={GUESS_RING_FRAMES} name="Your guess? ring">
      <GuessRing />
    </Sequence>
    <Sequence from={F.bubbleIn} durationInFrames={F.bubblePop - F.bubbleIn + 12} name="Imagined version (heroic bubble)" layout="none">
      <ThoughtBubble x={70} y={262} w={880} h={560} tailTo={{ x: 330, y: 860 }} variant="heroic" at={0} popAt={F.bubblePop - F.bubbleIn} focusY={0.6}>
        <HeroicFantasy />
      </ThoughtBubble>
    </Sequence>
    {CAPTIONS.map((c, i) => (
      <Sequence key={i} from={c.from} durationInFrames={c.to - c.from} name={`Caption: ${c.text}`} layout="none">
        <CaptionPill text={c.text} at={0} />
      </Sequence>
    ))}

    {/* ---------- voice ---------- */}
    {(Object.keys(LINES) as (keyof typeof LINES)[]).map((id) => (
      <Sequence key={id} from={LINES[id]} name={`Voice ${id}`} layout="none">
        <Audio src={staticFile(`episodes/001/voice/${id}.wav`)} volume={1} />
      </Sequence>
    ))}

    {/* ---------- sound: signature three + foley (nothing between holdStart and holdEnd) ---------- */}
    <Sfx at={PULLS[0].at} src="whoosh" volume={0.3} name="whoosh pull 1" />
    <Sfx at={F.crateOpen} src="pop" volume={0.5} name="crate lid pop" />
    <Sfx at={PUSHES[0].at} src="whoosh" volume={0.35} name="whoosh push 2" />
    <Sfx at={F.emusFill} src="pop" volume={0.22} name="emu pop 1" />
    <Sfx at={F.emusFill + 4} src="pop" volume={0.2} name="emu pop 2" />
    <Sfx at={F.emusFill + 8} src="pop" volume={0.18} name="emu pop 3" />
    <Sfx at={F.ring} src="tick_soft" volume={0.45} name="ring tick 1" />
    <Sfx at={F.ring + 15} src="tick_soft" volume={0.45} name="ring tick 2" />
    <Sfx at={F.ring + 30} src="tick_soft" volume={0.45} name="ring tick 3" />
    <Sfx at={PULLS[1].at} src="whoosh" volume={0.3} name="whoosh pull 2" />
    <Sfx at={F.tie1} src="tie_adjust" volume={0.9} name="tie rustle 1" />
    <Sfx at={F.bubblePop} src="pop" volume={0.7} name="bubble pop" />
    <Sfx at={F.withdrawn1} src="stamp_thud" volume={0.9} name="THUD withdrawn 1" />
    <Sfx at={F.buzz} src="wrong_buzz" volume={0.6} name="BUZZ (wrong)" />
    <Sfx at={PUSHES[1].at} src="whoosh" volume={0.3} name="whoosh push 3" />
    <Sfx at={PULLS[2].at} src="whoosh" volume={0.3} name="whoosh pull 3" />
    <Sfx at={F.tie2} src="tie_adjust" volume={0.9} name="tie rustle 2" />
    <Sfx at={F.calendar13Nov} src="paper_shuffle" volume={0.6} name="calendar 13 NOV" />
    <Sfx at={F.calendarDec} src="paper_shuffle" volume={0.6} name="calendar flip DEC" />
    <Sfx at={F.countBoard} src="pop" volume={0.5} name="count board pop" />
    <Sfx at={F.reported} src="stamp_thud" volume={0.75} name="THUD reported" />
    <Sfx at={F.withdrawn2} src="stamp_thud" volume={0.9} name="THUD withdrawn 2" />
    <Sfx at={PUNCH_PUSH} src="whoosh" volume={0.3} name="whoosh push 4 (ends before the hold)" />
    <Sfx at={PULLS[3].at} src="whoosh" volume={0.25} name="whoosh pull 4 (after the hold)" />
    <Sfx at={LOOP_PUSH} src="whoosh" volume={0.22} name="whoosh loop push (into the standoff)" />
    <Sfx at={F.chirpSync - 3} src="cat_chirp" volume={0.85} name="CHIRP (Proof)" />

    <PaperGrain />
    <SafeZone show={showSafeZone} />
  </AbsoluteFill>
  );
};
