# Style tokens (starting point; adjust once, then stay consistent)

This channel must not look like the other two channels (both navy).

| Token | Value | Use |
| --- | --- | --- |
| night | #0E3B43 | office background |
| lamp | #FFC857 | highlights, the question card, lamp pool behind characters |
| paper | #F7F3E9 | case files, caption pills, character rim |
| stamp | #E4572E | stamps, emphasis, wrong-answer flash |
| ink | #1B1B1E | text, outlines |
| sure-skin | #E8A87C | Mr. Sure's skin (distinct from lamp yellow) |
| sure-trousers | #7A5236 | Mr. Sure's trousers (4.4:1 against the lamp pool) |
| proof-fur | #23262B | Proof's fur; needs lamp pool or rim |

## Contrast (measured, WCAG ratios)
- ink on night = **1.41:1**: an ink outline vanishes on the bare wall. Characters must never stand on bare night: put them in front of a lamp-pool ellipse or paper-coloured window, or give them a 3-4 px paper (or lamp) rim outside the ink line.
- paper on night 10.98:1, lamp on night 7.91:1, ink on paper 15.51:1: fine for any text.
- stamp on paper = **3.32:1**: below 4.5:1, so stamp red only on large, heavy text with an ink stroke (stamps, CASE #), never small type.

## Look
- Type: one bold rounded sans for captions and questions (e.g. Baloo 2 or Nunito ExtraBold), one mono for stamps and case numbers.
- Outlines: 4 px ink on characters and props, plus the rim rule above. Flat fills, no gradients.
- Texture: one pre-rendered 1080x1920 paper-grain PNG at 2-3% opacity over everything, shifted 2 px every 2 frames. It reads hand-made and costs nothing.
- Shape language: Mr. Sure round and soft (harmless, likeable); Proof triangles (ears, tail tip: sharp, knowing).
- Motion: see motion.md.
- Captions: FULL spoken captions for every voice line (decided 2026-11-17). Pill with paper fill and ink text, centre-lower third inside the safe area. 2-4-word pages with the active word highlighted (Remotion `createTikTokStyleCaptions`), each pill popping in over 4-6 frames from 0.8 to 1.0 scale. No per-letter animation.
- Case number card: same typeface and colours always, but vary where it sits (folder tab, stamp, screen) so it reads as a brand mark, not a template frame.
- Safe area (1080x1920): keep text and faces out of the top 250 px, bottom 450 px and right 120 px. Verify in each app.
