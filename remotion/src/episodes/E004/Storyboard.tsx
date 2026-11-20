// Episode 004 "Delete for me" (joke sketch): storyboard, one still per beat of script v2.1.
// Render one frame per beat: npx remotion still Sketch004Storyboard out.png --frame=N (N = 0..7).
import React from "react";
import { useCurrentFrame } from "remotion";
import { fonts } from "../../theme";
import { KitchenBack, KitchenFront } from "../../sets/SketchKitchen";
import { CaptionPillSB, Character, EXPR, Emoji, Head, INK, inked, type Expr, type Look } from "../../sketch/kit";

export const SON: Look = {
  skin: "#A86E45", skinShade: "#8E5A35", hair: "messy", hairColor: "#1F1712",
  top: "#E4572E", bottom: "#2B3A55", shoes: "#F3EAD3",
};
export const MUM: Look = {
  skin: "#B97E52", skinShade: "#9E6640", hair: "bun", hairColor: "#2A1E18", hairStreak: "#A7A39D",
  top: "#2F7E78", topTrim: "#FFC857", bottom: "#E9DCC6", shoes: "#7A4A32",
  glasses: true, bindi: true, earrings: "#FFC857", kurta: true,
};

const SON_AT = { x: 245, y: 1660, scale: 1.3, facing: 1 as const };
const MUM_AT = { x: 860, y: 1500, scale: 1.12, facing: -1 as const };

// The son's face, one step worse per chat message (creator's note: progressive).
export const STAGES: Expr[] = [
  { lid: 0.1, eyeScale: 1.05, pupilScale: 0.85, look: [0.3, 0.8], brows: [[0.35, 0.05], [0.35, 0.05]], mouth: "grimace", tilt: 3 },
  { lid: 0, eyeScale: 1.12, pupilScale: 0.7, look: [0.25, 0.85], brows: [[0.6, 0], [0.6, 0]], mouth: "wavy", tilt: 5, sweat: true },
  { lid: 0, eyeScale: 1.2, pupilScale: 0.55, look: [0.2, 0.85], brows: [[0.85, 0.05], [0.85, 0.05]], mouth: "grimace", tilt: -3, sweat: true, tremble: true },
  { lid: 0, eyeScale: 1.28, pupilScale: 0.42, look: [0.1, 0.9], brows: [[0.9, -0.1], [0.9, -0.1]], mouth: "o", tilt: 8, sweat: true },
];

const crop = (cx: number, cy: number, w: number) => {
  const h = (w * 16) / 9;
  return `${cx - w / 2} ${cy - h * 0.42} ${w} ${h}`;
};

const Label: React.FC<{ n: string; time: string; title: string; note?: string }> = ({ n, time, title, note }) => (
  <g>
    <rect x={24} y={24} width={1032} height={note ? 176 : 112} rx={24} fill={INK} opacity={0.88} />
    <text x={52} y={96} fontFamily={fonts.display} fontWeight={800} fontSize={54} fill="#FFC857">{n}</text>
    <text x={150} y={96} fontFamily={fonts.display} fontWeight={800} fontSize={46} fill="#F7F3E9">{title}</text>
    <text x={1030} y={96} textAnchor="end" fontFamily={fonts.mono} fontWeight={800} fontSize={32} fill="#C9C4B6">{time}</text>
    {note ? <text x={52} y={160} fontFamily={fonts.display} fontWeight={600} fontSize={32} fill="#E6E0D2">{note}</text> : null}
  </g>
);

export const Kitchen: React.FC<{ son?: React.ReactNode; mum?: React.ReactNode }> = ({ son, mum }) => (
  <g>
    <KitchenBack />
    {mum}
    <KitchenFront />
    {son}
  </g>
);

// ---------- characters per beat ----------
const sonPanic = (
  <Character
    look={SON} expr={{ ...EXPR.panic, look: [0.95, 0.05] }} {...SON_AT}
    arms={{ frontElbow: [95, -300], frontHand: [185, -420], backElbow: [40, -280], backHand: [160, -385] }}
    props={[{ kind: "phoneBack", hand: "front", angle: 10 }]}
  />
);
const tapLines = (
  <g stroke={INK} strokeWidth={6} strokeLinecap="round">
    <path d="M 530 900 l 34 -20 M 542 940 l 40 0 M 530 980 l 34 20" />
  </g>
);
const mumCalm = (sipping = false) => (
  <Character
    look={MUM} expr={sipping ? { ...EXPR.sip, lid: 1 } : EXPR.calm} {...MUM_AT}
    arms={
      sipping
        ? { frontElbow: [62, -280], frontHand: [78, -392], backElbow: [-20, -260], backHand: [125, -300] }
        : { frontElbow: [70, -230], frontHand: [150, -295], backElbow: [-25, -250], backHand: [40, -300] }
    }
    props={
      sipping
        ? [{ kind: "mug", hand: "front" }, { kind: "phoneBack", hand: "back", angle: -10 }]
        : [{ kind: "phoneBack", hand: "front", angle: -6 }, { kind: "mug", hand: "back", steam: true }]
    }
  />
);
const sonSmug = (
  <Character
    look={SON} expr={EXPR.smug} {...SON_AT} lean={-4}
    arms={{ frontElbow: [78, -290], frontHand: [52, -205], backElbow: [-70, -270], backHand: [-40, -190] }}
  />
);

