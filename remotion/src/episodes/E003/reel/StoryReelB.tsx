// Case #003 reel (v1), story world part B: beats b06a-b10 (scenes 6-10). Frames are beat-local.
// The chicken shop is generic (no logo, no mascot, no real signage) and she never eats or touches the
// chicken (sources.md condition 4). The roper is a back-lit generic teen, never named or aged.
// The punchline (b09) is the silent 30-frame hold: no caption, no sound.
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { colors, fonts, palette } from "../../../theme";
import { pt } from "../../../lib/geometry";
import { Proof } from "../../../rigs/Proof";
import { Sheep, COAT } from "../../../rigs/guests/Sheep";
import { Horse, HORSE_SEAT } from "../../../rigs/guests/Horse";
import { TeenRider } from "../../../rigs/guests/TeenRider";
import { Deputy, Officer, SpcaWorker, Volunteer } from "../../../rigs/guests/Townsfolk";
import { Drone } from "../../../props/Drone";
import { PoliceCar, SheriffCar, SpcaVan } from "../../../props/Vehicles";
import { Avatar, SocialEventCard, SocialPost } from "../../../props/TownProps";
import { ChickenShop, Cushion, Ground, Hills, PrincessPalace, Road, RouteShield, Sky, TreeLine, TOWN } from "../../../sets/SmallTown";
import { Onomatopoeia, SpeedLines } from "../../../props/FarmProps";
import { Stamp } from "../../../text/Stamp";
import { Layer } from "../../E001v2/sb";
import { B } from "./timing";
import { ip, lin, mix, Shot, sp } from "../../E002/reel/kit";

// ---------------------------------------------------------------- 06a. The event card; her own face pops in
const FACES = [
  { bg: "#E07A8A", skin: "#EDBE98", hair: "#6B4A32" },
  { bg: "#8FD3C7", skin: "#A56B43", hair: "#1E1A18" },
  { bg: "#FFC857", skin: "#F0C7A0", hair: "#C9A24A" },
  { bg: "#B5A0D9", skin: "#C68B5E", hair: "#3A2418" },
];
const PersonFace: React.FC<{ skin: string; hair: string }> = ({ skin, hair }) => (
  <g>
    <circle cx={50} cy={60} r={30} fill={skin} stroke={palette.ink} strokeWidth={4} />
    <path d="M 20 56 C 20 26 80 26 80 56 C 70 40 30 40 20 56 Z" fill={hair} stroke={palette.ink} strokeWidth={3} />
    <circle cx={40} cy={62} r={4} fill={palette.ink} />
    <circle cx={60} cy={62} r={4} fill={palette.ink} />
    <path d="M 42 74 Q 50 80 58 74" fill="none" stroke={palette.ink} strokeWidth={3} strokeLinecap="round" />
    <path d="M 10 100 C 20 84 80 84 90 100 Z" fill="#3E7C74" />
  </g>
);
/** Her face, avatar-sized: tan head, black lower face, side-eye. */
export const SheepFace: React.FC = () => (
  <g>
    <path d="M 4 48 C 10 40 30 42 36 46" fill={COAT.tan} stroke={palette.ink} strokeWidth={3} />
    <path d="M 96 48 C 90 40 70 42 64 46" fill={COAT.tan} stroke={palette.ink} strokeWidth={3} />
    <path d="M 30 30 C 40 18 60 18 70 30 C 78 50 72 84 50 90 C 28 84 22 50 30 30 Z" fill={COAT.tan} stroke={palette.ink} strokeWidth={4} />
    <path d="M 34 70 C 40 84 60 84 66 70 C 64 86 56 92 50 92 C 44 92 36 86 34 70 Z" fill={COAT.black} />
    <ellipse cx={40} cy={50} rx={8} ry={7} fill={colors.paper} stroke={palette.ink} strokeWidth={2.5} />
    <ellipse cx={60} cy={50} rx={8} ry={7} fill={colors.paper} stroke={palette.ink} strokeWidth={2.5} />
    <circle cx={35} cy={52} r={3.5} fill={palette.ink} />
    <circle cx={55} cy={52} r={3.5} fill={palette.ink} />
    <path d="M 30 46 L 50 46 M 50 46 L 70 46" stroke={COAT.tanDark} strokeWidth={5} />
  </g>
);
export const R06aEvent: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b06a;
  const cardK = 0.6 + 0.4 * sp(f, 0, "pop");
  const sheepK = sp(f, T.sheep, "pop");
  return (
    <Shot len={T.len} k0={1} k1={1.05} origin={[520, 700]} punches={[{ at: T.sheep, add: 0.05 }]}>
      <Layer>
        <Sky tone="day" clouds={3} t={f} />
        <Hills y={1100} />
        <Ground y={1180} seed={17} />
      </Layer>
      <SocialEventCard
        title="CATCHING THE WADSWORTH SHEEP"
        x={520}
        y={360}
        w={800}
        scale={cardK}
        avatars={[
          ...FACES.map((p, i) => (
            <Avatar key={i} k={T.avatars[i] !== undefined ? sp(f, T.avatars[i], "pop") : 0} bg={p.bg}>
              <PersonFace skin={p.skin} hair={p.hair} />
            </Avatar>
          )),
          <Avatar key="sheep" k={sheepK > 0 ? 0.6 + 0.6 * sheepK : 0} bg={colors.paper} ring={colors.stamp} size={110}>
            <SheepFace />
          </Avatar>,
        ]}
      />
      {/* and here she is herself, at the bottom of the frame, RSVPing */}
      <Layer>
        <g transform={`translate(0 ${(1 - ip(f, T.sheep - 4, T.sheep + 6, 0, 1, Easing.out(Easing.back(1.6)))) * 400})`}>
          <Sheep x={760} y={1330} scale={0.8} facing={-1} eye="smug" look={{ x: 0.9, y: -0.2 }} headTilt={-10} />
        </g>
      </Layer>
    </Shot>
  );
};

