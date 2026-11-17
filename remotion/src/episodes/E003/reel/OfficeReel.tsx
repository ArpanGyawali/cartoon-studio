// Case #003 reel (v2), the office: b11 (scene 11, one shot) + b12 (the loop frame).
// His GUESS cloud floats back and he points at it ("See? I said grab it!"); Proof slides the photo of
// the flattened search party and the caught sheep into frame (reaction #4); he reaches for it; Proof
// gives the verdict (fact pill 45 DAYS · 1 TEENAGER); her tail flicks and a rope loop drops over him,
// pinning his arms (lasso snap); caught-out hold; chalk SURE 0 - PROOF 3; folder CASE #003 + tease.
// b12: the WANTED poster again, now with a tiny crown, cut straight back to frame 0.
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { Camera } from "../../../camera/Camera";
import { NightOffice, SET } from "../../../sets/NightOffice";
import { MrSure, type SurePoseName } from "../../../rigs/MrSure";
import { Proof, type ProofPoseName } from "../../../rigs/Proof";
import { RopePath } from "../../../rigs/guests/Sheep";
import { CaseFolder } from "../../../props/CaseFolder";
import { Polaroid } from "../../../props/TownProps";
import { Tally } from "../../../props/OfficeProps";
import { GuessCloud } from "../../../text/GuessCloud";
import { colors, palette } from "../../../theme";
import { FactCaption, Layer } from "../../E001v2/sb";
import S03 from "../../../../public/episodes/003/lipsync_v2/S03.json";
import P01 from "../../../../public/episodes/003/lipsync_v2/P01.json";
import { B } from "./timing";
import { ip, lin, mix, sp } from "../../E002/reel/kit";
import { talk, HookWorld, HookOverlay } from "./StoryReelA";
import { PunchlineScene } from "./StoryReelB";

const SURE_X = 330;
const sureHead = { x: SURE_X + 40, y: SET.standY - 520 };
const END_SHOT = { zoom: 1.2, origin: [540, 2546] as [number, number] };
const PROOF11 = { x: 800, y: 1289, s: 0.8 };
const BOARD = { x: 470, y: 925, s: 0.8 };

