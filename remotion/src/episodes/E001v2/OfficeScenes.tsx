// Case #001 v2 storyboard, the office bookends: scenes 2, 9, 14, 17 (about 20% of the reel).
// Four distinct stagings of the same room: the guess (wide), the sip (two-shot punch-in), the count
// (close on Mr. Sure), the caught-out ending (wide, tilted up to the tally).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Camera, REEL_ZOOM, REEL_ZOOM_ORIGIN, reelToScreen } from "../../camera/Camera";
import { NightOffice, SET } from "../../sets/NightOffice";
import { MrSure } from "../../rigs/MrSure";
import { Proof } from "../../rigs/Proof";
import { Emu } from "../../rigs/guests/Emu";
import { CaseFolder } from "../../props/CaseFolder";
import { GuessCloud } from "../../text/GuessCloud";
import { Stamp } from "../../text/Stamp";
import { colors, fonts, palette } from "../../theme";
import { Layer } from "./sb";
import { S01Hook } from "./StoryScenesA";

type Shot = { zoom: number; origin: [number, number] };
const WIDE: Shot = { zoom: REEL_ZOOM, origin: REEL_ZOOM_ORIGIN };
const toScreen = (s: Shot, x: number, y: number) => reelToScreen(x, y, s.zoom, s.origin);

/** Mr. Sure's head centre in set coordinates (rig head at y -520, x ~ +40 of his ground point). */
const SURE_X = 330;
const sureHead = { x: SURE_X + 40, y: SET.standY - 520 };

