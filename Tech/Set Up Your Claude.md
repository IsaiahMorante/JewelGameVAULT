---
tags: [tech, claude]
category: "Tech"
updated: "2026-12-19"
---
# Set Up Your Claude

Back to [[00 Tech Index]]

A prompt a new member pastes into Claude so it sets itself up from this vault. Before you start, ask Isaiah to add your GitHub account to both private repos: ScrollForMemesVAULT and ScrollForMemesRojo.

## 1. Claude Code (desktop app or terminal)
Open Claude Code in the folder where you keep projects, for example `Desktop\RobloxProjects`, and paste this:

```text
Set me up to work on Scroll For Memes, a Roblox game, with the team's shared rules.

1. Make a folder ScrollForMemes here, and clone both private repos into it side by side, unless they are already there:
   - https://github.com/IsaiahMorante/ScrollForMemesVAULT (the Obsidian notes vault)
   - https://github.com/IsaiahMorante/ScrollForMemesRojo (the game code, Rojo)
   If a clone fails for access, stop and tell me to ask Isaiah for access.
2. In both clones, run: git config core.hooksPath .githooks (if the repo has a .githooks folder).
3. Read the vault's CLAUDE.md in full, then Tech/Team Rules for Claude.md, Tech/Rojo Ports.md and Tech/Claude Skills.md. Treat them as my standing instructions for this project.
4. Copy the skills that Tech/Claude Skills.md says to copy for game work (showbranch, logchange) from the vault's .claude/skills/ into ~/.claude/skills/<name>/SKILL.md, so they work in the game repo too. Don't overwrite a skill I already have with a different text without asking.
5. Save to your memory, in your own words, that for Scroll For Memes: the vault is where all notes, design and decisions go and its CLAUDE.md is read first; Studio's Rojo plugin stays on port 34872 and only tools\rojo-port live changes what it shows; always ask me before connecting to the Blender MCP; and always show me a proposal and wait for my approval before building any UI design or sound effect.
6. In the game repo, follow its README for the one-time tool setup (rokit install, pesde install, recommended VS Code extensions), and tell me anything I must do by hand.
7. In the vault, if .obsidian/graph.json does not exist yet, copy Assets/tools/graph-preset.json to .obsidian/graph.json (it is git-ignored, so this changes nothing shared).

8. Finish with a short list: what you did, what failed, and what I still do by hand. Include the Obsidian steps from the vault's Tech/Joining the Vault.md (open the vault folder in Obsidian, trust the Git plugin, and set its sync settings).

Apart from step 7, don't change, commit or push anything in either repo during this setup.
```

## 2. A claude.ai Project (optional)
For chats on claude.ai, make a Project named Scroll For Memes and paste this into its instructions:

```text
This project is Scroll For Memes, a Roblox game made by a small team. The team's notes live in an Obsidian vault (GitHub: IsaiahMorante/ScrollForMemesVAULT) and the game code in a Rojo repo (IsaiahMorante/ScrollForMemesRojo).

Standing rules:
- Design, plans and decisions belong in the vault. When I share a vault note, treat it as the source of truth; a dated entry in Design Decisions wins over older text. Never invent design: mark anything unsure as an open question.
- Roblox Studio's Rojo plugin stays on port 34872. Never tell me to connect to another port; branches are switched with tools\rojo-port live.
- Ask me before using Blender or the Blender MCP for a model.
- Before building any UI design or sound effect, show me a mockup, description or sample and wait for my approval.
- Write plainly: short sentences, dates as YYYY-MM-DD (UTC).
```

Add the vault's CLAUDE.md and the notes you work on most as project files, and replace them when they change.

## Check it worked
- Ask Claude "what are the team rules for this project?" It should list the four rules in [[Team Rules for Claude]].
- In the game repo, `/showbranch` and `/logchange` appear when you type `/`.

When the rules or skills change, run the Claude Code prompt again. It skips what is already done.
