// Silhouette test sheet (rig-builder skill). Every key pose of both characters as:
//   (a) solid black, (b) greyscale, (c) 98 px tall, (d) on the night wall with the paper rim.
// Check: no two poses can be confused at 98 px; Mr. Sure's curl, glasses, tie, brows and pen read;
// Proof's ears (notch), tail curl and white paw read.
import React from "react";
import { AbsoluteFill } from "remotion";
import { colors, fonts } from "../theme";
import { MrSure, MR_SURE_HEIGHT, type SurePoseName } from "../rigs/MrSure";
import { Proof, PROOF_HEIGHT, PROOF_POSE_NAMES, type ProofPoseName } from "../rigs/Proof";
import type { RenderMode } from "../rigs/RigFrame";

const SURE_POSES: SurePoseName[] = ["resting", "catchphrase", "caughtOut", "point", "shrug", "tieAdjust", "count", "sip"];

type Row = { key: string; label: string; mode: RenderMode; rim: boolean; bg: string; h: number; px98?: boolean };

const ROWS = (h: number): Row[] => [
  { key: "a", label: "(a) black", mode: "silhouette", rim: false, bg: colors.paper, h },
  { key: "b", label: "(b) grey", mode: "grey", rim: true, bg: "#BDBDBD", h },
  { key: "c", label: "(c) 98 px", mode: "silhouette", rim: false, bg: colors.paper, h: 150, px98: true },
  { key: "d", label: "(d) night + rim", mode: "color", rim: true, bg: colors.night, h },
];

const LABEL_W = 170;
const HEADER_H = 64;
const NAME_H = 40;

const Section: React.FC<{
  title: string;
  top: number;
  colW: number;
  poses: string[];
  rowH: number;
  render: (pose: string, mode: RenderMode, rim: boolean, cx: number, groundY: number, px98: boolean) => React.ReactNode;
}> = ({ title, top, colW, poses, rowH, render }) => {
  let y = top + HEADER_H + NAME_H;
  const rows = ROWS(rowH);
  return (
    <>
      <div style={{ position: "absolute", left: 24, top, fontFamily: fonts.display, fontWeight: 800, fontSize: 48, color: colors.ink }}>
        {title}
      </div>
      {poses.map((p, i) => (
        <div
          key={p}
          style={{
            position: "absolute",
            left: LABEL_W + i * colW,
            top: top + HEADER_H,
            width: colW,
            textAlign: "center",
            fontFamily: fonts.mono,
            fontSize: 22,
            fontWeight: 800,
            color: colors.ink,
          }}
        >
          {p}
        </div>
      ))}
      {rows.map((r) => {
        const rowTop = y;
        y += r.h + 8;
        return (
          <React.Fragment key={r.key}>
            <div
              style={{
                position: "absolute",
                left: 16,
                top: rowTop + r.h / 2 - 16,
                width: LABEL_W - 24,
                fontFamily: fonts.mono,
                fontSize: 22,
                fontWeight: 800,
                color: colors.ink,
              }}
            >
              {r.label}
            </div>
            {poses.map((p, i) => (
              <div
                key={p}
                style={{
                  position: "absolute",
                  left: LABEL_W + i * colW + 4,
                  top: rowTop,
                  width: colW - 8,
                  height: r.h,
                  background: r.bg,
                  borderRadius: 10,
                  overflow: "hidden",
                }}
              >
                {render(p, r.mode, r.rim, (colW - 8) / 2, r.h - (r.px98 ? 26 : 22), Boolean(r.px98))}
              </div>
            ))}
          </React.Fragment>
        );
      })}
    </>
  );
};

export const SILHOUETTE_SIZE = { width: 3400, height: 2480 };

// Horizontal centre of each Proof pose in rig units (tails stick out far), so cells centre the cat.
const PROOF_CENTRE: Record<ProofPoseName, number> = {
  sit: -60, look: 50, pawPush: -70, pawTap: 50, tailFlick: 0, backTurned: -120,
  asleep: 20, yawn: -60, walkOut: 15, stareCamera: 90, sitOnFile: 25,
};

export const Silhouette: React.FC = () => {
  const sureRowH = 330;
  const proofRowH = 270;
  const sureColW = 300;
  const proofColW = 292;
  const sureScale = (sureRowH - 40) / MR_SURE_HEIGHT;
  const proofScale = 0.42;
  const sureTop = 20;
  const proofTop = sureTop + HEADER_H + NAME_H + sureRowH * 3 + 150 + 4 * 8 + 40;
  return (
    <AbsoluteFill style={{ backgroundColor: "#E6E1D3" }}>
      <Section
        title="Mr. Sure"
        top={sureTop}
        colW={sureColW}
        rowH={sureRowH}
        poses={SURE_POSES}
        render={(pose, mode, rim, cx, gy, px98) => (
          <MrSure
            x={cx}
            y={gy}
            scale={px98 ? 98 / MR_SURE_HEIGHT : sureScale}
            pose={pose as SurePoseName}
            mode={mode}
            rim={rim}
            breathe={false}
            blinkSeed="no-blink-sheet"
          />
        )}
      />
      <Section
        title="Proof"
        top={proofTop}
        colW={proofColW}
        rowH={proofRowH}
        poses={PROOF_POSE_NAMES}
        render={(pose, mode, rim, cx, gy, px98) => (
          <Proof
            x={cx - PROOF_CENTRE[pose as ProofPoseName] * (px98 ? 98 / PROOF_HEIGHT : proofScale)}
            y={gy}
            scale={px98 ? 98 / PROOF_HEIGHT : proofScale}
            pose={pose as ProofPoseName}
            mode={mode}
            rim={rim}
            breathe={false}
            blinkSeed="no-blink-sheet"
          />
        )}
      />
    </AbsoluteFill>
  );
};
