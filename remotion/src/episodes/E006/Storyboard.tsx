// Episode 006 "I Can't Wait" (conversation joke): storyboard, one still per shot of script v1.1
// (shot 6 split into its five sub-beats 6a-6e). Render one frame per still:
//   npx remotion still Sketch006Storyboard out.png --frame=N   (N = 0..9, see SKETCH006_STILLS)
import React from "react";
import { useCurrentFrame } from "remotion";
import { fonts } from "../../theme";
import { LivingRoomBack, LivingRoomFront, LR } from "../../sets/SketchLivingRoom";
import { CarBack, CarFront } from "../../sets/SketchCar";
import { StreetBack, StreetWall, ST } from "../../sets/SketchStreet";
import { Proof } from "../../rigs/Proof";
import {
  Candle, CaptionPillSB, Car, Character, ChocolateBar, FoamBlob, FoamFace, FoamSnowman, FoamSplat, Head, HotWaterBottle, INK, inked, toScene,
  type Arms, type Expr, type Look, type Pt,
} from "../../sketch/kit";

// ---------- cast ----------
export const BOY: Look = {
  skin: "#D99A6C", skinShade: "#BE7F52", hair: "quiff", hairColor: "#24160F",
  top: "#7B3FA0", collar: "#9A5BC0", chain: "#E8C14A", bottom: "#262A35", shoes: "#F3EAD3",
};
export const BOY_PALE: Look = { ...BOY, skin: "#E3DDBE", skinShade: "#C9C29E" };
export const GIRL: Look = {
  skin: "#8D5A3B", skinShade: "#74462C", hair: "long", hairColor: "#3A2216",
  top: "#E98A7A", bottom: "#3E5E8C", shoes: "#F7F3E9", earrings: "#FFC857", sunglassesUp: true,
};
export const NEIGHBOUR: Look = {
  skin: "#E8C9A6", skinShade: "#D0AA86", hair: "bald", hairColor: "#F2F2F2",
  top: "#F3EAD3", cardigan: "#7E8F5A", bottom: "#8A7A66", shoes: "#5A3E2B", glasses: true, mustache: "#F2F2F2",
};

