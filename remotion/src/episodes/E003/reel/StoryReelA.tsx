// Case #003 reel (v1), story world part A: beats b01-b05c (scenes 1-5). Each beat is a full-frame
// shot; frames are beat-local (the enclosing <Sequence> starts at M[beat]); marks come from ./timing.
// Drawing rules (sources.md conditions): the girl is never named or aged; no text names the sheep; no
// car near-misses (the convoy rolls in and STOPS, far from her); generic everything, no logos.
import React from "react";
import { AbsoluteFill, Easing, Sequence, useCurrentFrame } from "remotion";
import { MrSure } from "../../../rigs/MrSure";
import { GuessCloud } from "../../../text/GuessCloud";
import { QuestionCard } from "../../../text/QuestionCard";
import { ArchiveStamp } from "../../../text/ArchiveStamp";
import { Stamp } from "../../../text/Stamp";
import { mouthAtFrame, type MouthCue, type MouthShape } from "../../../lib/lipsync";
import S01 from "../../../../public/episodes/003/lipsync_v2/S01.json";
import S02 from "../../../../public/episodes/003/lipsync_v2/S02.json";
import { colors, palette } from "../../../theme";
import { pt } from "../../../lib/geometry";
import { Sheep } from "../../../rigs/guests/Sheep";
import { Goat } from "../../../rigs/guests/Goat";
import { Deputy, Homeowner, HandPhone, Volunteer } from "../../../rigs/guests/Townsfolk";
import { Drone } from "../../../props/Drone";
import { PoliceCar, SheriffCar, SpcaVan } from "../../../props/Vehicles";
import { Bush, FoodBowl, ShapeDust, SignLabel, WallCalendar, WantedPoster, WelcomeBanner } from "../../../props/TownProps";
import { Barn, Flower, FlowerBed, Ground, Hills, HouseWall, PicketFence, Road, Sky, TelephonePole, TreeLine, WindowFrame } from "../../../sets/SmallTown";
import { SpeedLines } from "../../../props/FarmProps";
import { Layer } from "../../E001v2/sb";
import { B, FPS } from "./timing";
import { clamp01, ip, lin, mix, ProofPaw, Shot, sp } from "../../E002/reel/kit";

/** Mouth shape while a line plays (file starts at beat-local frame `start`), else undefined. */
export const talk = (f: number, start: number, data: { mouthCues: MouthCue[]; metadata: { duration: number } }): MouthShape | undefined =>
  f >= start && f < start + data.metadata.duration * FPS ? mouthAtFrame(data.mouthCues, f, FPS, start) : undefined;

