# Stages 5 and 7: storyboard, sets and animation

## Plan the sets first (sets.md)
- List every location in the script and how many shots use it. Merge locations that can be one set with re-dressing (CLAUDE.md wants the creator's time protected: aim for ≤ 6 main sets per film).
- Build sets per era at 1920x1080 and keep them reusable (`remotion/src/sets/<era>/`): style board C (house-style characters, detailed but softer sitcom backgrounds; characters stay the focus).
- Stock character types (inspector, guard, journalist, crowd, banker, judge) are built once in `remotion/src/rigs/stock/` with costume swaps per era.
- Faces stay big (memory `faces-main-focus`): no wide shot where faces are small for more than a beat; wides are for gags and geography only.

## Storyboard (gate: creator approves)
- One still per scene, rendered from real rigs on rough sets, 1920x1080, with the line and the gag noted under it. Use the scene-composer skill's still workflow. Contact sheet for the creator plus the 10 key frames full size.
- Check each still for: is it funny on its own, can you read the face, is it clear where we are.

## Animation (stage 7)
- Code lives in `remotion/src/films/FNN/`, one file per act (`Act1.tsx` ...), shared timing from the script table (frames from the voice files, never guessed).
- Build acts as separate subagent tasks in parallel once the rough cut is approved; each act is reviewed as a render before the next pass.
- Expression and timing are the product: anticipation before every big take, a held expression on every punchline (30-45 frames), squash and stretch on physical gags, lip sync for every speaking face (Rhubarb), blinks, brow anticipation.
- Build the reusable "funny moves" library as we go (freeze-of-realisation, collapse, double take, slow turn to camera, Proof knocks something off a desk) in `remotion/src/rigs/moves/`, and log each new one in docs/production-playbook.md section 12.
- Render budget: 9 min x 30 fps = 16,200 frames. Render per act on Slurm, concatenate; keep intermediate renders out of GPFS project quota where possible (renders/ is gitignored).
