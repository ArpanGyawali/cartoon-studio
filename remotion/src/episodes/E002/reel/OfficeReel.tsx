// Case #002 reel (v2), the office: beat 15 only (script-v2 scene 13, one shot). His GUESS cloud floats
// back, he tries to save it ("Or... they just hated brown."), it half deflates; Proof gives the verdict
// (talking mouth), flicks one brown candy into his mug (plop, splash on his sunglasses), chalks
// SURE 0 - PROOF 2 and sits on the folder (CASE #002 + tease). Cut; the last frame loops to the hook.
// Mr. Sure and Proof lip-sync from public/episodes/002/lipsync_v2/. Frames are beat-local.
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { Camera } from "../../../camera/Camera";
import { NightOffice, SET } from "../../../sets/NightOffice";
import { MrSure, type SurePoseName } from "../../../rigs/MrSure";
import { Proof, type ProofPoseName } from "../../../rigs/Proof";
import { inked } from "../../../rigs/RigFrame";
import { CaseFolder } from "../../../props/CaseFolder";
import { Mug, Tally } from "../../../props/OfficeProps";
import { Candy } from "../../../props/Candy";
import { GuessCloud } from "../../../text/GuessCloud";
import { colors, fonts, palette } from "../../../theme";
import { Layer } from "../../E001v2/sb";
import S03 from "../../../../public/episodes/002/lipsync_v2/S03.json";
import P01 from "../../../../public/episodes/002/lipsync_v2/P01.json";
import { B } from "./timing";
import { ip, lin, mix, sp } from "./kit";
import { talk } from "./StoryReelA";

const SURE_X = 330;
const sureHead = { x: SURE_X + 40, y: SET.standY - 520 };
/** His sunglasses, set coordinates (rig scale 1). */
const SHADES = { x: SURE_X + 74, y: SET.standY - 486 };
const END_SHOT = { zoom: 1.2, origin: [540, 2546] as [number, number] };
const BOARD = { x: 492, y: 1004, s: 0.8 };
const PROOF15 = { x: 784, y: 1289, s: 0.8 };
const MUG = { x: 520, y: SET.deskY + 6 };

/** The folder opened to page 40: MUNCHIES, the rule highlighted; tag PAGE 40 · MUNCHIES. Set coordinates. */
const MunchiesPage: React.FC<{ k: number }> = ({ k }) => {
  const X = 482;
  const Y = 905;
  const W = 220;
  const H = 250;
  return (
    <g transform={`translate(0 ${(1 - k) * 260}) rotate(2 ${X + W / 2} ${Y + H})`} opacity={Math.min(1, k * 3)}>
      <rect x={X} y={Y} width={W} height={H} rx={6} {...inked(colors.paper, 5)} />
      <text x={X + 16} y={Y + 46} fontFamily={fonts.mono} fontWeight={800} fontSize={34} fill={colors.ink}>
        MUNCHIES
      </text>
      <path d={`M ${X + 16} ${Y + 56} L ${X + 196} ${Y + 56}`} stroke={colors.ink} strokeWidth={4} />
      <text x={X + 18} y={Y + 88} fontFamily={fonts.mono} fontWeight={800} fontSize={24} fill={colors.ink}>
        · Pretzels
      </text>
      {/* the rule sits right next to the pretzels, at Proof's paw */}
      <rect x={X + 8} y={Y + 100} width={W - 16} height={76} rx={8} fill={colors.lamp} />
      <text x={X + 16} y={Y + 130} fontFamily={fonts.mono} fontWeight={800} fontSize={24} fill={colors.ink}>
        · M&amp;M&apos;s
      </text>
      <text x={X + 16} y={Y + 162} fontFamily={fonts.mono} fontWeight={800} fontSize={21} fill={colors.ink}>
        NO BROWN ONES
      </text>
      <path d={`M ${X + 16} ${Y + 170} L ${X + 186} ${Y + 170}`} stroke={colors.stamp} strokeWidth={6} strokeLinecap="round" />
      <text x={X + 18} y={Y + 210} fontFamily={fonts.mono} fontWeight={800} fontSize={24} fill={colors.ink}>
        · Nuts
      </text>
      <g transform={`rotate(-4 ${X + 110} ${Y - 22})`}>
        <rect x={X - 6} y={Y - 44} width={196} height={42} rx={21} fill={colors.ink} stroke={colors.paper} strokeWidth={5} />
        <text x={X + 92} y={Y - 16} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={20} fill={colors.paper}>
          PAGE 40 · MUNCHIES
        </text>
      </g>
    </g>
  );
};

