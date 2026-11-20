// Episode 004 "Delete for me" (joke sketch, script v2.1): the animated reel. 1080x1920, 30 fps, 21.6 s.
// Shots follow the approved storyboard (../Storyboard.tsx). All timings live in ./timing.ts.
// Faces: seeded blinks, eased expression changes, talking mouths (Rhubarb cues when present, else a
// procedural fallback), progressive "worse" stages in the reveal, the 1.4 s chai sip as its own beat.
import React from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame } from "remotion";
import { fonts } from "../../../theme";
import { blink } from "../../../lib/springs";
import { Character, EXPR, INK, type Arms, type Expr, type MouthKind, type Prop } from "../../../sketch/kit";
import { BossMini, BossNote, ChatPhone, DeleteMenu, FaceDot, Kitchen, MUM, SON, STAGES } from "../Storyboard";
import { BOSS_PING, EYES_TO_CAMERA, KEYS, STING, LINES, PHONE_TURN, PINGS, REPLY_AT, SHOTS, SIP, TOTAL, type Line, type LineId } from "./timing";
import { CUES, WORDS } from "./cues";
import { Audio, Sequence, staticFile } from "remotion";
import { existsSfx, SFX } from "./sfx";

export const SKETCH004_FRAMES = TOTAL;

const SON_AT = { x: 245, y: 1660, scale: 1.3, facing: 1 as const };
const MUM_AT = { x: 860, y: 1500, scale: 1.12, facing: -1 as const };
const SON_HEAD: [number, number] = [SON_AT.x + 10 * SON_AT.scale, SON_AT.y - 489 * SON_AT.scale];
const MUM_HEAD: [number, number] = [MUM_AT.x - 10 * MUM_AT.scale, MUM_AT.y - 489 * MUM_AT.scale];

// ---------- helpers ----------
const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
const ramp = (f: number, a: number, b: number, ease = Easing.inOut(Easing.cubic)) => ease(clamp01((f - a) / (b - a)));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpPt = (a: [number, number], b: [number, number], t: number): [number, number] => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

const mixExpr = (a: Expr, b: Expr, t: number): Expr => ({
  lid: lerp(a.lid, b.lid, t),
  eyeScale: lerp(a.eyeScale, b.eyeScale, t),
  pupilScale: lerp(a.pupilScale, b.pupilScale, t),
  look: lerpPt(a.look, b.look, t),
  brows: [lerpPt(a.brows[0], b.brows[0], t), lerpPt(a.brows[1], b.brows[1], t)],
  mouth: t < 0.5 ? a.mouth : b.mouth,
  tilt: lerp(a.tilt, b.tilt, t),
  sweat: t < 0.5 ? a.sweat : b.sweat,
  tremble: t < 0.5 ? a.tremble : b.tremble,
});
const mixArms = (a: Arms, b: Arms, t: number): Arms => ({
  frontElbow: lerpPt(a.frontElbow, b.frontElbow, t),
  frontHand: lerpPt(a.frontHand, b.frontHand, t),
  backElbow: lerpPt(a.backElbow, b.backElbow, t),
  backHand: lerpPt(a.backHand, b.backHand, t),
  backHidden: t < 0.5 ? a.backHidden : b.backHidden,
});
const withBlink = (e: Expr, f: number, seed: string): Expr => ({ ...e, lid: Math.max(e.lid, blink(f, 30, seed)) });

const lineAt = (f: number, who: "son" | "mum"): Line | undefined => LINES.find((l) => l.who === who && f >= l.at && f < l.at + l.dur);

/** Talking mouth: Rhubarb cues for the take if we have them, else a procedural cycle. */
const PROC: MouthKind[] = ["B", "C", "D", "C", "B", "E", "C", "A", "B", "D", "F", "C", "B", "X"];
const talk = (f: number, who: "son" | "mum"): MouthKind | undefined => {
  const l = lineAt(f, who);
  if (!l) return undefined;
  const t = (f - l.at) / 30;
  const cues = CUES[l.id as LineId];
  if (cues) {
    const c = cues.find((q) => t >= q.start && t < q.end);
    return (c?.value as MouthKind) ?? "X";
  }
  if (f >= l.at + l.dur - 3) return "X";
  return PROC[Math.floor(random(`${l.id}-${Math.floor((f - l.at) / 3)}`) * PROC.length)];
};

