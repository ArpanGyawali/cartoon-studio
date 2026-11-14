---
name: beat-sheet
description: Turn a fact-checked story into a timed beat sheet (episodes/NNN/brief.md and beats.json) with the question, wrong guess, visual reveal, protected punchline hold and a Proof reaction. Use after fact-check returns READY.
---

# Beat sheet
0. Gate: open episodes/NNN/sources.md. If its verdict is not `READY`, or the reveal sentence is not "confirmed", stop and run fact-check. Do not start.
1. Copy episodes/_template to episodes/NNN-slug and take the case number from brand/brand.json (then increment it).
2. Copy the reveal sentence from sources.md into brief.md unchanged. Write the punchline first. If there is no visual punchline that works on mute, stop and say so.
3. Offer three first-second questions (max 12 words each) and recommend one. Sell fun, never difficulty ("99% fail").
4. Write Mr. Sure's wrong guess: the answer most viewers would give, in his voice, with his catchphrase.
5. Fill beats.json with timings. Defaults: full reel 30-50 s, quick reel 15-25 s, guess beat 3 s. Captions max 7 words each. One joke per beat. Mark the joke beat `"type": "punchline"` with `holdFrames` 30-45, and the caught-out beat with `holdAfterFrames` 15-20 (brand/motion.md, Breathing room). List the sources IDs each beat shows in `facts`.
6. Proof's reaction: read the last three episodes' brief.md files (highest case numbers in episodes/). Choose one of the 10 reactions in brand/characters.md that none of them used. "Knock-off" is allowed only if none of the last 4 briefs used it (at most once every 5 reels). Write the choice in the "Proof reaction" field and say what you checked.
7. Vary from the previous two episodes: different opening device, different payoff type.
8. Stop and ask the creator to approve the joke before any scene work.
