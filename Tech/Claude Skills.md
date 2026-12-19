---
tags: [tech, claude]
category: "Tech"
updated: "2026-12-19"
---
# Claude Skills

Back to [[00 Tech Index]]

The team's Claude slash commands, ready to copy. Each one is a short SKILL.md that points to a vault note, so the note holds the rules and the skill never goes stale. The standing rules every session follows are in [[Team Rules for Claude]].

## The team's skills
| Command | What it does | Use it in |
| --- | --- | --- |
| `/fixbugs [words] [area] [max:N]` | Fixes the open bug reports, worst first, by following [[Fixing Reported Bugs]] | Vault |
| `/showbranch <worktree, branch or main>` | Shows a branch in Studio on the live port 34872, playtests, hands Studio back to main. Follows [[Rojo Ports]] | Game repo |
| `/logchange [what changed]` | Records a finished change: Changelog entry, the affected note, To Do, bug or suggestion | Both |
| `/vaultcheck` | Runs the vault check and fixes broken links, missing index lines, front matter and duplicate names | Vault |

## How to install
- **In the vault, Claude Code:** nothing to do. The skills are in `.claude/skills/` and sync to everyone.
- **In the game repo or anywhere else, Claude Code:** copy each skill you want into `~/.claude/skills/<name>/SKILL.md` on your own PC (Windows: `C:\Users\<you>\.claude\skills\<name>\SKILL.md`). Then it works in every folder. /showbranch and /logchange are the ones to copy for game work.
- **claude.ai:** make a folder named like the skill with `SKILL.md` inside, zip the folder, and upload it under Settings > Customize > Skills.

When a skill changes, update its file in `.claude/skills/` and this note by hand. Nothing updates this note for you. Members who copied it to `~/.claude/skills` copy it again.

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

## /showbranch
File: `.claude/skills/showbranch/SKILL.md`

```markdown
---
name: showbranch
description: Show a game branch or worktree in Roblox Studio through the one live Rojo port (34872), then hand Studio back to main. Use when someone types /showbranch or asks to see a branch in Studio.
argument-hint: "<worktree folder, branch, or main>"
---

Branch to show: $ARGUMENTS. Find the Scroll For Memes vault (the ScrollForMemesVAULT folder, usually next to the game repo). Read its Tech/Rojo Ports.md in full and follow "Showing a branch in Studio". Never ask anyone to connect Studio to a port other than 34872.
```

## /logchange
File: `.claude/skills/logchange/SKILL.md`

```markdown
---
name: logchange
description: Record a finished change in the Scroll For Memes vault - Changelog entry, the affected note, To Do, bug or suggestion. Use when someone types /logchange or asks to log, note down or record a change.
argument-hint: "[what changed]"
---

Change to record: $ARGUMENTS (empty means the work just done in this session). Find the Scroll For Memes vault (the ScrollForMemesVAULT folder, usually next to the game repo). Read its CLAUDE.md in full and follow "After every change" and "Keeping the vault in order". Then run `node Assets/tools/check_vault.js` there and fix what it reports.
```

## /vaultcheck
File: `.claude/skills/vaultcheck/SKILL.md`

```markdown
---
name: vaultcheck
description: Check the Scroll For Memes vault for broken links, notes missing from an index, missing front matter and duplicate names, and fix them. Use when someone types /vaultcheck or asks to tidy or check the vault.
---

Find the Scroll For Memes vault (the ScrollForMemesVAULT folder, usually next to the game repo). Read its CLAUDE.md, then run `node Assets/tools/check_vault.js` there. Fix each problem by following the vault's rules: fix links without adding folders, add index lines that say what the note answers, never rename or delete a note someone may be editing. Run the check again until it passes, then add a Changelog entry if you changed anything.
```

## Skills from the game repo's plugins
The game repo (ScrollForMemesRojo) turns on the `roblox-dev` plugin in its `.claude/settings.json`. Claude Code offers to install it the first time you open the repo: say yes. Nothing to copy. Its skills load by themselves when the work fits. The ones we use most:
- `roblox-dev:rojo-workflow`: where files go, rojo serve, worktrees, syncback
- `roblox-dev:luau-style-guide` and `roblox-dev:code-comments`: how we write Luau
- `roblox-dev:game-architecture`: the Module Loader system layout
- `roblox-dev:roblox-testing`: Jest specs in Studio and CI
- `roblox-dev:game-ui-design` and `roblox-dev:vide`: UI. Remember the UI approval rule in [[Team Rules for Claude]].

## How to add a skill
1. Write the rules as a vault note first, if they are more than a few lines.
2. Make `.claude/skills/<name>/SKILL.md` with front matter (`name`, `description` saying when to use it, optionally `argument-hint`), and a body that points to the note.
3. Add a row to the table above and its full text below.
4. Add a [[Changelog]] entry.
