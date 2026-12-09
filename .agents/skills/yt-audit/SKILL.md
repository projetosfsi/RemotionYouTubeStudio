---
name: yt-audit
description: >-
  Audit an existing YouTube channel end to end - packaging, consistency, the first
  fifteen seconds, and what to fix first. Use for "audit my channel", "why
  isn't my channel growing", or "review my videos". If the user pastes only a channel URL
  without asking for an audit, ask whether they want a channel audit (`yt-audit`) or
  new video ideas (`yt-discover`).
---

# yt-audit

An audit that lists twenty problems is a way of avoiding the one that matters. This ends in ONE fix.

## Before you write

1. Read the active channel profile in `channels/<slug>.md` (see `AGENTS.md`). That is the user's voice profile: how they talk
   on camera, the words they never use, who they are talking to, what they will not claim. If it
   does not exist (or is `status: rascunho` / `parcial`), ask for **three of their own videos**, read or transcribe them, infer the voice,
   and update `channels/<slug>.md`. A script in the wrong voice is worse than no script, because they have to
   read it out loud.
2. Never invent a number, a result or a source. If a figure would strengthen it and you do not have
   one, ask for it or write the line without it.

## What to look at, in this order

1. **The last ten titles, as a set.** Read them as a list, the way the channel page shows them. Do
   they promise different things? Run them through `py -3.12 .agents/skills/yt-publish/titlescore.py --titulo "..."`. A channel where every
   title is the same shape has a format problem, not a title problem.
2. **The thumbnails, at feed size.** Shrink them. What survives? If three of them are unreadable at
   that size, that is the fix and nothing else matters yet.
3. **The first fifteen seconds of the three most recent.** Transcribe them and score with
   `py -3.12 .agents/skills/yt-script/hookscore.py --hook "..."`. This is where most channels lose.
4. **Upload rhythm.** Not frequency - CONSISTENCY. Six videos in one week and then nothing for a
   month is worse than one a fortnight forever.
5. **The retention shape**, if they can export it. `/yt-retention`.

## What to hand back

- The single biggest fix, named, with what to do this week.
- Three things that are already working, so they do not break them. Be specific; "your energy is
  good" is not an observation.
- What NOT to do yet, and why.

- Save post-publication video findings in `videos/<slug>/07-pos.md` (CTR by source: Home/Search/Suggested, 30s retention, Test & Compare winner) and record durable lessons under `## Aprendizados` in `channels/<slug>.md`.
- Never open an audit with praise you do not mean, and never end one with a list of twenty things.

## The gate

Nothing here publishes. This skill writes and you publish. Every output ends in a block the user
copies, and the last line of every run is the question: **ship it, or change it?**