// ---------- expressions ----------
export const E6 = {
  grin: { lid: 0, eyeScale: 1.12, pupilScale: 0.9, look: [0.5, -0.1], brows: [[0.45, 0.8], [0.7, 1.0]], mouth: "grin", tilt: -7, blush: true },
  // three-stage collapse (shot 3): dying smile, dead eyes, defeated
  dying: { lid: 0.05, eyeScale: 1.08, pupilScale: 0.55, look: [0.2, 0], brows: [[-0.25, -0.1], [0.6, 0.7]], mouth: "forced", tilt: -3 },
  dead: { lid: 0.52, eyeScale: 1, pupilScale: 0.32, look: [0, 0.05], brows: [[-0.2, -0.2], [-0.2, -0.2]], mouth: "flat", tilt: 0 },
  defeated: { lid: 0.6, eyeScale: 1, pupilScale: 0.5, look: [0.3, 0.9], brows: [[0.45, -0.25], [0.45, -0.25]], mouth: "frown", tilt: 9 },
  idea: { lid: 0, eyeScale: 1.22, pupilScale: 0.75, look: [1, -0.35], brows: [[0.5, 0.7], [0.5, 0.7]], mouth: "grin", tilt: -8, sweat: true },
  pale: { lid: 0.32, eyeScale: 1.1, pupilScale: 0.55, look: [-1, 0.15], brows: [[0.6, -0.05], [0.6, -0.05]], mouth: "wavy", tilt: 4, sweat: true },
  commit: { lid: 0.1, eyeScale: 1.1, pupilScale: 0.6, look: [1, 0], brows: [[-0.35, 0.45], [-0.35, 0.45]], mouth: "grimace", tilt: -4, sweat: true },
  caught: { lid: 0, eyeScale: 1.22, pupilScale: 0.45, look: [1, 0], brows: [[0.6, 0.1], [0.6, 0.1]], mouth: "grimace", tilt: 2, sweat: true, tremble: true },
  tiny: { lid: 0.2, eyeScale: 1.05, pupilScale: 0.42, look: [0.9, 0.1], brows: [[0.7, -0.1], [0.7, -0.1]], mouth: "tiny", tilt: 6, sweat: true },
  girlSweet: { lid: 0.25, eyeScale: 1, pupilScale: 1, look: [0.7, 0.2], brows: [[0.25, 0.35], [0.25, 0.35]], mouth: "smile", tilt: 6, blush: true },
  girlWorried: { lid: 0, eyeScale: 1.12, pupilScale: 1, look: [0.2, 0], brows: [[0.9, 0.15], [0.9, 0.15]], mouth: "open", tilt: 4 },
  girlHappy: { lid: 0.92, eyeScale: 1, pupilScale: 1, look: [0, 0], brows: [[0.4, 0.5], [0.4, 0.5]], mouth: "grin", tilt: 8, blush: true },
  nbConfused: { lid: 0.1, eyeScale: 1.05, pupilScale: 0.7, look: [1, 0.05], brows: [[-0.2, 0.3], [0.9, 1.1]], mouth: "wavy", tilt: -10 },
  nbHit: { lid: 1, eyeScale: 1, pupilScale: 1, look: [0, 0], brows: [[0.6, 0.2], [0.6, 0.2]], mouth: "grimace", tilt: 12 },
  heroic: { lid: 0.25, eyeScale: 1.05, pupilScale: 0.6, look: [1, -0.1], brows: [[-0.45, 0.35], [-0.45, 0.35]], mouth: "grimace", tilt: -10, sweat: true },
  sorry: { lid: 1, eyeScale: 1, pupilScale: 1, look: [0, 0], brows: [[0.85, -0.25], [0.85, -0.25]], mouth: "grimace", tilt: 12, sweat: true, tremble: true },
} satisfies Record<string, Expr>;

// ---------- helpers ----------
const W = 1080;
const H = 1920;
export const crop = (cx: number, cy: number, w: number) => {
  const h = (w * 16) / 9;
  return `${cx - w / 2} ${cy - h * 0.42} ${w} ${h}`;
};
export const headOf = (at: { x: number; y: number; scale: number; facing: 1 | -1 }, stance: "stand" | "sit" = "stand"): Pt => [
  at.x + at.facing * 10 * at.scale,
  at.y + (stance === "stand" ? -489 : -549) * at.scale,
];

const Label: React.FC<{ n: string; time: string; title: string; note?: string }> = ({ n, time, title, note }) => (
  <g>
    <rect x={24} y={24} width={1032} height={note ? 176 : 112} rx={24} fill={INK} opacity={0.88} />
    <text x={52} y={96} fontFamily={fonts.display} fontWeight={800} fontSize={54} fill="#FFC857">{n}</text>
    <text x={150} y={96} fontFamily={fonts.display} fontWeight={800} fontSize={46} fill="#F7F3E9">{title}</text>
    <text x={1030} y={96} textAnchor="end" fontFamily={fonts.mono} fontWeight={800} fontSize={32} fill="#C9C4B6">{time}</text>
    {note ? <text x={52} y={160} fontFamily={fonts.display} fontWeight={600} fontSize={32} fill="#E6E0D2">{note}</text> : null}
  </g>
);