// ---------------------------------------------------------------- 01. Hook
export const POLE_X = 470;
export const HOOK_GROUND = 1330;
export const POSTER = { x: POLE_X, y: 530, w: 470 };
/** The hook's world: sky, the road behind (the convoy rolls in and stops), the pole and the poster. */
export const HookWorld: React.FC<{ f: number; crown?: boolean; posterOff?: boolean; convoyAt?: number; peekAt?: number }> = ({ f, crown = false, posterOff = false, convoyAt = 9999, peekAt = 9999 }) => {
  // the convoy: rolls in from the left on "entire search operation", decelerates and stops in a line
  const u = ip(f, convoyAt - 12, convoyAt + 26, 0, 1, Easing.out(Easing.cubic));
  const stopped = u >= 1;
  const cx = (base: number) => mix(base - 1300, base, u);
  const slam = f < 4 ? 1 + (4 - f) * 0.06 : 1;
  const peek = ip(f, peekAt - 2, peekAt + 6, 0, 1, Easing.out(Easing.back(1.8)));
  return (
    <>
      <Layer>
        <Sky tone="day" sun={{ x: 900, y: 360, r: 70 }} clouds={3} t={f} />
        <Hills y={900} />
        <TreeLine y={960} seed={3} />
        <Road y={980} h={110} />
        <g opacity={u > 0 ? 1 : 0}>
          <SheriffCar x={cx(130)} y={1078} scale={0.36} t={f} wheelSpin={stopped ? 0 : f * 30} />
          <PoliceCar x={cx(800)} y={1078} scale={0.36} t={f + 2} wheelSpin={stopped ? 0 : f * 30} />
          <SpcaVan x={cx(1010)} y={1078} scale={0.36} wheelSpin={stopped ? 0 : f * 30} />
          {!stopped ? <SpeedLines x={cx(130) - 110} y={1040} len={140} count={3} color={colors.paper} /> : null}
        </g>
        <Drone x={mix(-200, 760, ip(f, convoyAt - 6, convoyAt + 30, 0, 1, Easing.out(Easing.cubic)))} y={800 + Math.sin(f / 5) * 8} scale={0.42} t={f} tilt={u < 1 ? 12 : 0} />
        <Ground y={1090} seed={2} />
        <TelephonePole x={POLE_X} groundY={HOOK_GROUND} top={-40} w={84} />
      </Layer>
      {/* she peeks out from behind the pole (her head and one eye), unbothered */}
      <Layer>
        <g opacity={peek > 0 ? 1 : 0}>
          <Sheep x={POLE_X - 150 + 230 * peek} y={HOOK_GROUND - 6} scale={1.0} facing={1} eye="side" look={{ x: -0.9, y: 0.1 }} headTilt={-6} />
        </g>
        {/* the pole in front of her body: she hides behind it */}
        <rect x={POLE_X - 42} y={-40} width={84} height={HOOK_GROUND + 50} fill="#8A5E3E" stroke={palette.ink} strokeWidth={6} />
        {[0.42, 0.6, 0.78].map((k) => (
          <path key={k} d={`M ${POLE_X - 34} ${HOOK_GROUND * k} l 64 6`} stroke="#6E4430" strokeWidth={4} strokeLinecap="round" />
        ))}
        {!posterOff ? (
          <g transform={`translate(${POSTER.x} ${POSTER.y}) scale(${slam}) translate(${-POSTER.x} ${-POSTER.y})`}>
            <WantedPoster x={POSTER.x} y={POSTER.y} w={POSTER.w} rotate={2} crown={crown} t={f} flutter={0.4} />
          </g>
        ) : null}
      </Layer>
    </>
  );
};
export const HookOverlay: React.FC = () => (
  <>
    <QuestionCard text={"45 DAYS.\nONE SHEEP."} fontSize={92} />
    <ArchiveStamp text="WADSWORTH, OHIO · 2026" x={280} y={1196} size={28} rotate={-4} />
  </>
);
export const R01Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Shot len={B.b01.len} k0={1} k1={1.06} origin={[POLE_X, 900]} shakes={[1]} amp={10}>
      <HookWorld f={f} convoyAt={B.b01.convoy} peekAt={B.b01.peek} />
      <HookOverlay />
    </Shot>
  );
};

