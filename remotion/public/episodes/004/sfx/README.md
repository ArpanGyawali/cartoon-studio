# Sketch #004 "Delete for me" SFX kit

All files are original, synthesised in-house by `remotion/scripts/make_sfx_sketch004.py` (numpy/scipy, no third-party audio,
deterministic seeds), 48 kHz mono 24-bit WAV, high-passed for phone speakers, trimmed tight, peak-normalised
to -3 dBFS. Every file is logged in `brand/sound-credits.md`. Rebuild from remotion/:
`scripts/slurm.sh --cpus 2 --mem 4G --time 00:10:00 -- 'python3 scripts/make_sfx_sketch004.py'`.

| File | Shot | Cue | Duration | Peak | Source |
| --- | --- | --- | --- | --- | --- |
| notif_ping.wav | 1 | light chat ping (x3, rapid) in the hook | 0.32 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch004.py `notif_ping` |
| notif_big.wav | 6 | the boss notification: bigger, lower ping with ring-out | 0.90 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch004.py `notif_big` |
| tap_tap.wav | 1 | frantic thumb taps on glass (6 taps, 0.6 s) | 0.58 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch004.py `tap_tap` |
| msg_pop.wav | 5 | soft pop per chat message (x4) | 0.11 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch004.py `msg_pop` |
| sip.wav | 4 | Mum's long slow chai sip (the sip beat) | 1.12 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch004.py `sip` |
| slurp.wav | 6 | off-screen exaggerated chai slurp (last beat) | 1.22 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch004.py `slurp` |
| phone_whoosh.wav | 5 | Mum turns the phone to camera | 0.36 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch004.py `phone_whoosh` |
| mug_clink.wav | 4 | chai mug set down on the counter (soft) | 0.17 s | -3.0 dBFS | synth: remotion/scripts/make_sfx_sketch004.py `mug_clink` |
