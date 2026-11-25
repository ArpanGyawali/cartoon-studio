// Act 2, rows 31-33: the rumours, Mr. Sure's one interruption, and the smash cut to one tiny room.
import React from "react";
import { Sequence } from "remotion";
import { Cam, SignText, newsFont, periodFont } from "../../../../sets/f01/common";
import { ParisStreet } from "../../../../sets/f01/ParisStreet";
import { PeruggiaRoom } from "../../../../sets/f01/PeruggiaRoom";
import { WorldMap } from "../../../../sets/f01/Inserts";
import { MonaLisa } from "../../../../sets/f01/Paintings";
import { INK, inked } from "../../../../sketch/kit";
import { clamp01, cut, EASE, freeze, headTilt, lerp, noise, punchIn, punchlineHold, push, ramp, shake, tremble, whip, wobble } from "../../../../rigs/moves";
import { ARMS, X, xp, type CastMember } from "../../cast/Person";
import { DETECTIVE, MORGAN, PERUGGIA, SPY, SureAt } from "../../cast/cast";
import { Newspaper, SoupBowl, Spoon } from "../../props";
import { Chair, FgTable } from "../../sb/helpers";
import { lineOff, lineOn, rowFrom, useFilmFrame, useFilmOffset } from "../../anim/clock";
import { Shot, type SfxCue } from "../../anim/Shot";
import { Performer, Burst, ClothedLisa, ek, NEV, Pop, Show, st, sureMouth, tk, wd, WithF } from "./kit";

const R31 = rowFrom("31");
const R32 = rowFrom("32");
const R33 = rowFrom("33");
const R34 = rowFrom("34");
const N = "r031_narrator";
const THEO = wd(N, "theories");
const YACHT = wd(N, "American") - 3;
const MORG = wd(N, "Morgan") - 8;
const DENY = wd(N, "deny");
const GERM = wd(N, "German") - 3;
const PLOT = wd(N, "plot");
const MAP = wd(N, "She") - 4;
const PINS = [wd(N, "Brazil") - 1, wd(N, "Russia") - 1, wd(N, "Japan") - 1];
const BACK = PINS[2] + 24;

const MILLIONAIRE: CastMember = {
  look: { skin: "#F0BFA0", skinShade: "#D8A585", hair: "short", hairColor: "#D9B36A", top: "#F4F1EA", bottom: "#E8E0CC", shoes: "#F4F1EA" },
  outfit: "suit", tie: "#B3402E", shirt: "#F4F1EA", hat: "boater", stache: "bushy", stacheColor: "#D9B36A", belly: 0.6,
};

/** A rumour cloud with a clipped little scene inside; children drawn in a w x h box centred on 0,0. */
const Rumour: React.FC<{ id: string; w: number; h: number; tail: [number, number]; fill?: string; children: React.ReactNode }> = ({ id, w, h, tail, fill = "#FFFFFF", children }) => (
  <g>
    {[0.5, 0.72, 0.9].map((t, i) => <circle key={i} cx={tail[0] * (1.06 - t * 0.2) * 0.9} cy={tail[1] * (0.62 + i * 0.16)} r={26 - i * 7} {...inked("#FFFFFF", 5)} />)}
    <clipPath id={`a2r${id}`}><ellipse rx={w / 2} ry={h / 2} /></clipPath>
    <ellipse rx={w / 2} ry={h / 2} fill={fill} />
    <g clipPath={`url(#a2r${id})`}>{children}</g>
    <ellipse rx={w / 2} ry={h / 2} {...st(7)} />
  </g>
);