// ---------------------------------------------------------------- 06b. By the chicken shop (REPORTED)
export const R06bShop: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b06b;
  // she strolls in from the left, stops by the window, glances at the bucket, strolls on
  const glance = T.reported - 6;
  const x = f < glance ? mix(-120, 470, f / glance) : f < glance + 22 ? 470 : mix(470, 1200, (f - glance - 22) / 40);
  const walking = f < glance || f >= glance + 22;
  return (
    <Shot len={T.len} k0={1} k1={1.05} origin={[540, 1000]} shakes={[T.reported]} amp={10}>
      <Layer>
        <Sky tone="day" clouds={2} t={f} />
        <rect x={-100} y={1160} width={1300} height={900} fill="#9A9A92" />
        <path d="M -100 1160 L 1200 1160" stroke={palette.ink} strokeWidth={6} />
        {Array.from({ length: 6 }).map((_, i) => (
          <path key={i} d={`M ${i * 220 - 40} 1180 L ${i * 220 - 80} 1460`} stroke={colors.paper} strokeWidth={8} opacity={0.6} />
        ))}
        <ChickenShop x={230} y={1160} s={0.95} t={f} bucketGlow={walking ? 0 : 1} />
        <RouteShield x={120} y={880} s={0.72} post={380} />
        <Sheep x={x} y={1330} scale={0.82} facing={1} pose={walking ? "walk" : "stand"} t={f} eye={walking ? "side" : "open"} look={walking ? { x: -0.9, y: 0 } : { x: 0.6, y: -0.9 }} headTilt={walking ? 0 : -14} />
      </Layer>
      <Stamp variant="reported" x={720} y={420} at={T.reported} rotate={-6} size={0.85} />
    </Shot>
  );
};