/** Proof hosted inside an SVG scene (her rig is its own nested <svg>). Ground point at x, y. */
export const ProofAt: React.FC<{ x: number; y: number; s: number; facing?: 1 | -1; lid?: number; foam?: boolean; look?: { x: number; y: number } }> = ({ x, y, s, facing = 1, lid, foam, look }) => (
  <g>
    {/* her rig is a nested <svg> sized by CSS (ignored inside SVG), so host it in a sized <svg> */}
    <svg x={x - 320 * s} y={y - 520 * s} width={640 * s} height={550 * s} overflow="visible">
      <Proof x={0} y={0} scale={s} facing={facing} pose="sit" lid={lid} lookAt={look ?? { x: 0.2, y: 0 }} breathe={false} blinkSeed="sb6" rim={false} />
    </svg>
    {foam ? <FoamBlob x={x + facing * 46 * s} y={y - 452 * s} rx={70 * s} ry={42 * s} n={7} seed={12} lw={4} /> : null}
  </g>
);

/** Phone wedged between ear and shoulder (head space, pass as headOverlay). */
export const PhoneOnShoulder = (
  <g transform="translate(-118 70) rotate(-62)">
    <rect x={-40} y={-72} width={80} height={144} rx={14} {...inked("#3A3D46", 4.5)} />
    <rect x={-28} y={-60} width={26} height={36} rx={8} fill="#24262B" />
  </g>
);

/** Little call-screen face in a circle (his contact photo on her phone). */
export const CallScreen: React.FC = () => (
  <g>
    <circle cx={0} cy={-40} r={44} fill="#E9DCC6" stroke={INK} strokeWidth={3} />
    <clipPath id="callclip"><circle cx={0} cy={-40} r={42} /></clipPath>
    <g clipPath="url(#callclip)"><g transform="translate(-4 -24) scale(0.3)"><Head look={BOY} expr={{ ...E6.grin, blush: false }} /></g></g>
    <text x={-10} y={34} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={26} fill={INK}>Babe</text>
    <path d="M 36 22 c -4 -8 -14 -4 -10 4 l 10 10 l 10 -10 c 4 -8 -6 -12 -10 -4 Z" fill="#E4572E" />
    <text x={0} y={64} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={18} fill="#2F7E78">0:42</text>
    <circle cx={0} cy={96} r={16} fill="#D9534F" />
  </g>
);

export const Ting: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinecap="round">
    <path d="M -70 -60 l -30 -30 M 0 -84 l 0 -40 M 70 -60 l 30 -30 M -84 0 l -40 0 M 84 0 l 40 0" />
  </g>
);

export const MotionWiggle: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round">
    <path d="M -60 0 q 15 -18 30 0 t 30 0 t 30 0 t 30 0" />
    <path d="M -50 -34 q 15 -18 30 0 t 30 0 t 30 0" />
  </g>
);

const FaceDot: React.FC<{ x: number; y: number; r: number; e: Expr; look: Look; n: string; overlay?: React.ReactNode }> = ({ x, y, r, e, look, n, overlay }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#EBDDBF" stroke="#FFFFFF" strokeWidth={8} />
    <clipPath id={`fd6${n}`}><circle cx={x} cy={y} r={r - 4} /></clipPath>
    <g clipPath={`url(#fd6${n})`}>
      <g transform={`translate(${x - r * 0.3} ${y + r * 0.18}) scale(${(r / 150) * 0.9})`}>
        <Head look={look} expr={e} overlay={overlay} />
      </g>
    </g>
    <circle cx={x - r * 0.75} cy={y - r * 0.75} r={22} fill={INK} />
    <text x={x - r * 0.75} y={y - r * 0.75 + 10} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={28} fill="#FFC857">{n}</text>
  </g>
);

// ---------- living room ----------
export const BOY_LR = { x: 520, y: 1600, scale: 1.25, facing: 1 as const };
export const BOY_WIN = { x: 600, y: 1600, scale: 1.25, facing: -1 as const };

export const Room: React.FC<{ actor: React.ReactNode; windowExtra?: React.ReactNode; candle?: "lit" | "out" | "none"; gleam?: boolean; extra?: React.ReactNode }> = ({ actor, windowExtra, candle = "lit", gleam, extra }) => (
  <g>
    <LivingRoomBack windowExtra={windowExtra} extinguisher={gleam ? "gleam" : "on"} />
    {actor}
    <LivingRoomFront />
    {candle !== "none" ? <Candle x={760} y={LR.tableTop + 2} s={0.95} lit={candle === "lit"} smoke={candle === "out"} /> : null}
    {extra}
  </g>
);