const crop = (cx: number, cy: number, w: number) => {
  const h = (w * 16) / 9;
  return `${cx - w / 2} ${cy - h * 0.42} ${w} ${h}`;
};

// ---------- poses ----------
const ARMS = {
  sonPhone: { frontElbow: [95, -300], frontHand: [185, -420], backElbow: [40, -280], backHand: [160, -385] } as Arms,
  sonPocket: { frontElbow: [78, -290], frontHand: [52, -205], backElbow: [-70, -270], backHand: [-40, -190] } as Arms,
  sonHold: { frontElbow: [62, -250], frontHand: [118, -320], backElbow: [-40, -260], backHand: [-30, -200], backHidden: true } as Arms,
  mumWide: { frontElbow: [70, -230], frontHand: [150, -295], backElbow: [-25, -250], backHand: [40, -300] } as Arms,
  mumMugLow: { frontElbow: [55, -245], frontHand: [72, -292], backElbow: [-20, -260], backHand: [140, -318] } as Arms,
  mumSip: { frontElbow: [62, -280], frontHand: [78, -392], backElbow: [-20, -260], backHand: [140, -318] } as Arms,
};
const HUH: Expr = { lid: 0, eyeScale: 1.12, pupilScale: 0.9, look: [1, 0], brows: [[0.4, 0.3], [0.4, 0.3]], mouth: "o", tilt: 4 };
const RELIEF: Expr = { lid: 0.25, eyeScale: 1, pupilScale: 1, look: [0.9, -0.1], brows: [[0.1, 0.1], [0.1, 0.1]], mouth: "smile", tilt: -2 };
const PANIC_PHONE: Expr = { ...EXPR.panic, look: [0.95, 0.05] };

// ---------- captions (word-timed; words spread evenly over the take until words.json lands) ----------
const pagesOf = (l: Line) => {
  const words = l.text.split(/\s+/);
  const pages: { words: string[]; first: number }[] = [];
  let cur: string[] = [];
  let first = 0;
  words.forEach((w, i) => {
    if (cur.length === 0) first = i;
    cur.push(w);
    if (cur.length === 3 || /[.?!]$/.test(w) || i === words.length - 1) {
      pages.push({ words: cur, first });
      cur = [];
    }
  });
  return { words, pages };
};
const Captions: React.FC<{ f: number; hidden: boolean }> = ({ f, hidden }) => {
  if (hidden) return null;
  const l = LINES.find((q) => f >= q.at && f < q.at + q.dur + 6);
  if (!l) return null;
  const { words, pages } = pagesOf(l);
  const wt = WORDS[l.id];
  const t = (f - l.at) / 30;
  // word index from the take's word times (script spelling); even split as a fallback
  let wi = Math.min(words.length - 1, Math.floor((f - l.at) / (l.dur / words.length)));
  if (wt && wt.length === words.length) {
    wi = 0;
    wt.forEach((w, i) => {
      if (t >= w.start - 0.02) wi = i;
    });
  }
  const page = pages.find((p) => wi >= p.first && wi < p.first + p.words.length) ?? pages[pages.length - 1];
  const pageStart = l.at + Math.round((wt && wt.length === words.length ? wt[page.first].start : (page.first * l.dur) / words.length / 30) * 30);
  const pop = interpolate(f - pageStart, [0, 5], [0.8, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.2, 1.6, 0.4, 1) });
  const text = page.words.join(" ");
  const size = 64;
  const width = Math.max(260, text.length * size * 0.5 + 90);
  return (
    <g transform={`translate(540 1385) scale(${pop})`}>
      <rect x={-width / 2} y={-size * 0.95} width={width} height={size * 1.75} rx={size * 0.87} fill="#F7F3E9" stroke={INK} strokeWidth={5} />
      <text x={0} y={size * 0.33} textAnchor="middle" fontFamily={fonts.display} fontWeight={800} fontSize={size}>
        {page.words.map((w, i) => {
          const idx = page.first + i;
          const hot = l.hot.includes(w);
          return (
            <tspan key={i} fill={hot ? "#E4572E" : INK} opacity={idx <= wi ? 1 : 0.45}>
              {(i ? " " : "") + w}
            </tspan>
          );
        })}
      </text>
    </g>
  );
};

