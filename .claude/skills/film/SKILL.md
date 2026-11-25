---
name: film
description: Make a long-form film (8-10 min, 1920x1080): one extraordinary true story told as a comedy movie. Runs the gated pipeline research -> story spine -> packaging -> script + comedy pass -> storyboard -> rough cut -> animation -> score -> QA, with a creator approval at each gate. Use when the creator says "start the <story> film", "next film", or works on anything in films/.
---

# Film pipeline ("True story. Movie treatment. Comedy delivery.")

Read first: **[defaults.md](defaults.md)** (everything F01 already decided, with the commands; start from it), CLAUDE.md (Facts, Real people, Style), docs/production-playbook.md section 13, and memory `long-video-format`. One folder per film: `films/FNN-slug/` (copy `films/_template`). Save every revision as a new file (`script-v1.md`, `script-v1.1.md` ...); never edit an approved file in place.

The bar: a viewer who clicked out of curiosity must not find a single place to leave. Every stage below ends at a gate. Do not start a stage until the previous gate passed and, where marked **[creator]**, the creator approved it in this conversation.

| # | Stage | Output in films/FNN/ | Detail | Gate |
|---|---|---|---|---|
| 1 | Research + fact-check | `story-research.md`, `sources.md` | fact-check skill, film scale | verdict READY |
| 2 | Story spine | `spine-vN.md` | [story.md](story.md) | spine tests pass **[creator]** |
| 3 | Packaging | `package-vN.md` | [package.md](package.md) | a title + thumbnail we'd click **[creator]** |
| 4 | Script + comedy pass | `script-vN.md` | [script.md](script.md) | all script checks pass **[creator]** |
| 5 | Storyboard | `storyboard/` stills, `sets.md` | [production.md](production.md) | **[creator]** |
| 6 | Voices + rough cut | `voice/`, rough-cut render | [roughcut.md](roughcut.md) | watched end to end, no drag **[creator, unless told at the storyboard gate to run straight through]** |
| 7 | Animation | Remotion `src/films/FNN/` | [production.md](production.md), scene-composer + rig-builder skills | per-act review |
| 8 | Score, SFX, mid-rolls | `sound.md` | [sound.md](sound.md) | mix targets met |
| 9 | QA + publish | `PUBLISH.md`, renders | render-qa skill + [package.md](package.md) | mute test, facts, safe area |
| 10 | Review | `analytics/log.csv` row | section 13 review rule | after 24 h and 7 days |

## Who does what (CLAUDE.md orchestration)
- Work in the main session, one act at a time (creator, 2026-11-25: five parallel act agents on F01 used up the limits). A subagent only when the creator asks; verify every claim it reports against the files.
- The main session owns the spine, the jokes, the packaging and every message to the creator. Write the comedy yourself; a subagent may draft alternatives, never the final.
- Renders, TTS and installs run through Slurm (`remotion/scripts/slurm.sh`), never on the login node.

## Fact rules at film scale
- Narration and dialogue are written by us. Invented dialogue is fine; it may dramatise what happened but never add an event, motive or claim the sources don't support. Real recorded quotes are preferred and tagged with their claim ID.
- Every line in the script carries the claim IDs it depends on; a line with an event and no ID blocks the rough cut.
- "The story goes" wherever sources hedge; myths list from `story-research.md` never appears on screen as fact.
- Description says "dramatised" and lists sources (pinned comment too).

## Reference skills (vendored, MIT, read the relevant sections only)
- `sw-story-structure`: McKee progressive complications, Snyder/Field beats, section 十 (diagnostic checklist).
- `sw-sitcom-comedy`: section 三 (setup/punchline mechanics, toppers, runners, density), section 十二 (diagnostic checklist).
Both are written in Chinese with English terms; summarise what you use in English. Our distilled rules are in story.md and script.md, which win on any conflict.
