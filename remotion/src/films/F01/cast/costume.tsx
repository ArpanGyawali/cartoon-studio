// Film F01 period costume pieces, drawn in the kit's head space (head ellipse rx 118, ry 112 at 0,0;
// the face looks towards +x; mouth near (50, 56)). Passed through Person as the head overlay.
import React from "react";
import { INK, inked } from "../../../sketch/kit";

const st = (w: number, c = INK) => ({ fill: "none", stroke: c, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

export type HatKind = "topHat" | "bowler" | "boater" | "kepi" | "flatCap" | "beret" | "tocco" | "headscarf" | "ladyHat" | "workCap";

export const Hat: React.FC<{ kind: HatKind; color?: string }> = ({ kind, color }) => {
  switch (kind) {
    case "topHat": {
      const c = color ?? "#26252B";
      return (
        <g transform="rotate(-4)">
          <path d="M -86 -92 L -96 -330 Q 8 -350 112 -330 L 100 -92 Z" {...inked(c)} />
          <path d="M -90 -120 L 104 -120 L 102 -150 L -92 -150 Z" fill="#5B3A3A" stroke={INK} strokeWidth={4} />
          <path d="M -150 -88 Q 8 -120 164 -88 Q 170 -66 150 -70 Q 8 -96 -136 -70 Q -158 -66 -150 -88 Z" {...inked(c)} />
          <path d="M -70 -300 L -76 -170" {...st(6, "#5C5A66")} opacity={0.7} />
        </g>
      );
    }
    case "bowler": {
      const c = color ?? "#2B2A30";
      return (
        <g transform="rotate(-3)">
          <path d="M -98 -86 C -104 -250, 116 -250, 112 -86 Z" {...inked(c)} />
          <path d="M -98 -100 Q 8 -86 112 -100 L 112 -122 Q 8 -110 -98 -122 Z" fill="#141418" />
          <path d="M -140 -78 Q -150 -98 -118 -96 Q 8 -116 132 -96 Q 160 -98 154 -78 Q 8 -100 -140 -78 Z" {...inked(c)} />
          <path d="M -50 -200 Q -20 -224 20 -222" {...st(6, "#55545E")} />
        </g>
      );
    }
    case "boater": {
      const c = color ?? "#E9CF86";
      return (
        <g transform="rotate(-5)">
          <path d="M -172 -84 Q 8 -126 186 -84 Q 196 -62 168 -62 Q 8 -96 -156 -62 Q -184 -62 -172 -84 Z" {...inked(c)} />
          <path d="M -96 -96 L -96 -176 Q 8 -196 112 -176 L 112 -96 Q 8 -112 -96 -96 Z" {...inked(c)} />
          <ellipse cx={8} cy={-178} rx={104} ry={18} {...inked(c, 4)} />
          <path d="M -96 -118 Q 8 -134 112 -118 L 112 -146 Q 8 -160 -96 -146 Z" fill="#7B2D35" stroke={INK} strokeWidth={4} />
          {[-140, -100, -60, 40, 80, 120].map((x) => <path key={x} d={`M ${x} ${-82} l 6 -6`} {...st(2.5, "#B99A50")} />)}
        </g>
      );
    }
    case "kepi": {
      const c = color ?? "#2E3A55";
      return (
        <g transform="rotate(-6)">
          <path d="M -92 -84 L -82 -200 Q 10 -212 100 -196 L 108 -84 Z" {...inked(c)} />
          <path d="M -90 -84 L -86 -126 Q 10 -138 104 -124 L 108 -84 Q 10 -98 -90 -84 Z" fill="#B83A3A" stroke={INK} strokeWidth={4} />
          <path d="M 70 -92 Q 150 -96 186 -64 Q 140 -60 60 -76 Z" {...inked("#18181C")} />
          <circle cx={30} cy={-160} r={12} {...inked("#E2B94B", 3)} />
        </g>
      );
    }
    case "flatCap":
    case "workCap": {
      const c = color ?? (kind === "workCap" ? "#4F6F95" : "#6E6152");
      return (
        <g transform="rotate(-4)">
          <path d="M -112 -54 Q -120 -170 20 -166 Q 120 -160 136 -96 Q 160 -86 176 -70 Q 120 -58 60 -70 Q -40 -80 -112 -54 Z" {...inked(c)} />
          <path d="M 60 -72 Q 120 -66 176 -70" {...st(4)} />
          <circle cx={10} cy={-160} r={8} {...inked(c, 3)} />
        </g>
      );
    }
    case "beret": {
      const c = color ?? "#3B3550";
      return (
        <g transform="rotate(-14)">
          <path d="M -130 -70 Q -150 -150 10 -160 Q 150 -160 140 -90 Q 120 -68 0 -76 Q -90 -60 -130 -70 Z" {...inked(c)} />
          <path d="M 4 -160 l 4 -18" {...st(6)} />
        </g>
      );
    }
    case "tocco": {
      const c = color ?? "#1F1E24";
      return (
        <g transform="rotate(-3)">
          <path d="M -96 -82 L -100 -196 Q 8 -212 116 -196 L 112 -82 Q 8 -98 -96 -82 Z" {...inked(c)} />
          <path d="M -98 -110 Q 8 -126 114 -110" {...st(5, "#C9A54A")} />
        </g>
      );
    }
    case "headscarf": {
      const c = color ?? "#B46B5B";
      return (
        <g>
          <path d="M -124 30 Q -150 -140 10 -132 Q 150 -128 126 -30 Q 100 -86 10 -92 Q -90 -90 -124 30 Z" {...inked(c)} />
          <path d="M -120 20 l -40 40 l 30 6 Z" {...inked(c, 4)} />
          {[-60, 0, 60].map((x) => <circle key={x} cx={x} cy={-110} r={7} fill="#F2E4C8" />)}
        </g>
      );
    }
    case "ladyHat": {
      const c = color ?? "#5E6B8A";
      return (
        <g transform="rotate(-8)">
          <path d="M -190 -70 Q 8 -130 210 -74 Q 214 -52 180 -56 Q 8 -94 -170 -52 Q -200 -50 -190 -70 Z" {...inked(c)} />
          <path d="M -86 -86 Q -90 -170 10 -176 Q 110 -170 106 -90 Z" {...inked(c)} />
          <path d="M -86 -100 Q 10 -116 106 -104" {...st(14, "#E8C9C2")} />
          <path d="M 70 -150 Q 160 -250 230 -200 Q 170 -180 100 -120 Z" {...inked("#F4F1EA", 4)} />
          <circle cx={-40} cy={-110} r={16} {...inked("#D9707A", 3)} />
        </g>
      );
    }
  }
};

export type StacheKind = "waxed" | "walrus" | "neat" | "bushy" | "droop" | "sprung" | "pencil";

export const Stache: React.FC<{ kind: StacheKind; color: string; droop?: number }> = ({ kind, color, droop = 0 }) => {
  switch (kind) {
    case "waxed":
      return (
        <g transform="translate(52 38) scale(1.4)">
          {/* waxed handlebar: two slim wings, tips curled up into little loops */}
          <path d={`M -4 -2 Q -30 -14 -62 0 Q -82 ${-10 + droop * 30} -80 ${-30 + droop * 50} Q -74 ${-40 + droop * 50} -66 ${-32 + droop * 50} Q -72 ${-22 + droop * 40} -66 ${-14 + droop * 30} Q -40 6 -4 10 Z`} {...inked(color, 3.5)} />
          <path d="M 4 -2 Q 30 -14 62 0 Q 82 -10 80 -30 Q 74 -40 66 -32 Q 72 -22 66 -14 Q 40 6 4 10 Z" {...inked(color, 3.5)} />
          <path d="M -40 -4 Q -20 -10 -6 -2 M 40 -4 Q 20 -10 6 -2" {...st(3, "#FFFFFF")} opacity={0.45} />
        </g>
      );
    case "sprung":
      // the waxed tips sprung straight out (wine gag)
      return (
        <g transform="translate(52 38) scale(1.4)">
          <path d="M -4 -2 Q -40 -10 -96 -2 Q -100 6 -92 8 Q -40 8 -4 10 Z M 4 -2 Q 40 -10 96 -2 Q 100 6 92 8 Q 40 8 4 10 Z" {...inked(color, 3.5)} />
          <path d="M -104 -14 l -10 -6 M -106 10 l -12 4 M 104 -14 l 10 -6 M 106 10 l 12 4" {...st(3)} />
        </g>
      );
    case "walrus":
      return <path transform="translate(52 44)" d="M -66 22 Q -70 -18 -20 -16 Q 0 -20 20 -16 Q 70 -18 66 22 Q 50 10 34 20 Q 18 6 0 18 Q -18 6 -34 20 Q -50 10 -66 22 Z" {...inked(color, 4)} />;
    case "neat":
      return <path transform="translate(52 40)" d="M -42 6 Q -30 -8 0 -4 Q 30 -8 42 6 Q 20 2 0 6 Q -20 2 -42 6 Z" {...inked(color, 3.5)} />;
    case "bushy":
      return <path transform="translate(52 42)" d="M -56 14 Q -62 -16 -18 -14 Q 0 -20 18 -14 Q 62 -16 56 14 Q 30 4 0 12 Q -30 4 -56 14 Z" {...inked(color, 4)} />;
    case "pencil":
      // Geri: a thin pencil line, the opposite of Peruggia's handlebar
      return <path transform="translate(52 36)" d="M -34 4 Q -16 -4 0 -1 Q 16 -4 34 4 Q 16 2 0 4 Q -16 2 -34 4 Z" {...inked(color, 3)} />;
    case "droop":
      return <path transform="translate(52 42)" d="M -10 -10 Q -50 -12 -50 30 Q -40 10 -6 8 Z M 10 -10 Q 50 -12 50 30 Q 40 10 6 8 Z" {...inked(color, 3.5)} />;
  }
};

export type BeardKind = "goatee" | "full" | "pointed" | "mutton";

export const Beard: React.FC<{ kind: BeardKind; color: string }> = ({ kind, color }) => {
  switch (kind) {
    case "goatee":
      return <path d="M 26 78 Q 50 70 76 78 Q 74 120 50 150 Q 30 118 26 78 Z" {...inked(color, 4)} />;
    case "pointed":
      return <path d="M -40 40 Q -30 100 20 100 Q 60 104 100 66 Q 96 130 52 176 Q 0 140 -40 40 Z" {...inked(color, 4)} />;
    case "full":
      return <path d="M -92 10 Q -96 120 0 140 Q 70 150 112 70 Q 114 40 106 20 Q 96 70 60 84 Q 50 92 40 84 Q 0 86 -40 60 Q -70 40 -92 10 Z" {...inked(color, 4)} />;
    case "mutton":
      return (
        <g>
          <path d="M -96 0 Q -104 80 -50 100 Q -40 70 -60 20 Z" {...inked(color, 4)} />
          <path d="M 108 10 Q 112 70 86 92 Q 80 60 92 20 Z" {...inked(color, 4)} />
        </g>
      );
  }
};

export type FringeKind = "forelock" | "parted" | "wild" | "slick" | "lock";

export const Fringe: React.FC<{ kind: FringeKind; color: string }> = ({ kind, color }) => {
  switch (kind) {
    case "forelock":
      // Picasso's dark forelock falling across the forehead
      return <path d="M -60 -96 Q 20 -120 90 -86 Q 70 -70 40 -64 Q 60 -40 20 -40 Q 30 -60 0 -62 Q -20 -60 -40 -70 Z" {...inked(color, 4)} />;
    case "parted":
      return <path d="M -100 -40 Q -90 -116 0 -112 Q 100 -110 110 -40 Q 70 -90 20 -86 L 10 -104 Q -10 -86 -60 -80 Q -90 -70 -100 -40 Z" {...inked(color, 4)} />;
    case "slick":
      // slicked back with pomade: a tight cap with comb lines and a shine
      return (
        <g>
          <path d="M -108 -20 Q -106 -118 4 -118 Q 108 -116 114 -30 Q 96 -84 30 -92 Q -40 -96 -86 -60 Q -102 -42 -108 -20 Z" {...inked(color, 4)} />
          <path d="M -70 -84 Q 0 -110 80 -86 M -80 -64 Q 0 -96 92 -68" {...st(3, "#FFFFFF")} opacity={0.35} />
        </g>
      );
    case "lock":
      // Picasso, 1911: a heavy dark lock swept down across the forehead to the brow
      return <path d="M -80 -100 Q 10 -130 100 -92 Q 108 -70 96 -54 Q 70 -78 40 -80 Q 70 -50 66 -18 Q 40 -50 6 -64 Q 14 -40 0 -26 Q -10 -60 -40 -72 Q -70 -76 -80 -100 Z" {...inked(color, 4)} />;
    case "wild":
      return <path d="M -120 0 Q -140 -60 -110 -90 Q -120 -140 -60 -130 Q -40 -170 10 -140 Q 60 -170 90 -120 Q 140 -120 120 -60 Q 100 -100 40 -100 Q -40 -110 -100 -60 Z" {...inked(color, 4)} />;
  }
};