export const BossNote: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-70} width={600} height={140} rx={34} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
    <rect x={-276} y={-46} width={92} height={92} rx={22} fill="#4B3F72" />
    <text x={-230} y={18} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={48} fill="#FFFFFF">B</text>
    <text x={-160} y={-8} fontFamily={fonts.display} fontWeight={800} fontSize={40} fill={INK}>BOSS</text>
    <text x={-160} y={42} fontFamily={fonts.display} fontWeight={600} fontSize={38} fill="#3A3A40">Get well soon</text>
    <Emoji kind="smile" x={115} y={30} s={1.15} />
    <text x={270} y={-14} textAnchor="end" fontFamily={fonts.display} fontWeight={600} fontSize={26} fill="#8A8A90">now</text>
  </g>
);

const sonCaught = (
  <Character
    look={SON} expr={EXPR.caught} {...SON_AT}
    arms={{ frontElbow: [62, -250], frontHand: [118, -320], backElbow: [-40, -260], backHand: [-30, -200], backHidden: true }}
    props={[{ kind: "phoneScreen", hand: "front", angle: -4, content: <BossMini /> }]}
  />
);
export function BossMini() {
  return (
    <g>
      <rect x={-52} y={-80} width={104} height={44} rx={10} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
      <rect x={-46} y={-74} width={20} height={20} rx={5} fill="#4B3F72" />
      <text x={-20} y={-62} fontFamily={fonts.display} fontWeight={800} fontSize={12} fill={INK}>BOSS</text>
      <text x={-20} y={-46} fontFamily={fonts.display} fontWeight={600} fontSize={11} fill={INK}>Get well soon</text>
    </g>
  );
}

// ---------- phone UI ----------
const Bubble: React.FC<{ y: number; name: string; color: string; text: string; emoji: React.ComponentProps<typeof Emoji>["kind"]; w: number; ex: number }> = ({ y, name, color, text, emoji, w, ex }) => (
  <g>
    <path d={`M 120 ${y} h ${w} a 22 22 0 0 1 22 22 v 62 a 22 22 0 0 1 -22 22 h ${-w + 20} a 22 22 0 0 1 -22 -22 v -70 l -16 -14 z`} fill="#FFFFFF" stroke="#D8CCB8" strokeWidth={2} />
    <text x={140} y={y + 36} fontFamily={fonts.display} fontWeight={800} fontSize={30} fill={color}>{name}</text>
    <text x={140} y={y + 84} fontFamily={fonts.display} fontWeight={600} fontSize={42} fill={INK}>{text}</text>
    <Emoji kind={emoji} x={ex} y={y + 70} s={1.2} />
  </g>
);

const BeachPhoto: React.FC = () => (
  <g>
    <clipPath id="beachclip"><rect x={385} y={330} width={540} height={360} rx={18} /></clipPath>
    <g clipPath="url(#beachclip)">
      <rect x={385} y={330} width={540} height={360} fill="#9AD7EA" />
      <circle cx={850} cy={390} r={40} fill="#FFE08A" />
      <rect x={385} y={520} width={540} height={70} fill="#3E9CC5" />
      <rect x={385} y={590} width={540} height={100} fill="#F2D49B" />
      <path d="M 450 690 Q 470 520 500 440" stroke="#7A5236" strokeWidth={16} fill="none" />
      <path d="M 500 440 q -60 -10 -90 30 M 500 440 q 40 -40 90 -20 M 500 440 q -20 -50 -70 -60 M 500 440 q 60 0 80 40" stroke="#4F9A55" strokeWidth={18} fill="none" strokeLinecap="round" />
      <g transform="translate(660 600) scale(0.95)">
        <Head look={{ ...SON, sunglasses: true }} expr={{ ...EXPR.smug, mouth: "grin", tilt: -4 }} />
      </g>
      <circle cx={820} cy={650} r={44} fill="#8A5A2B" stroke={INK} strokeWidth={4} />
      <path d="M 830 612 L 860 540" stroke="#E4572E" strokeWidth={8} />
      <Emoji kind="thumb" x={545} y={655} s={2.2} />
    </g>
  </g>
);

