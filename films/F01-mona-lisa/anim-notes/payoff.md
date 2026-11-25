# Payoff (ACTS[5], rows 69-70): animation notes, 2026-11-24
Render: renders/f01/anim/payoff-v1.mp4 (737 frames, last 30 black). Code: acts/Payoff.tsx + acts/payoff/. Same render script with ACT=payoff.
- 69 (hotel.tsx): he strolls up whistling; the clerk reads a front page with his face on it; double take at the sign, then moved ("after her"); eyes over the page, photo / man / photo / man, paper dropped, arms folded; two tiny lawyers vouch; eye-roll, a resigned "after you", flat look to us.
- 70 (window.tsx): his reflection becomes patriot / thief / rich on the words (callback to row 9), both shrug at us; sign and postcard; Proof walks in, looks at the postcard, at us, slow-blinks, taps it flat before "didn't want him", stares, plucked note, black.
- No character lines, so no bubbles. The narrator's "he went back" etc. stay in the pill.
Changed from the script: the reflection gag is our addition (illustrates the question, adds no event); the clerk reads a paper headed LA GIOCONDA (invented prop page). The "after you" gesture stands in for the staff giving way. Check the creator likes both.
Weak: the sign reads as renamed only from the narration (no visible repainting; the wet-paint drips looked like glitches and were cut); Proof's walk-to-sit pose blend is a little odd around frame 540; the caption slightly overlaps the window at "Either way".
Not checked: sound by ear; motion at full speed.
Shared-file bug worked around: FlorenceHotel front's wall ends at x 1550 but its window runs to 1640 (payoff/wall.tsx extends it). Shot's clamp also limits focus near the frame edge (clamp={false} used).
