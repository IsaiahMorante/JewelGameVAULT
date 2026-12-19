---
tags: [tech, vault]
category: "Tech"
---
# Joining the Vault

Back to [[00 Tech Index]]

Steps each member does once on their own PC. Git and Obsidian don't sync these settings, so everyone does them.

## 1. Get the vault
1. Install Git and Obsidian.
2. Clone the vault's GitHub repo into a folder of your choice, for example `ScrollForMemes/ScrollForMemesVAULT`. Keep it apart from the game code repo (ScrollForMemesRojo).
3. In Obsidian: Open folder as vault, and pick that folder.
4. When asked, trust the vault's plugins. Obsidian Git is already listed. If it is missing, install "Git" from Settings > Community plugins.

## 2. Set Obsidian Git
Settings > Community plugins > Git:
- Auto commit-and-sync interval: 1 minute
- Auto pull interval: 0
- Auto push interval: 0
- Auto commit-and-sync after stopping file edits: OFF
- Pull on startup: ON
- Pull before push: ON
- Sync method: Merge

Why: a separate pull that runs while a note has unsaved changes stops with "Your local changes would be overwritten by merge". One combined commit, pull and push each minute avoids that.

If you had these set before 2026-12-19, check them again after your first pull: the plugin's settings file stopped syncing then and is removed on pull, which resets them.

## 3. Turn on the size check
Open a terminal in the vault folder and run once:
```
git config core.hooksPath .githooks
```
It refuses commits with a file over 1 MB, so the repo stays small.

## 4. Optional
- Colors: the file list colors come with the vault (CSS snippet `vault-colors`, turned on for everyone). Check Settings > Appearance > CSS snippets shows it on.
- Graph colors: graph settings are per device, so copy them once. Close Obsidian, copy `Assets/tools/graph-preset.json` to `.obsidian/graph.json`, and open Obsidian again.
- Big files (audio, models, textures, video, screenshots) are not synced. Ask the teammate who made them and put them in the matching Assets folder.

## Check it works
- Edit any note. Within about a minute the Git status bar shows a sync, and a teammate sees the change after their next sync.
- Open [[Bug Reports]] and [[Suggestions]]. The tables show, and the colored links open a new note.

## Set up your Claude
Paste the prompt in [[Set Up Your Claude]] into Claude Code. It clones both repos, turns on the size check, reads the team rules and installs the shared skills.

The everyday rules are in [[Vault Guide]].