// ---------------------------------------------------------------- 06c. Out came a drone, to chase her back
export const R06cDrone: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b06c;
  const dIn = ip(f, T.drone - 10, T.drone + 4, 0, 1, Easing.out(Easing.cubic));
  const run = ip(f, T.chase - 2, T.len, 0, 1, Easing.in(Easing.quad));
  const pan = lin(f, 0, T.len, 0, 120);
  return (
    <Shot len={T.len} k0={1.04} k1={1.1} origin={[540, 1000]}>
      <Layer>
        <g transform={`translate(${pan * 0.3} 0)`}>
          <Sky tone="day" clouds={3} t={f * 3} />
          <Hills y={900} />
          <TreeLine y={960} seed={9} />
        </g>
        <Ground y={1000} seed={19} />
        <g transform={`translate(${pan} 0)`}>
          <Sheep x={mix(640, -300, run)} y={1310} scale={0.9} facing={run > 0 ? -1 : 1} pose={run > 0 ? "run" : "stand"} t={f} eye={run > 0 ? "wide" : "side"} ears={dIn} look={{ x: -0.8, y: -0.8 }} />
          {run > 0 ? <SpeedLines x={mix(640, -300, run) + 330} y={1180} len={200} count={4} gap={34} angle={180} /> : null}
        </g>
        <Drone x={mix(1200, mix(760, -100, run), dIn)} y={mix(300, 820, dIn) + Math.sin(f / 4) * 10} scale={0.8} t={f} tilt={run > 0 ? -18 : 8} />
      </Layer>
    </Shot>
  );
};

// ---------------------------------------------------------------- 07a. NEED A ROPER!
const RopeIcon: React.FC = () => (
  <svg width={300} height={90} viewBox="0 0 300 90">
    {[0, 1, 2].map((i) => (
      <ellipse key={i} cx={60 + i * 6} cy={45} rx={48 - i * 6} ry={30 - i * 4} fill="none" stroke={palette.ink} strokeWidth={11} />
    ))}
    {[0, 1, 2].map((i) => (
      <ellipse key={i} cx={60 + i * 6} cy={45} rx={48 - i * 6} ry={30 - i * 4} fill="none" stroke="#D9B26A" strokeWidth={6} />
    ))}
    <path d="M 108 50 C 160 70 200 20 280 40" fill="none" stroke={palette.ink} strokeWidth={11} strokeLinecap="round" />
    <path d="M 108 50 C 160 70 200 20 280 40" fill="none" stroke="#D9B26A" strokeWidth={6} strokeLinecap="round" />
  </svg>
);
export const R07aRoper: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b07a;
  const k = sp(f, T.post, "pop");
  return (
    <Shot len={T.len} k0={1} k1={1.06} origin={[520, 800]} punches={[{ at: T.rope, add: 0.04 }]}>
      <Layer>
        <Sky tone="golden" sun={{ x: 820, y: 1000, r: 110 }} clouds={2} t={f} />
        <Hills y={1080} tone="golden" />
        <Ground y={1160} tone="golden" seed={21} />
      </Layer>
      {k > 0 ? <SocialPost x={520} y={480} w={800} text="NEED A ROPER!" icon={<RopeIcon />} scale={0.5 + 0.5 * k} tilt={-2} /> : null}
    </Shot>
  );
};

// ---------------------------------------------------------------- 07b. The teen roper and her horse, Cat
export const R07bRider: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b07b;
  const mountK = ip(f, T.mount - 6, T.mount + 6, 0, 1, Easing.out(Easing.back(1.3)));
  const turn = ip(f, T.cat - 8, T.cat, 0, 1, Easing.out(Easing.back(1.4)));
  return (
    <Shot len={T.len} k0={1.06} k1={1.1} origin={[520, 1000]} punches={[{ at: T.cat, add: 0.06 }]}>
      <Layer>
        <Sky tone="golden" sun={{ x: 380, y: 760, r: 130 }} clouds={2} t={f} />
        <Hills y={1040} tone="golden" />
        <TreeLine y={1090} tone="golden" seed={4} />
        <Ground y={1120} tone="golden" seed={23} />
        <Horse
          x={420}
          y={1390}
          scale={1.05}
          facing={1}
          pose="stand"
          t={f}
          headTurn={turn}
          nameplate="CAT"
          plateSwing={f - (T.cat - 6)}
          eye={turn > 0.5 ? "half" : "open"}
          rider={mountK > 0 ? <TeenRider arm={turn > 0.5 ? "wave" : "reins"} t={f} lift={(1 - mountK) * 140} lean={mix(-30, 6, mountK)} /> : null}
        />
      </Layer>
    </Shot>
  );
};