export const armsSpritz: Arms = { frontElbow: [150, -250], frontHand: [150, -300], backElbow: [-40, -270], backHand: [-30, -200], backHidden: true };

// ---------- street ----------
export const BOY_ST = { x: 330, y: 1400, scale: 0.8, facing: 1 as const };
export const NB_ST = { x: 860, y: 1330, scale: 0.7, facing: -1 as const };
export const armsBlast: Arms = { frontElbow: [110, -300], frontHand: [150, -340], backElbow: [40, -250], backHand: [110, -300] };
export const armsDroop: Arms = { frontElbow: [70, -240], frontHand: [110, -200], backElbow: [-20, -250], backHand: [70, -210] };
export const armsNb: Arms = { frontElbow: [70, -260], frontHand: [110, -230], backElbow: [-40, -250], backHand: [-30, -200], backHidden: true };
export const PROOF_WALL = { x: 700, y: ST.wallTop - 16, s: 0.46 };

/** behind = in the neighbour's yard (behind the low wall); children = in front of the wall. */
export const Street: React.FC<{ foamHouse?: boolean; doorOpen?: boolean; behind?: React.ReactNode; children: React.ReactNode }> = ({ foamHouse, doorOpen, behind, children }) => (
  <g>
    <StreetBack foamOnHouse={foamHouse} neighbourDoorOpen={doorOpen} />
    {behind}
    <StreetWall />
    {children}
  </g>
);

/** Recoil: the quiff blown flat, cheeks rippling, the pin ring still in his teeth (head space). */
export const RecoilFace = (
  <g>
    <path d="M -150 -120 l -70 -10 M -160 -60 l -80 0 M -150 0 l -66 8" {...{ fill: "none", stroke: INK, strokeWidth: 5, strokeLinecap: "round" as const }} />
    <path d="M -70 34 q 8 -8 16 0 t 16 0 t 16 0 M -66 52 q 8 -8 16 0 t 16 0" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
    <path d="M 20 100 q 8 -7 16 0 t 16 0 t 16 0" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
    <circle cx={66} cy={72} r={13} fill="none" stroke={INK} strokeWidth={8} />
    <circle cx={66} cy={72} r={13} fill="none" stroke="#B9BFC6" strokeWidth={4} />
  </g>
);
export const FlyingPin: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y}) rotate(-30)`}>
    <path d="M -30 0 L 30 0" stroke={INK} strokeWidth={9} strokeLinecap="round" />
    <path d="M -30 0 L 30 0" stroke="#B9BFC6" strokeWidth={4} strokeLinecap="round" />
    <path d="M -60 -14 l -26 -8 M -62 4 l -30 2 M -56 20 l -24 10" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    <text x={46} y={-16} fontFamily={fonts.display} fontWeight={800} fontSize={40} fill="#FFFFFF" stroke={INK} strokeWidth={5} paintOrder="stroke">ping!</text>
  </g>
);
export const Dust: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    {[[-30, -10, 22], [-62, -4, 16], [-88, -18, 12], [-6, -26, 14]].map(([dx, dy, r], i) => <circle key={i} cx={x + dx} cy={y + dy} r={r} fill="#E2D6C2" stroke="#6B5A4C" strokeWidth={3} />)}
    <path d={`M ${x - 140} ${y + 6} L ${x - 10} ${y + 6} M ${x - 120} ${y + 18} L ${x - 20} ${y + 18}`} stroke="#6B5A4C" strokeWidth={4} strokeLinecap="round" />
  </g>
);
export const Bubble: React.FC<{ x: number; y: number; text: string; size?: number }> = ({ x, y, text, size = 40 }) => {
  const w = text.length * size * 0.52 + 50;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M ${-w / 2} ${-size} h ${w} a 20 20 0 0 1 20 20 v ${size * 1.2} a 20 20 0 0 1 -20 20 h ${-w * 0.55} l -30 40 l 0 -40 h ${-w * 0.45 + 10} a 20 20 0 0 1 -20 -20 v ${-size * 1.2} a 20 20 0 0 1 20 -20 Z`} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      <text x={10} y={size * 0.55} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={size} fill={INK}>{text}</text>
    </g>
  );
};
// ---------- stills ----------
export const SKETCH006_STILLS = ["shot1", "shot2", "shot3", "shot4", "shot5", "shot6a", "shot6b", "shot6c", "shot6d", "shot6e"] as const;
export const SKETCH006_STORYBOARD_FRAMES = SKETCH006_STILLS.length;

