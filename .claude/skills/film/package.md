# Stage 3: packaging (title + thumbnail before the script)

Long-form lives on clicks from Home and Suggested. If we can't write a title and thumbnail a stranger would click, the story or its angle isn't ready.

## Make
1. **12+ title options**, then cut to 3. Rules (YouTube Help + our tests):
   - Accurate: the film must pay the title's promise in full. No bait the film doesn't deliver.
   - Key words first; under ~60 characters; the strange part is in the title, not a generic "The Story of".
   - One style per title: intriguing ("He Stole the Mona Lisa. Nobody Noticed for a Day.") or searchable ("The Mona Lisa Heist (1911) Explained, Badly"). Pick on purpose.
   - Never sell difficulty or a list; sell the absurd true outcome.
   - One emphasised word in capitals is allowed ("The Plumber Who HELPED Steal the Mona Lisa"), at most one per title. Our own templates only: don't reuse another channel's title formulas word for word.
2. **3 thumbnail concepts** designed as a PAIR with the title: the thumbnail shows, the title says something different (never repeat the title's words in the thumbnail).
   - One big face caricature with a strong held expression + one absurd object, 3 elements max, one saturated background colour, a strong silhouette.
   - ≤ 3 words of text, or none. Reads at 160 px wide. The thing the title names (F01: the Mona Lisa) must be a big recognisable face or object; check at 360, 168 and 120 px wide. Size must not break the story of the picture: a thief HIDES the thing (on the far side, his body between it and the other person), never holds it up like showing it. Render and check with `scripts/film-thumbs.sh`. Channel palette, high contrast, rule of thirds.
   - Mr. Sure only if his face is the funniest option.
3. **The first 30 seconds check**: write the cold open's first line and first image next to each pair. The opening must feel like it continues the thumbnail (viewers leave in seconds when it doesn't).
4. **Description draft**: two sentences, "dramatised" note, sources list, chapter markers only if they don't spoil the twists (default: none).

## Gate
Show the creator the 3 title + thumbnail pairs (rough sketches or a still from the style board) with a recommendation. After approval, the chosen pair is locked in package-vN.md and the cold open in the script must match it.
At upload: use YouTube's Test & Compare with the 2-3 thumbnails. Check CTR on Home/Suggested and the "still watching at 30 s" figure after 24 h.
