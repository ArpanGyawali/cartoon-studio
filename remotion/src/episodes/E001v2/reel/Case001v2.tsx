// Case #001 v2: The Great Emu War, story-first. 1080x1920, 30 fps. Timing: ./timing.ts (the one table).
// Structure: StoryScreen hosts the office (global frame) and the story world (a timeline of full-frame
// scenes). We open inside the story on the hook, pull out to the office for Mr. Sure's guess, push into
// the wall screen for the story, and come back out for his two interruptions and the caught-out ending.
// Inside the story: hard cuts and whips (motion blur ONLY on whip frames).
// Honesty: never "the emus won" (withdrawn twice, emus stay); reported claims carry REPORTED stamps;
// no emu is shown shot or hurt; no real people (the Minister and the official are generic).
import React from "react";
import { Audio } from "@remotion/media";
import { CameraMotionBlur } from "@remotion/motion-blur";
import { AbsoluteFill, Easing, Freeze, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { StoryScreen } from "../../../camera/StoryScreen";
import { QuestionCard } from "../../../text/QuestionCard";
import { CaptionPill, type CaptionWord } from "../../../text/CaptionPill";
import { GuessCloud } from "../../../text/GuessCloud";
import { Stamp } from "../../../text/Stamp";
import { ArchiveStamp } from "../../../text/ArchiveStamp";
import { PaperGrain } from "../../../text/PaperGrain";
import { SafeZone } from "../../../lib/SafeZone";
import { colors, fonts } from "../../../theme";
import { CAPTIONS, CUTS, G, L, M, PULLS, PUSHES, TOTAL, WHIP, type LineId } from "./timing";
import { Office, officeShot, screenRectAt, sureHead, toScreen } from "./OfficeReel";
import { R01Hook, R03Farmer, R04Letterbox, R05Horde, R06Fence, R07aFirework, R07bMinister, R08Reveal } from "./StoryReelA";
import { R10DayOne, R11Dam, R12Chase, R13aWithdrawn, R13bBack, R13cAgain, R15Parliament, R16PopBack } from "./StoryReelB";

export type Case001v2Props = { showSafeZone: boolean };
export const CASE001V2_FRAMES = TOTAL;

type Shot = { from: number; to: number; C: React.FC };
/** Live story shots. Office periods show the NEXT shot frozen on the wall screen (and the hook again at the end, for the loop). */
const SHOTS: Shot[] = [
  { from: 0, to: M.s2 + 10, C: R01Hook },
  { from: M.s3, to: M.s4, C: R03Farmer },
  { from: M.s4, to: M.s5, C: R04Letterbox },
  { from: M.s5, to: M.s6, C: R05Horde },
  { from: M.s6, to: M.s7, C: R06Fence },
  { from: M.s7, to: M.s7b, C: R07aFirework },
  { from: M.s7b, to: M.s8, C: R07bMinister },
  { from: M.s8, to: M.s9 + 10, C: R08Reveal },
  { from: M.s10, to: M.s11, C: R10DayOne },
  { from: M.s11, to: M.s12, C: R11Dam },
  { from: M.s12, to: M.s13, C: R12Chase },
  { from: M.s13, to: M.s13b, C: R13aWithdrawn },
  { from: M.s13b, to: M.s13c, C: R13bBack },
  { from: M.s13c, to: M.s14 + 10, C: R13cAgain },
  { from: M.s15, to: M.s16, C: R15Parliament },
  { from: M.s16, to: M.s17 + 10, C: R16PopBack },
];
const HELD: { from: number; to: number; C: React.FC }[] = [
  { from: M.s2 + 10, to: M.s3, C: R03Farmer },
  { from: M.s9 + 10, to: M.s10, C: R10DayOne },
  { from: M.s14 + 10, to: M.s15, C: R15Parliament },
  { from: M.s17 + 10, to: TOTAL, C: R01Hook },
];

const whipX = (f: number) => {
  for (const c of CUTS) {
    if (!c.whip) continue;
    if (f >= c.at - 3 && f < c.at) return -interpolate(f, [c.at - 3, c.at], [0, 520], { easing: Easing.in(Easing.quad) });
    if (f >= c.at && f < c.at + WHIP - 3) return interpolate(f, [c.at, c.at + WHIP - 3], [520, 0], { easing: Easing.out(Easing.quad), extrapolateRight: "clamp" });
  }
  return 0;
};

const StoryInner: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ translate: `${whipX(f)}px 0px`, backgroundColor: "#F6E3B6" }}>
      {SHOTS.map((s, i) => (
        <Sequence key={i} from={s.from} durationInFrames={s.to - s.from} name={`story ${i}`}>
          <s.C />
        </Sequence>
      ))}
      {HELD.map((s, i) => (
        <Sequence key={`h${i}`} from={s.from} durationInFrames={s.to - s.from} name={`held ${i}`}>
          <Freeze frame={0}>
            <s.C />
          </Freeze>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

const Story: React.FC = () => {
  const f = useCurrentFrame();
  const inWhip = CUTS.some((c) => c.whip && f >= c.at - 3 && f < c.at + WHIP - 3);
  if (!inWhip) return <StoryInner />;
  return (
    <CameraMotionBlur shutterAngle={200} samples={8}>
      <StoryInner />
    </CameraMotionBlur>
  );
};

/** Fact pill with the active word highlighted ("word@n" = its n-th occurrence). */
const Fact: React.FC<{ text: string; active?: string; y?: number }> = ({ text, active, y }) => {
  const [aw, an] = (active ?? "").split("@");
  const nth = an ? Number(an) : 1;
  let seen = 0;
  const words: CaptionWord[] = text
    .split(/\s+/)
    .filter(Boolean)
    .map((t) => {
      const hit = t === aw && ++seen === nth;
      return { text: t, active: hit };
    });
  const n = text.length;
  const fontSize = n > 30 ? 46 : n > 25 ? 52 : n > 21 ? 58 : 64;
  return <CaptionPill words={words} at={0} fontSize={fontSize} y={y} />;
};

const Captions: React.FC = () => {
  const head2 = toScreen(officeShot(L.S01.start + 10), sureHead.x, sureHead.y - 120);
  const head9 = toScreen(officeShot(L.S02.start + 6), sureHead.x, sureHead.y - 110);
  return (
    <>
      {CAPTIONS.map((c, i) => (
        <Sequence key={i} from={c.from} durationInFrames={c.to - c.from} layout="none" name={`caption: ${c.text}`}>
          {c.kind === "question" ? <QuestionCard text={c.text} /> : null}
          {c.kind === "fact" ? <Fact text={c.text} active={c.active} y={c.y} /> : null}
          {c.kind === "guess" && c.text.startsWith("The army") ? <GuessCloud text={c.text} x={690} y={690} w={560} tailTo={{ x: head2.x + 60, y: head2.y }} at={0} /> : null}
          {c.kind === "guess" && c.text.startsWith("Three") ? <GuessCloud text={c.text} x={640} y={470} w={520} tailTo={{ x: head9.x + 70, y: head9.y }} at={0} tilt={3} /> : null}
        </Sequence>
      ))}
    </>
  );
};

/** s17: his guess cloud floats back over his head, swells... POP. */
const CloudReturn: React.FC = () => {
  const f = useCurrentFrame();
  const end = officeShot(G.cloudPop);
  const at = toScreen(end, sureHead.x + 30, sureHead.y - 270);
  const drift = interpolate(f, [0, G.cloudPop - G.cloudBack - 4], [-260, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  return <GuessCloud text="The army. Easy." x={at.x} y={at.y + drift} w={520} at={0} popAt={G.cloudPop - G.cloudBack} />;
};

/** s14: whose count it is, and that it is reported. */
const CountLabel: React.FC = () => (
  <>
    <div style={{ position: "absolute", left: 560, top: 950, padding: "6px 18px", background: colors.ink, color: colors.paper, fontFamily: fonts.mono, fontWeight: 800, fontSize: 30, borderRadius: 10, rotate: "-2deg", boxShadow: `0 0 0 5px ${colors.paper}` }}>
      ARMY&apos;S OWN COUNT
    </div>
    <Stamp variant="reported" at={8} x={770} y={1050} rotate={8} size={0.5} />
  </>
);

// ---------------------------------------------------------------- sound
const VOICE: LineId[] = ["N00", "S01", "P01", "N03", "N04", "N05", "N07", "N08", "N09", "N10", "N11", "N12", "N13", "N14", "S02", "N15", "N16", "N17", "N18", "N19", "N20", "N21", "N22", "N23", "N24", "S03", "N25", "N26", "S04", "P02"];
type Sfx = { at: number; src: string; v: number };
export const SFX: Sfx[] = [
  { at: G.cock, src: "v2_gun_cock", v: 0.75 },
  { at: G.droop, src: "v2_plink", v: 0.55 }, // the stalk plugs the muzzle
  { at: 0, src: "v2_wind", v: 0.1 }, // very low under the voice
  { at: G.sniff, src: "tick_soft", v: 0.35 },
  { at: G.sniff + 5, src: "tick_soft", v: 0.35 },
  { at: G.droop, src: "pop", v: 0.45 },
  ...PULLS.map((p) => ({ at: p.at, src: "whoosh", v: 0.28 })),
  ...PUSHES.map((p) => ({ at: p.at, src: "whoosh", v: 0.28 })),
  ...CUTS.filter((c) => c.whip).map((c) => ({ at: c.at - 3, src: "whoosh", v: 0.32 })),
  { at: G.tieAdjust, src: "tie_adjust", v: 0.8 },
  { at: G.cloudIn, src: "pop", v: 0.45 },
  { at: G.buzz, src: "wrong_buzz", v: 0.5 },
  { at: G.medals, src: "tick_soft", v: 0.3 },
  { at: G.posterIn, src: "v2_flutter", v: 0.45 },
  { at: G.posterSlap, src: "v2_slap", v: 0.8 },
  { at: G.sackDrop + 6, src: "pop", v: 0.35 },
  { at: G.boxOpen, src: "pen_click", v: 0.55 },
  { at: G.mothOut, src: "v2_flutter", v: 0.4 },
  { at: G.head1, src: "pop", v: 0.45 },
  { at: G.head1 + 4, src: "v2_cup_rattle", v: 0.25 },
  { at: G.head10, src: "pop", v: 0.35 },
  { at: G.head10 + 3, src: "pop", v: 0.3 },
  { at: G.head10 + 6, src: "pop", v: 0.3 },
  { at: G.head100, src: "v2_cup_rattle", v: 0.5 },
  ...[0, 2, 4, 6, 8, 10].map((k) => ({ at: G.head100 + k, src: "pop", v: 0.22 })),
  { at: G.fenceLean, src: "tick_soft", v: 0.3 },
  { at: G.fenceFall + 4, src: "v2_boing", v: 0.4 },
  ...[0, 7, 14, 21, 28].map((k) => ({ at: G.rabbits + k, src: "tick_soft", v: 0.25 })),
  { at: G.bang, src: "v2_rifle_bang", v: 0.65 },
  { at: G.bang + 4, src: "v2_flutter", v: 0.35 },
  { at: G.stamp, src: "stamp_thud", v: 0.9 },
  { at: G.curtains, src: "whoosh", v: 0.3 },
  { at: G.fanfare, src: "v2_fanfare", v: 0.5 },
  { at: G.deflate, src: "v2_kazoo", v: 0.55 },
  { at: G.invoice, src: "v2_flutter", v: 0.35 },
  { at: G.invoiceLand, src: "paper_shuffle", v: 0.6 },
  { at: G.ceremony + 4, src: "tie_adjust", v: 0.4 },
  { at: G.split, src: "v2_flutter", v: 0.4 },
  { at: G.gunOut, src: "pen_click", v: 0.5 },
  { at: G.clunk - 10, src: "v2_rata_clunk", v: 0.7 },
  { at: G.reported11, src: "stamp_thud", v: 0.75 },
  { at: G.bolt, src: "v2_clang", v: 0.5 },
  { at: G.chaseStart, src: "v2_engine", v: 0.3 },
  ...[1, 2, 3].map((k) => ({ at: G.chaseStart + k * 16, src: "v2_boing", v: 0.28 })),
  { at: G.reported12, src: "stamp_thud", v: 0.75 },
  { at: G.overtake, src: "whoosh", v: 0.4 },
  { at: G.withdrawn1, src: "stamp_thud", v: 0.9 },
  { at: G.withdrawn1 + 6, src: "v2_engine", v: 0.25 },
  { at: M.s13b, src: "paper_shuffle", v: 0.55 },
  { at: M.s13b + 2, src: "v2_engine", v: 0.25 },
  { at: M.s13c, src: "paper_shuffle", v: 0.55 },
  { at: G.withdrawn2, src: "stamp_thud", v: 0.9 },
  ...Array.from({ length: 10 }, (_, i) => ({ at: L.S03.start - 4 + i * 3, src: "tick_soft", v: 0.15 })),
  { at: L.S03.start + 28, src: "stamp_thud", v: 0.5 },
  { at: G.popStart, src: "pop", v: 0.55 },
  { at: G.popStart + 4, src: "pop", v: 0.4 },
  { at: G.popStart + 8, src: "pop", v: 0.35 },
  { at: G.cloudPop, src: "v2_balloon_pop", v: 0.8 },
  { at: G.cloudPop + 2, src: "v2_squeak", v: 0.5 },
  { at: G.proofHop, src: "tick_soft", v: 0.3 },
  { at: G.tick, src: "v2_chalk", v: 0.6 },
  { at: G.hopDown + 12, src: "tick_soft", v: 0.35 },
  { at: G.chirp - 3, src: "cat_chirp", v: 0.85 },
];

export const Case001v2: React.FC<Case001v2Props> = ({ showSafeZone }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: colors.night }}>
      <StoryScreen office={<Office />} story={<Story />} pushes={PUSHES} pulls={PULLS} screen={screenRectAt(frame)} startIn />
      <Captions />
      {/* hook: place/date archive tag under the question card (not a caption) */}
      <Sequence durationInFrames={PULLS[0].at} layout="none" name="hook stamp tag">
        <ArchiveStamp text="W. AUSTRALIA · 1932" x={330} y={608} size={39} rotate={-4} />
      </Sequence>
      <Sequence from={G.cloudBack} durationInFrames={TOTAL - G.cloudBack} layout="none" name="guess cloud returns and pops">
        <CloudReturn />
      </Sequence>
      <Sequence from={L.S03.start + 20} durationInFrames={PUSHES[2].at - 6 - L.S03.start - 20} layout="none" name="army's own count + REPORTED">
        <CountLabel />
      </Sequence>
      {VOICE.filter((id) => L[id].hasFile).map((id) => (
        <Sequence key={id} from={L[id].start} layout="none" name={`voice ${id}`}>
          <Audio src={staticFile(`episodes/001v2/voice/${id}.wav`)} volume={id.startsWith("S") ? 1.06 : 1} />
        </Sequence>
      ))}
      {SFX.map((s, i) => (
        <Sequence key={`sfx${i}`} from={s.at} layout="none" name={`sfx ${s.src}`}>
          <Audio src={staticFile(`sfx/${s.src}.wav`)} volume={s.v} />
        </Sequence>
      ))}
      <PaperGrain />
      <SafeZone show={showSafeZone} />
    </AbsoluteFill>
  );
};
