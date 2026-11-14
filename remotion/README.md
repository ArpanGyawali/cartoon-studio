# Remotion project: the animation kit

Reels are 1080x1920 at 30 fps (default); long videos use the 1920x1080 preset (`LongTemplate`).
The channel name comes from `../brand/brand.json` via `src/theme.ts`, so never type it into a component.

On Spartan, run anything heavy through Slurm: `scripts/slurm.sh -- '<command>'`.
Use Node from `/data/gpfs/projects/punim0401/Arpan/tools/node-v22.23.5-linux-x64/bin`.

| Task | Command |
| --- | --- |
| Type-check and lint | `scripts/slurm.sh --cpus 2 --mem 6G -- 'npx tsc --noEmit && npx eslint src'` |
| Kit stills and MP4 into `../renders/kit/` | `scripts/slurm.sh --time 00:40:00 -- 'bash scripts/render-kit.sh all'` |
| One still | `scripts/slurm.sh -- 'npx remotion still KitPreview ../renders/kit/f.png --frame=110'` |
| Studio | `npx remotion studio --no-open --port 3000`, inside a Slurm job, then tunnel the port |
| Lip-sync a line | `../scripts/lipsync.sh line.wav line.json line.txt` |
| Paper grain texture | `node scripts/make-grain.mjs` (already generated) |

## Layout
- `src/theme.ts`: style.md tokens, fonts (Baloo 2, JetBrains Mono), safe area, brand.json
- `src/lib/`: `springs.ts` (motion.md presets and helpers), `lipsync.ts` (Rhubarb JSON to mouths), `geometry.ts`, `SafeZone.tsx`
- `src/rigs/`: `MrSure.tsx`, `Proof.tsx`, `RigFrame.tsx` (placement, paper rim, silhouette modes)
- `src/sets/NightOffice.tsx`: the office, with three parallax planes
- `src/props/`: office props, tally, shelf, `CaseFolder.tsx`
- `src/text/`: QuestionCard, CaptionPill, TikTokCaptions, Stamp, GuessRing, PaperGrain
- `src/camera/Camera.tsx`: punch-in, whip (motion blur only on those frames), drift, stamp shake
- `src/compositions/`: `KitPreview`, `Silhouette`, and the reel and long templates
- `src/episodes/`: one folder per episode (scene-composer)