// ---------------------------------------------------------------- 02. Mr. Sure: "It's a sheep. Just grab it!"
const SURE2 = { x: 170, y: 1760, s: 1.18 };
export const R02Guess: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b02;
  const hookF = B.b01.len + f; // the hook world keeps running
  const inn = ip(f, 0, 6, 0, 1, Easing.out(Easing.back(1.6)));
  const lunge = ip(f, T.lunge, T.hug, 0, 1, Easing.in(Easing.quad));
  // she sidesteps out of the way as he lunges (one tiny step right)
  const side = ip(f, T.lunge - 1, T.lunge + 4, 0, 1, Easing.out(Easing.cubic));
  const sx = SURE2.x + lunge * 150;
  // the poster comes unstuck and slides down the pole onto his face
  const posterFall = ip(f, T.flap - 4, T.flap + 2, 0, 1, Easing.in(Easing.quad));
  const pawK = ip(f, T.pawIn, T.tap, 0, 1, Easing.out(Easing.cubic)) - ip(f, T.tap + 4, T.tap + 10, 0, 1, Easing.in(Easing.quad));
  const hugging = f >= T.hug;
  const face = { x: sx + 80 * SURE2.s, y: SURE2.y - 560 * SURE2.s };
  return (
    <Shot len={T.len} k0={1.06} k1={1.1} origin={[POLE_X, 900]} shakes={[T.hug]} amp={14}>
      <HookWorld f={hookF} convoyAt={B.b01.convoy} peekAt={-99} posterOff={posterFall > 0} />
      {/* she, one step right of where he lands */}
      <Layer>
        <Sheep x={POLE_X + 80 + side * 200} y={HOOK_GROUND - 6} scale={1.0} facing={1} eye={hugging ? "smug" : "side"} look={{ x: -0.9, y: 0.1 }} pose={side > 0 && side < 1 ? "walk" : "stand"} t={f} />
      </Layer>
      <AbsoluteFill style={{ translate: `${(1 - inn) * -600}px 0px` }}>
        <MrSure
          x={sx}
          y={SURE2.y}
          scale={SURE2.s}
          lean={hugging ? 14 : 4 + lunge * 20}
          poseKeys={[
            { at: 0, value: "tieAdjust" },
            { at: T.say + 6, value: "point" },
            { at: T.lunge - 4, value: "armsWide" },
            { at: T.hug, value: "caughtOut" },
          ]}
          brows={hugging ? "worried" : "sure"}
          eyes={hugging ? "wide" : undefined}
          curlProud={f < T.hug ? sp(f, T.say, "pop") : 0}
          curlWilt={hugging ? lin(f, T.hug, T.hug + 10, 0, 50) : 0}
          mouth={talk(f, T.s01, S01)}
          lookAt={{ x: 1, y: 0.1 }}
          hits={[T.hug]}
          squash={hugging ? 0.94 : 1}
          blinkSeed="r3-2"
        />
      </AbsoluteFill>
      <Layer>
        {/* the pole in front of his hug: his arms wrap it */}
        {hugging ? <rect x={POLE_X - 42} y={-40} width={84} height={HOOK_GROUND + 50} fill="#8A5E3E" stroke={palette.ink} strokeWidth={6} /> : null}
        {hugging ? (
          <g>
            <path d={`M ${POLE_X - 60} 1210 Q ${POLE_X} 1236 ${POLE_X + 60} 1210`} fill="none" stroke={palette.ink} strokeWidth={40} strokeLinecap="round" />
            <path d={`M ${POLE_X - 60} 1210 Q ${POLE_X} 1236 ${POLE_X + 60} 1210`} fill="none" stroke={palette.shirt} strokeWidth={30} strokeLinecap="round" />
            <circle cx={POLE_X + 62} cy={1206} r={20} fill={palette.skin} stroke={palette.ink} strokeWidth={5} />
          </g>
        ) : null}
        {posterFall > 0 ? (
          <g transform={`translate(${mix(POSTER.x, face.x + 20, posterFall)} ${mix(POSTER.y, face.y - 150, posterFall)}) rotate(${mix(2, -14, posterFall)}) scale(${mix(1, 0.62, posterFall)})`}>
            <WantedPoster x={0} y={0} w={POSTER.w} t={f} flutter={1} />
          </g>
        ) : null}
        {pawK > 0.01 ? <ProofPaw from={{ x: 1180, y: 900 }} to={{ x: mix(1180, face.x + 150, pawK), y: mix(900, face.y + 60, pawK) }} width={60} /> : null}
      </Layer>
      <GuessCloud text="JUST GRAB IT" x={640} y={520} w={560} fontSize={64} tailTo={{ x: face.x + 40, y: face.y - 60 }} at={T.cloud} tilt={-3} />
    </Shot>
  );
};

