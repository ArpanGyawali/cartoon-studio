# Show bible (one page; details live in the linked files)

- Promise: One odd question. One wrong guess. One funny true answer. (CLAUDE.md)
- Cast, silhouette spec and Proof's reaction bank: characters.md.
- Look and safe zones: style.md. Pacing and breathing room: motion.md.

## Proof's variety
Her reaction is one of 10 (characters.md). No repeat within the last 3 reels; knock-off at most once every 5 reels. Recorded in the "Proof reaction" field of each brief.md.

## Jokes get room
Fast setup, slow punchline. Hold 30-45 frames after the reveal, 15-20 after Mr. Sure's caught-out reaction, no caption or sound over the punchline. Marked `"type": "punchline"` in beats.json.

## Story accuracy
- fact-check runs before beat-sheet. beat-sheet refuses to start without a READY verdict.
- The reveal sentence is written first, word for word, with source IDs. It must be "confirmed". If the core fact is only "reported" or disputed, say so on screen ("the story goes", "reports say") or choose another story.
- Numbers: the sources' figure, rounded honestly ("about 20,000"), with the year when it matters. No invented quotes, ever.
- Every posting caption has a "Sources" line, plus a pinned comment listing the sources (template in episodes/_template/sources.md).
- render-qa compares every on-screen fact with sources.md and blocks export on any mismatch.
