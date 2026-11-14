# Voice audition script (Nov 2026)

Audition copy only, not a broadcast script: the Great Wall line is the well-known "visible from space" myth,
used because it is generic and harmless. Fact-check it like any other claim before it goes in a reel.
Numbers are spelled out. One short sentence per generation call (voice/tts.py splits on sentence ends).
The rendered copy lives in `plan.json`; keep both in sync.

## Mr. Sure (the clerk)
Smug and warm, never mean. Slows down when he is sure (~140 wpm), deflates when caught.

| id | delivery | line |
| --- | --- | --- |
| ms01_easy | catchphrase candidate, smug | Easy. |
| ms02_obviously | catchphrase candidate, smug | Obviously. |
| ms03_iknow | catchphrase candidate, smug | I know this one. |
| ms04_wrong | confident wrong guess (beat after "Easy.") | Easy. The Great Wall is visible from space. Everyone knows that. |
| ms05_aside | smug aside | Honestly, they should let me run this place. |
| ms06_huh | caught out, deflated | Huh. |
| ms07_new | caught out, deflated | Okay, that's... new. |
| ms08_setup | fast setup, neutral (~160-170 wpm) | Right. Case fourteen. Let's see what we've got. |

## Narrator (setup and reveal, if the show uses one)
Clear, dry, witty and quick. Not documentary-solemn.

| id | delivery | line |
| --- | --- | --- |
| nr01_setup | fast setup | Case fourteen. Can you really see the Great Wall from space? |
| nr02_reveal | dry reveal | From orbit, the wall is very hard to spot with the naked eye. It's long. It's just not very wide. |
| nr03_tag | dry tag | Mr. Sure remains, as ever, completely sure. |

## Turbo extras (reaction clips only)
Chatterbox-Turbo reads paralinguistic tags but ignores exaggeration and cfg_weight, so it is only tried
for short reactions: `Easy. [chuckle]` and `Obviously. [laugh]`.

Proof (the cat) is silent: no lines.
