---
name: fact-check
description: Verify every factual claim in an episode against two independent reputable sources (or one primary document) and fill episodes/NNN/sources.md. Run BEFORE beat-sheet (beat-sheet refuses to start without a READY verdict) and again before posting news items.
---

# Fact check
1. Write the reveal sentence first, word for word, at the top of sources.md, with source IDs next to it. It must have status "confirmed". If the core fact is only "reported" or disputed, either word it on screen as such ("the story goes", "reports say") or choose another story.
2. List each other factual claim: names, dates, numbers, what happened, who said what. Give each an ID (S1, S2, ...).
3. For each, open two independent reputable sources (or the primary document). A search snippet is not a source.
4. Mark status: confirmed (primary or multiple solid reports), reported (credible outlets cite officials or documents), alleged (claimed, not established). Record URL and date.
5. Numbers: use the sources' figure, rounded honestly ("about 20,000"), with the year when it matters. No invented quotes, ever.
6. For real people: remove anything that is rumour, about family members, or sexual. Unproven claims must be worded as reported/alleged in captions and stamped on screen. If a claim is not solidly reported, cut it.
7. For history: flag exaggerated popular versions and suggest hedged wording ("the story goes").
8. Fill the "Sources" caption line and the pinned-comment template in sources.md.
9. Write the verdict line in sources.md: `Fact-check verdict: READY`, or `BLOCKED` with the list of [VERIFY] items. READY requires a confirmed reveal sentence and no [VERIFY]. For news, re-run on posting day and note anything that changed.

## Lessons from Case #001 (see docs/production-playbook.md section 3)
- Research the whole 10-14 beat story spine, not just the reveal; write it to episodes/NNN/story-research.md with claim IDs.
- Primary sources first (historichansard.net is readable; Trove is blocked from Spartan, so ask the creator to spot-check by hand). WebFetch truncates long pages: verify quotes with curl + grep.
- Before calling dates a conflict, check whether the sources describe different events (approval vs action).
- Keep three lists: myths to avoid, unverified quotes (never on screen), cruelty beats (never on screen).
- Proof's closing verdict line must be built from confirmed claims only.
