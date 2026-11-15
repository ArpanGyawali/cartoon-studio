---
name: beat-sheet
description: Turn a fact-checked story into a timed beat sheet (episodes/NNN/brief.md and beats.json) with the question, wrong guess, visual reveal, protected punchline hold and a Proof reaction. Use after fact-check returns READY.
---

# Beat sheet
0. Gate: open episodes/NNN/sources.md. If its verdict is not `READY`, or the reveal sentence is not "confirmed", stop and run fact-check. Do not start.
1. Copy episodes/_template to episodes/NNN-slug and take the case number from brand/brand.json (then increment it).
2. Copy the reveal sentence from sources.md into brief.md unchanged. Write the story spine first (context, problem, attempt, complications, outcome, twist), one line per beat with claim IDs. A viewer who knows nothing must be able to follow it. Then write the visual punchline. If there is no visual punchline that works on mute, stop and say so.
2b. Script as a table of scenes: what the viewer SEES (the story world and its visual gag), who speaks (narrator / Mr. Sure), the exact line and the caption. The narrator carries the story; Mr. Sure gets the opening guess, at most two interruptions and the caught-out ending (about 20-25% of screen time). Every story beat is shown, not captioned. Cut anything that neither moves the story nor lands a laugh.
3. Offer three openings, one of each hook type: a question, an odd statement, a visual oddity. Spoken up to 12 words, on-screen text 7 words or fewer. Put the named anchor (person, brand, animal) in frame 1 when there is one. Recommend one. Sell fun, never difficulty ("99% fail").
4. Write Mr. Sure's wrong guess: the answer most viewers would give, in his voice, with his catchphrase and the tie-adjust. Add a double-down beat only if the story has a genuine second wrong turn; never pad for a rule of three.
5. Fill beats.json from the template. Defaults:
   - length is set by what the story must show, kept short and sweet (CLAUDE.md "Story first") (CLAUDE.md "Length"): count the beats and words first, then fit a band: quick 15-25 s (riddles about 20 s, single riddle only), full 25-35 s, up to 45 s only with a real escalation; never pad, never cut a protected hold;
   - the 1.5 s "Your guess?" ring comes before the guess; the guess lands by 8 s and lasts about 3 s;
   - word budget = speaking seconds x 2.7 (about 160 wpm), fill `words` per beat; captions max 7 words each;
   - one joke per beat; no pause before the punchline; mark it `"type": "punchline"` with `holdFrames` 30-45, and the caught-out beat with `holdAfterFrames` 15-20 (brand/motion.md);
   - everything after the joke takes 2 s or less plus the protected holds; no separate end card; tease on the folder; last frame loops to the first;
   - list the source IDs each beat shows in `facts`.
6. Variety check: read the last three episodes' brief.md files (highest case numbers in episodes/). The opening device, payoff kind and Proof reaction must each differ from all three. Choose Proof's reaction from the 10 in brand/characters.md; "knock-off" only if none of the last 4 briefs used it. Write what you checked.
7. Send test: name who a viewer would send this to and why. If you cannot, the joke is not strong enough yet; say so.
8. Fill the running-gag ledger line (tally, shelf prop, grudge).
9. Stop and ask the creator to approve the script. After approval, scene-composer renders a storyboard (one still per scene) for a second approval before any animation.

## Lessons from Case #001 (see docs/production-playbook.md sections 2, 4, 5)
- Structure: hook over the strangest story-world image, with the question spoken by the narrator as well as shown on the card → Mr. Sure's GUESS cloud → Proof's handover line ("He's sure. Let's check the file." or a fresh variant) → narrated story (≤ 2 Mr. Sure interruptions) → reveal → silent punchline hold → guess cloud pops, "Huh.", Proof's verdict ("Fact check: ...") and the tally tick → CASE folder + tease → loop.
- Word budget from real pace: about 166 wpm narrator → seconds ≈ words ÷ 2.75, plus about 10% for gaps. Count words; don't estimate.
- Write the scene table with columns: # | time | SEE + gag | speaker + line | caption | facts. Speakers: NARRATOR, MR. SURE, PROOF (two lines only).
- Vary Proof's handover and verdict wording between reels (variety rule); keep the structure.
