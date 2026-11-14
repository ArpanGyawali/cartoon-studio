---
name: render-qa
description: Render an episode and check it before posting: safe zones, caption length, facts against sources.md, stamps, hold rules, mute test, per-platform exports. Use as the last step.
---

# Render and QA
1. Render 1080x1920 at 30 fps to renders/. For long videos render 1920x1080.
2. Check: question visible in the first second; no caption over 7 words; nothing in the unsafe areas; every reported/alleged claim has its stamp; no [VERIFY] left in sources.md and verdict is READY; case number and next-case tease present.
3. Fact comparison (blocks export): collect every on-screen fact (captions, stamps, question card, reveal text, numbers, dates, names, quotes) and compare each with the matching row in sources.md. Any mismatch, any fact with no row, any number that differs from the sources' rounded figure, or any quote not in sources.md: BLOCK the export and list it. Confirm hedged wording ("the story goes", "reports say") is on screen wherever the status is not "confirmed".
4. Still-shot rule: no shot may stay still (no cut, no caption change, no motion) longer than 2.5 s unless it is a beat marked `"type": "punchline"` in beats.json. Also check the punchline hold is 30-45 frames, 15-20 frames after the caught-out reaction, and no caption or sound sits over the punchline.
5. Mute test: describe what a viewer with sound off would understand. If the joke does not land, send it back.
6. Export clean files (no watermarks). Write the posting caption with a "Sources:" line from sources.md and a plain question, never "comment A or B". Prepare the pinned comment from the template in sources.md. Block if either is missing.
7. Remind the creator: upload natively to each platform; tick "altered content" only if a realistic AI scene of a real event is included (the Chatterbox narration is synthetic: check the platform's AI-voice disclosure option).
