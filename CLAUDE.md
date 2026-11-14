# Cartoon channel: house rules for Claude Code

A 2D cartoon channel for Reels, Shorts and TikTok, plus YouTube long videos. English, global audience with a US/UK lean. The creator lives in Kathmandu and has a full-time job, so every step must stay simple.

Channel name: "Ask Mr. Sure", handle @AskMrSure, tagline "He's sure. He's just not right." Do not hard-code the name in assets; read it from `brand/brand.json`.

## The promise
One odd question. One wrong guess. One funny true answer.

## The cast (see brand/characters.md)
- **The clerk**: over-confident night clerk, always guesses wrong. He is the viewer's own first guess, said out loud.
- **The cat (Proof)**: always right, never impressed. Speaks only twice per reel (the handover after the guess and the closing fact-check verdict). Owns the last seconds.
- **Guests**: flat cartoon caricatures of real public figures, objects and animals from the story.

## Content mix (per 20 reels)
7 history · 6 odd true stories · 4 real news · 3 riddles and tales. Never the same format twice in a row.

## Story first (decided 2026-11-15 after Case #001)
The viewer must understand what actually happened. Case #001 v1 failed this: Mr. Sure took two-thirds of the screen, and the plot was squeezed into captions and props.
- The true story is the main event. Tell it as a clear chain (context, problem, attempt, complications, outcome, twist) and SHOW each step in the story world with its own visual gag. Do not tell it through captions or office props.
- A dry narrator (Chatterbox from Kokoro bm_fable) tells the true story. Mr. Sure gets the bookends (the opening wrong guess and the caught-out ending with Proof) plus at most two short interruptions: about 20-25% of screen time.
- Length: as long as the story needs, kept short and sweet. Cut anything that doesn't move the story or land a laugh. History and odd-story reels typically run 45-75 s; quick reels and riddles 15-25 s. Never cut a story beat the viewer needs to follow it.
- Approvals before animation: the creator approves (1) the script, then (2) a storyboard of one still frame per scene. Only then is it animated.

## Reel structure## Reel structure
1. 0-1 s: the question on screen over the strangest image. No logo, no intro.
2. Mr. Sure's wrong guess (the obvious answer), short.
3. The story, told by the narrator and shown in the story world: context, problem, attempts, complications, outcome. Mr. Sure may interrupt at most twice.
4. Reveal and twist: the true answer, delivered VISUALLY. The joke must land on mute.
5. Mr. Sure caught out, then Proof's reaction. Cut within two seconds. No outro, no "follow for more" speech.
Every reel carries a case number ("Case #014") and a three-word tease of the next case, both on the folder during Proof's reaction (no separate end card; the last frame loops into the first). Mr. Sure's guess lands by 8 s. Details: brand/show-bible.md and brand/motion.md.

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
- Voice: no ElevenLabs. Local TTS only: Chatterbox voice transfer from a synthetic Kokoro reference voice, using this repo's own `voice/tts.py` (setup and pinned versions in `voice/SETUP.md`; envs and models on punim0406, Slurm gpu-a100). Chatterbox is retired upstream (Aug 2026): keep versions pinned. No real person cloned, never the creator's own voice; the script must fail rather than fall back to any other voice. Three distinct voices: narrator (male British), Mr. Sure (brighter male US), Proof (female; only the handover and the closing fact-check line). Real people get captions, never voices. Any other TTS model needs a licence that allows commercial use (IndexTTS needs bilibili's permission; Higgs Audio is non-commercial). Log the voice config in `brand/sound-credits.md`; disclose AI voices as in brand/show-bible.md.
- Sound: stamp thud, cat chirp, wrong-answer buzz are the signature three. Only licensed (CC0 or purchased) audio, logged in `brand/sound-credits.md`.

## Variety rule
A fixed cast and look is the brand. A fixed script with swapped nouns is a template, which platforms demote. Vary the opening device, the kind of payoff and the structure between consecutive reels.

## Workflow per reel
story-scout -> fact-check -> beat-sheet (story script) -> (creator approves the script) -> storyboard stills -> (creator approves the storyboard) -> scene-composer -> sound-pass -> render-qa -> post -> log numbers
Before any reel, read `docs/production-playbook.md` (what made Case #001 work). Skills live in `.claude/skills/`. They are first drafts: improve one only after the same step has been painful three times.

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
