---
tags: [changelog]
category: "Home"
---
# Changelog

Back to [[Home]]

Jump to a day: [[Changelog#2026-12-19|2026-12-19]]

# 2026-12-19

## 2026-12-19 – Setup steps assume repos are already cloned
- What: members already have both repos cloned and their folders linked, so removed the clone and open-folder steps from [[Joining the Vault]] and [[Set Up Your Claude]]; the prompt now works from the existing ScrollForMemes folder.
- Who asked: Isaiah.
- Checked: vault check passes; no other note mentions cloning.

## 2026-12-19 – File and graph colors
- What: one color per category in the file list (synced CSS snippet `vault-colors`, turned on in appearance.json) and in the graph (color groups, quieter lines, labels always shown, templates and assets hidden). Graph settings are per device, so the shared look is in Assets/tools/graph-preset.json. Colors are listed in [[Vault Guide]]; [[Joining the Vault]] and [[Set Up Your Claude]] say how to apply the graph preset.
- Who asked: Isaiah.
- Checked: vault check passes. Not yet looked at in Obsidian.

## 2026-12-19 – Set Up Your Claude prompt
- What: added [[Set Up Your Claude]], a prompt a new member pastes into Claude Code to clone both repos, read the team rules, copy the shared skills and list the manual steps; plus project instructions for a claude.ai Project. Linked from [[Home]], [[00 Tech Index]] and [[Joining the Vault]].
- Who asked: Isaiah.
- Checked: ran Assets/tools/check_vault.js, no problems. The prompt itself has not been run by a new member yet.

## 2026-12-19 – Team rules for Claude, Rojo ports, skills page
- What: added [[Team Rules for Claude]] (vault notes, one live Rojo port 34872, ask before Blender, approval before UI and SFX) and [[Rojo Ports]] (the rojo-port commands). CLAUDE.md lists the rules. [[Claude Skills]] is now a page to copy skills from, with new /showbranch, /logchange and /vaultcheck skills in .claude/skills.
- Who asked: Isaiah, so every member's Claude gets the same rules by cloning the vault.
- Where: [[00 Tech Index]], CLAUDE.md, .claude/skills/.
- Checked: ran Assets/tools/check_vault.js, no problems. The rojo-port tool itself is on the game repo branch claude/team-setup and was not run from here.

## 2026-12-19 – Vault ready for game design
- What: added the Design notes (Game Concept, Core Loop, Mechanics, Economy, UI and Screens, Content List, Roadmap, Design Decisions, Glossary) as empty outlines, plus a [[Design Note Template]]. Nothing is decided yet: each note says so and lists open questions. CLAUDE.md now has a start-of-session routine, design lookups and rules for writing design notes; [[Vault Guide]] has a Design notes section.
- Who asked: Isaiah.
- Where: [[00 Design Index]], CLAUDE.md, [[Vault Guide]].
- Checked: ran Assets/tools/check_vault.js, no problems.

## 2026-12-19 – Vault remote set to ScrollForMemesVAULT
- What: the vault's git remote now points at github.com/IsaiahMorante/ScrollForMemesVAULT (it named the old JewelGameVAULT repo; same history). Removed the matching To Do item.
- Who asked: Isaiah.
- Checked: fetched the repo, its main was already in our history, and the push went through.

## 2026-12-19 – Joining the Vault steps
- What: added [[Joining the Vault]], the one-time setup steps for each member (clone, Obsidian Git settings, size check). Linked from [[Home]], [[00 Tech Index]], [[Vault Guide]] and [[To Do]].
- Who asked: Isaiah.
- Checked: ran Assets/tools/check_vault.js, no problems.

## 2026-12-19 – Vault set up for team work
- What: added Home, To Do, Bug Reports, Suggestions, CLAUDE.md and this Changelog; Tech, Design and Archive folders with 00 indexes; Assets folders; the /fixbugs Claude skill; .gitattributes, .gitignore and a shared pre-commit check that refuses files over 1 MB; Obsidian settings for links, attachments, templates and the Unique note creator.
- Moved Welcome and retigtig into Archive/ (nothing linked to them). Stopped syncing per-device files (workspace.json, graph.json, plugin data.json) and removed a stray nested .obsidian/.obsidian folder.
- Who asked: Isaiah.
- Where: [[Home]], [[Vault Guide]], [[Bug Reports]], [[Suggestions]], [[Fixing Reported Bugs]], [[Claude Skills]], [[Testing and Debug]].
- Checked: ran Assets/tools/check_vault.js (no broken links, no missing index lines, no duplicate names); tested the pre-commit check with a 2 MB file.
