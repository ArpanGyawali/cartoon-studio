// Case #002 storyboard, story world part A: scenes 1, 3, 4 (a: the serious headings, b: page 40), 6, 7, 8.
// Every scene is a full-frame 1080x1920 key frame. Captions are added by Storyboard.tsx from
// storyboard.json; scene-specific text (stamps, document type, sound words) lives here.
// Drawing rules (script-v1.md): plain round candy with no print, no logo, no mascots; 1980 colours
// only (brown, tan, yellow, green, orange); the rider is a generic redraw with no band logo and no
// KY / cigarette / liquor lines; the band are generic big-haired figures, never a real likeness.
import React from "react";
import { AbsoluteFill } from "remotion";
import { colors, fonts, palette } from "../../theme";
import { pt } from "../../lib/geometry";
import { inked } from "../../rigs/RigFrame";
import { Stagehand, Tweezers } from "../../rigs/guests/Stagehand";
import { Caterer, Promoter, StudentCrew } from "../../rigs/guests/Folk1980";
import { Candy, CandyBowl, CandyMountain, CandyTin, SwatchCard } from "../../props/Candy";
import { FillerLines, GuiltyFork, HidingBanana, PageTab, PaperSheet, RiderBook, RiderSection } from "../../props/RiderDoc";
import { SemiTruck } from "../../props/Truck1980";
import { PaperPlane, WasteBin } from "../../props/ConcertProps";
import { DeskLamp } from "../../props/OfficeProps";
import { Onomatopoeia, SpeedLines } from "../../props/FarmProps";
import { BackstageWall, GymInterior, PromoterOffice, RoadCaseBench } from "../../sets/Venue1980";
import { ArchiveStamp } from "../../text/ArchiveStamp";
import { Stamp } from "../../text/Stamp";
import { Huh, Layer } from "../E001v2/sb";

