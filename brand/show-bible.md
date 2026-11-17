# Show bible (one page; details live in the linked files)

- Promise: One odd question. One wrong guess. One funny true answer. (CLAUDE.md)
- Positioning: hand-animated, every fact sourced. Never claim "no AI" (the voice is synthetic).
- Cast, silhouette spec, voice and Proof's reaction bank: characters.md.
- Look, contrast and safe zones: style.md. Frames, springs, camera, cadence, breathing room: motion.md.
- Research behind these rules, with sources: docs/research-2026-11.md.

## The lane
Big Shorts fact channels are narrator-led with no characters; character-comedy history channels are long-form only. Ours is character comedy plus a true fact in under 40 s. The cast is the moat.

## Story first
The viewer must understand what happened. The narrator tells the true story and the story world shows it, with a visual gag per scene. Mr. Sure is seasoning: the opening guess (a 2 s visual gag), at most one interruption (a setup the next shot disproves), and the caught-out ending (about 10-15% of screen time). Length follows the story, short and sweet. The script and then the storyboard are approved before animation. See CLAUDE.md "Story first".

## Guess vs fact (visual grammar)
- Mr. Sure's guesses always appear in a wobbly thought-cloud caption with a small GUESS tag. Facts always appear in the solid paper pill or as stamps. Proof answers a guess silently: a side-eye, a paw opens the file, a chirp. No spoken handover (Case #001 data: the 2-10 s ritual is where viewers left).
- Ending: the guess cloud floats back and pops like a balloon, Mr. Sure deflates, Proof delivers the punchline (she produces or acts out the evidence) and gives the fact-check verdict in one line ("Fact check: ...", confirmed facts only) and chalks a tick on the wall tally (SURE 0 - PROOF N).

- Mr. Sure wears a MR. SURE name badge ("never wrong*", footnote "*so far") so new viewers know who he is.

## Office and story world
- The office is home base: the question, Mr. Sure's guess, his caught-out reaction and Proof's reaction happen there.
- Setup and reveal happen in the story world, the case's own place (a 1932 wheat field, a 1920s Paris street...). We push into a wall screen or the case folder and pull back out. The cast is fixed; the story world changes every reel.
- Guests per story: animals, objects and generic people as simple SVG rigs, kept in remotion/src/rigs/guests/ and reused. Real public figures are flat caricatures with 2-3 signature features, never voiced. Private or unnamed real people (e.g. a junior officer) are not depicted.
- Mr. Sure's imagined version: his wrong guess can play as a glossy, heroic fantasy in a wobbly thought bubble that pops before the reveal. Use it in some reels, not all (variety rule), and always mark it clearly as imagination.
- Recurring guests are allowed as gags (the emu may become Mr. Sure's nemesis). There is no third main character.

## What the platforms reward
All three measure: do people stay past the first ~3 s, do they finish or replay, do they send it to someone. Instagram's top signals are watch time, likes and sends; sends matter most for reaching non-followers. Replays count as views on Shorts. So: a strange first frame, a fast guess, a punchline worth sending, and an ending that loops.

## Retention rules
- Strangest image + clear gap in frame 1. A named anchor (known person, brand, animal) in frame 1 when the story has one.
- Spoken hook up to 12 words: the absurd true outcome, not a question the viewer can already answer. Hook card text 7 words or fewer.
- Mr. Sure's wrong guess is a 2 s visual gag; the story is running by 4 s. No "Your guess?" ring, no spoken handover.
- Full spoken captions (2-4 words at a time, word-synced, key words highlighted) for every voice line.
- Narration has energy and pace (about 180-190 wpm). No dead air in the story; the only silence is the punchline hold.
- No separate end card. Case number and three-word tease sit on the folder during Proof's reaction; the last frame loops into the opening desk shot.
- Riddles are single reels (about 20 s) that Mr. Sure botches, never compilations.

## Anti-template (platforms demote "same structure, swapped nouns")
Each brief records its opening device, payoff kind and Proof reaction. beat-sheet refuses a repeat of any of them within the last 3 reels. The case-number card varies in position.

## Proof's variety
Her reaction is one of 10 (characters.md). No repeat within the last 3 reels; knock-off at most once every 5 reels.

## Jokes get room
Fast setup, no pause before the punchline, slow after it: hold 30-45 frames after the reveal, 15-20 after Mr. Sure's caught-out reaction, no caption or sound over the punchline. Marked `"type": "punchline"` in beats.json.

## Story accuracy
- fact-check runs before beat-sheet. beat-sheet refuses to start without a READY verdict.
- The reveal sentence is written first, word for word, with source IDs. It must be "confirmed". If the core fact is only "reported" or disputed, say so on screen ("the story goes", "reports say") or choose another story.
- Numbers: the sources' figure, rounded honestly ("about 20,000"), with the year when it matters. No invented quotes, ever.
- Every posting caption has a "Sources" line, plus a pinned comment listing the sources (template in episodes/_template/sources.md).
- render-qa compares every on-screen fact with sources.md and blocks export on any mismatch.
- Corrections: if an error is found after posting, pin a correction comment and fix the caption within 24 hours; log it in analytics/log.csv notes.

## Participation
Allowed: a genuine "your guess?", inviting viewers to send odd questions for future cases. Banned: "comment 1 or 2", "tag a friend", any vote/share bait (Meta demotes engagement bait).

## Disclosure
Synthetic voice in a non-realistic cartoon: turn on the AI-voice / AI-generated toggle on TikTok and Instagram and add "Voices are AI-generated." to descriptions. YouTube "altered or synthetic content" only for realistic scenes of real people or events.
