# Cartoon channel: house rules for Claude Code

A 2D cartoon channel for Reels, Shorts and TikTok, plus YouTube long videos. English, global audience with a US/UK lean. The creator lives in Kathmandu and has a full-time job, so every step must stay simple.

Channel name: "Ask Mr. Sure", handle @AskMrSure, tagline "He's sure. He's just not right." Do not hard-code the name in assets; read it from `brand/brand.json`.

## The promise
One odd question. One wrong guess. One funny true answer.

## The cast (see brand/characters.md)
- **The clerk**: over-confident night clerk, always guesses wrong. He is the viewer's own first guess, said out loud.
- **The cat**: silent, always right, never impressed. Owns the last two seconds.
- **Guests**: flat cartoon caricatures of real public figures, objects and animals from the story.

## Content mix (per 20 reels)
7 history · 6 odd true stories · 4 real news · 3 riddles and tales. Never the same format twice in a row.

## Reel structure (default 30-50 s; quick reels 15-25 s)
1. 0-1 s: the question on screen over the strangest image. No logo, no intro.
2. Setup: two or three beats.
3. The clerk's wrong guess (the obvious answer).
4. Reveal: the true answer, delivered VISUALLY. The joke must land on mute.
5. Cat tag. Cut within two seconds. No outro, no "follow for more" speech.
Every reel carries a case number ("Case #014") and ends with a three-word tease of the next case.

## Facts (non-negotiable)
- Every factual claim needs two independent reputable sources, or one primary document, listed in the episode's `sources.md` with URL and date.
- Mark each claim confirmed / reported / alleged. Unproven claims carry an on-screen ALLEGED or REPORTED stamp. A stamp does not make a false or misleading claim safe: if it isn't solidly reported, leave it out.
- Popular versions of history are often exaggerated. Say "the story goes" when sources hedge.
- Anything unverified is `[VERIFY]` and blocks rendering.

## Real people
- Go: flat caricatures, jokes built on reported facts, dialogue too absurd to be mistaken for a real quote.
- Careful: world leaders (light moments only, no elections or policy fights), scandals (joke about the public figure's own actions, never family).
- Never: invented facts, cloned voices, sexualised content, children or private people as targets, photoreal fakes, jokes about fresh tragedies, a celebrity cartoon used to sell something.

## Style (see brand/style.md)
- 1080x1920, 30 fps. Long videos 1920x1080.
- Keep text inside the safe area: start with 250 px clear at the top, 450 px at the bottom and 120 px on the right, then check in each app's preview.
- Caption pills, not paragraphs: max 7 words on screen at once.
- Characters are small rigs built from 5-8 SVG parts. No close-up acting. Expression = eyes, brows, posture.
- Voice: no ElevenLabs. Local TTS only: Chatterbox voice transfer from a synthetic Kokoro reference voice (same pipeline as decision_altitude: `wap-std/wap-studio/tools/tts.py`, `envs/chatterbox`, Slurm gpu-a100). No real person cloned, never the creator's own voice. The cat is silent. Real people get captions, never voices. Log the voice config in `brand/sound-credits.md`.
- Sound: stamp thud, cat chirp, wrong-answer buzz are the signature three. Only licensed (CC0 or purchased) audio, logged in `brand/sound-credits.md`.

## Variety rule
A fixed cast and look is the brand. A fixed script with swapped nouns is a template, which platforms demote. Vary the opening device, the kind of payoff and the structure between consecutive reels.

## Workflow per reel
story-scout -> fact-check -> beat-sheet -> (creator approves the joke) -> scene-composer -> sound-pass -> render-qa -> post -> log numbers
Skills live in `.claude/skills/`. They are first drafts: improve one only after the same step has been painful three times.

## Commands the creator may say
- "Set up this channel": run the setup-channel skill.
- "Make the next reel" or "make case R01": run the per-reel workflow above for that backlog id, pausing for joke approval after beat-sheet.
- "Weekly report": run the weekly-report skill.

## Repo layout
- `brand/` cast, style tokens, sound credits
- `backlog/stories.csv` story backlog
- `episodes/NNN-slug/` one folder per reel (copy `_template`)
- `remotion/` the Remotion project (components, rigs, sets, compositions)
- `analytics/log.csv` one row per reel
- `renders/` output (gitignored)

## Environment
Node 22+ for Remotion. Keep API keys in `.env` (gitignored). Never print or commit them.