// ---------------------------------------------------------------- 1. Hook
/** The stagehand glares through his loupe at one brown candy; behind him, a mountain still to sort. */
export const S01Hook: React.FC = () => {
  const BENCH = 1300;
  return (
    <AbsoluteFill>
      <Layer>
        <BackstageWall pool={{ cx: 420, cy: 930, r: 440 }} />
        {/* frame 0: the pour, still landing on the peak */}
        {[
          [960, 500, "yellow", 20],
          [905, 540, "brown", -30],
          [990, 580, "green", 50],
          [930, 612, "orange", 10],
          [868, 596, "tan", -14],
          [1010, 650, "brown", 30],
          [880, 660, "yellow", 70],
        ].map(([x, y, c, a], i) => (
          <Candy key={i} x={x as number} y={y as number} r={30} color={c as "brown"} rotate={a as number} />
        ))}
        <SpeedLines x={1000} y={470} len={110} count={3} gap={38} angle={115} width={6} color={palette.paper} />
        <CandyMountain x={810} y={BENCH + 12} w={700} h={640} r={30} seed="hook" />
      </Layer>
      <Stagehand
        x={300}
        y={BENCH + 321}
        scale={1.5}
        back={pt(113, -44)}
        backBend={1}
        front={pt(15, 158)}
        backItem={<Tweezers angle={15} holding="brown" />}
        loupeLook={{ x: 0.85, y: -0.1 }}
        loupeLid={0.34}
        brows="cross"
        lookAt={{ x: 1, y: 0 }}
        seed="sb1"
      />
      <Layer>
        <RoadCaseBench y={BENCH} />
        <DeskLamp x={84} y={BENCH + 4} mirror />
        <CandyTin x={560} y={BENCH + 6} w={200} />
        {/* tink: one brown candy on its way into the tin */}
        <path d="M 600 830 C 640 930 620 1050 578 1130" fill="none" stroke={palette.paper} strokeWidth={5} strokeDasharray="4 16" strokeLinecap="round" opacity={0.85} />
      </Layer>
      <ArchiveStamp text="USA · EARLY 1980s" x={300} y={1408} size={36} rotate={-4} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 3. The rider arrives
/** The convoy outside; the last truck has tipped a rider the size of a phone book onto the desk. */
export const S03Rider: React.FC = () => {
  const FLOOR = 1420;
  return (
    <AbsoluteFill>
      <Layer>
        <PromoterOffice win={{ x: 110, y: 290, w: 860, h: 400 }} floorY={FLOOR}>
          {[
            [180, 330],
            [420, 350],
            [660, 318],
            [300, 400],
            [860, 340],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={5} fill={colors.paper} />
          ))}
          <path d="M 110 560 C 300 520 600 540 970 500 L 970 700 L 110 700 Z" fill="#33284A" />
          <path d="M 110 596 C 400 590 700 620 970 700 L 970 640 C 700 590 400 566 110 572 Z" fill="#6A5A7A" />
          <SemiTruck x={150} y={590} scale={0.17} />
          <SemiTruck x={278} y={598} scale={0.24} cab="#3E7C74" />
          <SemiTruck x={452} y={616} scale={0.34} />
          {/* the last truck, right at the window, tipping its load */}
          <SemiTruck x={690} y={700} scale={0.62} cab="#3E7C74" tilt={-13} doorsOpen />
        </PromoterOffice>
        {/* the rider's flight path, through the window */}
        <path d="M 690 560 C 640 520 590 560 580 700" fill="none" stroke={colors.paper} strokeWidth={8} strokeDasharray="6 20" strokeLinecap="round" />
      </Layer>
      <Promoter x={172} y={FLOOR} scale={1.15} front={pt(-52, -168)} back={pt(84, -164)} frontBend={-1} backBend={1} lean={-5} lookAt={{ x: 0.9, y: 0.4 }} seed="sb3" />
      <Layer>
        {/* the desk: top bowed under the weight, legs buckling outwards */}
        <path d="M 170 1210 L 108 1310 L 176 1420" fill="none" stroke={palette.ink} strokeWidth={42} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 170 1210 L 108 1310 L 176 1420" fill="none" stroke={palette.desk} strokeWidth={32} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 930 1210 L 992 1310 L 924 1420" fill="none" stroke={palette.ink} strokeWidth={42} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 930 1210 L 992 1310 L 924 1420" fill="none" stroke={palette.desk} strokeWidth={32} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 40 1150 Q 560 1216 1050 1150 L 1050 1200 Q 560 1268 40 1200 Z" {...inked(palette.deskTop, 5)} />
        <path d="M 500 1236 L 524 1252 L 548 1238 L 580 1256 L 610 1240" fill="none" stroke={palette.ink} strokeWidth={5} strokeLinejoin="round" />
        <RiderBook x={380} y={1196} w={400} h={470} depth={84} rotate={-5} lines={["ALL PROVISIONS", "MUST BE ADHERED", "TO STRICTLY"]} />
        {/* impact */}
        <path d="M 330 1150 L 270 1120 M 340 1100 L 290 1050 M 880 1130 L 930 1090" stroke={palette.ink} strokeWidth={9} strokeLinecap="round" />
        <Onomatopoeia x={850} y={740} text="WHUMP" size={58} rotate={8} />
        {/* the coffee has left its cup, in formation */}
        <g transform="translate(948 1168)">
          <path d="M 30 -56 C 58 -56 58 -20 30 -22" fill="none" stroke={palette.ink} strokeWidth={15} />
          <path d="M 30 -56 C 58 -56 58 -20 30 -22" fill="none" stroke={colors.paper} strokeWidth={7} />
          <path d="M -34 -78 L 34 -78 L 30 -4 Q 0 4 -30 -4 Z" {...inked(colors.paper)} />
          <ellipse cx={0} cy={-78} rx={34} ry={8} {...inked("#D9D2C0")} />
          <path d="M -30 -196 L 30 -196 L 26 -134 Q 0 -126 -26 -134 Z" {...inked("#6B4226")} />
          <ellipse cx={0} cy={-196} rx={30} ry={8} {...inked("#8A5A36")} />
          <circle cx={-44} cy={-150} r={8} {...inked("#6B4226", 3.5)} />
          <circle cx={46} cy={-176} r={6} {...inked("#6B4226", 3.5)} />
          <path d="M -10 -96 L -10 -116 M 10 -96 L 10 -116" stroke={palette.ink} strokeWidth={6} strokeLinecap="round" />
        </g>
      </Layer>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 4a. The serious pages
const DESK_WOOD = "#7A4A32";
const typed = { fontFamily: fonts.mono, fontWeight: 800, fill: colors.ink } as const;

/** Speeding down the rider: POWER, RIGGING, WEIGHT... then the two silly lines and their culprits. */
export const S04aHeadings: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: DESK_WOOD }}>
    <Layer>
      <PaperSheet x={70} y={-80} w={940} h={1100} />
      <PaperSheet x={70} y={1046} w={940} h={1000} />
      {/* scroll streaks down both margins */}
      {[92, 118, 968, 990].map((x, i) => (
        <rect key={x} x={x} y={300 + i * 70} width={7} height={520} rx={3} fill={colors.ink} opacity={0.16} />
      ))}
      <RiderSection kind="power" text="POWER" x={130} y={420} w={760} smear={26} />
      <RiderSection kind="rigging" text="RIGGING" x={130} y={660} w={760} smear={26} />
      <RiderSection kind="weight" text="WEIGHT" x={130} y={900} w={760} smear={26} />
      {/* ...and then the rider gets picky */}
      <text x={130} y={1160} fontSize={56} {...typed}>
        Forks must have
      </text>
      <text x={130} y={1228} fontSize={56} {...typed}>
        four prongs.
      </text>
      <path d="M 130 1244 L 536 1244" stroke={colors.ink} strokeWidth={5} />
      <text x={130} y={1380} fontSize={56} {...typed}>
        Whole bananas.
      </text>
      <path d="M 130 1396 L 632 1396" stroke={colors.ink} strokeWidth={5} />
      
      <GuiltyFork x={880} y={1120} scale={0.84} rotate={14} look={-1} />
      <HidingBanana x={690} y={1462} scale={0.74} rotate={-4} look={1} />
    </Layer>
  </AbsoluteFill>
);

