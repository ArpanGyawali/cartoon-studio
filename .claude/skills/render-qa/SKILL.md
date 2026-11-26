---
name: render-qa
description: Render an episode and check it before posting: safe zones, caption length, facts against sources.md, stamps, hold rules, mute test, per-platform exports. Use as the last step.
---

# Render and QA
1. Render 1080x1920 at 30 fps to renders/. For long videos render 1920x1080.
2. Check: question visible in the first second; full spoken captions present for every voice line (2-4 words a page, key words highlighted; the hook card stays ≤ 7 words); nothing in the unsafe areas; every reported/alleged claim has its stamp; no [VERIFY] left in sources.md and verdict is READY; case number and next-case tease present.
3. Fact comparison (blocks export): collect every on-screen fact (captions, stamps, question card, reveal text, numbers, dates, names, quotes) and compare each with the matching row in sources.md. Any mismatch, any fact with no row, any number that differs from the sources' rounded figure, or any quote not in sources.md: BLOCK the export and list it. Confirm hedged wording ("the story goes", "reports say") is on screen wherever the status is not "confirmed".
4. Still-shot rule: no shot may stay still (no cut, no caption change, no motion) longer than 2.5 s unless it is a beat marked `"type": "punchline"` in beats.json. Also check the punchline hold is 30-45 frames, 15-20 frames after the caught-out reaction, and no caption or sound sits over the punchline.
5. Pacing and polish: the story is running by 4 s; runtime 50-60 s for history/odd stories; no dead air except the punchline hold; at most ~0.8 visual changes per second on average; no separate end card, and the last frame loops into the first; characters never on bare night wall; stamp red only on large stroked text.
5b. Motion/look QA: `python3 remotion/scripts/short_qa.py FINAL.mp4 OUTDIR` (via Slurm, with Remotion's ffmpeg on PATH): no black/white/frozen spans, pops only at planned cuts; silences only where planned. Extract a 1:1 face crop and compare with `scripts/sharpness.py` against the last approved render.
6. Audio: integrated loudness about -14 LUFS, true peak at or below -1 dBTP (measure with ffmpeg loudnorm); signature sounds present; listen once on a phone speaker.
7. Mute test: describe what a viewer with sound off would understand. If the joke does not land, send it back.
8. Export clean files (no watermarks). Write the posting caption with a "Sources:" line from sources.md and a plain question, never "comment A or B". Prepare the pinned comment from the template in sources.md. Block if either is missing.
9. Remind the creator: upload natively to each platform; turn on the AI-voice / AI-generated toggle on TikTok and Instagram and keep "Voices are AI-generated." in the description; tick YouTube "altered or synthetic content" only if a realistic scene of a real person or event is included.

## Lessons from Case #001 (see docs/production-playbook.md section 10)
- Copy remotion/scripts/qa_case001v2.py as the per-episode QA script; it already checks captions, frame-0 question, holds, safe area, still-shot, loudness/peak/linear mode, placeholder audio and office share.
- Also check voice distinctness (median pitch per speaker) and that Proof's verdict matches confirmed claims.
- The human review always includes every on-screen string with timestamps against sources.md, plus stills of each scene start.
- Cover: render a cover per reel with the reusable ReelCover component (remotion/src/compositions/ReelCover.tsx; example episodes/E001v2/Cover.tsx; script scripts/render-cover-v2.sh). Title is 2 lines max with a short subtitle question, a place/date archive stamp, a CASE #NNN stamp and Mr. Sure peeking in with a GUESS cloud. Check the 3:4 grid crop, a 270 px thumbnail, and no text in the bottom 300 px or right 120 px.
- Write episodes/NNN/PUBLISH.md from the Case #001 template (per-platform title, caption, cover, settings, AI labels, alt text, pinned comment, first-hour and logging steps).