/** Voices + effects. Effects are optional until the sound kit lands (sfx.ts lists what exists). */
const Sound: React.FC = () => (
  <>
    {LINES.map((l) => (
      <Sequence key={l.id} from={l.at} durationInFrames={l.dur + 4} layout="none">
        <Audio src={staticFile(`episodes/004/voice/${l.id}.wav`)} volume={l.gain} />
      </Sequence>
    ))}
    {SFX.filter((s) => existsSfx(s.file)).map((s, i) => (
      <Sequence key={i} from={s.at} durationInFrames={s.frames} layout="none">
        <Audio src={staticFile(`episodes/004/sfx/${s.file}`)} volume={s.gain} />
      </Sequence>
    ))}
  </>
);

// ---------- shots ----------
const Shot1: React.FC<{ f: number }> = ({ f }) => {
  const jitter = (random(`j${f >> 1}`) - 0.5) * 7;
  const ping = PINGS.some((p) => f >= p && f < p + 4);
  const arms = { ...ARMS.sonPhone, backHand: [160 + Math.sin(f * 1.7) * 6, -385 + Math.sin(f * 1.7) * 12] as [number, number] };
  const props: Prop[] = [{ kind: "phoneBack", hand: "front", angle: 10 + (ping ? (f % 2 ? 6 : -6) : 0) }];
  const w = interpolate(f, [0, 78], [650, 610]);
  return (
    <svg viewBox={crop(SON_HEAD[0] + 90 + (ping ? jitter : 0), SON_HEAD[1], w)} width={1080} height={1920} preserveAspectRatio="xMidYMid slice">
      <Kitchen
        son={
          <>
            <Character look={SON} expr={withBlink(PANIC_PHONE, f, "son")} mouth={talk(f, "son")} {...SON_AT} x={SON_AT.x + jitter * 0.6} arms={arms} props={props} />
            <g stroke={INK} strokeWidth={6} strokeLinecap="round" opacity={f % 6 < 3 ? 1 : 0.4}>
              <path d="M 530 900 l 34 -20 M 542 940 l 40 0 M 530 980 l 34 20" />
            </g>
          </>
        }
        mum={null}
      />
    </svg>
  );
};

