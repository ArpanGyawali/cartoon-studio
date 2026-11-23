# Research: "Historically" (@HeyHistorically), November 2026

Purpose: learn principles for our film skill (Ask Mr. Sure, 2D comedy films of true stories, 8-10 min). We learn structure and packaging lessons only; see "What NOT to copy".

## 0. What was and was not verified (read first)

- **Verified directly**: the channel's upload list (83 entries, titles and IDs, newest first) via yt-dlp `--flat-playlist` on a Slurm node; five thumbnails (viewed); one full timestamped transcript summary (Rome, via a third-party AI transcript site).
- **Blocked**: yt-dlp per-video metadata and subtitles. Every video request failed with "The page needs to be reloaded" (YouTube bot/SABR block on the cluster IP, yt-dlp 2025.10.14). I did not try to evade it (alternate player clients etc.), per the instruction to fall back to the web. So: **no per-video views, durations or upload dates from YouTube itself, and no caption files.** The catalogue in section 2 is therefore titles plus a few tracker-reported view figures, not the full table asked for. Median views, length-vs-views correlation and bottom-10 analysis could not be computed.
- **Only one deep read, not three.** The Rome video was read through sozai.app's third-party AI transcript (secondhand, may contain errors, and I only had the summarised output, not raw text). Transcripts for the other top videos were not found.
- **Tracker numbers conflict** (they are estimates, snapshots from different dates): subscribers 1.29M (CreatorDB, Jul 2026), 1.4M (OutlierKit), 1.66M (yt-dlp channel_follower_count, Nov 2026), 1.7M (Vidanalyze). Total views 394M (OutlierKit, 75 videos) vs 509M (Vidanalyze, 85 videos). Revenue estimates ($262/mo vs $126K-$942K/mo) are useless; ignore.
- **Process info from the creator: none found.** No interview, community post, Patreon or X statement surfaced. Do not treat anything below as the creator's own account.

## 1. The 10 most transferable lessons (as instructions for the film skill)

Confidence: (V) = seen in the one verified transcript or the verified title list; (T) = tracker/third-party inference.