// ---------------------------------------------------------------- 4b. Page 40
/** The record-scratch stop: PAGE 40, "MUNCHIES", and the one line that glows. */
export const S04bPage40: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: DESK_WOOD }}>
    <Layer>
      <PaperSheet x={70} y={-80} w={940} h={2100} />
      <PageTab text="PAGE 40 · 1982 RIDER" x={112} y={292} size={40} rotate={-2} />
      <text x={130} y={540} fontSize={124} letterSpacing={-3} {...typed}>
        MUNCHIES
      </text>
      <path d="M 130 566 L 730 566 M 130 584 L 730 584" stroke={colors.ink} strokeWidth={6} />
      {["Potato chips", "Nuts", "Pretzels"].map((t, i) => (
        <g key={t}>
          <circle cx={150} cy={672 + i * 88} r={9} fill={colors.ink} />
          <text x={186} y={692 + i * 88} fontSize={60} {...typed}>
            {t}
          </text>
        </g>
      ))}
      {/* the glowing line */}
      <g transform="rotate(-1 520 1090)">
        <rect x={104} y={916} width={842} height={356} rx={22} fill={palette.lampDeep} />
        <rect x={116} y={928} width={818} height={332} rx={16} fill={colors.lamp} />
        <circle cx={152} cy={988} r={10} fill={colors.ink} />
        <text x={186} y={1022} fontSize={100} letterSpacing={-2} {...typed}>
          M&amp;M&apos;s
        </text>
        <text x={150} y={1112} fontSize={52} {...typed}>
          (WARNING: ABSOLUTELY
        </text>
        <text x={150} y={1206} fontSize={86} letterSpacing={-2} {...typed}>
          NO BROWN ONES)
        </text>
        <path d="M 150 1228 L 896 1228" stroke={colors.ink} strokeWidth={16} strokeLinecap="round" />
        <path d="M 150 1228 L 896 1228" stroke={colors.stamp} strokeWidth={9} strokeLinecap="round" />
      </g>
      <Onomatopoeia x={800} y={420} text="SKRRT" size={56} rotate={9} />
      <FillerLines x={150} y={1560} w={700} n={3} gap={40} h={14} />
    </Layer>
  </AbsoluteFill>
);