// ---------------------------------------------------------------- 03a. The yard: a goat?
const WIN = { x: 110, y: 400, w: 360, h: 380 };
export const R03aYard: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b03a;
  const chew = Math.abs(Math.sin(f / 3));
  const eaten = f < 10 ? 2 : f < 30 ? 3 : 4;
  const phoneUp = ip(f, T.goat + 4, T.goat + 12, 0, 1, Easing.out(Easing.back(1.5)));
  const flash = f >= T.goat + 16 && f < T.goat + 20;
  return (
    <Shot len={T.len} k0={1} k1={1.06} origin={[620, 1100]}>
      <Layer>
        <Sky tone="day" clouds={0} />
        <HouseWall win={WIN} bottom={1000} />
        <Ground y={1000} seed={5} />
        <FlowerBed x={560} y={1200} count={6} eaten={eaten} gap={66} />
      </Layer>
      <Homeowner
        x={300}
        y={1110}
        scale={0.92}
        eyes={f >= T.goat ? "half" : "wide"}
        brows={f >= T.goat ? "cross" : "up"}
        mouth="o"
        lookAt={{ x: 1, y: 0.5 }}
        front={phoneUp > 0 ? pt(mix(-10, 120, phoneUp), mix(170, -40, phoneUp)) : pt(-10, 170)}
        frontItem={phoneUp > 0 ? <HandPhone angle={-6} s={0.9} /> : undefined}
        seed="b03a"
      />
      <Layer>
        <WindowFrame win={WIN} />
        {flash ? <circle cx={WIN.x + WIN.w - 40} cy={WIN.y + 200} r={90} fill={colors.paper} opacity={0.85} /> : null}
        <Sheep x={850} y={1290} scale={1.0} facing={-1} headDown={0.75} eye={f >= T.goat + 16 ? "side" : "closed"} look={{ x: -0.9, y: -0.3 }} chew={chew} mouthItem={<Flower x={0} y={0} color={colors.stamp} s={0.7} />} />
        {f >= T.goat ? (
          <g transform={`translate(800 820) scale(${0.5 + 0.5 * sp(f, T.goat, "pop")}) translate(-800 -820)`}>
            <path d="M 800 880 L 820 1000" stroke={palette.ink} strokeWidth={8} />
            <SignLabel x={800} y={830} text="GOAT?" tone="question" rotate={-6} />
          </g>
        ) : null}
      </Layer>
    </Shot>
  );
};

// ---------------------------------------------------------------- 03b. The sanctuary checks the photo
export const R03bPhoto: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b03b;
  const flipped = f >= T.flip;
  const flipK = ip(f, T.flip - 3, T.flip + 3, 0, 1);
  const squint = f < T.flip;
  return (
    <Shot len={T.len} k0={1} k1={1.04} origin={[700, 800]} punches={[{ at: T.flip, add: 0.06 }]} shakes={[T.flip]} amp={8}>
      <Layer>
        <Sky tone="day" clouds={2} t={f} />
        <Hills y={900} />
        <Barn x={300} y={1050} s={1.1} />
        <Ground y={1040} seed={7} />
        <PicketFence x0={-40} x1={1120} y={1150} h={130} color="#E9DFC9" />
      </Layer>
      <Volunteer
        x={250}
        y={1420}
        scale={1.2}
        eyes={squint ? "half" : "wide"}
        brows={squint ? "cross" : "up"}
        mouth={squint ? "flat" : "o"}
        lookAt={{ x: 1, y: -0.1 }}
        front={pt(140, -110)}
        frontBend={1}
        lean={6}
        seed="b03b"
      />
      <Layer>
        {/* the phone, close to her face: the photo of the "goat" */}
        <g transform={`translate(700 700) rotate(${4 + Math.sin(f / 9) * 1.5})`}>
          <rect x={-200} y={-330} width={400} height={640} rx={44} {...{ fill: "#2E3138", stroke: palette.ink, strokeWidth: 8 }} />
          <rect x={-176} y={-296} width={352} height={560} rx={20} fill="#9ED3E6" />
          <rect x={-176} y={60} width={352} height={204} fill="#8CC063" />
          <Sheep x={-10} y={190} scale={0.9} facing={-1} headDown={0.5} eye="side" />
          <circle cx={150} cy={-260} r={8} fill={palette.ink} />
        </g>
        <path d="M 480 840 C 430 860 400 880 390 900" fill="none" stroke={palette.ink} strokeWidth={6} />
        {/* the label flips: GOAT? -> SHEEP! */}
        <g transform={`translate(700 330) scale(${flipK < 0.5 ? 1 - flipK * 2 : (flipK - 0.5) * 2} 1)`}>
          <SignLabel x={0} y={0} text={flipK < 0.5 ? "GOAT?" : "SHEEP!"} tone={flipK < 0.5 ? "question" : "answer"} rotate={flipped ? 4 : -6} size={flipped ? 1.05 : 0.95} />
        </g>
      </Layer>
    </Shot>
  );
};