// ---------------------------------------------------------------- 08a. The chase: MISS! MISS!
export const R08aChase: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b08a;
  const scroll = f * 28;
  // she runs right; at each miss she does a hairpin U-turn (flips direction), the loop lands behind her
  const dir = f < T.miss[0] ? 1 : f < T.miss[1] ? -1 : 1;
  const sx = 700 + Math.sin(f / 7) * 20 + (f >= T.miss[0] && f < T.miss[0] + 6 ? -(f - T.miss[0]) * 6 : 0);
  const missLoop = (m: number) => f >= m - 6 && f < m + 18;
  return (
    <Shot len={T.len} k0={1.02} k1={1.06} origin={[540, 1100]} shakes={T.miss} amp={10}>
      <Layer>
        <Sky tone="golden" sun={{ x: 760, y: 640, r: 100 }} clouds={3} t={f * 4} />
        <Hills y={980} tone="golden" />
        <Road y={1010} h={70} scroll={scroll * 0.5} />
        <g transform={`translate(${-((scroll * 0.7) % 1400) + 1100} 0)`}>
          <RouteShield x={0} y={830} s={0.6} post={260} />
        </g>
        <Ground y={1080} tone="golden" seed={25} />
        {Array.from({ length: 6 }).map((_, i) => (
          <path key={i} d={`M ${((((i * 230 - scroll) % 1380) + 1380) % 1380) - 150} ${1180 + (i % 3) * 90} l 30 -20 l 10 22`} fill="none" stroke={TOWN.grassGoldDark} strokeWidth={6} strokeLinecap="round" />
        ))}
        <Sheep x={sx} y={1300} scale={0.8} facing={dir as 1 | -1} pose="run" t={f} eye="smug" look={{ x: -0.9, y: 0 }} lean={missLoop(T.miss[0]) || missLoop(T.miss[1]) ? 8 : 0} />
        <Horse
          x={260}
          y={1360}
          scale={0.78}
          pose="run"
          t={f}
          rider={<TeenRider arm={missLoop(T.miss[0]) || missLoop(T.miss[1]) ? "throw" : "swing"} t={f} ropeTo={{ x: 640, y: 300 }} ropeTight={0} lean={14} />}
        />
        {T.miss.map((m, i) =>
          f >= m && f < m + 24 ? (
            <g key={i} transform={`translate(${i ? 700 : 380} ${i ? 760 : 700}) scale(${0.5 + 0.5 * sp(f, m, "pop")})`}>
              <Onomatopoeia x={0} y={0} text="MISS!" size={110} rotate={i ? 8 : -8} fill={colors.stamp} />
            </g>
          ) : null,
        )}
      </Layer>
    </Shot>
  );
};