export const ChatPhone: React.FC<{ shown?: number; pop?: (i: number) => number }> = ({ shown = 4, pop = () => 1 }) => (
  <g>
    <rect width={1080} height={1920} fill="#2A2522" />
    <rect x={60} y={90} width={960} height={1780} rx={90} {...inked("#24262B", 6)} />
    <rect x={88} y={120} width={904} height={1720} rx={68} fill="#EFE6D8" />
    <path d="M 88 300 L 88 188 Q 88 120 156 120 L 924 120 Q 992 120 992 188 L 992 300 Z" fill="#4B3F72" />
    <path d="M 140 214 l -26 26 l 26 26" stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" />
    <circle cx={222} cy={240} r={46} fill="#FFC857" />
    <text x={222} y={258} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={50} fill={INK}>P</text>
    <text x={290} y={236} fontFamily={fonts.display} fontWeight={800} fontSize={52} fill="#FFFFFF">PARIVAAR</text>
    <text x={290} y={280} fontFamily={fonts.display} fontWeight={600} fontSize={30} fill="#D9D2F0">47 members</text>
    {/* his photo */}
    <rect x={360} y={312} width={590} height={430} rx={26} fill="#DCEBF5" stroke="#B9CFDF" strokeWidth={2} />
    <BeachPhoto />
    <text x={930} y={726} textAnchor="end" fontFamily={fonts.display} fontWeight={600} fontSize={26} fill="#5D6B78">4:12 PM ✓✓</text>
    <rect x={770} y={724} width={170} height={60} rx={30} fill="#FFFFFF" stroke="#D8CCB8" strokeWidth={2} />
    <Emoji kind="thumb" x={812} y={754} s={1.1} />
    <text x={900} y={768} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={36} fill={INK}>41</text>
    {/* the replies, in the creator's order */}
    {REPLIES.slice(0, shown).map((r, i) => {
      const k = pop(i);
      return (
        <g key={r.name} transform={`translate(120 ${r.y + 55}) scale(${k}) translate(-120 ${-(r.y + 55)})`} opacity={Math.min(1, k * 1.5)}>
          <Bubble {...r} />
        </g>
      );
    })}
  </g>
);

export const REPLIES = [
  { y: 810, name: "Chacha", color: "#C0392B", text: "Wah! Nice holiday", emoji: "laugh" as const, w: 470, ex: 545 },
  { y: 930, name: "Bua", color: "#8E44AD", text: "Weren't you sick?", emoji: "sick" as const, w: 470, ex: 545 },
  { y: 1050, name: "Cousin", color: "#16A085", text: "BROOOOO", emoji: "skull" as const, w: 330, ex: 425 },
  { y: 1170, name: "Mama", color: "#D35400", text: "Forwarded to your boss", emoji: "thumb" as const, w: 560, ex: 640 },
];

export const FaceDot: React.FC<{ x: number; y: number; r: number; e: Expr }> = ({ x, y, r, e }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#EBDDBF" stroke="#FFFFFF" strokeWidth={8} />
    <clipPath id={`fd${x}${y}`}><circle cx={x} cy={y} r={r - 4} /></clipPath>
    <g clipPath={`url(#fd${x}${y})`}>
      <g transform={`translate(${x - r * 0.05} ${y + r * 0.08}) scale(${(r / 150) * 0.95})`}>
        <Head look={SON} expr={e} />
      </g>
    </g>
  </g>
);

export const DeleteMenu: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill="#2A2522" />
    <rect x={60} y={90} width={960} height={1780} rx={90} {...inked("#24262B", 6)} />
    <rect x={88} y={120} width={904} height={1720} rx={68} fill="#EFE6D8" />
    <path d="M 88 300 L 88 188 Q 88 120 156 120 L 924 120 Q 992 120 992 188 L 992 300 Z" fill="#4B3F72" />
    <text x={290} y={236} fontFamily={fonts.display} fontWeight={800} fontSize={52} fill="#FFFFFF">PARIVAAR</text>
    <circle cx={222} cy={240} r={46} fill="#FFC857" />
    <rect x={360} y={360} width={590} height={430} rx={26} fill="#DCEBF5" />
    <g transform="translate(0 48)"><BeachPhoto /></g>
    <rect x={88} y={340} width={904} height={470} fill="#6A8FD8" opacity={0.3} />
    <rect x={88} y={980} width={904} height={520} rx={40} fill="#FFFFFF" stroke="#D8CCB8" strokeWidth={3} />
    <text x={540} y={1070} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={46} fill={INK}>Delete message?</text>
    <text x={540} y={1180} textAnchor="middle" fontFamily={fonts.display} fontWeight={700} fontSize={44} fill="#4B3F72">Delete for everyone</text>
    <rect x={150} y={1222} width={780} height={96} rx={48} fill="#4B3F72" opacity={0.18} />
    <text x={540} y={1286} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={48} fill="#4B3F72">Delete for me</text>
    <text x={540} y={1400} textAnchor="middle" fontFamily={fonts.display} fontWeight={700} fontSize={44} fill="#8A8A90">Cancel</text>
    <path d="M 1140 1760 L 900 1420 Q 860 1340 790 1300 Q 740 1280 760 1330 Q 800 1400 850 1480 L 1000 1820 Z" fill={SON.skin} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 770 1305 q 20 -10 34 6" stroke={INK} strokeWidth={4} fill="none" />
    <g stroke={INK} strokeWidth={6} strokeLinecap="round"><path d="M 700 1250 l -26 -22 M 690 1300 l -36 0 M 704 1346 l -26 22" /></g>
  </g>
);

