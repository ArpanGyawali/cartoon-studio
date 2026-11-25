# Cold open (ACTS[0], rows 1-9): animation notes, 2026-11-24
Render: renders/f01/anim/coldopen-v1.mp4 (1150 frames). Code: acts/ColdOpen.tsx + acts/coldopen/. Script: remotion/scripts/render-f01-coldopen.sh (ACT=coldopen, MODE=tsc|draft|final), using acts/coldopen/entry.tsx so other acts cannot break it.
- 1-2 (handle.tsx): ECU screwdriver, his sweating face in the brass knob; pull back; proud grin; the knob comes off; he and his reflection try a smile; eyes roll up as a cap-shaped shadow slides in.
- 3-6 (doorGag.tsx): the ActTemplate scene copied. Row 3 starts 20 frames later, with a plop onto the step.
- 7 (photo.tsx): the doorway freezes into a sepia photo, red pencil circles the painting on "Mona Lisa"; on "plumber" he comes alive in colour, then beams on "door".
- 8 (salon.tsx): guard's thumb; a day of light passes while he zips by three times with the same thumb.
- 9 (salon.tsx): title card hangs on her hooks, slips on "clumsiest", rights itself on "perfect"; hero / thief / rich Peruggias; the card bonks them on "thought", three pairs of eyes over the title.
- Bubbles for r004 (both), r005 and r008: coldopen/bubbles.ts.
Weak: about 1 s of empty wall before the title card and again at "Why do it?"; the title-card final hold is about 0.7 s (row length); row 7's opening two-shot has smaller faces.
Not checked: sound by ear; motion at full speed (grabs every 10-15 frames only).
Next: music at stage 8; watch once at speed; if needed cover the empty-wall beat.
Shared-file bugs worked around: TitleCard text overflows its card (own card drawn); ActTemplate stages not exported (copied).
