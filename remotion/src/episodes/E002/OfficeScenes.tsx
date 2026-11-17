// Case #002 storyboard, the office: scenes 2, 5, 10, 15 (about 20% of the reel). Four different
// stagings of the same room: the guess (wide, air guitar), "Told you." (two-shot punch-in), the
// ALLEGED stamp (wide, arms flung out), the half-right ending (wide, pushed up so the verdict pill
// sits under the desk edge).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera, REEL_ZOOM, REEL_ZOOM_ORIGIN, reelToScreen } from "../../camera/Camera";
import { NightOffice, SET } from "../../sets/NightOffice";
import { MrSure } from "../../rigs/MrSure";
import { Proof } from "../../rigs/Proof";
import { inked } from "../../rigs/RigFrame";
import { CaseFolder } from "../../props/CaseFolder";
import { Mug, RubberStamp, Tally } from "../../props/OfficeProps";
import { Onomatopoeia } from "../../props/FarmProps";
import { GuessCloud } from "../../text/GuessCloud";
import { Stamp } from "../../text/Stamp";
import { colors, fonts, palette } from "../../theme";
import { Layer } from "../E001v2/sb";
import { S01Hook, S04bPage40 } from "./StoryScenesA";

type Shot = { zoom: number; origin: [number, number] };
const WIDE: Shot = { zoom: REEL_ZOOM, origin: REEL_ZOOM_ORIGIN };
const toScreen = (s: Shot, x: number, y: number) => reelToScreen(x, y, s.zoom, s.origin);

const SURE_X = 330;
const sureHead = { x: SURE_X + 40, y: SET.standY - 520 };
/** Props that stay on the shelf from earlier cases (the emu feather from Case #001). */
const SHELF: ("feather" | "duck")[] = ["feather", "duck"];

/** The #1 mug on its side, with its coffee. Set coordinates; (x, y) = where its base was. */
const TippedMug: React.FC<{ x: number; y: number; puddle?: boolean }> = ({ x, y, puddle = true }) => (
  <g>
    {puddle ? <path d={`M ${x - 60} ${y - 6} C ${x - 100} ${y - 24} ${x - 220} ${y - 22} ${x - 250} ${y - 4} C ${x - 210} ${y + 12} ${x - 100} ${y + 12} ${x - 60} ${y - 6} Z`} {...inked("#6B4226")} /> : null}
    <g transform={`translate(${x} ${y - 38}) rotate(-84)`}>
      <Mug x={0} y={40} />
    </g>
  </g>
);

