# Publish sheet: Sketch #006, I Can't Wait

Second conversation-joke sketch (joke format, script v1.2). Not a case file: no case number and no sources line,
because there are no factual claims on screen. Copy-paste blocks are in code boxes.

**Order:** post this AFTER #005. Two conversation jokes must not run back to back (CLAUDE.md variety rule).

## 0. Before you post (5 minutes)
- [ ] Watch the final render on your phone, once with sound and once muted. Muted, the joke should still land: the
      candle dying, the eyes finding the extinguisher, the foam snowman, the hot-water bottle.
- [ ] Files on your phone:
  - video `renders/sketch006/sketch006-v1.2-draft.mp4` (32.0 s, 1080x1920, -14 LUFS)
  - cover `renders/sketch006/cover/sketch006-cover.jpg` (him spraying the neighbour while wincing "sorry", title
    "When she says "I'm on my period"")

**When to post: 06:45 NPT** (US 8:00 pm ET the evening before, UK 1:00 am, India 06:30). The joke is global, not
South Asian, so it goes to the US prime-time slot from the rotation (Cases #002/#003 used it; #004 tested the India
slot). Schedule it ahead (YouTube Studio → Schedule; Meta Business Suite; TikTok desktop scheduler).
- After posting, log the slot and the top 3 countries in `analytics/log.csv` (YouTube Studio → Analytics → Audience →
  Geography).
- Never re-post this reel to test another slot.

---

## 1. YouTube Shorts
- **Title** (under 60 characters):
```
She Said "I'm On My Period"... His Excuse 💀🧯
```
- **Description:**
```
He couldn't wait. Then he really couldn't wait. The neighbour did not deserve this.

Voices are AI-generated. Animation hand-built.
#shorts #relationships #funny
```
- **Tags:**
```
i can't wait, boyfriend excuse, worst excuse, girlfriend period, relationship humor, couple jokes, fire extinguisher, funny cartoon, animated sketch, relatable, ask mr sure
```
- **Settings:** Altered or synthetic content: **No** (a cartoon, nothing realistic). Made for kids: **No**.

## 2. Instagram Reels
- **Cover:** `sketch006-cover.jpg`. The 3:4 grid crop is checked: title and both faces stay in.
- **Caption:**
```
"I can't wait" → "I can't… wait" in 0.5 seconds 🧯💀

She just wanted cuddles.

Tag the friend who'd set the neighbour on fire before admitting it. 👇

Voices are AI-generated.
#relationships #couplegoals #boyfriend #animation #relatable
```
- **Audio name:** `Ask Mr. Sure · I Can't Wait`
- **Alt text:**
```
Cartoon: a young man lazing on his sofa answers his girlfriend's call. When she says she's coming over he leaps up, sprays cologne and lights a candle. She adds that she's on her period; his face collapses and the candle goes out. He spots a fire extinguisher on the wall and says his neighbour's house is on fire. She replies she's on his street and will help, so he runs outside and sprays foam on the neighbour's house, then on the confused old neighbour, apologising the whole time. She arrives with a hot-water bottle and chocolate: "I just came for cuddles."
```
- **AI label:** on. Share to Facebook: off.

## 3. Facebook Reels (the Page)
Same caption and cover as Instagram. AI label on if offered.

## 4. TikTok
- **Caption:**
```
"I can't wait" hits different the second time 🧯💀 #relationships #boyfriend #couplecomedy #fyp
```
- **Cover:** upload the cover, or pick the "Sorry! Sorry! Sorry!" frame (around 25 s).
- **AI-generated content:** on. Don't add a TikTok sound: the reel's own audio is the sound.

## 5. Notes
- The idea is a widely shared folk internet text joke (the "I can't wait / I can't… wait" turn and the
  "neighbour's house is on fire" excuse), retold with our own characters, script and twist (the extinguisher
  pay-off, the foamed neighbour, "I just came for cuddles").
- Content line: the joke only implies what he hoped for. Nothing explicit on screen or in captions.
- Audio: voices are our own Chatterbox/Kokoro synthetic voices (BOY am_eric, GIRL af_sarah); SFX are synthesised
  in-house; the record scratch is Remotion's `record-scratch` (no explicit licence; the creator accepted that risk on
  2026-11-20). All logged in `brand/sound-credits.md`.
- If a platform flags the record scratch, change nothing else: re-render without it (`sfx.ts`, drop the
  record-scratch row) and re-upload only on that platform.
- The cover is rendered by the reel itself: frame 745 with props `noCaptions` + `coverTitle`
  (`remotion/src/episodes/E006/reel/Sketch006.tsx`).
