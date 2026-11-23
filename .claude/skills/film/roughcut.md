# Stage 6: voices and the rough cut (animatic)

The cheapest place to find a boring minute. A month of animation rides on this gate.

1. **Final voices first.** Generate all narration and dialogue with voice/tts.py (Slurm), using the voice cast logged in `films/FNN/voice/VOICE.md` and brand/sound-credits.md. Each real person's synthetic voice must not imitate their real voice. Creator-recorded lines go in `voice/creator/` with a note. After the rough cut is approved the VO is locked; changing it later re-times every act.
2. **Assemble**: storyboard stills timed to the voice files, simple moves only (pans, punch-ins, cuts), temp music and the key SFX, captions on. Render 1920x1080 at low quality via Slurm. File: `renders/FNN-roughcut-vN.mp4`.
3. **Watch it end to end yourself first** (frame grabs + the audio timing) and mark, per minute: laughs, loops open/closed, pattern interrupts, the "why keep watching now?" answer. Any minute that fails gets cut or rewritten, then re-render.
4. **Send the creator** the rough cut with a one-screen summary: length, laugh count per minute, the 3 weakest minutes and what was done about them, the mid-roll points. Ask them to note every moment they felt like skipping: those are cut or fixed before animation.
5. Gate: creator approves the rough cut. Only then animation starts.