// ---------------------------------------------------------------- 6. The tan one
/** Brown? Not brown? He holds a TAN candy up against a swatch card. One sweat drop. */
export const S06TanPanic: React.FC = () => {
  const BENCH = 1330;
  const s = 2.1;
  const X = 470;
  const Y = BENCH + 214 * s;
  return (
    <AbsoluteFill>
      <Layer>
        <BackstageWall pool={{ cx: 700, cy: 760, r: 450 }} />
        {/* the mountain is bigger now: it leaves the top of the frame */}
        <CandyMountain x={30} y={BENCH + 12} w={840} h={1300} r={34} seed="tan" power={0.85} />
      </Layer>
      <Stagehand
        x={X}
        y={Y}
        scale={s}
        back={pt(100, -120)}
        backBend={-1}
        front={pt(150, 26)}
        frontBend={1}
        backItem={<Tweezers angle={20} holding="tan" len={112} />}
        loupeLook={{ x: 0.7, y: -0.75 }}
        loupeLid={0.08}
        brows="worried"
        mouth="wobble"
        eyes="wide"
        lookAt={{ x: 0.8, y: -0.8 }}
        sweat
        seed="sb6"
      />
      <Layer>
        <SwatchCard x={770} y={1100} w={236} rotate={7} />
        {/* his thumb over the card */}
        <ellipse cx={678} cy={1010} rx={30} ry={22} {...inked("#D9A074")} />
        <Huh x={760} y={430} s={1.5} rotate={-10} />
        <RoadCaseBench y={BENCH} />
        <CandyTin x={930} y={BENCH + 6} w={170} count={3} />
      </Layer>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 7. Pueblo, 1980
/** The student crew laughs; the caterer's paper plane (the candy line) loops once on its way to the bin. */
export const S07Pueblo: React.FC = () => {
  const G = 1390;
  const s = 0.72;
  return (
    <AbsoluteFill>
      <Layer>
        <GymInterior floorY={1170} hoop={{ x: 850, y: 560 }} />
        <WasteBin x={84} y={G + 8} scale={1.05} />
        {/* the loop already flown, and where it is heading */}
        <path d="M 700 1010 C 700 800 660 700 590 690 C 470 670 420 560 480 490 C 540 420 640 470 620 560 C 600 650 470 700 356 780" fill="none" stroke={colors.ink} strokeWidth={7} strokeDasharray="20 16" strokeLinecap="round" />
        <path d="M 250 860 C 190 930 120 1060 92 1210" fill="none" stroke={colors.ink} strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" opacity={0.6} />
        <PaperPlane x={262} y={850} rotate={142} scale={1.05} />
      </Layer>
      <StudentCrew variant={0} x={236} y={G} scale={s} facing={-1} back={pt(64, -160)} backBend={1} front={pt(-20, 150)} lookAt={{ x: 0.7, y: -0.8 }} seed="sb7a" />
      <StudentCrew variant={1} x={428} y={G} scale={s} headTilt={-14} lean={-6} front={pt(60, 96)} back={pt(30, 104)} backBend={1} tears seed="sb7b" />
      <StudentCrew variant={2} x={622} y={G} scale={s} facing={-1} lean={16} headTilt={-4} front={pt(40, 150)} back={pt(70, 120)} backBend={1} tears seed="sb7c" />
      <Caterer x={830} y={G} scale={s} facing={-1} back={pt(120, -110)} backBend={1} front={pt(-20, 150)} lean={6} eyes="happy" mouth="grin" seed="sb7d" />
      <ArchiveStamp text="PUEBLO, COLORADO · 1980" x={330} y={322} size={34} rotate={-3} />
      <Stamp variant="reported" at={0} x={300} y={452} rotate={7} size={0.5} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 8. The brown ones stayed
/** Backstage, a spotlight snaps onto the candy bowl. On top: one brown candy, looking back at you. */
export const S08Bowl: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#2B2230" }}>
    <Layer>
      {[120, 380, 640, 900].map((x) => (
        <rect key={x} x={x} y={0} width={10} height={1400} fill="#3B2C35" />
      ))}
      {/* the spot: a par can at the top, a flat cone, a pool on the table */}
      <path d="M 470 400 L 610 400 L 1040 1420 L 40 1420 Z" fill="#FFF3C4" opacity={0.2} />
      <path d="M 490 400 L 590 400 L 860 1420 L 220 1420 Z" fill="#FFF3C4" opacity={0.22} />
      <path d="M 440 250 L 640 250 L 620 400 L 460 400 Z" {...inked("#55627A", 5)} />
      <ellipse cx={540} cy={400} rx={82} ry={16} {...inked(palette.lampPale, 4)} />
      <rect x={520} y={170} width={40} height={90} {...inked("#3A3F47", 4)} />
      <rect x={-10} y={1400} width={1100} height={540} {...inked("#5C3524", 5)} />
      <rect x={-10} y={1400} width={1100} height={30} {...inked("#7A4A32", 5)} />
      <ellipse cx={540} cy={1416} rx={470} ry={34} fill="#FFF3C4" opacity={0.35} />
      <CandyBowl x={540} y={1416} w={880} h={330} r={56} heap={360} seed="bowl8">
        <Candy x={540} y={726} r={150} color="brown" rotate={-5} glints ink={6} />
      </CandyBowl>
      {/* "ping" lines: it has noticed you */}
      <path d="M 330 610 L 280 570 M 750 610 L 800 570 M 540 540 L 540 480" stroke={palette.lampPale} strokeWidth={9} strokeLinecap="round" />
    </Layer>
  </AbsoluteFill>
);
