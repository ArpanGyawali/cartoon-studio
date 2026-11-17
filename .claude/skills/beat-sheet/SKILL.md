---
name: beat-sheet
description: Turn a fact-checked story into a timed beat sheet (episodes/NNN/brief.md and beats.json) with the question, wrong guess, visual reveal, protected punchline hold and a Proof reaction. Use after fact-check returns READY.
---

# Beat sheet
0. Gate: open episodes/NNN/sources.md. If its verdict is not `READY`, or the reveal sentence is not "confirmed", stop and run fact-check. Do not start.
1. Copy episodes/_template to episodes/NNN-slug and take the case number from brand/brand.json (then increment it).
2. Copy the reveal sentence from sources.md into brief.md unchanged. Write the story spine first (context, problem, attempt, complications, outcome, twist), one line per beat with claim IDs. A viewer who knows nothing must be able to follow it. Then write the visual punchline. If there is no visual punchline that works on mute, stop and say so.
2b. Script as a table of scenes: what the viewer SEES (the story world and its visual gag), who speaks (narrator / Mr. Sure), the exact line and the caption. The narrator carries the story; Mr. Sure gets the opening guess (a 2 s visual pop-in), at most ONE interruption (a setup the very next shot disproves) and the caught-out ending (about 10-15% of screen time). When the story jumps to a new place or time, the line must say who they are and why we're there (Case #002: "a college gym in Pueblo, Colorado, got the contract", not "Pueblo, Colorado, 1980."). Every story beat is shown, not captioned. Cut anything that neither moves the story nor lands a laugh.
3. Offer three openings. The default (v3, from Case #001 retention data) is the most absurd TRUE outcome plus a question the viewer can't already answer (Case #002: card "Brown M&M's banned. For SAFETY?" over the tweezers job). Avoid questions a meme already answers. Spoken up to 12 words, hook-card text 7 words or fewer. Put the named anchor (person, brand, animal) in frame 1 when there is one. Recommend one. Sell fun, never difficulty ("99% fail").
4. Write Mr. Sure's wrong guess: the answer most viewers would give, in his voice, with his catchphrase and the tie-adjust. Add a double-down beat only if the story has a genuine second wrong turn; never pad for a rule of three.
5. Fill beats.json from the template. Defaults:
   - length (CLAUDE.md "Story first"): history and odd stories 50-60 s (hard cap 65 s), quick reels and riddles 15-25 s; count beats and words first; never pad, never cut a protected hold;
   - no "Your guess?" ring and no spoken handover: Mr. Sure's guess is a 2 s pop-in and the story is running by 4 s;
   - word budget = speaking seconds x 3.1 (narrator about 190 wpm after the per-line tempo); fill `words` per beat; full spoken captions (2-4 words a page), list the highlighted key words per scene;
   - no deliberate pauses except the punchline hold;
   - one joke per beat; no pause before the punchline; mark it `"type": "punchline"` with `holdFrames` 30-45, and the caught-out beat with `holdAfterFrames` 15-20 (brand/motion.md);
   - everything after the joke takes 2 s or less plus the protected holds; no separate end card; tease on the folder; last frame loops to the first;
   - list the source IDs each beat shows in `facts`.
6. Variety check: read the last three episodes' brief.md files (highest case numbers in episodes/). The opening device, payoff kind and Proof reaction must each differ from all three. Choose Proof's reaction from the 10 in brand/characters.md; "knock-off" only if none of the last 4 briefs used it. Write what you checked.
7. Send test: name who a viewer would send this to and why. If you cannot, the joke is not strong enough yet; say so.
8. Fill the running-gag ledger line (tally, shelf prop, grudge).
9. Stop and ask the creator to approve the script. After approval, scene-composer renders a storyboard (one still per scene) for a second approval before any animation.

## Lessons from Cases #001-#002 (see docs/production-playbook.md sections 1b and 1c)
- v3 structure: hook (absurd outcome + mystery card, narrator speaks it) → Mr. Sure's 2 s GUESS pop-in, Proof's silent paw + chirp → narrated story (≤ 1 interruption) → reveal → silent punchline hold, delivered by Proof → his guess cloud returns and deflates, Proof's one spoken verdict + a physical gag + tally → CASE folder + tease → loop. Template: episodes/002-brown-mms/script-v2.2.md.
- Cut fact-check detours: if a famous detail is only alleged, leave it out rather than staging myth + debunk mid-story.
- Write the scene table with columns: # | time | SEE + gag | speaker + line | highlighted words | facts. Speakers: NARRATOR, MR. SURE, PROOF (verdict only).
- Save every script revision as a new file (script-v2.md, script-v2.1.md, ...); never edit an approved file in place.
- Vary Proof's verdict wording and the physical gag between reels (variety rule); keep the structure.
