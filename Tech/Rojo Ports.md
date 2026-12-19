---
tags: [tech, rojo]
category: "Tech"
updated: "2026-12-19"
---
# Rojo Ports

Back to [[00 Tech Index]]

How several people and Claude sessions share one Studio through Rojo without breaking each other's work. The `tools\rojo-port` script is in the game code repo (ScrollForMemesRojo). As of 2026-12-19 it is on the branch `claude/team-setup`, not yet on the default branch. Windows only for now.

## The rule
Studio's Rojo plugin connects to port **34872** and stays there, always. Never ask a member to connect to another port. Only the `live` command changes which branch 34872 serves.

## Commands
Run them from the game code repo's folder.

| Command | What it does |
| --- | --- |
| `tools\rojo-port status` | Shows which branch each port serves, and flags crashed servers. Check this first. |
| `tools\rojo-port live <worktree folder, branch, or main>` | Makes that branch the one on 34872. The Studio plugin reconnects by itself. |
| `tools\rojo-port live main` | Hands Studio back to the main branch. |
| `tools\rojo-port start` | Gives your worktree its own Rojo server on a free side port (34873 and up), for your own work. |
| `tools\rojo-port stop <worktree>` | Stops that worktree's server. Run it before removing the worktree. |

From Claude's Bash: `cmd //c 'tools\rojo-port.cmd status'`. In VS Code: the tasks "Rojo: make this folder live" and "Rojo: status".

## Showing a branch in Studio
1. Only when Studio is free and the member wants to see the branch.
2. `tools\rojo-port live <worktree>`.
3. Let the plugin reconnect. The Studio MCP can press Connect if it doesn't.
4. Playtest.
5. `tools\rojo-port live main` to hand it back.
6. Tell the member in one line which branch is live now.

## Working in your own worktree
Use `tools\rojo-port start` for a side port. Don't take 34872 for your own work.

## Gotchas
- 2026-12-19: Rojo 7.7 sometimes crashes with "path not found" when a folder is deleted. Run the same `live` or `start` command again to restart it.

The rule also appears in [[Team Rules for Claude]].