const Insert: React.FC<{ f: number }> = ({ f }) => {
  const t0 = SHOTS.ins.from;
  // hover, press at +9, then hold the highlighted "Delete for me" with a slow push-in so it reads on mute
  const press = ramp(f, t0 + 7, t0 + 10);
  const dip = f >= t0 + 9 && f < t0 + 13 ? 0.97 : 1;
  const push = interpolate(f, [t0, SHOTS.ins.to], [1, 1.08], { extrapolateRight: "clamp" });
  const ripple = interpolate(f, [t0 + 9, t0 + 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <g transform={`translate(540 1270) scale(${push * dip}) translate(-540 -1270)`}>
        <DeleteMenu />
        <rect x={150} y={1222} width={780} height={96} rx={48} fill="#4B3F72" opacity={0.28 * press} />
        {ripple > 0 && ripple < 1 ? <circle cx={760} cy={1290} r={30 + 220 * ripple} fill="none" stroke="#4B3F72" strokeWidth={8} opacity={0.5 * (1 - ripple)} /> : null}
      </g>
    </svg>
  );
};

const Shot2: React.FC<{ f: number }> = ({ f }) => {
  const notice = ramp(f, KEYS.notice.from, KEYS.notice.to);
  const sonExpr = mixExpr(PANIC_PHONE, HUH, notice);
  const tap = 1 - notice;
  const arms = { ...ARMS.sonPhone, backHand: [160 + Math.sin(f * 1.7) * 6 * tap, -385 + Math.sin(f * 1.7) * 12 * tap] as [number, number] };
  const scroll = Math.sin(f * 0.25) * 6;
  const mumArms = { ...ARMS.mumWide, frontHand: [150, -295 + scroll] as [number, number] };
  const w = interpolate(f, [SHOTS.s2.from, SHOTS.s2.to], [1080, 1030]);
  return (
    <svg viewBox={`${(1080 - w) * 0.55} ${(1920 - (w * 16) / 9) * 0.6} ${w} ${(w * 16) / 9}`} width={1080} height={1920} preserveAspectRatio="xMidYMid slice">
      <Kitchen
        son={<Character look={SON} expr={withBlink(sonExpr, f, "son")} mouth={talk(f, "son")} {...SON_AT} arms={arms} props={[{ kind: "phoneBack", hand: "front", angle: 10 }]} />}
        mum={<Character look={MUM} expr={withBlink(EXPR.calm, f, "mum")} mouth={talk(f, "mum")} {...MUM_AT} arms={mumArms} props={[{ kind: "phoneBack", hand: "front", angle: -6 }, { kind: "mug", hand: "back", steam: true }]} />}
      />
    </svg>
  );
};

const Shot3: React.FC<{ f: number }> = ({ f }) => {
  const a = ramp(f, KEYS.relief.from, KEYS.relief.to);
  const b = ramp(f, KEYS.smug.from, KEYS.smug.to);
  const e = b > 0 ? mixExpr(RELIEF, EXPR.smug, b) : mixExpr(HUH, RELIEF, a);
  const pocket = ramp(f, KEYS.pocket.from, KEYS.pocket.to);
  const arms = mixArms(ARMS.sonPhone, ARMS.sonPocket, pocket);
  const props: Prop[] = pocket < 0.8 ? [{ kind: "phoneBack", hand: "front", angle: 10 * (1 - pocket) }] : [];
  return (
    <svg viewBox={crop(SON_HEAD[0] + 40, SON_HEAD[1], interpolate(f, [SHOTS.s3.from, SHOTS.s3.to], [760, 735]))} width={1080} height={1920} preserveAspectRatio="xMidYMid slice">
      <Kitchen
        son={<Character look={SON} expr={withBlink(e, f, "son")} mouth={talk(f, "son")} {...SON_AT} lean={-5 * b} arms={arms} props={props} />}
        mum={<Character look={MUM} expr={withBlink(EXPR.calm, f, "mum")} {...MUM_AT} arms={ARMS.mumWide} props={[{ kind: "phoneBack", hand: "front", angle: -6 }, { kind: "mug", hand: "back", steam: true }]} />}
      />
    </svg>
  );
};

const Shot4: React.FC<{ f: number }> = ({ f }) => {
  const up = ramp(f, SIP.up, SIP.drink);
  const down = ramp(f, SIP.down, SIP.rest);
  const lift = up * (1 - down);
  const arms = mixArms(ARMS.mumMugLow, ARMS.mumSip, lift);
  const eyesShut = ramp(f, SIP.up + 4, SIP.drink) * (1 - ramp(f, SIP.down + 2, SIP.rest));
  const base = mixExpr(EXPR.calm, { ...EXPR.sip, lid: 1 }, eyesShut);
  const mouth = lift > 0.3 ? "neutral" : talk(f, "mum");
  return (
    <svg viewBox={crop(MUM_HEAD[0] - 60, MUM_HEAD[1], interpolate(f, [SHOTS.s4.from, SHOTS.s4.to], [710, 680]))} width={1080} height={1920} preserveAspectRatio="xMidYMid slice">
      <Kitchen
        son={null}
        mum={<Character look={MUM} expr={eyesShut > 0.05 ? base : withBlink(base, f, "mum")} mouth={mouth} {...MUM_AT} arms={arms} props={[{ kind: "mug", hand: "front", steam: lift < 0.2 }, { kind: "phoneBack", hand: "back", angle: -10 }]} />}
      />
    </svg>
  );
};

const Shot5: React.FC<{ f: number }> = ({ f }) => {
  const turn = ramp(f, PHONE_TURN.from, PHONE_TURN.to, Easing.out(Easing.back(1.4)));
  const shown = REPLY_AT.filter((t) => f >= t).length;
  const pop = (i: number) => interpolate(f - REPLY_AT[i], [0, 4, 8], [0.4, 1.08, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const stageExpr = shown === 0 ? EXPR.smug : STAGES[shown - 1];
  const lastAt = shown === 0 ? PHONE_TURN.to : REPLY_AT[shown - 1];
  const prevExpr = shown <= 1 ? EXPR.smug : STAGES[shown - 2];
  const face = mixExpr(prevExpr, stageExpr, ramp(f, lastAt, lastAt + 5));
  const insetPop = interpolate(f, [PHONE_TURN.to, PHONE_TURN.to + 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(2)) });
  const push = 1 + 0.035 * ramp(f, REPLY_AT[3], REPLY_AT[3] + 20);
  const m = talk(f, "son");
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <rect width={1080} height={1920} fill="#2A2522" />
      <g transform={`translate(540 1010) scale(${push * 0.94}) scale(${lerp(0.05, 1, turn)} ${lerp(0.7, 1, turn)}) translate(-540 -960)`}>
        <ChatPhone shown={shown} pop={pop} />
      </g>
      {insetPop > 0 ? (
        <g transform={`translate(890 1300) scale(${insetPop}) translate(-890 -1300)`}>
          <FaceDot x={830} y={1180} r={115} e={m ? { ...face, mouth: m } : face} />
        </g>
      ) : null}
    </svg>
  );
};

const Shot6: React.FC<{ f: number }> = ({ f }) => {
  const lit = f >= BOSS_PING;
  const jolt = f >= BOSS_PING && f < BOSS_PING + 4;
  const slide = ramp(f, EYES_TO_CAMERA.from, EYES_TO_CAMERA.to);
  const before: Expr = { ...STAGES[3], look: [0.6, 0.8] };
  const atPhone: Expr = { ...EXPR.caught, look: [0.55, 0.85], eyeScale: 1.3, pupilScale: 0.45 };
  const e = !lit ? before : slide > 0 ? mixExpr(atPhone, EXPR.caught, slide) : atPhone;
  const banner = interpolate(f - BOSS_PING - 3, [0, 5, 9], [0, 1.08, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const screen = lit ? <BossMini /> : <rect x={-53} y={-96} width={106} height={192} rx={12} fill="#1E2026" />;
  // snap zoom on the stinger: 2-frame punch-in to his face, then a slow creep
  const w = f < STING ? interpolate(f, [SHOTS.s6.from, EYES_TO_CAMERA.to], [730, 720], { extrapolateRight: "clamp" }) : interpolate(f, [STING, STING + 2, TOTAL], [720, 520, 495], { extrapolateRight: "clamp" });
  const zoomY = f < STING ? 0 : interpolate(f, [STING, STING + 2], [0, -40], { extrapolateRight: "clamp" });
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <svg viewBox={crop(SON_HEAD[0] + 30 + (jolt ? (f % 2 ? 6 : -6) : 0), SON_HEAD[1] + zoomY, w)} width={1080} height={1920} preserveAspectRatio="xMidYMid slice">
        <Kitchen
          son={<Character look={SON} expr={slide >= 1 ? withBlink(e, f, "son6") : e} {...SON_AT} sink={jolt ? -10 : 0} arms={ARMS.sonHold} props={[{ kind: "phoneScreen", hand: "front", angle: -4, content: screen }]} />}
          mum={<Character look={MUM} expr={withBlink(EXPR.calm, f, "mum")} {...MUM_AT} arms={ARMS.mumWide} props={[{ kind: "phoneBack", hand: "front", angle: -6 }, { kind: "mug", hand: "back" }]} />}
        />
      </svg>
      {banner > 0 ? <BossNote x={540} y={1330} s={1.15 * banner} /> : null}
    </svg>
  );
};

export const Sketch004: React.FC = () => {
  const f = useCurrentFrame();
  const inIns = f >= SHOTS.ins.from && f < SHOTS.ins.to;
  let shot: React.ReactNode;
  if (inIns) shot = <Insert f={f} />;
  else if (f < SHOTS.s2.from) shot = <Shot1 f={f} />;
  else if (f < SHOTS.s3.from) shot = <Shot2 f={f} />;
  else if (f < SHOTS.s4.from) shot = <Shot3 f={f} />;
  else if (f < SHOTS.s5.from) shot = <Shot4 f={f} />;
  else if (f < SHOTS.s6.from) shot = <Shot5 f={f} />;
  else shot = <Shot6 f={f} />;
  return (
    <AbsoluteFill style={{ background: "#141414" }}>
      <Sound />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        {shot}
        <Captions f={f} hidden={inIns} />
      </svg>
    </AbsoluteFill>
  );
};
