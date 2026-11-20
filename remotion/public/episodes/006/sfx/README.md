# Sketch #006 "I Can't Wait" SFX kit

All files except record_scratch.wav are original, synthesised in-house by `remotion/scripts/make_sfx_sketch006.py` (numpy/scipy, no
third-party audio, deterministic seeds), 48 kHz mono 24-bit WAV, high-passed for phone speakers, trimmed tight,
peak-normalised to -3 dBFS. record_scratch.wav is the Remotion SFX library file (https://remotion.media/record-scratch.wav),
unedited. Every file is logged in `brand/sound-credits.md`. Rebuild from remotion/:
`scripts/slurm.sh --cpus 2 --mem 4G --time 00:10:00 -- 'python3 scripts/make_sfx_sketch006.py'`.

| File | Shot | Cue | Duration | Peak | Source |
| --- | --- | --- | --- | --- | --- |
| phone_ring.wav | 1 | the phone rings (frame 0) | 0.48 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch006.py `phone_ring` |
| spring_whoosh.wav | 2 | he springs up off the sofa | 0.40 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch006.py `spring_whoosh` |
| chips_scatter.wav | 2 | the chips fly everywhere | 1.04 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch006.py `chips_scatter` |
| phone_pickup.wav | 1 | the call connects (frame 0) | 0.15 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch006.py `phone_pickup` |
| spritz.wav | 1 | cologne spritz, both sides of the neck (x2) | 0.28 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch006.py `spritz` |
| toss_clunk.wav | 1 | the tossed cologne lands off-screen | 0.18 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch006.py `toss_clunk` |
| match_strike.wav | 1 | match strike + flare, lights the candle | 0.70 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch006.py `match_strike` |
| candle_fff.wav | 3 | the candle goes out by itself on the last 'wait' | 0.55 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch006.py `candle_fff` |
| idea_ting.wav | 4 | his eyes land on the extinguisher | 0.80 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch006.py `idea_ting` |
| car_stop.wav | 5 | her car pulls up outside (through the window) | 0.61 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch006.py `car_stop` |
| door_bang.wav | 6a | he bursts out of his front door | 0.30 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch006.py `door_bang` |
| pin_ping.wav | 6a | the pin pings out of his teeth | 0.45 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch006.py `pin_ping` |
| foam_whoosh.wav | 6a, 6c | extinguisher blast (x2: house, neighbour) | 1.00 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch006.py `foam_whoosh` |
| door_creak.wav | 6b | the neighbour's front door opens | 0.75 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch006.py `door_creak` |
| can_pour.wav | 6c | the watering can pours while he is sprayed | 1.30 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch006.py `can_pour` |
| can_dribble.wav | 6d | the snowman's can still dribbling | 0.48 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch006.py `can_dribble` |
| pfft.wav | 6d | the last sad pfft onto his own shoe | 0.30 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch006.py `pfft` |
| foam_flick.wav | 6d | Proof shakes the foam off her head | 0.21 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch006.py `foam_flick` |
| car_door.wav | 6e | she gets out of her car | 0.36 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch006.py `car_door` |
| plop.wav | 6e | the foam cap slides off the snowman | 0.30 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch006.py `plop` |
| record_scratch.wav | 2-3 | record scratch on "period" | 1.26 s | -3.0 dBFS | Remotion SFX library `record-scratch`, unedited (see brand/sound-credits.md) |