export const O15Verdict: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b15;
  const paw = { x: PROOF15.x - 132 * PROOF15.s, y: PROOF15.y - 300 * PROOF15.s };
  const bx = (lx: number) => BOARD.x + lx * BOARD.s;
  const by = (ly: number) => BOARD.y + ly * BOARD.s;
  const splashed = f >= T.plop + 6;
  const keys: { at: number; value: SurePoseName }[] = [
    { at: 0, value: "resting" },
    { at: T.perk, value: "present" },
    { at: T.plop + 6, value: "caughtOut" },
  ];
  const pKeys: { at: number; value: ProofPoseName }[] = [
    { at: 0, value: "sit" },
    { at: T.page + 4, value: "pawTap" }, // points at the rule, and keeps the paw up for the flick
    { at: T.flick + 4, value: "sit" },
    { at: T.chalk - 8, value: "pawTap" },
    { at: T.chalk + 12, value: "sit" },
  ];
  // the scoreboard only comes up for the chalk (the Munchies page owns that space before)
  const up = sp(f, T.plop - 6, "pop");
  const boardDrop = f >= T.chalk + 10 ? ip(f, T.chalk + 10, T.chalk + 20, 0, 0.35, Easing.in(Easing.quad)) : 0;
  // the folder opens to the Munchies page: up on `page`, away just before the flick
  const pageUp = ip(f, T.page, T.page + 8, 0, 1, Easing.out(Easing.back(1.4))) - ip(f, T.flick - 8, T.flick - 2, 0, 1, Easing.in(Easing.quad));
  const boardY = (1 - up) * 320 + boardDrop * 330;
  // the guess cloud floats back in, then only half deflates (set coordinates: it rides the camera)
  const cloudIn = ip(f, T.cloud, T.cloud + 16, 0, 1, Easing.out(Easing.cubic));
  const deflate = 0.8 * ip(f, T.deflate, T.deflate + 12, 0, 1, Easing.out(Easing.quad));
  const sag = deflate > 0 ? Math.sin((f - T.deflate) * 0.5) * Math.exp(-(f - T.deflate) / 14) * 5 : 0;
  // the flick: paw -> arc -> into the mug (plop); the splash: drops from the mug onto his sunglasses
  const fu = ip(f, T.flick, T.plop, 0, 1, (t) => t);
  const flickFrom = { x: paw.x - 10, y: paw.y + 10 };
  const mugTop = { x: MUG.x, y: MUG.y - 90 };
  const candy = { x: mix(flickFrom.x, mugTop.x, fu), y: mix(flickFrom.y, mugTop.y, fu) - Math.sin(fu * Math.PI) * 170 };
  const su = ip(f, T.plop, T.plop + 6, 0, 1, Easing.out(Easing.quad));
  const drip = ip(f, T.plop + 5, T.plop + 12, 0, 1);
  const mugBob = f >= T.plop && f < T.plop + 8 ? Math.sin((f - T.plop) * 1.3) * 6 * (1 - (f - T.plop) / 8) : 0;
  // chalk: the second tally mark and PROOF 1 -> 2
  const drawn = ip(f, T.chalk, T.chalk + 6, 0, 1);
  const proofScore = f >= T.chalk + 4 ? 2 : 1;
  const talking = f >= T.p01 && f < T.p01end + 2;
  return (
    <AbsoluteFill>
      <Camera drift={10} zoom={END_SHOT.zoom} zoomOrigin={END_SHOT.origin} shakes={[T.plop]}>
        <NightOffice
          tally={{ sure: 0, proof: 2 }}
          shelf={["feather", "jar"]}
          hide={["mug", "stamp", "tally", "tray"]}
          behindDesk={
            <MrSure
              x={SURE_X}
              y={SET.standY}
              poseKeys={keys}
              curlProud={Math.max(0, 0.6 * sp(f, T.perk, "pop") - sp(f, T.deflate, "snap"))}
              curlWilt={lin(f, T.deflate, T.deflate + 14, 0, 40) + lin(f, T.plop + 6, T.plop + 18, 0, 40)}
              mouth={talk(f, T.s03, S03) ?? (splashed ? "F" : f >= T.perk ? "B" : undefined)}
              lookAt={splashed ? { x: 0.2, y: 0.1 } : f >= T.p01 ? { x: 1, y: 0.1 } : { x: 0.8, y: -0.2 }}
              brows={splashed ? "worried" : f >= T.perk ? "raised" : "worried"}
              shades={1}
              shadesDrip={drip}
              glassesDrop={lin(f, T.plop + 8, T.plop + 16, 0, 8)}
              hits={[T.plop + 6]}
              blinkSeed="r15"
            />
          }
          onDesk={
            <>
              <CaseFolder caseNumber={2} tease="Cleopatra met iPhones?" x={560} y={1262} width={330} rotate={-2} cardOn="stamp" at={-30} />
              <Layer>
                <g opacity={up > 0.01 ? 1 : 0} transform={`translate(0 ${boardY}) rotate(${boardDrop * 8} ${bx(0)} ${by(100)})`}>
                  <Tally x={BOARD.x} y={BOARD.y} scale={BOARD.s} sure={0} proof={proofScore === 2 && drawn >= 1 ? 2 : 1} />
                  {drawn > 0 && drawn < 1 ? <path d={`M ${bx(31)} ${by(116)} L ${bx(31)} ${by(116 + 30 * drawn)}`} stroke={colors.paper} strokeWidth={4 * BOARD.s} strokeLinecap="round" /> : null}
                  <ellipse cx={486} cy={1116} rx={20} ry={14} {...inked(palette.skin)} />
                  <ellipse cx={488} cy={1143} rx={20} ry={14} {...inked(palette.skin)} />
                  {f >= T.chalk && f < T.chalk + 12
                    ? [
                        [40, 150],
                        [52, 136],
                        [30, 160],
                      ].map(([lx, ly], i) => <circle key={i} cx={bx(lx)} cy={by(ly) + (f - T.chalk) * 1.5} r={3} fill={colors.paper} />)
                    : null}
                </g>
                {f >= T.chalk - 6 && f < T.chalk + 14 ? (
                  <g>
                    <path d={`M ${paw.x + 4} ${paw.y - 2} L ${paw.x - 22} ${paw.y - 26}`} stroke={palette.ink} strokeWidth={13} strokeLinecap="round" />
                    <path d={`M ${paw.x + 4} ${paw.y - 2} L ${paw.x - 22} ${paw.y - 26}`} stroke={colors.paper} strokeWidth={7} strokeLinecap="round" />
                  </g>
                ) : null}
              </Layer>
              {pageUp > 0.01 ? (
                <Layer>
                  <MunchiesPage k={pageUp} />
                </Layer>
              ) : null}
              <Proof
                x={PROOF15.x}
                y={PROOF15.y}
                scale={PROOF15.s}
                facing={-1}
                poseKeys={pKeys}
                lookAt={f >= T.chalk + 12 ? { x: 0, y: 0 } : f >= T.flick - 8 ? { x: 1, y: 0.6 } : f >= T.page ? { x: 0.6, y: 0.6 } : { x: 0.5, y: 0 }}
                lid={f >= T.page ? 0.68 : 0.55}
                ears={f >= T.page && f < T.flick ? 0.3 : 0}
                faceCamera={f >= T.chalk + 12 ? ip(f, T.chalk + 12, T.chalk + 18, 0.5, 1) : talking ? 0.6 : 0.2}
                mouth={talk(f, T.p01, P01)}
                slowBlinkAt={T.chalk + 22}
                blinkSeed="r15p"
              />
            </>
          }
          foreground={
            <Layer>
              <g transform={`translate(0 ${mugBob})`}>
                <Mug x={MUG.x} y={MUG.y} />
              </g>
              {fu > 0 && fu < 1 ? <Candy x={candy.x} y={candy.y} r={18} color="brown" rotate={f * 30} /> : null}
              {su > 0 && su < 1
                ? [0, 1, 2, 3].map((i) => {
                    const tx = SHADES.x - 30 + i * 22;
                    const ty = SHADES.y + 6 - (i % 2) * 10;
                    const x = mix(mugTop.x - 10 + i * 8, tx, su);
                    const y = mix(mugTop.y, ty, su) - Math.sin(su * Math.PI) * 90;
                    return <circle key={i} cx={x} cy={y} r={9 - i} {...inked("#8A5A36", 3)} />;
                  })
                : null}
              {f >= T.plop && f < T.plop + 6 ? <path d={`M ${MUG.x - 50} ${MUG.y - 110} L ${MUG.x - 70} ${MUG.y - 130} M ${MUG.x + 50} ${MUG.y - 110} L ${MUG.x + 70} ${MUG.y - 130}`} stroke={palette.ink} strokeWidth={6} strokeLinecap="round" /> : null}
            </Layer>
          }
        />
        {/* guess cloud and wheeze, in set space so they ride the camera */}
        <AbsoluteFill style={{ translate: `0px ${(1 - cloudIn) * -260 + sag}px` }}>
          <GuessCloud text="Diva. Obviously." x={598} y={742} w={450} fontSize={50} tilt={4 + deflate * 3} deflate={deflate} tailTo={{ x: sureHead.x + 20, y: sureHead.y - 150 }} at={T.cloud} />
        </AbsoluteFill>
        <Layer>
          {f >= T.deflate && f < T.deflate + 30 ? (
            <g opacity={1 - ip(f, T.deflate + 18, T.deflate + 30, 0, 1)} transform={`translate(${(f - T.deflate) * 1.6} 0)`}>
              <path d="M 812 764 C 838 756 852 780 880 770 M 816 802 C 842 802 856 824 886 818" fill="none" stroke={colors.paper} strokeWidth={7} strokeLinecap="round" />
              <text x={800} y={890} transform="rotate(12 800 890)" fontFamily={fonts.display} fontWeight={800} fontSize={46} fill={colors.lamp} stroke={colors.ink} strokeWidth={7} paintOrder="stroke">
                pfff
              </text>
            </g>
          ) : null}
        </Layer>
      </Camera>
    </AbsoluteFill>
  );
};
