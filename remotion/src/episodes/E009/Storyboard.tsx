// Case #009 "The Locked Door" (Short that leads to Film F01): storyboard, one still per shot of the
// approved script v2.3 (episodes/009-mona-lisa-door/script-v2.3.md). 1080x1920.
// Built fresh for vertical; reuses only F01 components (Peruggia rig, ServiceStair, SalonCarre,
// ParisStreet, Bundle, BrassHandle, MonaLisa) plus the house Mr. Sure / Proof / CaseFolder.
// Each F01 scene is drawn in its 1920x1080 stage space and shown through a 9:16 window (`crop`).
// The dark bar at the top is a storyboard annotation only.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { colors, fonts } from "../../theme";
import { Cam, Marks, SignText, periodFont } from "../../sets/f01/common";
import { ServiceStair, STAIR } from "../../sets/f01/ServiceStair";
import { SalonCarre } from "../../sets/f01/SalonCarre";
import { ParisStreet } from "../../sets/f01/ParisStreet";
import { MonaLisa } from "../../sets/f01/Paintings";
import { Person, X, xp } from "../../films/F01/cast/Person";
import { PERUGGIA, PERUGGIA_SHIRT } from "../../films/F01/cast/cast";
import { BrassHandle, Bundle } from "../../films/F01/props";
import { MrSure } from "../../rigs/MrSure";
import { Proof } from "../../rigs/Proof";
import { CaseFolder } from "../../props/CaseFolder";
import { CaptionPillSB, INK, inked } from "../../sketch/kit";

const W = 1080;
const H = 1920;

/** A 9:16 window of width w on the 1920x1080 stage, centred on cx, top at cy - 0.5h. */
const crop = (cx: number, cy: number, w: number) => {
  const h = (w * 16) / 9;
  return `${cx - w / 2} ${cy - h / 2} ${w} ${h}`;
};

const Label: React.FC<{ n: string; time: string; title: string; note?: string }> = ({ n, time, title, note }) => (
  <g>
    <rect x={24} y={24} width={1032} height={note ? 176 : 112} rx={24} fill={INK} opacity={0.88} />
    <text x={52} y={96} fontFamily={fonts.display} fontWeight={800} fontSize={54} fill="#FFC857">{n}</text>
    <text x={140} y={96} fontFamily={fonts.display} fontWeight={800} fontSize={42} fill="#F7F3E9">{title}</text>
    <text x={1030} y={96} textAnchor="end" fontFamily={fonts.mono} fontWeight={800} fontSize={28} fill="#C9C4B6">{time}</text>
    {note ? <text x={52} y={160} fontFamily={fonts.display} fontWeight={600} fontSize={29} fill="#E6E0D2">{note}</text> : null}
  </g>
);

const Sfx: React.FC<{ x: number; y: number; text: string; size?: number; rot?: number; fill?: string }> = ({ x, y, text, size = 80, rot = 0, fill = "#FFFFFF" }) => (
  <text x={x} y={y} transform={`rotate(${rot} ${x} ${y})`} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={size} fill={fill} stroke={INK} strokeWidth={size * 0.09} paintOrder="stroke" strokeLinejoin="round">{text}</text>
);

/** The shadow of someone coming down the stairs (stage space), t = 0..1 how far down. */
const StairShadow: React.FC<{ t: number; o?: number }> = ({ t, o = 0.45 }) => {
  const x = 1000 + 60 * t;
  const y = -60 + 160 * t;
  return (
    <g transform={`translate(${x} ${y}) scale(${1.05 + 0.35 * t})`} fill="#2E2824" opacity={o}>
      <ellipse cx={120} cy={120} rx={120} ry={115} />
      <path d="M -10 90 Q 110 -60 240 80 L 320 104 Q 300 124 240 118 L -6 120 Z" />
      <path d="M -60 760 Q -80 250 60 220 L 190 220 Q 330 260 310 760 Z" />
      {/* a raised arm: the pliers in his hand (unreadable as who it is) */}
      <path d="M 280 300 Q 380 260 420 180 L 450 196 Q 410 300 300 350 Z" />
    </g>
  );
};