const HEADS = [R31, THEO, YACHT, MORG, GERM, MAP];
const CafeRumours: React.FC = () => {
  const f = useFilmFrame();
  const big = 1180;
  // each new bubble shoves the previous one aside (smaller, up and out)
  const slot = (at: number, shovedAt: number, i: number) => {
    const k = ramp(f, shovedAt - 1, shovedAt + 7, "pop");
    return { x: lerp(big, [1640, 1690][i] ?? 1640, k), y: lerp(400, [220, 640][i] ?? 220, k), s: lerp(1, 0.42, k) };
  };
  const A1 = slot(YACHT, MORG, 0);
  const A2 = slot(MORG, GERM, 1);
  const bob = 7 * Math.sin(f * 0.14);
  const shakeM = f > DENY - 10 && f < DENY + 26 ? Math.sin((f - DENY + 10) * 0.95) : 0;
  const mono = 0.9 + 0.5 * ramp(f, PLOT - 4, PLOT + 4, "pop");
  return (
    <Shot
      from={R31}
      to={MAP}
      set={<Cam cx={960} cy={500} zoom={1.15}><ParisStreet v="cafe" /></Cam>}
      cam={[cut(R31, [560, 520, 1.5]), push(R31 + 1, THEO - R31, [560, 510, 1.62]), push(YACHT - 8, 14, [960, 530, 1.02], "smooth"), push(YACHT + 8, 130, [980, 530, 1.06])]}
      camFx={[shake(YACHT + 2, 6, 6), shake(MORG + 2, 8, 6), shake(GERM + 2, 10, 7)]}
    >
      <Performer
        c={DETECTIVE} x={330} y={1290} s={1.45} f={1} stance="sit" seed="reader" noHat
        e={[
          ek(NEV, xp(X.focused, { look: [0.8, 0.4], lid: 0.3 })),
          tk(THEO - 4, xp(X.wonder, { look: [0.7, 0.3], sparkle: 0 })),
          tk(YACHT + 3, xp(X.wonder, { look: [1, -0.4], sparkle: 0.8 })),
          tk(MORG + 3, xp(X.confused, { look: [1, -0.4] })),
          tk(GERM + 3, xp(X.panic, { look: [1, -0.4], tremble: false })),
        ]}
        arms={[
          { at: NEV, a: { frontElbow: [120, -300], frontHand: [150, -350], backElbow: [80, -300], backHand: [170, -340] } },
          { at: THEO - 3, a: { frontElbow: [140, -300], frontHand: [190, -330], backElbow: [80, -300], backHand: [180, -320] }, dur: 8 },
        ]}
        frontProp={<Newspaper a={-4} headline="LE MATIN" w={260} />}
        moves={[headTilt({ at: YACHT, deg: -8, len: 30 }), headTilt({ at: MORG, deg: 8, len: 40 }), headTilt({ at: GERM, deg: -10, len: 30 })]}
      />
      <rect x={60} y={900} width={640} height={36} rx={8} {...inked("#E9E2D2", 5)} /><path d="M 380 936 L 380 1200" {...st(18)} />
      {/* 1: an American millionaire (her face on his sail) */}
      <Pop at={YACHT} x={A1.x} y={A1.y} s={A1.s}>
        <Rumour id="y" w={860} h={620} tail={[-420, 330]} fill="#CFE6EE">
          <rect x={-500} y={110} width={1000} height={300} fill="#7FA6C0" />
          <g transform={`translate(0 ${bob}) rotate(${bob * 0.4})`}>
            <path d="M 60 -280 L 60 120" {...st(14)} />
            <path d="M 76 -280 L 76 90 L 350 90 Z" {...inked("#F4F1EA", 6)} />
            <clipPath id="a2sail"><path d="M 76 -280 L 76 90 L 350 90 Z" /></clipPath>
            <g clipPath="url(#a2sail)"><MonaLisa cx={165} cy={90} w={300} frame="none" look={[-0.8, 0.1]} /></g>
            <path d="M 76 -280 L 76 90 L 350 90 Z" {...st(6)} />
            <Performer c={MILLIONAIRE} x={-150} y={360} s={0.98} f={1} seed="mill" e={xp(X.laugh, { lid: 0.2, look: [0.8, 0], mouth: "grin" })}
              arms={{ frontElbow: [130, -360], frontHand: [160, -470 + 34 * Math.sin(f * 0.4)], backElbow: [-100, -300], backHand: [-74, -236] }} />
            <path d="M -380 110 L 400 110 L 320 260 L -310 260 Z" {...inked("#F4F1EA", 6)} />
            <text x={-20} y={215} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={84} fill="#2F6B4F">$ $ $</text>
          </g>
          <path d="M -460 250 q 50 -34 100 0 t 100 0 t 100 0 t 100 0 t 100 0 t 100 0 t 100 0 t 100 0 t 100 0" {...st(9, "#F4F1EA")} />
        </Rumour>
      </Pop>
      {/* 2: J.P. Morgan has to deny it */}
      <Pop at={MORG} x={A2.x} y={A2.y} s={A2.s}>
        <Rumour id="m" w={860} h={620} tail={[-420, 330]} fill="#E9DDC2">
          <Performer c={MORGAN} x={-10 + 26 * shakeM} y={510} s={1.18} f={1} seed="morg" idle={0.4}
            e={[ek(NEV, xp(X.stern, { look: [0, 0.1] })), tk(DENY - 10, xp(X.stern, { look: [0, 0], lid: 0.9, mouth: "grimace" })), ek(DENY + 26, xp(X.offended, { look: [0.4, 0] }))]}
            arms={[{ at: NEV, a: ARMS.down }, { at: DENY - 10, a: { frontElbow: [150, -320], frontHand: [210, -400], backElbow: [-130, -320], backHand: [-190, -400] }, dur: 6, ease: "pop" }]}
            hatLift={26 * Math.abs(shakeM)} rot={5 * shakeM} />
          {/* reporters' pencils and pads */}
          {[[-330, 200, 30], [330, 180, -30], [-270, 30, 50], [290, 20, -56]].map(([x, y, r], i) => {
            const inn = ramp(f, MORG + 4 + i * 4, MORG + 10 + i * 4, "pop");
            return <g key={i} transform={`translate(${x + (x < 0 ? -200 : 200) * (1 - inn)} ${y + 5 * Math.sin(f * 0.7 + i * 2)}) rotate(${r})`}><rect x={-22} y={0} width={44} height={180} {...inked("#E2B94B", 5)} /><path d="M -22 0 L 0 -52 L 22 0 Z" {...inked("#F3DDB4", 5)} /><path d="M -7 -36 L 0 -52 L 7 -36 Z" fill={INK} /></g>;
          })}
        </Rumour>
      </Pop>
      {/* 3: a German plot */}
      <Pop at={GERM} x={big} y={400}>
        <Rumour id="s" w={900} h={650} tail={[-420, 330]} fill="#3E4A3C">
          <path d="M -500 -400 L -100 -400 L 160 400 L -240 400 Z" fill="#F2E8C8" opacity={0.2} />
          <Performer c={SPY} x={-30} y={560} s={1.25} f={1} seed="spy"
            e={[ek(NEV, xp(X.smug, { look: [0.8, 0] })), tk(PLOT - 2, xp(X.smug, { look: [0, 0], lid: 0.3, mouth: "grin" }))]}
            arms={[{ at: NEV, a: ARMS.down }, { at: PLOT - 6, a: { frontElbow: [130, -300], frontHand: [100, -400], backElbow: [-46, -282], backHand: [-56, -198] }, dur: 6 }]}
            headOverlay={<g transform={`translate(62 -8) scale(${mono})`}><circle r={44} fill="#EAF3F2" /><circle r={30} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><circle cx={8 * Math.sin(f * 0.3)} r={14} fill={INK} /><circle r={44} {...st(9, "#C9A04A")} /><path d="M 0 44 Q 20 90 -10 130" {...st(4, "#C9A04A")} /></g>} />
        </Rumour>
      </Pop>
      <Burst at={YACHT + 2} x={big} y={400} r={380} n={12} />
      <Burst at={MORG + 2} x={big} y={400} r={380} n={12} />
      <Burst at={GERM + 2} x={big} y={400} r={400} n={12} />
    </Shot>
  );
};