// ---------------------------------------------------------------- 2. The guess
export const S02Guess: React.FC = () => {
  const head = toScreen(WIDE, sureHead.x, sureHead.y - 120);
  return (
    <AbsoluteFill>
      <Camera drift={0} zoom={WIDE.zoom} zoomOrigin={WIDE.origin}>
        <NightOffice
          tally={{ sure: 0, proof: 1 }}
          shelf={SHELF}
          hide={["mug", "stamp"]}
          screenContent={<S01Hook />}
          behindDesk={<MrSure x={SURE_X} y={SET.standY} pose="airGuitar" curlProud={1} blinkSeed="sb2" breathe={false} />}
          onDesk={<Proof x={800} y={SET.deskY + 2} scale={0.9} facing={-1} pose="sit" lookAt={{ x: 1, y: 0.1 }} lid={0.64} ears={0.5} blinkSeed="sb2p" breathe={false} />}
          foreground={
            <Layer>
              <TippedMug x={640} y={SET.deskY + 6} />
              <path d="M 600 1372 L 584 1338 M 640 1364 L 644 1326 M 684 1374 L 706 1342" stroke={palette.ink} strokeWidth={7} strokeLinecap="round" />
            </Layer>
          }
        />
      </Camera>
      <Layer>
        {/* the guitar that is not there: a dashed ghost from his strumming hand up to the fretting hand */}
        {[
          { stroke: colors.paper, strokeWidth: 15, dash: undefined, opacity: 0.85 },
          { stroke: colors.ink, strokeWidth: 6, dash: "16 12", opacity: 1 },
        ].map((st, i) => (
          <g key={i} transform="translate(302 1262) rotate(-56)" fill={i === 0 ? "rgba(247,243,233,0.35)" : "none"} stroke={st.stroke} strokeWidth={st.strokeWidth} strokeDasharray={st.dash} strokeLinecap="round" strokeLinejoin="round" opacity={st.opacity}>
            <path d="M -86 -10 C -100 -64 -40 -84 -6 -62 C 30 -86 96 -70 86 -10 C 100 50 30 76 -6 54 C -44 78 -104 48 -86 -10 Z" />
            <path d="M 80 -16 L 330 -16 L 372 -34 L 384 6 L 330 14 L 80 14 Z" />
          </g>
        ))}
        {[
          [560, 880, -10],
          [640, 960, 12],
        ].map(([x, y, r], i) => (
          <text key={i} x={x} y={y} transform={`rotate(${r} ${x} ${y})`} fontFamily={fonts.display} fontWeight={800} fontSize={84} fill={colors.ink} stroke={colors.paper} strokeWidth={8} paintOrder="stroke">
            ♪
          </text>
        ))}
      </Layer>
      <GuessCloud text="Diva demand. Obviously." x={690} y={650} w={600} tailTo={{ x: head.x + 70, y: head.y + 30 }} at={-20} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 5. "Told you. Diva."
const TWO_SHOT: Shot = { zoom: 1.5, origin: [540, 1638] };
export const S05ToldYou: React.FC = () => {
  const head = toScreen(TWO_SHOT, 300 + 40, sureHead.y - 110);
  return (
    <AbsoluteFill>
      <Camera drift={0} zoom={TWO_SHOT.zoom} zoomOrigin={TWO_SHOT.origin}>
        <NightOffice
          tally={{ sure: 0, proof: 1 }}
          shelf={SHELF}
          hide={["mug", "stamp", "tray"]}
          screenContent={<S04bPage40 />}
          behindDesk={<MrSure x={300} y={SET.standY} pose="point" curlProud={1} brows="smug" mouth="D" lookAt={{ x: 1, y: 0.2 }} blinkSeed="sb5" breathe={false} />}
          onDesk={<Proof x={760} y={SET.deskY + 12} scale={0.9} facing={-1} pose="pawPush" lookAt={{ x: 0.9, y: -0.5 }} lid={0.6} ears={0.25} blinkSeed="sb5p" breathe={false} />}
          foreground={
            <Layer>
              {/* his knocked-over mug, eased over the front edge of the desk by one white paw */}
              <g transform={`translate(566 ${SET.deskY + 30}) rotate(-14)`}>
                <TippedMug x={0} y={0} puddle={false} />
              </g>
              <path d={`M 500 ${SET.deskY + 60} L 492 ${SET.deskY + 96} M 540 ${SET.deskY + 66} L 538 ${SET.deskY + 104} M 580 ${SET.deskY + 60} L 588 ${SET.deskY + 94}`} stroke={colors.paper} strokeWidth={5} strokeLinecap="round" />
            </Layer>
          }
        />
      </Camera>
      <GuessCloud text="Told you. Diva." x={660} y={520} w={540} tailTo={{ x: head.x + 80, y: head.y + 40 }} at={-20} tilt={3} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 10. "Then the stage fell through the floor!"
export const S10Alleged: React.FC = () => {
  const head = toScreen(WIDE, sureHead.x, sureHead.y - 120);
  const P = { x: 780, y: SET.deskY + 2, s: 0.9 };
  // Proof's raised paw (pawTap paw at rig (132, -300), facing left), set coordinates
  const paw = { x: P.x - 132 * P.s, y: P.y - 300 * P.s };
  return (
    <AbsoluteFill>
      <Camera drift={0} zoom={WIDE.zoom} zoomOrigin={WIDE.origin}>
        <NightOffice
          tally={{ sure: 0, proof: 1 }}
          shelf={SHELF}
          hide={["mug", "stamp"]}
          behindDesk={<MrSure x={SURE_X} y={SET.standY} pose="armsWide" curlWilt={112} squash={0.95} lookAt={{ x: 0.5, y: -0.7 }} blinkSeed="sb10" breathe={false} />}
          onDesk={
            <>
              <Proof x={P.x} y={P.y} scale={P.s} facing={-1} pose="pawTap" lookAt={{ x: 0.9, y: -0.2 }} lid={0.58} blinkSeed="sb10p" breathe={false} />
              <Layer>
                <g transform={`translate(${paw.x - 6} ${paw.y + 2}) rotate(-24)`}>
                  <RubberStamp x={0} y={34} />
                </g>
              </Layer>
            </>
          }
        />
      </Camera>
      <GuessCloud text="Stage fell through the floor!" x={640} y={590} w={620} fontSize={60} tailTo={{ x: head.x + 60, y: head.y + 20 }} at={-20} />
      <Layer>
        <path d="M 520 742 L 470 760 M 548 800 L 510 836 M 960 660 L 1000 640" stroke={palette.ink} strokeWidth={9} strokeLinecap="round" />
      </Layer>
      <Stamp variant="alleged" at={0} x={742} y={720} rotate={-9} size={0.78} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 15. "So... half right?"
/** Pushed up 230 px against WIDE so the desk edge sits at y 1250 and the two-line verdict pill fits under it. */
const END_SHOT: Shot = { zoom: 1.2, origin: [540, 2546] };
const BOARD = { x: 492, y: 1004, s: 0.8 };
const PROOF15 = { x: 784, y: 1289, s: 0.8 };
export const S15HalfRight: React.FC = () => {
  const cloud = { x: 610, y: 372 };
  const head = toScreen(END_SHOT, sureHead.x, sureHead.y - 130);
  // Proof's chalk paw (pawTap paw at rig (132, -300), facing left), set coordinates
  const paw = { x: PROOF15.x - 132 * PROOF15.s, y: PROOF15.y - 300 * PROOF15.s };
  const b = (lx: number, ly: number) => `${BOARD.x + lx * BOARD.s} ${BOARD.y + ly * BOARD.s}`;
  return (
    <AbsoluteFill>
      <Camera drift={0} zoom={END_SHOT.zoom} zoomOrigin={END_SHOT.origin}>
        <NightOffice
          tally={{ sure: 0, proof: 2 }}
          shelf={["feather", "jar"]}
          hide={["mug", "stamp", "tally", "tray"]}
          behindDesk={<MrSure x={SURE_X} y={SET.standY} pose="present" curlProud={0.5} lookAt={{ x: 1, y: 0.1 }} blinkSeed="sb15" breathe={false} />}
          onDesk={
            <>
              <CaseFolder caseNumber={2} tease="Cleopatra met iPhones?" x={560} y={1262} width={330} rotate={-2} cardOn="stamp" at={-30} />
              <Layer>
                {/* the tally board, taken off the wall and held up hopefully */}
                <Tally x={BOARD.x} y={BOARD.y} scale={BOARD.s} sure={0} proof={2} />
                <ellipse cx={486} cy={1116} rx={20} ry={14} {...inked(palette.skin)} />
                <ellipse cx={488} cy={1143} rx={20} ry={14} {...inked(palette.skin)} />
                {/* half a tick beside SURE, chalk dust, the chalk in her paw */}
                <path d={`M ${b(182, 18)} L ${b(198, 50)}`} stroke={colors.paper} strokeWidth={9} strokeLinecap="round" />
                
                {[
                  [222, 60],
                  [236, 44],
                  [214, 70],
                ].map(([lx, ly], i) => (
                  <circle key={i} cx={BOARD.x + lx * BOARD.s} cy={BOARD.y + ly * BOARD.s} r={3} fill={colors.paper} />
                ))}
                <path d={`M ${paw.x + 4} ${paw.y - 2} L ${paw.x - 22} ${paw.y - 26}`} stroke={palette.ink} strokeWidth={13} strokeLinecap="round" />
                <path d={`M ${paw.x + 4} ${paw.y - 2} L ${paw.x - 22} ${paw.y - 26}`} stroke={colors.paper} strokeWidth={7} strokeLinecap="round" />
              </Layer>
              <Proof x={PROOF15.x} y={PROOF15.y} scale={PROOF15.s} facing={-1} pose="pawTap" lookAt={{ x: 0.2, y: 0 }} lid={0.55} faceCamera={0.6} mouth="C" blinkSeed="sb15p" breathe={false} />
            </>
          }
        />
      </Camera>
      <GuessCloud text="Diva demand. Obviously." x={cloud.x} y={cloud.y} w={540} fontSize={54} tilt={4} deflate={0.8} tailTo={{ x: head.x + 30, y: head.y + 40 }} at={-40} />
      <Layer>
        {/* the wheeze */}
        <path d="M 868 410 C 900 400 916 428 950 416 M 872 456 C 904 456 920 482 956 474" fill="none" stroke={colors.paper} strokeWidth={8} strokeLinecap="round" />
        <Onomatopoeia x={880} y={560} text="pfff" size={54} rotate={12} badge={false} />
      </Layer>
    </AbsoluteFill>
  );
};
