---
name: story-scout
description: Find and rank story candidates for the week across the four pillars (history, odd true stories, real news, riddles and tales) and update backlog/stories.csv. Use when planning the week or when the backlog runs low.
---

# Story scout
1. Pull candidates: Google Trends RSS (https://trends.google.com/trending/rss?geo=US), UPI Odd News RSS (https://rss.upi.com/news/odd_news.rss), Wikipedia "On this day" (https://api.wikimedia.org/feed/v1/wikipedia/en/onthisday/selected/MM/DD), plus anything the creator pastes in (comments, viewer requests).
2. Keep only stories that pass all five tests: an odd question can be asked in under 12 words; the obvious guess is wrong; the true answer can be SHOWN in one image within about 2 s; the core fact is solidly reported (likely to reach "confirmed"); nobody is hurt in a way that makes laughing feel wrong.
3. Score 1-5 on hook, visual payoff, sendability (would someone DM it to a named friend?), named anchor (a known person, brand or animal for frame 1), shelf life, and ease with existing rigs and sets. News items also get a freshness note (post within 48 hours or drop).
4. Add rows to backlog/stories.csv with id, pillar, format, hook, payoff and what needs verifying; note the hook type (question / statement / visual-oddity) in the hook so weekly-report can compare them.
5. Reply with the top 5 for the week, keeping the mix: mostly history and odd stories, one news slot, at least one viewer request when there is one. Riddles are single reels, never compilations.
Never invent a story or a detail. If a feed is unreachable, say so.

## Lessons from Case #001 (see docs/production-playbook.md)
- Prefer stories with a real middle: at least 6 showable beats (attempts, complications) with their own visual gags. A single-twist fact is a quick reel, not a full reel.
- Prefer stories with a readable primary source (Hansard, archives, court records): it gives a reveal moment and a solid pinned comment.
- Score "who-to-send-it-to" and "funniest true middle beat" alongside hook and payoff.