// the map: she is everywhere, in disguise
const PIN_AT: { x: number; y: number; label: string }[] = [{ x: 560, y: 690, label: "BRAZIL" }, { x: 1290, y: 330, label: "RUSSIA" }, { x: 1590, y: 400, label: "JAPAN" }];
const Disguise: React.FC<{ i: number }> = ({ i }) => (i === 0 ? (
  <g>
    {/* big sunglasses and a fruit hat */}
    <path d="M -62 -20 L -8 -20 Q -6 14 -36 16 Q -62 14 -62 -20 Z M 8 -20 L 62 -20 Q 62 14 36 16 Q 6 14 8 -20 Z M -8 -12 L 8 -12" {...inked("#1B1B1E", 4)} />
    <path d="M -74 -74 Q 0 -130 74 -74 Q 40 -60 0 -60 Q -40 -60 -74 -74 Z" {...inked("#E2B94B", 4)} />
    <circle cx={-34} cy={-104} r={18} {...inked("#E58A3A", 4)} /><circle cx={2} cy={-116} r={20} {...inked("#C8323B", 4)} /><path d="M 24 -104 q 30 -40 50 -10 q -24 4 -36 20 Z" {...inked("#E8C14A", 4)} />
  </g>
) : i === 1 ? (
  <g>
    <path d="M -86 -34 Q -92 -134 0 -138 Q 92 -134 86 -34 Q 60 -56 0 -58 Q -60 -56 -86 -34 Z" {...inked("#6E4A30", 5)} />
    <path d="M -96 -50 Q 0 -96 96 -50 L 92 -14 Q 0 -60 -92 -14 Z" {...inked("#8E6A48", 5)} />
    <path d="M -92 -18 q -18 60 6 92 q 22 -30 10 -90 Z M 92 -18 q 18 60 -6 92 q -22 -30 -10 -90 Z" {...inked("#8E6A48", 5)} />
  </g>
) : (
  <g>
    <path d="M 96 120 L 46 -110" {...st(9, "#8E6A48")} />
    <path d="M -130 -70 Q 30 -230 210 -96 Q 120 -110 40 -92 Q -40 -92 -130 -70 Z" {...inked("#C8323B", 5)} />
    <path d="M 46 -160 L -50 -92 M 46 -160 L 46 -94 M 46 -160 L 130 -104" {...st(4, "#8A2A2A")} />
  </g>
));
const MapShot: React.FC = () => {
  const f = useFilmFrame();
  return (
    <Shot
      from={MAP}
      to={BACK}
      set={<rect x={-200} y={-200} width={2400} height={1500} fill="#B7A37C" />}
      cam={[
        cut(MAP, [960, 500, 1.0]),
        push(MAP + 2, PINS[0] - MAP - 8, [900, 500, 1.04]),
        push(PINS[0] - 8, 10, [620, 580, 1.4], "smooth"),
        push(PINS[1] - 9, 11, [1180, 386, 1.4], "smooth"),
        push(PINS[2] - 9, 11, [1234, 400, 1.4], "smooth"),
        push(PINS[2] + 6, 16, [1030, 470, 1.1], "smooth"),
      ]}
      camFx={[shake(PINS[0], 8, 6), shake(PINS[1], 10, 6), shake(PINS[2], 14, 7)]}
    >
      <WorldMap pins={[]} />
      {PIN_AT.map((p, i) => (
        <g key={i}>
          <Pop at={PINS[i]} x={p.x} y={p.y} dur={9}>
            <path d="M 0 0 L 0 -70" {...st(12)} /><path d="M 0 0 L 0 -70" {...st(6, "#C8323B")} />
            <g transform={`translate(0 -170) rotate(${5 * wobble(f, PINS[i] + 4, 24, 2)})`}>
              <clipPath id={`a2pin${i}`}><circle r={112} /></clipPath>
              <circle r={112} fill="#8E9D84" />
              <g clipPath={`url(#a2pin${i})`}><MonaLisa cx={0} cy={170} w={400} frame="none" look={[Math.sin(f * 0.22 + i) > 0 ? 0.8 : -0.8, 0]} lids={0.3} /></g>
              <circle r={112} {...st(13, "#C8323B")} /><circle r={120} {...st(4)} />
              <Disguise i={i} />
            </g>
            <rect x={-104} y={10} width={208} height={54} rx={10} {...inked("#F3EAD3", 4)} />
            <text x={0} y={49} textAnchor="middle" fontFamily={newsFont} fontWeight={700} fontSize={36} fill="#2A211B">{p.label}</text>
          </Pop>
          <Burst at={PINS[i] + 2} x={p.x} y={p.y - 170} r={150} n={10} />
        </g>
      ))}
    </Shot>
  );
};
/** The reader, dizzy: every rumour still circling his head. */
const Dizzy: React.FC = () => {
  const f = useFilmFrame();
  return (
    <Shot
      from={BACK}
      to={R32}
      set={<Cam cx={960} cy={500} zoom={1.15}><ParisStreet v="cafe" /></Cam>}
      cam={[cut(BACK, [700, 560, 1.4]), push(BACK + 1, R32 - BACK, [700, 540, 1.5])]}
    >
      <Performer c={DETECTIVE} x={640} y={1290} s={1.5} f={1} stance="sit" seed="reader2" noHat blinks={false}
        e={xp(X.confused, { look: [Math.cos(f * 0.4), Math.sin(f * 0.4)], mouth: "wavy", eyeScale: 1.2, pupilScale: 0.5, lid: 0 })}
        arms={{ frontElbow: [140, -300], frontHand: [190, -330], backElbow: [80, -300], backHand: [180, -320] }} frontProp={<Newspaper a={10} headline="LE MATIN" w={260} />}
        moves={[tremble({ at: BACK, len: 40 })]} rot={3 * Math.sin(f * 0.4)} />
      {[0, 1, 2, 3].map((i) => {
        const a = f * 0.16 + (i * Math.PI) / 2;
        return <g key={i} transform={`translate(${660 + 330 * Math.cos(a)} ${190 + 46 * Math.sin(a)}) scale(${0.85 + 0.25 * Math.sin(a)})`}><circle r={44} {...inked("#FFFFFF", 5)} /><text y={22} textAnchor="middle" fontFamily={periodFont} fontWeight={900} fontSize={62} fill="#9A2E2A">?</text></g>;
      })}
    </Shot>
  );
};