// ---------------------------------------------------------------- 2. The guess
export const S02Guess: React.FC = () => {
  const head = toScreen(WIDE, sureHead.x, sureHead.y - 120);
  return (
    <AbsoluteFill>
      <Camera drift={0} zoom={WIDE.zoom} zoomOrigin={WIDE.origin}>
        <NightOffice
          tally={{ sure: 0, proof: 0 }}
          shelf={["globe", "duck", "trophy"]}
          screenContent={<S01Hook />}
          behindDesk={<MrSure x={SURE_X} y={SET.standY} pose="catchphrase" curlProud={1} lookAt={{ x: 0.3, y: -0.6 }} blinkSeed="sb2" />}
          onDesk={<Proof x={770} y={SET.deskY + 2} scale={0.9} facing={-1} pose="sit" lookAt={{ x: 1, y: 0.1 }} lid={0.62} blinkSeed="sb2p" />}
        />
      </Camera>
      <GuessCloud text="The army. Easy." x={690} y={690} w={560} tailTo={{ x: head.x + 60, y: head.y }} at={-20} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 9. "Three's plenty."
const TWO_SHOT: Shot = { zoom: 1.5, origin: [540, 1406] };
export const S09Sip: React.FC = () => {
  const head = toScreen(TWO_SHOT, sureHead.x, sureHead.y - 110);
  return (
    <AbsoluteFill>
      <Camera drift={0} zoom={TWO_SHOT.zoom} zoomOrigin={TWO_SHOT.origin}>
        <NightOffice
          tally={{ sure: 0, proof: 0 }}
          hide={["mug"]}
          behindDesk={<MrSure x={SURE_X} y={SET.standY} pose="sip" holding="mug" blinkSeed="sb9" breathe={false} />}
          onDesk={<Proof x={690} y={SET.deskY + 2} scale={0.9} facing={-1} pose="look" lookAt={{ x: 1, y: -0.35 }} lid={0.55} blinkSeed="sb9p" breathe={false} />}
        />
      </Camera>
      <GuessCloud text="Three's plenty." x={640} y={470} w={520} tailTo={{ x: head.x + 70, y: head.y }} at={-20} tilt={3} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 14. "Ten bullets... per emu?"
const CLOSE: Shot = { zoom: 1.5, origin: [400, 1798] };
const Cartridge: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-8} y={-44} width={16} height={44} rx={2} fill="#C9A24A" stroke={palette.ink} strokeWidth={3.5} />
    <path d="M -8 -44 Q 0 -66 8 -44 Z" fill="#B07A3A" stroke={palette.ink} strokeWidth={3.5} />
  </g>
);
export const S14Count: React.FC = () => (
  <AbsoluteFill>
    <Camera drift={0} zoom={CLOSE.zoom} zoomOrigin={CLOSE.origin}>
      <NightOffice
        tally={{ sure: 0, proof: 0 }}
        hide={["mug", "stamp"]}
        behindDesk={<MrSure x={SURE_X} y={SET.standY} pose="count" curlWilt={80} brows="worried" sweatAt={-10} lookAt={{ x: 1, y: 0.7 }} glassesDrop={8} blinkSeed="sb14" breathe={false} />}
        foreground={
          <>
            <Layer>
              {Array.from({ length: 10 }).map((_, i) => (
                <Cartridge key={i} x={466 + i * 22} y={SET.deskY - 2} />
              ))}
            </Layer>
            {/* ...and one (toy) emu at the end of the row: 10 to 1 */}
            <Emu x={704} y={SET.deskY - 2} scale={0.26} facing={-1} action="stand" lookAt={{ x: 0, y: 0.3 }} seed="toy" lid={0.55} />
          </>
        }
      />
    </Camera>
    {/* the fact's own label: whose count it is, and that it is reported */}
    <div
      style={{
        position: "absolute",
        left: 560,
        top: 950,
        padding: "6px 18px",
        background: colors.ink,
        color: colors.paper,
        fontFamily: fonts.mono,
        fontWeight: 800,
        fontSize: 30,
        borderRadius: 10,
        rotate: "-2deg",
        boxShadow: `0 0 0 5px ${colors.paper}`,
      }}
    >
      ARMY&apos;S OWN COUNT
    </div>
    <Stamp variant="reported" at={0} x={770} y={1050} rotate={8} size={0.5} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------- 17. Caught out
/** Proof on the lower shelf, right next to the tally: chalks a tick beside her score. */
const PROOF17 = { x: 772, y: 742, s: 0.42 };
export const S17CaughtOut: React.FC = () => {
  const cloudAt = toScreen(WIDE, sureHead.x + 30, sureHead.y - 270);
  // Proof's raised paw (pawTap paw at rig (132, -300), facing left)
  const paw = { x: PROOF17.x - 132 * PROOF17.s, y: PROOF17.y - 300 * PROOF17.s };
  return (
    <AbsoluteFill>
      <Camera drift={0} zoom={WIDE.zoom} zoomOrigin={WIDE.origin}>
        <NightOffice
          tally={{ sure: 0, proof: 1 }}
          shelf={["feather"]}
          hide={["mug"]}
          behindDesk={
            <MrSure x={SURE_X} y={SET.standY} pose="caughtOut" curlWilt={30} glassesDrop={12} mouth="C" lookAt={{ x: 0.1, y: -0.9 }} blinkSeed="sb17" breathe={false} />
          }
          onDesk={
            <>
              <CaseFolder caseNumber={1} tease="Why no brown?" x={120} y={1236} width={370} rotate={-3} cardOn="stamp" at={-30} />
              <Layer>
                {/* the fresh chalk tick beside PROOF 1, chalk dust, the chalk stick in her paw */}
                <path d="M 650 548 L 666 566 L 698 520" fill="none" stroke={colors.paper} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
                {[
                  [706, 512],
                  [714, 530],
                  [700, 500],
                ].map(([cx, cy], i) => (
                  <circle key={i} cx={cx} cy={cy} r={3.5} fill={colors.paper} />
                ))}
                <path d={`M ${paw.x + 4} ${paw.y - 2} L ${paw.x - 30} ${paw.y - 32}`} stroke={palette.ink} strokeWidth={13} strokeLinecap="round" />
                <path d={`M ${paw.x + 4} ${paw.y - 2} L ${paw.x - 30} ${paw.y - 32}`} stroke={colors.paper} strokeWidth={7} strokeLinecap="round" />
              </Layer>
              <Proof x={PROOF17.x} y={PROOF17.y} scale={PROOF17.s} facing={-1} pose="pawTap" lookAt={{ x: 0.6, y: -0.4 }} lid={0.5} blinkSeed="sb17p" breathe={false} />
            </>
          }
        />
      </Camera>
      <GuessCloud text="The army. Easy." x={cloudAt.x} y={cloudAt.y} w={520} at={-40} popAt={-3} />
    </AbsoluteFill>
  );
};
