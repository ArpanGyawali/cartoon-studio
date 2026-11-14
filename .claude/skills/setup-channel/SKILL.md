---
name: setup-channel
description: One-time setup of this cartoon channel repo. Use when the user says "set up this channel", "setup", "get this repo ready", or opens the repo for the first time. Checks the environment, initialises git, installs the Remotion skills, creates the Remotion project and the minimum animation kit, then offers to start the first reel.
---

# Set up the channel

Work through the steps in order. After each step say in one line what happened. Never skip a failed step silently; stop and tell the user exactly what to do.

## 1. Run the checks
Run `bash scripts/setup.sh` and read the output. It checks Node 22+, initialises git with a first commit, creates `.env`, and lists which tools and skills are present.
- If Node is missing or older than 22, stop and give the install command for the user's system (nvm or conda). Everything else depends on it.

## 2. Remotion skills
If any of remotion-best-practices, remotion-create, remotion-markup, remotion-render or remotion-studio is missing:
- First run `npx skills --help` to find the non-interactive flags, then install `remotion-dev/skills` for Claude Code only, at project scope, selecting: remotion-best-practices, remotion-create, remotion-markup, remotion-captions, remotion-multimedia, remotion-render, remotion-studio, remotion-docs.
- If it can only run interactively, ask the user to run `npx skills add remotion-dev/skills` in their own terminal, tick those eight, choose Claude Code and project scope, then say "done".

## 3. Plugins only the user can install
Slash commands cannot be run by you. Ask the user to type these in Claude Code, then continue:
- `/plugin install skill-creator@claude-plugins-official`
- `/plugin install frontend-design@claude-plugins-official`
They are helpful, not required. If the user skips them, carry on.

## 4. Optional command-line tools
For each MISSING tool in the script output, say what it is for and give the install command for the user's OS. Only ffmpeg is needed for the first reel. Do not install system packages without asking.

## 5. Brand basics
Ask the user, in one message:
- the channel name and handle (or keep "TBD" for now),
- five quick questions to finish `brand/characters.md` (the clerk's catchphrase, his tic, what he looks like, the cat's look and name, anything he must never do).
Write the answers into `brand/brand.json` and `brand/characters.md`.

## 6. Create the Remotion project
Using the remotion-create and remotion-best-practices skills, create the project in `remotion/`:
- 1080x1920, 30 fps default composition; a 1920x1080 preset for long videos.
- `src/theme.ts` reading the tokens in `brand/style.md` and the name in `brand/brand.json`.
- A safe-zone overlay component that can be toggled.
- Folders: `src/rigs`, `src/sets`, `src/props`, `src/text`, `src/episodes`.
Run `npm install` there and confirm Remotion Studio starts.

## 7. Build the minimum kit
Use the rig-builder skill and build only this:
- Clerk rig (idle, blink, point, shrug) and cat rig (sit, look, paw-push).
- The night office set.
- Text: question card, caption pill, stamps (CASE #, THIS ACTUALLY HAPPENED, REPORTED, ALLEGED), 3-second guess ring, end card with next-case tease.
- A `KitPreview` composition showing all of it. Ask the user to look at it in Remotion Studio and approve or request changes.

## 8. Commit and report
Commit with the message "Setup: Remotion project and minimum kit". Then print a short checklist of what is done and what the user still has to do by hand:
- create the Instagram, Facebook Page, YouTube and TikTok accounts with the chosen handle,
- add three CC0 sounds (stamp, buzz, cat) to `remotion/public/sfx/` and log them in `brand/sound-credits.md`.

## 9. Offer the first reel
Ask: "Ready to make Case #001? I suggest R01, the missing dollar riddle." If yes, follow the workflow in CLAUDE.md starting at beat-sheet for backlog id R01.