1. **Open mid-story with a sitcom premise, not a lecture.** Rome's first 60 s are three beats: a one-line frame, a comic coup, then a family argument, all inside the story world. The narrator plays real history as a domestic sitcom. Our cold open: first line puts a character in a ridiculous predicament within 5 s; background in one clause only. (V)
2. **Play the dramatisation as "characters arguing", with invented banter around real events.** Most dialogue is bickering (bird-omen contest, "no laws here yet"), clearly absurd, never presented as a quote. Matches our dramatised-dialogue rule: invented lines may colour a scene but must not add events or motives. (V)
3. **Keep one narrator and give them a voice with running bits.** Single narrator, deadpan summary, snappy aside, escalating joke. Running gags and callbacks (a recurring minor character, a scoreboard like "1-0 for Rome", a recurring "extra facts" bit) make a long video feel like a show. Plan 2-3 callbacks per film, each planted before minute 3. (V)
4. **Use a score or a counter as a structural spine for long stretches.** Numerical scorekeeping turns a 38-minute survey into something with stakes and rhythm. For our single-story film, use a counter tied to the plot (attempts, failures, days). (V)
5. **Segment into acts of about 4-7 minutes with a named turn each; make the midpoint a deliberate break.** Rome runs myth, kingdom, republic, Caesar, empire, decline, each ending on a hook line (e.g. the city founded on a brother's corpse). The mid-roll sits at about 44% and is framed as an in-world "break", then returns with a callback line. For us: end each act on a reversal; if we ever carry a sponsor, make it a self-aware 30 s bit at the midpoint, not an interruption. (V)
6. **Anachronistic pop-culture analogies deliver exposition.** Explain unfamiliar institutions by mapping to something the viewer knows (Tinder, Pokémon cards, Thanksgiving dinner). Fast, cheap, and keeps comprehension high. Do our own analogies for our own story, drawn from our audience's world. (V)
7. **Deadpan understatement after grim events.** Jokes land hardest right after a disaster stated flatly. Keep a rule: after any death or defeat, one flat line, then move on. (V)
8. **Title and thumbnail: one huge claim, one emphatic ALL-CAPS word, one character with an exaggerated face.** Title list patterns (V): ALL-CAPS on one word ("The DEADLIEST Sea Disasters", "When a BEER TSUNAMI destroyed London", "How KINGS survived POISON"); "When X..." / "How X..." / "Why X..." openers; ellipsis endings; question marks and "?!"; superlatives ("The Shortest War EVER", "The Longest War EVER", "The smallest Empire in History"); an "[No AI]" tag appearing on many newer titles as a positioning claim. Tracker-reported top recent videos (T): "Why the French hate Potatoes" 12.8M, "How KINGS survived POISON" 12M, "When Kamikaze Pilots Fail..." 10.9M, "How to be POPE in 55 Years" 9.3M, "THE LOUDEST SOUND IN HISTORY" 6.1M. Our titles: concrete absurd outcome plus one capitalised word, never a bare topic.
9. **Thumbnails: one face, one action, saturated colour, readable at phone size, no text.** From the five thumbnails viewed: a single big-headed character in extreme expression (crying soldier in a plaza; grinning pilot falling beside a burning plane), or a clear object cluster (Seven Wonders on a globe), or a conspiracy-board motif (Nietzsche polaroid with red scribbles), or a small tableau with a red devil. Strong silhouettes against a bright background. Fits our "faces big" memory; give each film one hero image with one emotion and one prop. (V, five samples only)
10. **Ship a few very long "ENTIRE history" videos but know our lane is different.** Their largest tracked hit is a 38-minute survey (tracker: ~8M views, unverified by me), but their breakout shorter videos are single bizarre episodes. Our 8-10 min single-story film belongs to the second category. Do not pad toward their 38 min length; keep the pacing lesson (a new question or joke every 6-15 s) not the length. (V/T)

Also useful, lower confidence: monetise membership and sponsors through in-video bits (five sponsor deals over 12 months per CreatorDB; T). Upload cadence is about one per week by CreatorDB (0.9/week) but 0.1/week by OutlierKit; unresolved.

## 2. Data tables

### 2a. Channel snapshot (trackers, conflicting; see section 0)

| Metric | Value | Source |
|---|---|---|
| Subscribers | 1.66M | yt-dlp channel_follower_count, 2026-11-23 (rounded by YouTube) |
| Subscribers | 1.29M / 1.4M / 1.7M | CreatorDB Jul 2026 / OutlierKit / Vidanalyze |
| Videos | 75 / 83 / 85 | OutlierKit / uploads playlist length / Vidanalyze |
| Country | Netherlands | CreatorDB, Vidanalyze |
| Audience (estimated, OutlierKit) | ~85% male, 18-34, US 51%, UK 18%, Germany 12%, Netherlands 10% | T |
| Recent avg length | ~20:29 | OutlierKit FAQ (contradicts its own "91% Shorts" line) |
| Sponsors (12 mo to Jul 2026) | World of Warships, Mammouth, FreeCash, Morgan & Morgan, War Thunder | CreatorDB |

### 2b. Tracker-reported views (not independently verified)

| Video | Views | Tracker |
|---|---|---|
| The ENTIRE History of ROME [No AI] | 8.0M | OutlierKit |
| WW2's BEST Soldiers... | 5.5M | OutlierKit |
| What happened to the Ancient World Wonders? | 4.1M | OutlierKit |
| The Philosopher Everyone Hates... | 3.8M | OutlierKit |
| The Jesus Problem [No AI] | 3.7M | OutlierKit |
| Why the FR hate Potatoes | 12.8M | CreatorDB (last 60 days) |
| How KINGS survived POISON | 12M | CreatorDB |
| When Kamikaze Pilots Fail... | 10.9M | CreatorDB |
| How to be POPE in 55 Years | 9.3M | CreatorDB |
| What is THE LOUDEST SOUND IN HISTORY?!!! | 6.1M | CreatorDB |
| The DEADLIEST Sea Disasters | ~0.89M | Vidanalyze ("most viewed tracked": clearly inconsistent) |

The trackers disagree on which video is biggest. OutlierKit's list appears to cover only the longer pre-"#4k" videos; CreatorDB's recent list is dominated by the "#4k #history" titles, which are probably shorter-format uploads. The channel evidently has two eras (see 2c), and a view-count comparison across them was not possible.

### 2c. Upload list (newest first, from the uploads playlist; views and durations unavailable)

Observed eras from titles and hashtags (inference, not verified by dates):

- **Newest block** (about 40 titles): tagged "#4k #history" (some "[No AI]"), single-episode or Q&A style, plus a few "[No AI]" or "[Members]" longer videos ("The ENTIRE History of CHINA", "How WW2 Began", "WORLD WAR 1", "The Longest War EVER", "The ENTIRE History of ROME", "Fact-Checking Hitler", "The God of Horror", "That Time PIRATES started a COUNTRY", "This Country Disappeared 8 TIMES...", "Sieging Castles SUCKS actually...", "The Notorious Dalton HEIST", "The Jesus Problem").
- **Short-format block** with "#shorts #4k #history #extra" (about 8 titles).
- **Older block**: "#history #animation" tagged episodes ("The Dutch vs The Dodo", "Daily Life in the gulag", "The Final Moments of Evil Mustache Man", "The Lady that became a Pirate Lord", "The Luckiest Unlucky Person in History", "The Shortest War EVER", "HEISENBERG: The Dumber Oppenheimer", "The most Hateful Man that ever Lived").

Full ID/title list is in scratch (`/data/gpfs/projects/punim0401/Arpan/scratch-hist/uploads.json`), not in the repo.

### 2d. Topic and angle tally (my classification of the 83 titles by eye; rough)

| Angle | Approx. count | Notes |
|---|---|---|
| War and military (WW1/WW2, soldiers, kamikaze, mines, snipers) | ~22 | Biggest block. Tracker hits include kamikaze and "WW2's BEST Soldiers" |
| Bizarre single episode (beer tsunami, zombie child ruler, war-cats, loudest sound) | ~14 | Fits our lane |
| "Entire history of X" / long survey | ~8 | Rome, China, myths, WW1, WW2 |
| Person / villain / philosopher | ~10 | "Most Evil Person", Nietzsche, Wu Zetian |
| Cultural oddity / "why do X" | ~12 | Potatoes, King's Guard, borders, line formations |
| Disaster / crime / horror | ~8 | Sea disasters, Soyuz 1, Dalton heist, Suiyang cannibalism |

Disaster and "bizarre true outcome" titles tend to be phrased as "When [absurd thing] happened". Scam and heist content is rare in the list.

### 2e. Title patterns (verified on the 83-title list; top-10 vs bottom-10 not possible)

- ALL-CAPS emphasis on exactly one word: very common.
- Openers "When ...", "How ...", "Why ...", "The [superlative] ...".
- Frequent ellipsis and "?!"; flags/emoji inline; "[No AI]" appears on about 15 titles.
- Humour or opinion in title ("Sieging Castles SUCKS actually...", "Japan was kinda Evil...", "Solving the GREENLAND issue with HISTORY").
- Titles are casual, with no subtitle colon structure.

### 2f. Top thumbnails viewed (five; saved in scratch, not in repo)

| Video | What the thumbnail shows |
|---|---|
| ENTIRE History of ROME | Close-up sobbing helmeted face foreground, bleeding-heart plaza behind with a crowned figure and fallen citizens; bright daylight, cartoon-outline style |
| WW2's BEST Soldiers | A grinning paratrooper in mid-air, burning plane behind, orange clouds; extreme joyful expression against danger |
| Ancient World Wonders | Seven Wonders as a clean 3D-ish cluster on a map-globe, white background, no characters |
| Philosopher Everyone Hates | Conspiracy-board polaroid labelled NIETZSCHE, face scribbled out in red; dark moody palette |
| The Jesus Problem | Small figures on a bright dotted white floor: soldiers, a red devil, a robed king, with long shadows; minimal text-free tableau |

Common: strong silhouettes, one saturated colour dominating, no or one word of text, character expression as the hook. Style is Historically's own (rounded blank "egg" faces, dynamic angles); do not imitate it.

## 3. Deep reads

### 3a. The ENTIRE History of ROME [No AI] (verified, secondhand transcript)

Source: sozai.app AI transcript with timestamps; duration 38:25; one narrator, no other voices. Everything here is the transcript site's rendering as summarised for me; quotes are two short lines at most.

**Cold open (0:00-1:00).** 0:00-0:13 quick frame (Kingdom, then Republic) lands on Alba Longa 771 BC. 0:13-0:43 a usurper pushes out his brother and removes heirs, narrated as a sitcom plot. 0:48-1:16 the pregnancy set-up, played as an absurd family argument with mock dialogue. Pattern: deadpan summary, aside, escalating joke. No logo, no channel intro, no "today we will".

**Structure.**

| Time | Section | Turn |
|---|---|---|
| 0:00-5:26 | Myth: origins, wolf, founding quarrel | Ends on city founded over a brother's corpse |
| 5:41-9:15 | Kingdom: asylum city, Sabine women, seven-kings montage | Switch to Republic |
| 9:25-12:23 | Republic: Gallic sack as "villain origin", Punic Wars as sequels | Expansion |
| 12:23-16:42 | Caesar rise and fall; Antony and Octavian | Assassination backfires |
| 16:42-17:52 | Sponsor "break" (~44%) | Returns via "All roads lead to Rome" |
| 17:57-~31:00 | Empire: Augustus, Teutoburg, Year of Four Emperors, third-century crisis | |
| ~31:00-37:37 | Decline: Tetrarchy, Constantine, splits, Goths and Huns, 476 | |
| 37:37-38:23 | Byzantium survives; promise of a future video; second sponsor plug | |

New question or joke rate (estimate from transcript timestamp density, about one every 6-15 s): high, but I could not count jokes per minute precisely. Roughly 4-8 comic beats per minute in dense stretches (my estimate, low confidence).

**Voice and humour.** Irreverent, comedic. Anachronistic references (Better Call Saul, JoJo, Star Wars, Pokémon cards, Tinder, Thanksgiving dinner), stage-direction asides in brackets, written sound cues, emoticon annotations, deadpan understatement after grim events (Teutoburg, Gallic sack). Running gags: an "EXTRA long facts" bit, Waldo callbacks, a "Byzantine" hot take, Remus's ghost, "Papa Mars". Scorekeeping ("1-0 for Rome", "2-0").

**Dramatisation.** Invented exchanges throughout (bird-omen contest, banter about no laws yet). Register shifts slightly more dramatic for the Sabine women and Varus/Arminius, then jokes resume. Speaker attribution is sometimes unclear in the transcript.

**Facts and hedging.** The narrator treats the foundation myth as possibly unreal while joking about it anyway. I could not verify sourcing or on-screen citations from the transcript.

**Ending.** No thematic landing: it closes on Byzantium surviving, a promise of another video, then a sponsor call to action and a member/subscribe ask. (Contrast: our films end on the caught-out/verdict beat, so do not copy this.)

**Recurring devices.** Callbacks, scorekeeping, chapter-style game-show framing ("Spin the wheel of misfortune", "Timer please?"), rhetorical question into a pivot.

### 3b. and 3c. The other two most-viewed long videos: NOT DONE

The tracker-reported next two long videos ("WW2's BEST Soldiers...", "What happened to the Ancient World Wonders?" or the 12.8M potatoes video depending on tracker) could not be read: yt-dlp subtitles were blocked, and guessed third-party transcript URLs returned 404. No claims about their structure are made here. If the creator wants these, options: run yt-dlp from a different network/with cookies (needs a decision from the user), or paste transcripts manually.

## 4. Creator-stated process

Nothing found. Searches for interviews, Patreon, X or community posts returned only unrelated creators. The only first-party-adjacent signals are on the channel itself: the "[No AI]" tag on many titles (a stated positioning against AI-generated content, in the context of YouTube's 2025-26 "inauthentic content" demonetisation worries, which hit other hand-animated channels) and a "[Members]" tag for member-only uploads. CreatorDB's note that there are two contact emails and a paid membership suggests a small team; that was an AI inference on that site, not confirmed.

## 5. What NOT to copy (to stay original)

- Their character design: blank rounded "egg" heads, scribble-face motif, their rendering style and palette. Ours stays house-style (big heads, pear bodies, block brows).
- Their running gags and callbacks: Waldo, "EXTRA long facts", "Byzantine" hot take, "Papa Mars", "1-0 for Rome" scoreboard phrasing, "Spin the wheel of misfortune", "Timer please?". Invent our own recurring bits from our own cast (clerk, cat, verdict stamp).
- Their joke lines and invented dialogue, and any title phrase as a template ("The ENTIRE History of X", "[No AI]" tag as a copied badge). We may say we use no AI footage only if true for us and documented; our voices are synthetic, so do not claim "No AI" at all.
- Their sponsor pattern (mid-roll break and outro plug): we have no sponsors; an outro plug also breaks our "no outro" rule for Shorts, and a non-thematic ending contradicts our catch-out ending.
- Their topic selections where they are a direct take on one story (e.g. the Fanta, kamikaze, potato videos); if we cover the same true story, source it ourselves and shape it differently.
- Their length: their breakout is a 38 min survey; ours is a single story in 8-10 min.

## 6. Suggested next steps (decisions for the creator)

1. If we want real per-video data, the options are a retry from another network, a cookies file from the creator's browser, or manually exporting Studio-free public numbers; each needs the creator's say-so, and the cluster IP is currently blocked.
2. Adopt lessons 1-7 into `.claude/skills/film` after approval; lessons 8-9 into packaging gate.