/** Peruggia pressed with his back against the door, bundle clutched, sweating (stage space). */
const PressedThief: React.FC<{ e?: Parameters<typeof xp>[1]; peek?: boolean }> = ({ e, peek = true }) => (
  <Person c={PERUGGIA} x={1530} y={1040} s={1.55} f={-1}
    e={xp(X.panic, { look: [-1, -0.2], mouth: "grimace", tremble: false, ...e })}
    arms={{ frontElbow: [110, -300], frontHand: [40, -250], backElbow: [-60, -300], backHand: [-30, -250], backHidden: true }}
    between={<g transform="translate(-20 -230) rotate(8)"><Bundle w={190} h={270} peek={peek} look={[-0.6, 0]} /></g>} lean={-6} />
);

type Shot = { label: React.ReactNode; html?: React.ReactNode; view?: string; scene?: React.ReactNode; over?: React.ReactNode; cap?: { t: string; hot?: boolean }[]; capY?: number; dim?: number };

const SHOTS: Shot[] = [
  // 1 · HOOK: frame 0 is the predicament.
  {
    label: <Label n="1" time="0.0-2.0 s" title="HOOK: the door is locked" note="No establishing shot. Back to the door, sweating, her smile peeking out." />,
    view: crop(1470, 640, 600),
    scene: (
      <g>
        <ServiceStair handle />
        <PressedThief />
      </g>
    ),
    over: <Sfx x={830} y={560} text="!" size={130} rot={10} />,
    cap: [{ t: "stealing" }, { t: "the" }, { t: "MONA LISA", hot: true }],
  },
  // 2a · flashback: closed Monday.
  {
    label: <Label n="2a" time="2.0-4.0 s" title="Flashback 1: closed Monday" note="Sepia snap. FERMÉ LE LUNDI on the Louvre gate." />,
    view: crop(960, 560, 600),
    scene: (
      <g>
        <ParisStreet v="louvre" />
        <g transform="translate(960 560) scale(0.95)">
          <rect x={-300} y={-120} width={600} height={240} rx={8} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={8} />
          <SignText x={0} y={-20} size={84} color="#9A2E2A" weight={900}>FERMÉ</SignText>
          <SignText x={0} y={70} size={54} color="#2A211B">LE LUNDI</SignText>
        </g>
      </g>
    ),
    dim: 0.18,
    cap: [{ t: "Paris," }, { t: "1911.", hot: true }],
  },
  // 2b · flashback: off the hooks, buckling under the glass box.
  {
    label: <Label n="2b" time="4.0-6.5 s" title="Flashback 2: the painting" note="White smock. He lifts her off the hooks: the glass box nearly flattens him." />,
    view: crop(960, 640, 600),
    scene: (
      <g>
        <Cam cx={960} cy={480} zoom={1.2}><SalonCarre spot="empty" /></Cam>
        <Person c={PERUGGIA} x={960} y={1180} s={1.6} f={1} squash={0.8} e={xp(X.strain, { lid: 0, eyeScale: 1.45, pupilScale: 0.38, look: [0.5, 0], mouth: "grimace", tilt: 0, sweat: true, tremble: true })}
          arms={{ frontElbow: [210, -330], frontHand: [150, -490], backElbow: [-200, -330], backHand: [-140, -490] }} />
        <g transform="rotate(-3 960 300)"><MonaLisa cx={960} cy={300} w={300} frame="box" look={[0, 1]} /></g>
        <Marks x={860} y={1110} s={0.7} rot={-60} />
        <Marks x={1060} y={1110} s={0.7} rot={60} />
      </g>
    ),
    dim: 0.18,
    cap: [{ t: "nobody" }, { t: "looks" }, { t: "TWICE", hot: true }],
  },
  // 2c · flashback: glass and frame left on the stairs.
  {
    label: <Label n="2c" time="6.5-8.5 s" title="Flashback 3: ditch the glass" note="Glass box and frame in a pile on the steps; he tiptoes on with the panel." />,
    view: crop(820, 640, 620),
    scene: (
      <g>
        <Cam cx={760} cy={720} zoom={1.4}><ServiceStair pile handle={false} /></Cam>
        <Person c={PERUGGIA_SHIRT} x={990} y={1250} s={1.6} f={1} e={xp(X.smile, { look: [-1, 0.2], lid: 0.4 })}
          arms={{ frontElbow: [120, -280], frontHand: [170, -330], backElbow: [70, -300], backHand: [160, -420] }}
          between={<g transform="translate(180 -400)">
            <MonaLisa cx={0} cy={0} w={170} frame="none" look={[0.6, 0.3]} />
            <path d="M -110 10 Q 0 -20 110 30 L 120 150 L -120 150 Z" {...inked("#F3F0E8")} />
          </g>} />
      </g>
    ),
    dim: 0.18,
    cap: [{ t: "down" }, { t: "the" }, { t: "STAIRS", hot: true }],
  },
  // 3 · the knob comes off.
  {
    label: <Label n="3" time="8.5-13.5 s" title="Now he has a knob" note="Screw out, proud grin, then the knob alone in his hand. His face in the brass." />,
    view: crop(1150, 560, 600),
    scene: (
      <g>
        <Cam cx={1260} cy={560} zoom={1.7}><ServiceStair handle={false} /></Cam>
        <Person c={PERUGGIA} x={880} y={1240} s={1.9} f={1} e={xp(X.panic, { look: [1, -0.1], mouth: "wavy", tremble: false })}
          arms={{ frontElbow: [150, -330], frontHand: [210, -470], backElbow: [-40, -300], backHand: [-30, -250], backHidden: true }}
          between={<g transform="translate(-60 -220) rotate(-8)"><Bundle w={180} h={260} /></g>}
          frontProp={<g transform="scale(1.7)"><BrassHandle a={-10} face /></g>} propOver={false} />
        <Marks x={1300} y={420} s={1.1} rot={30} />
      </g>
    ),
    cap: [{ t: "Now" }, { t: "he" }, { t: "has" }, { t: "a" }, { t: "KNOB.", hot: true }],
  },
  // 4 · footsteps, the growing shadow (the suspense shot, given room).
  {
    label: <Label n="4" time="13.5-18.5 s" title="...footsteps. (DON'T RUSH)" note="Silence, steps getting closer. Eyes slide up-left. Shadow grows on the wall." />,
    view: crop(1390, 600, 660),
    scene: (
      <g>
        <ServiceStair handle={false} light="dim" />
        <StairShadow t={0.85} />
        <PressedThief e={{ look: [-1, -0.9], pupilScale: 0.4, mouth: "wavy" }} peek={false} />
      </g>
    ),
    over: (
      <g>
        <Sfx x={260} y={560} text="tap" size={60} rot={-12} fill="#E6E0D2" />
        <Sfx x={340} y={680} text="tap" size={74} rot={-8} fill="#E6E0D2" />
        <Sfx x={440} y={820} text="TAP" size={92} rot={-4} fill="#E6E0D2" />
      </g>
    ),
    cap: [{ t: "Then..." }, { t: "FOOTSTEPS.", hot: true }],
  },
  // 5 · Mr. Sure pops in.
  {
    label: <Label n="5" time="18.5-20.5 s" title="Mr. Sure pops in" note="The stairwell holds (darker) behind him. Smug point at the thief." />,
    view: crop(1390, 600, 660),
    dim: 0.35,
    scene: (
      <g>
        <ServiceStair handle={false} light="dim" />
        <StairShadow t={0.85} />
        <PressedThief e={{ look: [-1, -0.9], pupilScale: 0.4, mouth: "wavy" }} peek={false} />
      </g>
    ),
    html: <MrSure x={330} y={2050} scale={2.1} pose="point" brows="smug" eyes="half" mouth="E" lookAt={{ x: 1, y: -0.2 }} breathe={false} blinkSeed="e9-5" />,
    cap: [{ t: "Caught." }, { t: "OBVIOUSLY.", hot: true }],
  },
  // 6 · Proof.
  {
    label: <Label n="6" time="20.5-22.5 s" title="Proof: Wrong." note="She steps in front of Mr. Sure, unimpressed, and stares at us." />,
    view: crop(1390, 600, 660),
    dim: 0.35,
    scene: (
      <g>
        <ServiceStair handle={false} light="dim" />
        <StairShadow t={0.85} />
        <PressedThief e={{ look: [-1, -0.9], pupilScale: 0.4, mouth: "wavy" }} peek={false} />
      </g>
    ),
    html: (
      <>
        <MrSure x={250} y={2050} scale={1.8} pose="caughtOut" brows="worried" eyes="wide" mouth="F" lookAt={{ x: 1, y: 0.4 }} curlWilt={50} breathe={false} sweatAt={-20} blinkSeed="e9-6" />
        <Proof x={800} y={1980} scale={2.3} facing={-1} pose="stareCamera" lookAt={{ x: 0, y: 0 }} lid={0.6} blinkSeed="e9-p" breathe={false} />
      </>
    ),
    cap: [{ t: "WRONG.", hot: true }, { t: "You" }, { t: "have" }, { t: "no" }, { t: "idea." }],
  },
  // 7 · freeze + small folder; Peruggia stays visible underneath.
  {
    label: <Label n="7" time="22.5-30.0 s" title="Freeze. Who opens that door?" note="Peruggia frozen under the shadow. Small folder in a corner, arrow to the film link." />,
    view: crop(1390, 600, 660),
    scene: (
      <g>
        <ServiceStair handle={false} light="dim" />
        <StairShadow t={1} o={0.55} />
        <PressedThief e={{ look: [-1, -0.9], pupilScale: 0.35, mouth: "wavy" }} peek />
      </g>
    ),
    over: (
      <g>
        <rect x={0} y={0} width={W} height={H} fill="#B9A27A" opacity={0.12} />
        {/* arrow toward the Related-video link (bottom left, above the title) */}
        <path d="M 600 1330 Q 420 1380 300 1440" fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" />
        <path d="M 600 1330 Q 420 1380 300 1440" fill="none" stroke={colors.paper} strokeWidth={8} strokeLinecap="round" />
        <path d="M 290 1395 L 296 1446 L 345 1440" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ),
    html: <CaseFolder caseNumber={9} label="CASE #009" nextLabel="FULL FILM" tease="Who opens it?" x={560} y={1090} width={400} rotate={4} cardOn="stamp" at={-30} />,
    cap: [{ t: "Who" }, { t: "opens" }, { t: "that" }, { t: "DOOR?", hot: true }],
    capY: 1000,
  },
];

export const E009_STILL_IDS = ["s1", "s2a", "s2b", "s2c", "s3", "s4", "s5", "s6", "s7"];
export const EPISODE009_STORYBOARD_FRAMES = SHOTS.length;

export const Episode009Storyboard: React.FC = () => {
  const f = useCurrentFrame();
  const shot = SHOTS[Math.min(f, SHOTS.length - 1)];
  return (
    <AbsoluteFill style={{ background: "#141414" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {shot.scene && shot.view ? (
          <svg x={0} y={0} width={W} height={H} viewBox={shot.view} preserveAspectRatio="xMidYMid slice">
            {shot.scene}
          </svg>
        ) : null}
        {shot.dim ? <rect width={W} height={H} fill={shot.dim > 0.3 ? "#1B1410" : "#8A6A3A"} opacity={shot.dim} /> : null}
      </svg>
      {shot.html}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
        {shot.over}
        {shot.cap ? <CaptionPillSB x={540} y={shot.capY ?? 1400} words={shot.cap} /> : null}
        {shot.label}
      </svg>
    </AbsoluteFill>
  );
};
