// Speech-bubble positions (screen 1920x1080, bubble centre) for Act 1's character lines.
export const BUBBLES: Record<string, { x: number; y: number; tail?: "left" | "right" | "down" | "up" | "none"; maxW?: number }> = {
  r010_coworker: { x: 620, y: 250, tail: "right", maxW: 520 },
  r011_peruggia: { x: 470, y: 190, tail: "down", maxW: 560 },
  r014_official: { x: 1450, y: 240, tail: "left", maxW: 620 },
  r016_chief: { x: 1000, y: 190, tail: "right", maxW: 520 },
  r023_chief: { x: 600, y: 160, tail: "right", maxW: 560 },
  r025_beroud: { x: 560, y: 220, tail: "right", maxW: 460 },
  r025_guard: { x: 560, y: 260, tail: "right", maxW: 460 },
  r026_guard: { x: 620, y: 240, tail: "right", maxW: 520 },
  r026b_curator: { x: 1420, y: 230, tail: "left", maxW: 560 },
};