// ---------------------------------------------------------------- 03c. American Blackbelly, since September
export const R03cBlackbelly: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b03c;
  const months = ["NOVEMBER", "OCTOBER", "SEPTEMBER"];
  const step = f < T.sept - 10 ? 0 : f < T.sept - 4 ? 1 : 2;
  const flip = step === 0 ? 1 : ip(f, step === 1 ? T.sept - 10 : T.sept - 4, (step === 1 ? T.sept - 10 : T.sept - 4) + 6, 0, 1);
  const point = sp(f, 6, "pop");
  return (
    <Shot len={T.len} k0={1.05} k1={1.12} origin={[480, 1000]}>
      <Layer>
        <Sky tone="day" clouds={2} t={f} />
        <Hills y={980} />
        <Ground y={1060} seed={9} />
        <Sheep x={470} y={1300} scale={2.05} facing={1} eye="side" look={{ x: -0.95, y: 0.2 }} headTilt={-4} chew={Math.abs(Math.sin(f / 4)) * 0.5} />
        {/* pointers (no words): the black belly, the short hair */}
        <g opacity={point}>
          <path d="M 300 1260 Q 260 1330 320 1380" fill="none" stroke={colors.paper} strokeWidth={14} strokeLinecap="round" />
          <path d="M 300 1260 Q 260 1330 320 1380" fill="none" stroke={colors.stamp} strokeWidth={8} strokeLinecap="round" />
          <path d="M 290 1262 L 302 1236 L 318 1262" fill={colors.stamp} stroke={palette.ink} strokeWidth={3} />
        </g>
        <g transform="translate(800 330)">
          <path d="M 0 -30 L 0 0" stroke={palette.ink} strokeWidth={6} />
          <WallCalendar x={0} y={0} s={0.66} month={months[step]} prev={step > 0 ? months[step - 1] : undefined} flip={flip} circled={step === 2 && f >= T.sept + 2} />
        </g>
      </Layer>
    </Shot>
  );
};

// ---------------------------------------------------------------- 04. Mr. Sure on the fence: "Pfft. She'll come home when she's hungry."
const SURE4 = { x: 380, y: 1700, s: 1.22 };
export const R04Fence: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b04;
  const inn = ip(f, 0, 6, 0, 1, Easing.out(Easing.back(1.6)));
  const head = { x: SURE4.x + 60 * SURE4.s, y: SURE4.y - 560 * SURE4.s };
  return (
    <Shot len={T.len} k0={1.02} k1={1.08} origin={[420, 1000]}>
      <Layer>
        <Sky tone="day" clouds={2} t={f + 200} />
        <HouseWall win={WIN} bottom={1000} />
        <Ground y={1000} seed={5} />
        <FlowerBed x={640} y={1180} count={5} eaten={5} gap={66} />
      </Layer>
      <AbsoluteFill style={{ translate: `0px ${(1 - inn) * 700}px` }}>
        <MrSure
          x={SURE4.x}
          y={SURE4.y}
          scale={SURE4.s}
          lean={-6}
          poseKeys={[
            { at: 0, value: "resting" },
            { at: T.say - 4, value: "shrug" },
            { at: T.wave, value: "catchphrase" },
          ]}
          brows="smug"
          eyes="half"
          curlProud={sp(f, T.wave, "pop") * 0.8}
          mouth={talk(f, T.s02, S02)}
          lookAt={{ x: 0.6, y: -0.2 }}
          blinkSeed="r3-4"
        />
      </AbsoluteFill>
      <Layer>
        <PicketFence x0={-40} x1={1120} y={1420} h={300} />
        {/* his elbows on the fence rail */}
        <ellipse cx={SURE4.x + 10} cy={1205} rx={36} ry={22} fill={palette.shirt} stroke={palette.ink} strokeWidth={5} />
      </Layer>
      <GuessCloud text="SHE'LL COME HOME" x={600} y={520} w={600} fontSize={60} tailTo={{ x: head.x + 30, y: head.y - 70 }} at={T.cloud} tilt={3} />
    </Shot>
  );
};