// ---------- frames ----------
const W = 1080;
const H = 1920;

export const SKETCH004_STORYBOARD_FRAMES = 8;

export const Sketch004Storyboard: React.FC = () => {
  const f = useCurrentFrame();
  const sonHead: [number, number] = [SON_AT.x + 10 * SON_AT.scale, SON_AT.y - 489 * SON_AT.scale];
  const mumHead: [number, number] = [MUM_AT.x - 10 * MUM_AT.scale, MUM_AT.y - 489 * MUM_AT.scale];
  const shot = (() => {
    switch (f) {
      case 0:
        return {
          label: <Label n="1" time="0.0-2.6 s" title="Hook: the panic" note="Close-up. Phone back to camera, screen hidden. Ping ping ping." />,
          view: crop(sonHead[0] + 90, sonHead[1], 640),
          scene: <Kitchen son={<>{sonPanic}{tapLines}</>} mum={null} />,
          cap: [{ t: "Delete." }, { t: "DELETE!", hot: true }],
        };
      case 1:
        return {
          label: <Label n="1b" time="0.5 s insert" title="The plant" note="He taps the wrong one. Fast, never explained." />,
          view: `0 0 ${W} ${H}`,
          scene: <DeleteMenu />,
          cap: null,
        };
      case 2:
        return {
          label: <Label n="2" time="2.6-6.4 s" title="Wide: Mum doesn't look up" note="She scrolls, chai in hand, weather voice. He panics in front." />,
          view: `0 0 ${W} ${H}`,
          scene: <Kitchen son={sonPanic} mum={mumCalm()} />,
          cap: [{ t: "a" }, { t: "beach", hot: true }, { t: "photo" }],
        };
      case 3:
        return {
          label: <Label n="3" time="6.4-8.4 s" title="Smug: he thinks he fixed it" />,
          view: crop(sonHead[0] + 40, sonHead[1], 760),
          scene: <Kitchen son={sonSmug} mum={mumCalm()} />,
          cap: [{ t: "I" }, { t: "deleted", hot: true }, { t: "it." }],
        };
      case 4:
        return {
          label: <Label n="4" time="8.4-9.8 s" title="Mum: 'From your phone.'" note="Still not looking up." />,
          view: crop(mumHead[0] - 60, mumHead[1], 700),
          scene: <Kitchen son={null} mum={mumCalm()} />,
          cap: [{ t: "From" }, { t: "your", hot: true }, { t: "phone." }],
        };
      case 5:
        return {
          label: <Label n="4b" time="9.8-11.2 s" title="THE SIP (hold 1.4 s)" note="Cup up, eyes shut, long sip, cup down. Then 'Not from ours.'" />,
          view: crop(mumHead[0] - 60, mumHead[1], 700),
          scene: <Kitchen son={null} mum={mumCalm(true)} />,
          cap: null,
        };
      case 6:
        return {
          label: <Label n="5" time="12.6-18.0 s" title="Reveal: the family group" note="Messages pop one by one; his face gets one step worse each time." />,
          view: `0 0 ${W} ${H}`,
          scene: (
            <g>
              <ChatPhone />
              {STAGES.map((e, i) => <FaceDot key={i} x={900} y={865 + i * 120} r={58} e={e} />)}
            </g>
          ),
          cap: [{ t: "...My" }, { t: "boss?", hot: true }],
        };
      default:
        return {
          label: <Label n="6" time="18.0-21.6 s" title="PING. Hold 1 s. Loop." note="Eyes slide to camera. Off-screen: Mum's long slurp." />,
          view: crop(sonHead[0] + 30, sonHead[1], 720),
          scene: (
            <g>
              <Kitchen son={sonCaught} mum={mumCalm()} />
            </g>
          ),
          cap: null,
          over: <BossNote x={540} y={1330} s={1.15} />,
        };
    }
  })();
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ background: "#141414" }}>
      <svg x={0} y={0} width={W} height={H} viewBox={shot.view} preserveAspectRatio="xMidYMid slice">
        {shot.scene}
      </svg>
      {"over" in shot ? shot.over : null}
      {shot.cap ? <CaptionPillSB x={540} y={1380} words={shot.cap} /> : null}
      {shot.label}
    </svg>
  );
};
