# Motion rules

Snappy eases, overshoot on pops, holds before reveals, nothing floaty (see style.md).

## Breathing room
The fast-pacing rule covers setup beats, not punchlines. The best jokes need a moment to land.
- After the reveal, hold the punchline image 30-45 frames (1-1.5 s at 30 fps) with no new caption and no cut.
- After Mr. Sure's caught-out reaction, hold 15-20 frames before the next beat.
- One joke per beat.
- Never put a caption or a sound effect over the punchline itself. Sound lands before the hold or after it.
- Mark each joke in beats.json with `"type": "punchline"` (and `holdFrames`). A marked hold is protected: do not trim it to save time, and render-qa allows a still shot longer than 2.5 s only for a marked punchline hold.
- The reel still ends within 2 s of the joke (cat tag), so the total hold budget is ~1.5 s + ~0.6 s.