// ---------------------------------------------------------------- 05a. Food: she bolted (the next shot proves him wrong)
export const R05aFood: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b05a;
  const bolted = f >= T.bolt;
  const handIn = ip(f, 0, 6, 0, 1, Easing.out(Easing.cubic)) - ip(f, 10, 16, 0, 1, Easing.in(Easing.quad));
  const away = ip(f, T.bolt, T.bolt + 14, 0, 1, Easing.out(Easing.cubic));
  return (
    <Shot len={T.len} k0={1.08} k1={1.12} origin={[540, 1150]} shakes={[T.fail]} amp={12}>
      <Layer>
        <Sky tone="day" clouds={2} t={f + 400} />
        <Hills y={880} />
        <TreeLine y={930} seed={1} />
        <Ground y={960} seed={11} />
        <FoodBowl x={470} y={1250} s={1.3} spin={bolted ? f - T.bolt : 0} full={true} />
        {!bolted ? <Sheep x={720} y={1260} scale={0.95} facing={-1} eye="side" look={{ x: 0.8, y: 0.3 }} ears={ip(f, T.bolt - 8, T.bolt - 2, 0, 1)} /> : null}
        {bolted ? <ShapeDust x={720} y={1260} s={0.95} facing={-1} k={ip(f, T.bolt + 4, T.bolt + 30, 0, 0.8)} /> : null}
        {bolted ? (
          <g>
            <Sheep x={mix(760, 1000, away)} y={mix(1250, 960, away)} scale={mix(0.8, 0.28, away)} facing={1} pose="run" t={f} eye="closed" />
            <SpeedLines x={mix(640, 900, away)} y={mix(1150, 930, away)} len={180} count={4} gap={30} />
          </g>
        ) : null}
        {handIn > 0.01 ? (
          <g transform={`translate(${mix(-200, 300, handIn)} 1170)`}>
            <path d="M -400 0 L 0 0" stroke={palette.ink} strokeWidth={70} strokeLinecap="round" />
            <path d="M -400 0 L 0 0" stroke="#5A9A4A" strokeWidth={58} strokeLinecap="round" />
            <circle cx={20} cy={4} r={34} fill="#C68B5E" stroke={palette.ink} strokeWidth={6} />
          </g>
        ) : null}
      </Layer>
      <Stamp variant="withdrawn" text={["FOOD:", "FAILED"]} x={540} y={620} at={T.fail} rotate={-7} size={0.9} />
    </Shot>
  );
};