// ---------------------------------------------------------------- 08b. HOURS LATER: the rope lands
export const R08bRope: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b08b;
  const sunU = ip(f, 0, 12, 0, 1, Easing.inOut(Easing.cubic));
  const thrown = f >= T.throw;
  const land = ip(f, T.throw, T.land, 0, 1, Easing.out(Easing.quad));
  const caught = f >= T.land;
  const sheep = { x: 760, y: 1300 };
  const horse = { x: 280, y: 1360, s: 0.8 };
  // rope target in saddle space (the sheep's neck)
  const neck = { x: (sheep.x - 150 * 0.8 * -1 - 20 - horse.x) / horse.s - HORSE_SEAT.x, y: (sheep.y - 238 * 0.8 - horse.y) / horse.s - HORSE_SEAT.y };
  const flyTo = { x: mix(150, neck.x, land), y: mix(-300, neck.y, land) };
  const hours = f < 34;
  return (
    <Shot len={T.len} k0={1.02} k1={1.08} origin={[600, 1150]} shakes={[T.land]} amp={14}>
      <Layer>
        {/* the sun whips across the sky: HOURS LATER */}
        <Sky tone="golden" sun={{ x: mix(-80, 860, sunU), y: mix(760, 560, Math.sin(sunU * Math.PI)) + 120, r: 100 }} clouds={3} t={f * (hours ? 30 : 2)} />
        {sunU > 0 && sunU < 1 ? <SpeedLines x={mix(-80, 860, sunU) - 110} y={640} len={260} count={3} gap={40} color={colors.paper} /> : null}
        <Hills y={980} tone="golden" />
        <TreeLine y={1030} tone="golden" seed={6} />
        <Ground y={1060} tone="golden" seed={27} />
        <Sheep x={sheep.x + (caught ? 0 : Math.sin(f / 3) * 30)} y={sheep.y} scale={0.8} facing={-1} pose={caught ? "stand" : "run"} t={f} eye={caught ? "wide" : "smug"} look={{ x: 0.9, y: -0.3 }} rope={caught} ears={caught ? 1 : 0} />
        <Horse
          x={horse.x}
          y={horse.y}
          scale={horse.s}
          pose={caught ? "stand" : "run"}
          t={f}
          rider={<TeenRider arm={thrown ? "throw" : "swing"} t={f} ropeTo={flyTo} ropeTight={caught ? 1 : 0} lean={caught ? -8 : 12} />}
        />
      </Layer>
      {hours ? (
        <div style={{ position: "absolute", left: 0, width: 1080, top: 320, display: "flex", justifyContent: "center", rotate: "-3deg", scale: String(0.6 + 0.4 * sp(f, 0, "pop")) }}>
          <div style={{ background: colors.ink, color: colors.lamp, border: `6px solid ${colors.paper}`, borderRadius: 18, padding: "10px 40px 16px", fontFamily: fonts.display, fontWeight: 800, fontSize: 84, letterSpacing: 2 }}>HOURS LATER...</div>
        </div>
      ) : null}
    </Shot>
  );
};

// ---------------------------------------------------------------- 09. PUNCHLINE: the silent hold
/** The wide shot (also printed on the office photo): she sits calmly at the end of the rope, the whole
 * search party flat on its back behind her, the drone in the grass, Proof on the saddle behind the rider. */