export const O11Verdict: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b11;
  const caught = f >= T.snap;
  const keys: { at: number; value: SurePoseName }[] = [
    { at: 0, value: "resting" },
    { at: T.say - 6, value: "point" },
    { at: T.reach, value: "present" },
    { at: T.drop + 2, value: "resting" },
  ];
  const pKeys: { at: number; value: ProofPoseName }[] = [
    { at: 0, value: "sit" },
    { at: T.photo - 6, value: "pawPush" },
    { at: T.photo + 14, value: "sit" },
    { at: T.flick - 2, value: "tailFlick" },
    { at: T.flick + 14, value: "sit" },
  ];
  // the photo slides across the desk under Proof's paw (set coordinates, rides the camera)
  const photoK = ip(f, T.photo, T.photo + 12, 0, 1, Easing.out(Easing.cubic));
  // the rope loop drops from above, lands round his chest and cinches (snap)
  const drop = ip(f, T.drop, T.snap, 0, 1, Easing.in(Easing.quad));
  const cinch = ip(f, T.snap, T.snap + 4, 0, 1, Easing.out(Easing.back(2)));
  const chest = { x: SURE_X + 30, y: SET.standY - 360 };
  const loopY = mix(chest.y - 900, chest.y, drop);
  const loopRx = mix(150, 112, cinch);
  // the cloud floats back, then sags when he is caught
  const cloudIn = ip(f, T.cloud, T.cloud + 14, 0, 1, Easing.out(Easing.cubic));
  const deflate = 0.7 * ip(f, T.snap, T.snap + 10, 0, 1, Easing.out(Easing.quad));
  const up = sp(f, T.chalk - 10, "pop");
  const drawn = ip(f, T.chalk, T.chalk + 6, 0, 1);
  const talking = f >= T.p01 && f < T.p01end + 2;
  return (
    <AbsoluteFill>
      <Camera drift={10} zoom={END_SHOT.zoom} zoomOrigin={END_SHOT.origin} shakes={[T.snap]}>
        <NightOffice
          tally={{ sure: 0, proof: 3 }}
          shelf={["feather", "jar"]}
          hide={["mug", "stamp", "tally", "tray"]}
          behindDesk={
            <MrSure
              x={SURE_X}
              y={SET.standY}
              poseKeys={keys}
              curlProud={f < T.snap ? Math.max(0, 0.7 * sp(f, T.say - 4, "pop")) : 0}
              curlWilt={caught ? lin(f, T.snap, T.snap + 10, 0, 60) : 0}
              mouth={talk(f, T.s03, S03) ?? (caught ? "F" : undefined)}
              lookAt={caught ? { x: 0.1, y: -0.6 } : f >= T.reach ? { x: 1, y: 0.6 } : { x: 0.8, y: -0.4 }}
              brows={caught ? "worried" : f >= T.say ? "smug" : "raised"}
              eyes={caught ? "wide" : undefined}
              squash={caught ? 0.93 : 1}
              hits={[T.snap]}
              sweatAt={T.snap + 4}
              blinkSeed="r3-11"
            />
          }
          onDesk={
            <>
              <CaseFolder caseNumber={3} tease="Disco snail eyes?" x={520} y={1262} width={330} rotate={2} cardOn="label" at={-30} />
              <Proof
                x={PROOF11.x}
                y={PROOF11.y}
                scale={PROOF11.s}
                facing={-1}
                poseKeys={pKeys}
                lookAt={caught ? { x: 0, y: 0 } : { x: 0.8, y: 0.2 }}
                lid={0.62}
                faceCamera={f >= T.settle ? 1 : talking ? 0.6 : 0.2}
                mouth={talk(f, T.p01, P01)}
                tailFlickAt={T.flick}
                slowBlinkAt={T.settle + 4}
                blinkSeed="r3-11p"
              />
            </>
          }
        />
        {/* the photo, pushed into frame by Proof (rides the camera) */}
        {photoK > 0 ? (
          <div style={{ position: "absolute", left: 0, top: 0, translate: `${mix(420, 0, photoK)}px 0px` }}>
            <Polaroid x={490} y={1060} w={280} rotate={-4} crop={{ x: 40, y: 780, w: 1000, h: 720 }}>
              <PunchlineScene />
            </Polaroid>
          </div>
        ) : null}
        {/* the tally sits in front of the photo (v2: the photo hid it) */}
        <Layer>
          <g opacity={up > 0.01 ? 1 : 0} transform={`translate(0 ${(1 - up) * 320})`}>
            <Tally x={BOARD.x} y={BOARD.y} scale={BOARD.s} sure={0} proof={drawn >= 1 ? 3 : 2} />
            {drawn > 0 && drawn < 1 ? <path d={`M ${BOARD.x + 49 * BOARD.s} ${BOARD.y + 116 * BOARD.s} L ${BOARD.x + 49 * BOARD.s} ${BOARD.y + (116 + 30 * drawn) * BOARD.s}`} stroke={colors.paper} strokeWidth={4 * BOARD.s} strokeLinecap="round" /> : null}
          </g>
        </Layer>
        <AbsoluteFill style={{ translate: `0px ${(1 - cloudIn) * -260}px` }}>
          <GuessCloud text="JUST GRAB IT" x={560} y={850} w={430} fontSize={52} tilt={4 + deflate * 4} deflate={deflate} tailTo={{ x: sureHead.x + 20, y: sureHead.y - 150 }} at={T.cloud} />
        </AbsoluteFill>
        {/* the lasso: a rope loop from above, cinched round his chest, arms pinned */}
        {drop > 0 ? (
          <Layer>
            <RopePath d={`M ${chest.x + 40} -200 C ${chest.x + 60} ${loopY - 300} ${chest.x + 100} ${loopY - 120} ${chest.x + loopRx * 0.6} ${loopY - 10}`} w={8} />
            <ellipse cx={chest.x} cy={loopY} rx={loopRx} ry={34} fill="none" stroke={palette.ink} strokeWidth={16} />
            <ellipse cx={chest.x} cy={loopY} rx={loopRx} ry={34} fill="none" stroke="#D9B26A" strokeWidth={9} />
            {caught && f < T.snap + 8 ? <path d={`M ${chest.x - 150} ${chest.y - 40} l -30 -20 M ${chest.x + 150} ${chest.y - 40} l 30 -20 M ${chest.x} ${chest.y - 80} l 0 -34`} stroke={colors.paper} strokeWidth={8} strokeLinecap="round" /> : null}
          </Layer>
        ) : null}
      </Camera>
      {f >= T.pill ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, scale: String(0.8 + 0.2 * sp(f, T.pill, "pop")), transformOrigin: "540px 310px" }}>
          <FactCaption text="45 DAYS · 1 TEENAGER" y={310} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/** The loop frame: frame 0's composition, the sheep now wearing a tiny crown. */
export const B12Loop: React.FC = () => (
  <AbsoluteFill>
    <HookWorld f={0} crown />
    <HookOverlay />
  </AbsoluteFill>
);
