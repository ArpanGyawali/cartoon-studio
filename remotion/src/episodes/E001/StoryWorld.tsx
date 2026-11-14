// Case #001 (The Great Emu War, 1932): reusable story-world scenes built from the kit.
// Spec: episodes/001-emu-war/brief.md + beats.json (read-only). Honesty notes from the brief:
// never imply "the emus won"; the scatter is a depiction, no on-screen kill numbers; the heroic
// version is Mr. Sure's imagination and lives inside the ThoughtBubble frame.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { WheatField1932, FIELD } from "../../sets/WheatField1932";
import { Emu, type EmuAction } from "../../rigs/guests/Emu";
import { GenericSoldier } from "../../rigs/guests/GenericSoldier";
import { MrSure } from "../../rigs/MrSure";
import { driveAt, TruckDrive, type DriveKey } from "../../props/ArmyTruck1932";
import { MapTag } from "../../props/Case001Props";

/** The flock's home spots. The punchline depends on every emu popping back up in exactly its spot. */
export const EMU_SPOTS: {
  id: string;
  row: "far" | "mid" | "near";
  x: number;
  scale: number;
  facing: 1 | -1;
  idle: EmuAction;
}[] = [
  { id: "e1", row: "far", x: 170, scale: 0.3, facing: 1, idle: "peck" },
  { id: "e2", row: "far", x: 520, scale: 0.3, facing: -1, idle: "look" },
  { id: "e3", row: "far", x: 860, scale: 0.3, facing: -1, idle: "peck" },
  { id: "e4", row: "mid", x: 330, scale: 0.44, facing: 1, idle: "look" },
  { id: "e5", row: "mid", x: 760, scale: 0.44, facing: -1, idle: "stand" },
  { id: "e6", row: "near", x: 170, scale: 0.62, facing: 1, idle: "look" },
  { id: "e7", row: "near", x: 850, scale: 0.62, facing: -1, idle: "chew" },
];

const TRUCK_ROW = 1400;

/** Frame 1 anchor: an emu nose to nose with the Lewis gun on the truck. */
export const EmuStandoff: React.FC<{ tag?: boolean }> = ({ tag = false }) => {
  const frame = useCurrentFrame();
  return (
    <WheatField1932
      rows={[
        {
          y: 1720,
          wheat: 120,
          content: <TruckDrive keys={[{ at: 0, x: 1150 }]} y={1720} scale={2} facing={1} dust={false} crew={1} gunReverse />,
        },
        {
          y: 1800,
          wheat: 260,
          content: (
            <Emu
              x={318}
              y={1800}
              scale={0.95}
              facing={1}
              action="chew"
              lookAt={{ x: -0.1, y: 0.15 + Math.sin(frame / 20) * 0.03 }}
              seed="standoff"
              lid={0.55}
              slowBlinks={[52]}
            />
          ),
        },
      ]}
      overlay={tag ? <MapTag x={60} y={300} at={0} /> : null}
    />
  );
};

export type FieldProps = {
  /** Truck drive keys (truck row). Omit for no truck. */
  truck?: DriveKey[];
  /** Frame emus duck into the wheat (staggered per emu). */
  duckAt?: number;
  /** Frame emus pop back up (staggered per emu). */
  popAt?: number;
  /** Emu id that keeps chewing after popping up. */
  chewer?: string;
  /** Override all idle actions (e.g. "walk"). */
  action?: EmuAction;
  /** Slow blinks for the chewer (relative frames). */
  chewerBlinks?: number[];
  showTag?: boolean;
  tagAt?: number;
  /** Nose direction of the truck (reversing = facing against the direction of travel). */
  truckFacing?: 1 | -1;
};

/** The field with the flock in its home spots, an optional truck, ducking and popping. */
export const EmuField: React.FC<FieldProps> = ({ truck, duckAt, popAt, chewer = "e7", action, showTag = false, tagAt = 0, truckFacing, chewerBlinks = [] }) => {
  const rowY = FIELD.rows;
  const emusIn = (row: "far" | "mid" | "near") =>
    EMU_SPOTS.filter((e) => e.row === row).map((e, i) => {
      const k = EMU_SPOTS.indexOf(e);
      const stagger = (k * 5) % 13;
      const popped = popAt !== undefined;
      return (
        <Emu
          key={e.id}
          x={e.x}
          y={rowY[row]}
          scale={e.scale}
          facing={e.facing}
          action={popped && e.id === chewer ? "chew" : (action ?? e.idle)}
          seed={e.id}
          popDown={duckAt !== undefined ? duckAt + stagger : undefined}
          popUp={popAt !== undefined ? popAt + (i * 3 + k) % 9 : undefined}
          lookAt={popped && e.id === chewer ? { x: -0.1, y: 0.15 } : { x: 0.6, y: 0 }}
          slowBlinks={popped && e.id === chewer ? chewerBlinks : []}
        />
      );
    });
  return (
    <WheatField1932
      rows={[
        { y: rowY.far, wheat: 60, content: <>{emusIn("far")}</> },
        { y: rowY.mid, wheat: 90, content: <>{emusIn("mid")}</> },
        ...(truck
          ? [
              {
                y: TRUCK_ROW,
                wheat: 70,
                content: <TruckDrive keys={truck} y={TRUCK_ROW} scale={0.62} dust={false} crew={2} facing={truckFacing} />,
                over: <TruckDrive keys={truck} y={TRUCK_ROW} scale={0.62} layer="dust" facing={truckFacing} />,
              },
            ]
          : []),
        { y: rowY.near, wheat: 150, content: <>{emusIn("near")}</> },
      ]}
      overlay={showTag ? <MapTag x={60} y={290} at={tagAt} /> : null}
    />
  );
};

/** Mr. Sure's heroic imagined version (goes inside <ThoughtBubble variant="heroic">). */
export const HeroicFantasy: React.FC = () => {
  const frame = useCurrentFrame();
  const keys: DriveKey[] = [
    { at: 0, x: 330 },
    { at: 150, x: 700 },
  ];
  const { x: tx } = driveAt(frame, keys);
  const s = 0.7;
  const fleeing = [0, 1, 2, 3, 4].map((i) => (
    <Emu key={i} x={tx + 260 + i * 110} y={1150} scale={0.3} facing={1} action="run" seed="ducklings" />
  ));
  return (
    <AbsoluteFill>
      <WheatField1932
        variant="heroic"
        frontWheat={0}
        rows={[
          { y: 1150, wheat: 50, content: <>{fleeing}</> },
          {
            y: 1300,
            wheat: 90,
            content: (
              <>
                <TruckDrive keys={keys} y={1300} scale={s} dust={false} crew={2} crewSalute flag rough={0.4} />
                {/* Mr. Sure riding on the truck bed, tiny general's hat */}
                <MrSure
                  x={tx - 130 * s}
                  y={1300 - 150 * s}
                  scale={0.44}
                  pose="catchphrase"
                  hat="general"
                  rim
                  curlProud={1}
                  glint={Math.max(0, Math.sin(frame / 9))}
                  blinkSeed="heroic"
                />
              </>
            ),
            over: <TruckDrive keys={keys} y={1300} scale={s} layer="dust" />,
          },
          {
            y: 1440,
            wheat: 60,
            content: (
              <>
                <GenericSoldier x={150} y={1440} scale={0.5} pose="salute" seed="s1" />
                <GenericSoldier x={290} y={1440} scale={0.5} pose="salute" seed="s2" />
              </>
            ),
          },
        ]}
      />
    </AbsoluteFill>
  );
};