export const PUNCH = { horse: { x: 250, y: 1190, s: 0.8 }, sheep: { x: 840, y: 1440, s: 1.1 } };
export const PunchlineScene: React.FC<{ f?: number }> = ({ f = 0 }) => {
  const H = PUNCH.horse;
  const S = PUNCH.sheep;
  const seat = { x: H.x + HORSE_SEAT.x * H.s, y: H.y + HORSE_SEAT.y * H.s };
  // the rope runs from the rider's hand (saddle space) to her neck (Sheep "lie": neck at rig (136, -166))
  const neckScreen = { x: S.x - 136 * S.s, y: S.y - 166 * S.s };
  const ropeTo = { x: (neckScreen.x - H.x) / H.s - HORSE_SEAT.x, y: (neckScreen.y - H.y) / H.s - HORSE_SEAT.y };
  const flatP = (s: number) => ({ rotate: "-90deg", transformOrigin: `${460 * s}px ${900 * s}px` });
  // lying on their backs (feet at x, head to the left), in front of the horse and behind her
  const party = [
    { C: Officer, x: 640, y: 1226, s: 0.46 },
    { C: Deputy, x: 960, y: 1236, s: 0.46 },
    { C: SpcaWorker, x: 560, y: 1326, s: 0.46 },
    { C: Volunteer, x: 940, y: 1330, s: 0.46 },
  ];
  return (
    <AbsoluteFill>
      <Layer>
        <Sky tone="golden" sun={{ x: 640, y: 720, r: 120 }} clouds={2} t={f} />
        <Hills y={900} tone="golden" />
        <Road y={930} h={60} />
        <SheriffCar x={560} y={986} scale={0.22} t={f} />
        <PoliceCar x={740} y={986} scale={0.22} t={f + 2} />
        <SpcaVan x={920} y={986} scale={0.22} />
        <Ground y={1000} tone="golden" seed={29} />
        <Horse x={H.x} y={H.y} scale={H.s} pose="stand" t={f} eye="half" rider={<TeenRider arm="throw" t={f} ropeTo={ropeTo} ropeTight={1} lean={-4} />} />
      </Layer>
      {/* Proof, perfectly calm, sitting on the saddle behind the rider: a cat on a horse called Cat */}
      <Proof x={seat.x - 78 * H.s} y={seat.y + 6} scale={0.42} facing={1} pose="sit" lid={0.6} lookAt={{ x: -0.6, y: 0.2 }} faceCamera={0.8} breathe={false} blinkSeed="punch" />
      {/* the search party, flat on its back (exhausted, unhurt) */}
      {party.map(({ C, x, y, s }, i) => (
        <C key={i} x={x} y={y} scale={s} eyes="closed" mouth="o" brows="worried" front={pt(-60, 120)} back={pt(60, 120)} style={flatP(s)} blinks={false} seed={`flat${i}`} />
      ))}
      <Layer>
        <Drone x={330} y={1400} scale={0.55} crashed t={f} />
        <path d="M 290 1420 q -10 -24 6 -40 M 380 1420 q 10 -24 -6 -40" fill="none" stroke={TOWN.grassGoldDark} strokeWidth={6} strokeLinecap="round" />
        <Sheep x={S.x} y={S.y} scale={S.s} facing={-1} pose="lie" eye="closed" rope headTilt={-14} />
      </Layer>
    </AbsoluteFill>
  );
};
export const R09Punchline: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Shot len={B.b09.len} k0={1.0} k1={1.015} origin={[540, 1100]}>
      <PunchlineScene f={f} />
    </Shot>
  );
};

// ---------------------------------------------------------------- 10. The princess palace
export const R10Palace: React.FC = () => {
  const f = useCurrentFrame();
  const T = B.b10;
  const hand = ip(f, T.leaf - 14, T.leaf - 2, 0, 1, Easing.out(Easing.cubic)) - ip(f, T.leaf + 14, T.leaf + 24, 0, 1, Easing.in(Easing.quad));
  const chew = f >= T.leaf && f < T.leaf + 30 ? Math.abs(Math.sin((f - T.leaf) / 3)) : 0;
  const tagK = f >= T.tag ? Math.min(1, (f - T.tag) / 40) : 0;
  return (
    <Shot len={T.len} k0={1.02} k1={1.1} origin={[560, 1050]}>
      <Layer>
        <PrincessPalace t={f} />
        <Cushion x={540} y={1300} w={640} />
        <Sheep x={560} y={1250} scale={1.25} facing={-1} pose="lie" eye={chew > 0 ? "closed" : "smug"} look={{ x: 0.9, y: 0.1 }} crown tag={f >= T.tag - 2} tagSwing={tagK} chew={chew} headTilt={-8} />
        {hand > 0.01 ? (
          <g transform={`translate(${mix(1200, 390, hand)} 960)`}>
            <path d="M 0 0 L 400 30" stroke={palette.ink} strokeWidth={66} strokeLinecap="round" />
            <path d="M 0 0 L 400 30" stroke="#5A9A4A" strokeWidth={54} strokeLinecap="round" />
            <circle cx={0} cy={0} r={32} fill="#C68B5E" stroke={palette.ink} strokeWidth={6} />
            {f < T.leaf + 2 ? <path d="M -10 0 C -60 -30 -90 -10 -100 10 C -70 20 -40 20 -10 0 Z" fill="#5FA04A" stroke={palette.ink} strokeWidth={4} /> : null}
          </g>
        ) : null}
      </Layer>
    </Shot>
  );
};