// ---------------------------------------------------------------- 05b. Another sheep and a goat... as bait. Nothing.
export const R05bDecoys: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b05b;
  const goatIn = ip(f, T.goat - 6, T.goat + 2, 0, 1, Easing.out(Easing.back(1.4)));
  const walk = lin(f, 0, T.len, 0, 1);
  return (
    <Shot len={T.len} k0={1} k1={1.05} origin={[540, 1000]} shakes={[T.fail]} amp={12}>
      <Layer>
        <Sky tone="day" clouds={2} t={f + 600} />
        <Hills y={860} />
        <Ground y={900} seed={13} />
        {/* the runaway, walking off the other way in the background */}
        <Sheep x={mix(560, 90, walk)} y={980} scale={0.42} facing={-1} pose="walk" t={f} eye="side" look={{ x: -0.9, y: 0 }} />
        <WelcomeBanner x={540} y={560} w={700} />
        <path d="M 160 500 L 160 1280 M 920 500 L 920 1280" stroke={palette.ink} strokeWidth={22} strokeLinecap="round" />
        <path d="M 160 500 L 160 1280 M 920 500 L 920 1280" stroke="#8A5E3E" strokeWidth={14} strokeLinecap="round" />
        <Sheep x={360} y={1280} scale={0.95} facing={1} variant="wool" eye="open" look={{ x: -0.3, y: 0 }} />
        <g transform={`translate(0 ${(1 - goatIn) * 500})`}>
          <Goat x={760} y={1280} scale={0.95} facing={-1} eye="half" chew={Math.abs(Math.sin(f / 3))} />
        </g>
      </Layer>
      {/* "as bait": the sign pops between the decoys, an arrow to each; it stays up under the stamp */}
      {f >= T.bait - 2 ? (
        <Layer>
          <g transform={`translate(540 800) scale(${sp(f, T.bait - 2, "pop")})`}>
            {[-1, 1].map((d) => (
              <g key={d}>
                <path d={`M ${d * 90} 70 Q ${d * 170} 170 ${d * 170} 250`} fill="none" stroke={palette.ink} strokeWidth={16} strokeLinecap="round" />
                <path d={`M ${d * 90} 70 Q ${d * 170} 170 ${d * 170} 250`} fill="none" stroke={colors.lamp} strokeWidth={8} strokeLinecap="round" />
                <path d={`M ${d * 130} 220 L ${d * 170} 280 L ${d * 205} 215`} fill="none" stroke={palette.ink} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            ))}
            <SignLabel x={0} y={0} text="BAIT" tone="question" rotate={-5} size={1.05} />
          </g>
        </Layer>
      ) : null}
      <Stamp variant="withdrawn" text={["BAIT:", "FAILED"]} x={540} y={410} at={T.fail} rotate={6} size={0.85} />
    </Shot>
  );
};

// ---------------------------------------------------------------- 05c. The sheriff's attempt: a no-go
export const R05cDeputy: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b05c;
  const turned = f >= T.turn;
  const tiptoe = lin(f, 0, T.turn, 0, 1);
  const up = ip(f, T.pop - 2, T.pop + 4, 0, 1, Easing.out(Easing.back(1.6))) - ip(f, T.turn - 3, T.turn, 0, 1, Easing.in(Easing.quad));
  const step = Math.abs(Math.sin(f / 4));
  return (
    <Shot len={T.len} k0={1.02} k1={1.07} origin={[540, 1100]} shakes={[T.nogo]} amp={12}>
      <Layer>
        <Sky tone="day" clouds={2} t={f + 800} />
        <Hills y={900} />
        <TreeLine y={950} seed={5} />
        <Ground y={980} seed={15} />
        {/* the bush he is sneaking up on */}
        <Bush x={820} y={1300} s={1.15} />
        {/* she pops up behind him, from behind a small bush on the left */}
        <g opacity={up > 0.01 ? 1 : 0}>
          <Sheep x={170} y={1300 + (1 - clamp01(up)) * 220} scale={0.85} facing={1} eye="smug" look={{ x: -0.9, y: 0 }} />
        </g>
        <Bush x={150} y={1330} s={0.85} />
      </Layer>
      <Deputy
        x={mix(320, 470, tiptoe)}
        y={1340 - (turned ? 0 : step * 14)}
        scale={1.0}
        facing={turned ? -1 : 1}
        lean={turned ? 0 : 14}
        eyes={turned ? "wide" : "half"}
        brows={turned ? "up" : "cross"}
        mouth={turned ? "o" : "flat"}
        front={turned ? pt(-60, 60) : pt(70, -40)}
        back={turned ? pt(60, 60) : pt(-40, 30)}
        lookAt={{ x: 1, y: 0.2 }}
        seed="b05c"
      />
      <Stamp variant="withdrawn" text={["SHERIFF:", "NO-GO"]} x={540} y={620} at={T.nogo} rotate={-5} size={0.85} />
    </Shot>
  );
};

// re-exported for the cover / storyboard
export { Sequence };
