# Stage 4: the script and the comedy pass

Starts only after the spine and the packaging are approved. The script is a table of scenes, written as a comedy movie, not a narrated documentary.

## Format (script-vN.md)
One row per shot or beat:
| # | time | SEE: picture + visual gag (motion, take, prop, timing) | HEAR: speaker + exact line | SFX / music | claim IDs |
- Speakers: NARRATOR, named historical characters, MR. SURE (one interruption max), PROOF (rare).
- Every row has a SEE entry that is funny or moving the story on its own. A line that only works heard is not finished: find its picture.
- Scene header for each new place/time: where, when and why we're here, said inside the scene, in one line.
- Word budget: count the narrator at about 175 wpm average (quick story lines ~180, slower punchlines and big moments); dialogue lines short. Count words per act and total; the timing column must add up.

## Writing rules
**Story**
- Facts first, jokes layered on (Horrible Histories: "if you go the other way round the joke will always take precedence"). The comedy comes from the events and the characters, not from a narrator commenting on them.
- Show, don't caption. The narrator tells, the picture proves or contradicts it (the gap between the two is the joke engine: "The security was excellent." / a guard asleep).
- Characters speak in their own comic trait (story.md step 4). Cover the names: you can tell who is speaking.
- Dialogue: real quotes where they exist (tagged), invented lines that dramatise real events otherwise. Never an invented event, motive or claim.
- Start scenes late, end them early, each ends on a button (a joke, a reveal or a new question).
- Explain the unfamiliar with a modern analogy from the viewer's world, in one line, inside the scene (a white smock in 1911 = a hi-vis vest today). Cheap, fast, and it is also a joke. (Pattern seen on Historically, docs/research-historically-2026-11.md.)
- After anything grim, one flat deadpan line, then move on. Never milk it.

**Feel like a movie, not a lecture**
- Narration: conversational, witty, confident. Dialogue: short, memorable, in character. Humour: mostly situational and visual. Music: cinematic, with a comic change at each reversal. Transitions: match cuts, visual callbacks, reveals.
- Don't narrate what the viewer can see. If he's unscrewing a doorknob, the screwdriver squeaks and the narrator stays quiet.
- Give the big moments room: a held beat before and after every reveal and the central-question moments, even in a fast film.
- Gag tiers: only 2-3 gags get a full sequence; the rest are one shot or background. The audience follows the protagonist, not the next gag.

**Jokes** (from Smith's sitcom mechanics in `sw-sitcom-comedy` 三, and jwynia's joke-engineering, MIT)
- Setup sounds normal and believable, then gets one beat of development (a complication); the punchline turns in a direction we weren't steered toward, and makes sense afterwards.
- Punch word last. Stop talking after the joke.
- Toppers: one setup may get up to two escalating punchlines, never three.
- Running gags: 2-3 callbacks across the film, each with a new layer; the last one flips or pays off big. Plan them in the spine (e.g. the empty wall's ever-growing crowd).
- Irony gradient: huge effort / tiny importance; perfect precision / wrong target; flawless execution / pointless task. History is full of these: find them.
- Go literal, go bigger, small true details get big laughs.
- When a joke won't come, fix the setup, not the punchline.
- Diagnose dead jokes: too obvious (extend the distance), too obscure (add one cue), thin (layer a second connection), over-explained (cut the last clause), bloated setup (compress), forced voice (say it the way the character would).
- Every joke must be funny, serve the story, and not make a character we need hateful (Reiss). Edgy is fine; punching down, slurs and sexual content are not.

## Density and retention pass (count, don't estimate)
- [ ] Something new every 6-15 s: a joke, a reveal or a new question. Mark any 15 s stretch without one and fix it.
- [ ] ~3 laughs per minute (25-30 for 9 min), at least a third of them visual-only. Mark each in the table with ★ and count per minute; the first 90 s must already hit the rate.
- [ ] Laughs are spread evenly; no minute with zero.
- [ ] A pattern interrupt at least every ~60 s (new place, music change, Mr. Sure pop-in, a style switch such as a newspaper montage or a map), with a strong one near the middle.
- [ ] Every open loop from the spine's loop map opens and closes where planned.
- [ ] Each minute passes "why would someone keep watching right now?" Write the answer in a margin column for each minute.
- [ ] No line repeats information the viewer already has. Cut, cut, cut.
- [ ] Mute test: the reveal, the midpoint twist and the payoff land with the sound off.
- [ ] Mid-roll points marked; each sits right after a cliffhanger.
- [ ] Every row has claim IDs or is pure comedy business with no factual content.

## Table read before the creator sees it
Generate a quick TTS read of the script (narrator + character voices, voice/tts.py via Slurm) and listen for: lines that are hard to say, jokes that need a pause the timing lacks, names that are mispronounced (add them to the pronunciation list in sound.md), stretches that drag. Revise into a new version. Then send the creator the script plus the counts above.

## Narrator voice: the Historically lesson (creator, 2026-11-24)
Learned from Historically's transcripts (we learn the devices, never copy their lines or bits). Facts and events still carry the comedy; these are the seasoning.
- **Write it spoken, not written.** Short pieces, contractions, casual openers ("So…", "Yep.", "Slight problem, though:", "The catch?"). Read every narrator line aloud: if nobody would say it that way, rewrite it.
- **Dry one-line buttons after an absurd fact** ("Lucky guy. Or so he thought."). One to four words, flat, never explained. At most one every 30-40 s, and never two in a row.
- **Modern analogies for old systems** ("a phone with a million contacts and no search bar"). Only when they make an old idea instantly clear.
- **Thought bubbles in a line** ("Peruggia's like: 'Wait, what?'") and labels ("Spoiler:", "a whopping…").
- **Running bits and callbacks** (the "Sorry, I mean…" name-correction pattern; a counter).
- **Stretched words** ("a veeery expensive") once or twice a film, on the punch word.
- **Never:** "haha" or written laughter, shouted meme words, fake TTS laughs, jokes on real people's names, or an aside that adds a fact or claim the sources don't support.
- Budget: about 8-12 asides in a 9-minute film. Mark each in the script so the voice pass treats it as a button.
