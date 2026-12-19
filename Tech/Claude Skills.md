---
tags: [tech, claude]
category: "Tech"
---
# Claude Skills

Back to [[00 Tech Index]]

The team's Claude slash commands. Each one lives in `.claude/skills/<name>/SKILL.md` in this vault, so it syncs to everyone.

| Command | What it does |
| --- | --- |
| /fixbugs [words] [area] [max:N] | Fixes the open bug reports, worst first, by following [[Fixing Reported Bugs]] |

When a skill changes, update this note by hand. Nothing updates it for you.

## /fixbugs
File: `.claude/skills/fixbugs/SKILL.md`

```markdown
---
name: fixbugs
description: Fix the vault's open bug reports, worst first. Use when someone types /fixbugs or asks to fix reported bugs.
argument-hint: "[words] [area] [max:N]"
---

Only these bugs: $ARGUMENTS (empty means all). Read Tech/Fixing Reported Bugs.md in full and follow it.
```

The rules live in [[Fixing Reported Bugs]], not in the skill. Change that note to change how bugs get fixed.

## How to add a skill
- **Claude Code, for the whole team:** make `.claude/skills/<name>/SKILL.md` in the vault. It syncs to everyone. Add a row to the table above and its full text below.
- **Claude Code, just for you:** put it in `~/.claude/skills/<name>/SKILL.md` on your own PC.
- **claude.ai:** make a folder named like the skill with `SKILL.md` inside, zip it, and upload it under Settings > Customize > Skills.

A SKILL.md starts with front matter (`name`, `description`, optionally `argument-hint`), then the instructions. Keep the instructions short and point to a note for the details, so the note stays the single source.