type Shot = { label: React.ReactNode; view: string; scene: React.ReactNode; cap: { t: string; hot?: boolean }[] | null; over?: React.ReactNode };

const shotFor = (f: number): Shot => {
  const hLR = headOf(BOY_LR);
  switch (f) {
    case 0: {
      return {
        label: <Label n="1" time="0.0-3.5 s" title="Hook: the grin" note="Phone on shoulder, cologne, finger-gun, candle. Plant: extinguisher." />,
        view: crop(hLR[0] + 110, hLR[1] + 70, 640),
        scene: (
          <Room
            actor={
              <>
                <Character look={BOY} expr={E6.grin} {...BOY_LR} lean={-3} arms={armsSpritz} props={[{ kind: "cologne", hand: "front", angle: -30, mist: -1 }]} headOverlay={PhoneOnShoulder} />
                <MotionWiggle x={hLR[0] + 60} y={hLR[1] - 210} s={1.1} />
              </>
            }
          />
        ),
        cap: [{ t: "I" }, { t: "can't" }, { t: "WAIT!", hot: true }],
      };
    }
    case 1: {
      const at = { x: 650, y: 1640, scale: 1.3, facing: -1 as const };
      const h = headOf(at, "sit");
      return {
        label: <Label n="2" time="3.5-5.5 s" title="Her car: sweet and casual" note="Phone in the dash holder, hands on the wheel." />,
        view: crop(445, h[1] + 40, 720),
        scene: (
          <g>
            <CarBack />
            <Character look={GIRL} expr={E6.girlSweet} stance="sit" {...at} arms={{ frontElbow: [190, -320], frontHand: [262, -400], backElbow: [150, -300], backHand: [250, -470] }} />
            <CarFront screen={<CallScreen />} />
          </g>
        ),
        cap: [{ t: "I'm" }, { t: "on" }, { t: "my" }, { t: "period.", hot: true }],
      };
    }
    case 2: {
      return {
        label: <Label n="3" time="5.5-9.5 s" title="THE COLLAPSE (very tight)" note="Scratch. Smile dies, eyes go dead, candle goes out. 1-2-3 below." />,
        view: crop(hLR[0] + 10, hLR[1] + 20, 400),
        scene: (
          <g>
            <Room actor={<Character look={BOY} expr={E6.dead} {...BOY_LR} arms={{ ...armsSpritz, frontElbow: [80, -250], frontHand: [100, -200] }} headOverlay={PhoneOnShoulder} />} candle="none" />
            <Candle x={hLR[0] + 145} y={hLR[1] + 300} s={0.62} lit={false} smoke />
          </g>
        ),
        cap: [{ t: "I" }, { t: "CAN'T...", hot: true }, { t: "wait." }],
        over: (
          <g>
            {/* storyboard annotation only (the three stages of the collapse), not on screen in the reel */}
            <FaceDot x={300} y={1640} r={90} e={E6.dying} look={BOY} n="1" />
            <FaceDot x={540} y={1640} r={90} e={E6.dead} look={BOY} n="2" />
            <FaceDot x={780} y={1640} r={90} e={E6.defeated} look={BOY} n="3" />
          </g>
        ),
      };
    }
    case 3: {
      return {
        label: <Label n="4" time="9.5-11.5 s" title="The idea: eyes land on it" note="Ting + push-in on the extinguisher. Then points at the window." />,
        view: crop(hLR[0] + 120, hLR[1] + 60, 680),
        scene: (
          <Room
            gleam
            actor={
              <Character
                look={BOY} expr={E6.idea} {...BOY_LR} lean={-4}
                arms={{ frontElbow: [150, -330], frontHand: [175, -470], backElbow: [-150, -420], backHand: [-300, -460] }}
                headOverlay={PhoneOnShoulder}
              />
            }
            extra={<Ting x={LR.extinguisher.x} y={LR.extinguisher.y - 90} s={1.05} />}
          />
        ),
        cap: [{ t: "neighbour's" }, { t: "house..." }, { t: "ON FIRE!", hot: true }],
      };
    }
    case 4: {
      const girlAt = { x: 650, y: 1640, scale: 1.3, facing: -1 as const };
      const gh = headOf(girlAt, "sit");
      return {
        label: <Label n="5" time="11.5-14.5 s" title="Her car pulls up. He goes pale." note="5a inset: her, sincere and worried. 5b: eyes slide to the extinguisher." />,
        view: crop(540, 960, 920),
        scene: (
          <Room
            candle="out"
            windowExtra={<Car x={190} y={LR.window.y + 590} s={0.42} facing={-1} />}
            actor={
              <Character look={BOY_PALE} expr={E6.pale} {...BOY_WIN} arms={{ frontElbow: [60, -250], frontHand: [70, -180], backElbow: [-50, -260], backHand: [-40, -200], backHidden: true }} props={[{ kind: "phoneBack", hand: "front", angle: 8 }]} />
            }
          />
        ),
        cap: [{ t: "I'm" }, { t: "on" }, { t: "your" }, { t: "street!", hot: true }],
        over: (
          <g>
            <rect x={600} y={880} width={340} height={430} rx={28} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
            <svg x={610} y={890} width={320} height={410} viewBox={`${gh[0] - 160} ${gh[1] - 200} 320 410`} preserveAspectRatio="xMidYMid slice">
              <CarBack />
              <Character look={GIRL} expr={E6.girlWorried} stance="sit" {...girlAt} arms={{ frontElbow: [190, -320], frontHand: [262, -400], backElbow: [150, -300], backHand: [250, -470] }} />
              <CarFront screen={<CallScreen />} />
            </svg>
            <circle cx={636} cy={916} r={24} fill={INK} />
            <text x={636} y={926} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={24} fill="#FFC857">5a</text>
          </g>
        ),
      };
    }
    case 5: {
      const head = headOf(BOY_ST);
      return {
        label: <Label n="6a" time="14.5-16.0 s" title="Pin in teeth. WHOOSH. Recoil." note="Heels skid, quiff flattened, cheeks ripple; jet whips, then hits the house." />,
        view: crop(480, 1016, 640),
        scene: (
          <Street foamHouse>
            <ProofAt x={PROOF_WALL.x} y={PROOF_WALL.y} s={PROOF_WALL.s} facing={-1} lid={0} look={{ x: -0.9, y: -0.2 }} />
            <Dust x={BOY_ST.x - 10} y={BOY_ST.y - 2} />
            <path d={`M ${BOY_ST.x - 190} 1060 l -90 0 M ${BOY_ST.x - 200} 1130 l -110 0 M ${BOY_ST.x - 190} 1200 l -90 0`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
            <Character
              look={{ ...BOY, hair: "short" }} expr={E6.heroic} {...BOY_ST} lean={-13}
              arms={armsBlast} props={[{ kind: "extinguisher", hand: "front", angle: -24, jet: 420, whip: 95, phase: 0.4 }]}
              headOverlay={RecoilFace}
            />
            <FlyingPin x={head[0] + 150} y={head[1] - 150} />
          </Street>
        ),
        cap: null,
      };
    }
    case 6:
      return {
        label: <Label n="6b" time="16.0-17.5 s" title="The neighbour steps out" note="Watering can. Looks at his foamed house... then at the boy." />,
        view: crop(650, 1016, 660),
        scene: (
          <Street foamHouse doorOpen>
            <ProofAt x={PROOF_WALL.x} y={PROOF_WALL.y} s={PROOF_WALL.s} facing={-1} lid={0.5} />
            <text x={NB_ST.x + 40} y={850} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={110} fill="#FFFFFF" stroke={INK} strokeWidth={6} paintOrder="stroke">?</text>
            <Character look={NEIGHBOUR} expr={E6.nbConfused} {...NB_ST} arms={armsNb} props={[{ kind: "wateringCan", hand: "front", angle: 0 }]} />
            <Character look={BOY} expr={E6.caught} {...BOY_ST} x={430} arms={armsBlast} props={[{ kind: "extinguisher", hand: "front", angle: -14, drip: true }]} />
          </Street>
        ),
        cap: null,
      };
    case 7: {
      const boy = { ...BOY_ST, x: 430 };
      const bh = headOf(boy);
      const hand = toScene(boy, armsBlast.frontHand);
      return {
        label: <Label n="6c" time="17.5-19.0 s" title="'Sorry sorry sorry' (can't stop)" note="Push-in. Eyes squeezed, hands keep squeezing. His can still pours." />,
        view: crop(640, 1016, 640),
        scene: (
          <Street foamHouse doorOpen>
            <ProofAt x={PROOF_WALL.x} y={PROOF_WALL.y} s={PROOF_WALL.s} facing={-1} lid={0} look={{ x: 0.9, y: 0 }} />
            <Character look={{ ...NEIGHBOUR, glassesTilt: 18 }} expr={E6.nbHit} {...NB_ST} lean={7} arms={armsNb} props={[{ kind: "wateringCan", hand: "front", angle: 0, water: true }]} />
            <FoamSplat x={842} y={1105} r={46} seed={51} drips={3} dripLen={1.6} />
            <FoamSplat x={895} y={1010} r={26} seed={53} drips={1} dripLen={1.2} />
            <FoamSplat x={815} y={1190} r={30} seed={55} drips={2} dripLen={1.4} />
            <Character look={BOY} expr={E6.sorry} {...boy} lean={10} arms={armsBlast} props={[{ kind: "extinguisher", hand: "front", angle: -20, jet: 205, whip: 18, phase: 2 }]} />
            {/* the hands keep squeezing */}
            <path d={`M ${hand[0] - 10} ${hand[1] - 46} l -8 -22 M ${hand[0] + 16} ${hand[1] - 42} l 10 -20 M ${hand[0] - 34} ${hand[1] - 30} l -20 -12`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
            <Bubble x={bh[0] + 95} y={bh[1] - 185} text="sorry sorry sorry!" size={30} />
          </Street>
        ),
        cap: null,
      };
    }
    case 8: {
      const shoe: Pt = [BOY_ST.x + 42 * BOY_ST.scale, BOY_ST.y - 14];
      const scene = (
        <Street foamHouse doorOpen>
          <FoamSnowman x={NB_ST.x} y={NB_ST.y + 10} s={0.62} eyes={[0, 0]} lid={0.35} can />
          {/* after the head-shake (which flicks foam at the boy): the slow blink, a few bits left on her ears */}
          <ProofAt x={PROOF_WALL.x} y={PROOF_WALL.y} s={PROOF_WALL.s} facing={-1} lid={0.88} look={{ x: 0.1, y: 0.2 }} />
          <FoamBlob x={PROOF_WALL.x - 2} y={PROOF_WALL.y - 196} rx={12} ry={9} n={6} seed={61} lw={3} />
          <FoamBlob x={PROOF_WALL.x - 56} y={PROOF_WALL.y - 186} rx={9} ry={7} n={6} seed={62} lw={3} />
          <Character look={BOY} expr={E6.caught} {...BOY_ST} arms={armsDroop} props={[{ kind: "extinguisher", hand: "front", angle: 80, drip: true }]} />
          {/* the last sad pfft lands on his own shoe */}
          <FoamSplat x={shoe[0] + 10} y={shoe[1] - 14} r={24} seed={81} drips={1} dripLen={0.8} />
        </Street>
      );
      return {
        label: <Label n="6d" time="19.0-20.5 s" title="Proof: shake, then slow blink" note="Shake flicks foam at him (off-left); the blink is the still. Inset: last pfft." />,
        view: crop(770, 1143, 470),
        scene,
        cap: null,
        over: (
          <g>
            <rect x={40} y={1010} width={360} height={360} rx={28} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
            <svg x={50} y={1020} width={340} height={340} viewBox={`${shoe[0] - 110} ${shoe[1] - 190} 210 210`} preserveAspectRatio="xMidYMid slice">{scene}</svg>
            <text x={290} y={1350} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={52} fill="#FFFFFF" stroke={INK} strokeWidth={7} paintOrder="stroke">pfft.</text>
          </g>
        ),
      };
    }
    default: {
      const girl = { x: 620, y: 1480, scale: 0.85, facing: -1 as const };
      const gArms: Arms = { frontElbow: [80, -250], frontHand: [40, -300], backElbow: [-30, -270], backHand: [20, -300], backHidden: true };
      const gHand = toScene(girl, gArms.frontHand);
      const snow = { x: 790, y: NB_ST.y + 10 };
      return {
        label: <Label n="6e" time="20.5-24.5 s" title="'Cuddles?' Hold 1 s. Loop." note="Bottle + chocolate. The snowman's cap slides off: plop." />,
        view: crop(580, 1052, 700),
        scene: (
          <Street foamHouse doorOpen>
            <FoamSnowman x={snow.x} y={snow.y} s={0.62} eyes={[-1, 0.1]} lid={0.3} can capOff={[-70, 50]} />
            <text x={snow.x + 40} y={snow.y - 640 * 0.62} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={44} fill="#FFFFFF" stroke={INK} strokeWidth={6} paintOrder="stroke">plop</text>
            <Character look={BOY} expr={E6.tiny} {...BOY_ST} sink={6} arms={armsDroop} props={[{ kind: "extinguisher", hand: "front", angle: 34, drip: true }]} headOverlay={<FoamFace />} />
            <Character look={GIRL} expr={E6.girlHappy} {...girl} arms={gArms} />
            {/* the family-size bar under her arm, the hot-water bottle hugged, her hand on it */}
            <g transform={`translate(${girl.x + 70} ${girl.y - 115}) scale(0.72)`}><ChocolateBar /></g>
            <g transform={`translate(${girl.x - 10} ${girl.y - 225}) scale(0.6)`}><HotWaterBottle /></g>
            <circle cx={gHand[0]} cy={gHand[1]} r={21 * girl.scale} {...inked(GIRL.skin)} />
          </Street>
        ),
        cap: [{ t: "...Cuddles?", hot: true }],
      };
    }
  }
};

export const Sketch006Storyboard: React.FC = () => {
  const f = useCurrentFrame();
  const shot = shotFor(f);
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ background: "#141414" }}>
      <svg x={0} y={0} width={W} height={H} viewBox={shot.view} preserveAspectRatio="xMidYMid slice">
        {shot.scene}
      </svg>
      {shot.over}
      {shot.cap ? <CaptionPillSB x={540} y={1380} words={shot.cap} /> : null}
      {shot.label}
    </svg>
  );
};