// ---------- row 32: Mr. Sure ----------
const S = "r032_sure";
const MASTER = wd(S, "criminal") - 2;
const MONOCLE = wd(S, "Monocle") - 2;
const YACHT2 = wd(S, "Yacht") - 2;
const GAL = wd(S, "Secret") - 2;
const SOFF = lineOff(S);

const SureRig: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => {
  const off = useFilmOffset();
  const f = useFilmFrame();
  const r = (g: number) => g - R32; // frames inside the Sequence below
  const m = sureMouth(S, f);
  const talking = f >= lineOn(S) - 2 && f < SOFF + 2;
  return (
    <Sequence from={R32 - off} durationInFrames={R33 - R32 + 2} layout="none">
      <SureAt
        x={x} y={y} s={s} boater facing={1}
        poseKeys={[
          { at: -60, value: "tieAdjust" },
          { at: r(lineOn(S)) - 3, value: "catchphrase" },
          { at: r(MONOCLE) - 3, value: "count" },
          { at: r(YACHT2) - 2, value: "present" },
          { at: r(GAL) - 3, value: "armsWide" },
          { at: r(SOFF) + 3, value: "armsFolded" },
        ]}
        mouth={talking ? m : f >= SOFF ? "C" : "X"}
        brows={f < lineOn(S) - 3 ? "raised" : f < SOFF ? "sure" : "smug"}
        eyes={f < lineOn(S) - 3 ? "closed" : f > SOFF + 2 ? "half" : "open"}
        lookAt={{ x: f > MASTER && f < SOFF ? 0.7 : 0, y: -0.2 }}
        hits={[r(MASTER), r(MONOCLE), r(YACHT2), r(GAL)]}
        curlProud={ramp(f, MASTER, MASTER + 8, "pop")}
        glint={ramp(f, SOFF + 2, SOFF + 8)}
      />
    </Sequence>
  );
};
/** His imagination, built up word by word. */
const Imagination: React.FC = () => {
  const f = useFilmFrame();
  const tw = 0.5 + 0.5 * Math.sin(f * 0.5);
  const bob = 6 * Math.sin(f * 0.15);
  return (
    <Pop at={MASTER} x={520} y={370}>
      {[[330, 330, 22], [390, 370, 15], [430, 394, 10]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} {...inked("#FFFFFF", 5)} />)}
      <clipPath id="a2im"><ellipse rx={440} ry={320} /></clipPath>
      <ellipse rx={440} ry={320} fill="#2E3450" />
      <g clipPath="url(#a2im)">
        {/* secret gallery: arches of stolen frames */}
        <g opacity={ramp(f, GAL, GAL + 5)}>
          <rect x={-450} y={-330} width={900} height={660} fill="#5A2A38" />
          {[[-300, -120], [300, -120], [-300, 110], [300, 110]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${EASE.pop(clamp01((f - GAL - i * 3) / 6))})`}>
              <MonaLisa cx={0} cy={0} w={130} frame="gilt" look={[x < 0 ? 0.9 : -0.9, 0]} />
            </g>
          ))}
        </g>
        {/* yacht deck under him */}
        {f >= YACHT2 && f < GAL ? (
          <g transform={`translate(0 ${bob})`}>
            <rect x={-450} y={150} width={900} height={300} fill="#3E5A80" />
            <path d="M -380 130 L 380 130 L 300 270 L -300 270 Z" {...inked("#F4F1EA", 6)} />
            <path d="M -300 40 L -300 130 M -180 40 L -180 130 M 180 40 L 180 130 M 300 40 L 300 130 M -320 44 L 320 44" {...st(8, "#E9E2D2")} />
          </g>
        ) : null}
        {/* the mastermind: a shadow, a cape, one smile */}
        <g transform={`translate(0 ${f >= YACHT2 && f < GAL ? bob - 30 : 0})`}>
          <path d="M -190 340 Q -210 60 -90 10 L 90 10 Q 210 60 190 340 Z" fill="#14151F" stroke="#8E95B8" strokeWidth={5} />
          <path d="M -120 20 Q -170 -60 -80 -30 L 0 40 L 80 -30 Q 170 -60 120 20 Z" fill="#8A2A3A" stroke="#14151F" strokeWidth={5} />
          <ellipse cx={0} cy={-90} rx={96} ry={104} fill="#1E2030" stroke="#8E95B8" strokeWidth={5} />
          <rect x={-74} y={-330} width={148} height={150} fill="#14151F" stroke="#8E95B8" strokeWidth={5} /><rect x={-130} y={-190} width={260} height={24} rx={10} fill="#14151F" stroke="#8E95B8" strokeWidth={5} />
          <path d="M -46 -108 L -14 -98 M 46 -108 L 14 -98" stroke="#F2E8C8" strokeWidth={10} strokeLinecap="round" />
          <path d="M -44 -42 Q 0 -10 44 -42" stroke="#F2E8C8" strokeWidth={8} fill="none" strokeLinecap="round" />
          {f >= MONOCLE ? (
            <g transform={`translate(36 -98) scale(${EASE.pop(clamp01((f - MONOCLE) / 6))})`}>
              <circle r={36} fill="#EAF3F2" opacity={0.85} /><circle r={36} {...st(9, "#E2B94B")} /><path d="M 10 36 Q 26 90 6 130" {...st(4, "#E2B94B")} />
              <path d="M 22 -54 l 6 -22 l 8 22 l 22 8 l -22 8 l -8 22 l -6 -22 l -22 -8 Z" fill="#FFFFFF" opacity={tw} />
            </g>
          ) : null}
        </g>
      </g>
      <ellipse rx={440} ry={320} {...st(8)} />
    </Pop>
  );
};
const SureShot: React.FC = () => {
  const f = useFilmFrame();
  const rise = ramp(f, R32, R32 + 8, "pop");
  return (
    <Shot
      from={R32}
      to={R33}
      set={<Cam cx={1060} cy={500} zoom={1.2}><ParisStreet v="cafe" /></Cam>}
      cam={[cut(R32, [1180, 540, 1.16]), push(R32 + 1, lineOn(S) + 18 - R32, [1180, 540, 1.2]), push(MASTER - 6, 14, [960, 540, 1], "smooth"), push(SOFF - 10, 24, [1060, 520, 1.14], "smooth")]}
      camFx={[punchIn(SOFF + 4, 1.12, [1200, 480])]}
      fg={<g><rect x={880} y={1000} width={800} height={40} rx={10} {...inked("#E9E2D2", 5)} /><path d="M 1280 1040 L 1280 1200" {...st(20)} /></g>}
    >
      <Imagination />
      <g transform={`translate(0 ${lerp(700, 0, rise)})`}><SureRig x={1230} y={1330} s={1.24} /></g>
    </Shot>
  );
};

// ---------- row 33: one room ----------
const ROOM_W = wd("r033_narrator", "room");
const LIFT = ROOM_W + 14;
const EYES = LIFT + 12;
const OneRoom: React.FC = () => {
  const f = useFilmFrame();
  const cycle = (f - R33) / 34; // spoon: bowl -> mouth
  const up = f < R33 + 52 ? 0.5 - 0.5 * Math.cos(clamp01(cycle % 1.5 < 1 ? cycle % 1.5 : 1) * Math.PI * 2) : ramp(f, R33 + 52, R33 + 58) * 0.7;
  const draught = ramp(f, LIFT, LIFT + 10, "pop");
  const flut = draught * (0.5 + 0.5 * Math.sin(f * 0.5));
  return (
    <Shot
      from={R33}
      to={R34}
      set={<Cam cx={1100} cy={520} zoom={1.3}><PeruggiaRoom light="day" table={false} /></Cam>}
      cam={[cut(R33, [960, 540, 1]), push(R33 + 1, LIFT - R33, [980, 530, 1.08]), push(LIFT + 2, 12, [930, 540, 1.22], "smooth"), push(EYES + 6, R34 - EYES - 6, [940, 540, 1.28])]}
      fg={
        <g>
          <FgTable x={600} y={720} w={1280} h={400} />
          <SoupBowl x={800} y={736} s={1} />
          <ClothedLisa cx={1300} cy={640} w={500} fore={0.52} reveal={0.42 * draught + 0.02 * flut} flap={flut} look={[lerp(-1, 0, ramp(f, EYES + 4, EYES + 12)), 0.15]} lids={0.3} />
          {f > LIFT - 10 && f < LIFT + 34 ? [0, 1, 2].map((i) => { const t = clamp01((f - LIFT + 10 - i * 4) / 26); return <path key={i} d={`M ${lerp(900, 1560, t)} ${470 + i * 50} q 60 -20 120 0 t 120 0`} {...st(6, "#F4F1EA")} opacity={Math.sin(t * Math.PI) * 0.9} />; }) : null}
        </g>
      }
      overlay={
        <g opacity={ramp(f, R33 + 10, R33 + 18)}>
          <rect x={1060} y={44} width={790} height={70} rx={10} fill="#F3EAD3" stroke="#3A2E26" strokeWidth={4} />
          <SignText x={1455} y={90} size={34} color="#3A2E26" font={periodFont} spacing={1}>the story goes she lay on his kitchen table</SignText>
        </g>
      }
    >
      <Chair x={420} y={790} s={1.1} />
      <Performer
        c={PERUGGIA} x={480} y={1080} s={1.62} f={1} stance="sit" seed="soup"
        e={[
          ek(NEV, xp(X.neutral, { lid: 0.4, look: [0.6, 0.6], mouth: "o" })),
          tk(EYES - 2, xp(X.sidelong, { look: [1, 0.1], sweat: false, mouth: "flat" })),
          ek(EYES + 10, xp(X.casual, { look: [0.1, 0], mouth: "flat", sweat: true })),
        ]}
        arms={{ frontElbow: [150, lerp(-300, -330, up)], frontHand: [lerp(200, 132, up), lerp(-310, -420, up)], backElbow: [80, -300], backHand: [190, -330] }}
        frontProp={<Spoon a={lerp(150, 196, up)} soup={up > 0.2} />}
        moves={[punchlineHold({ at: EYES + 12, len: 34 })]}
      />
    </Shot>
  );
};

export const Rows31_33: React.FC = () => (
  <>
    <CafeRumours /><MapShot /><Dizzy /><SureShot /><OneRoom />
  </>
);

export const SFX31: SfxCue[] = [
  { at: THEO - 4, file: "episodes/003/sfx/paper_flap.wav", gain: 0.35 },
  { at: YACHT + 1, file: "sfx/pop.wav", gain: 0.5 },
  { at: MORG + 1, file: "sfx/pop.wav", gain: 0.5 },
  { at: DENY - 8, file: "sfx/v2_flutter.wav", gain: 0.25 },
  { at: GERM + 1, file: "sfx/pop.wav", gain: 0.5 },
  { at: PLOT, file: "episodes/005/sfx/villain_dun.wav", gain: 0.25 },
  { at: MAP, file: "sfx/whoosh.wav", gain: 0.35 },
  { at: MASTER + 1, file: "sfx/pop.wav", gain: 0.4 },
  { at: MONOCLE + 1, file: "sfx/v2_plink.wav", gain: 0.35 },
  { at: YACHT2 + 1, file: "sfx/pop.wav", gain: 0.4 },
  { at: GAL + 1, file: "episodes/003/sfx/sparkle.wav", gain: 0.3 },
  { at: LIFT, file: "sfx/v2_wind.wav", gain: 0.22, len: 40 },
  { at: EYES + 8, file: "sfx/v2_plink.wav", gain: 0.45 },
];
void HEADS; void noise; void freeze; void whip; void Show; void WithF;
