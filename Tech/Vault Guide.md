---
tags: [tech, vault]
category: "Tech"
---
# Vault Guide

Back to [[00 Tech Index]]

The rules for this vault. Claude reads the short version in CLAUDE.md at the top of the vault.

## Where the vault lives
- One private GitHub repo holds the vault. Each member has it cloned and open as an Obsidian vault.
- The Obsidian Git plugin commits, pulls and pushes every minute, so everyone sees each other's changes within a minute or two.
- The game's code is a separate repo (ScrollForMemesRojo). Keep the two apart.

## Categories
| Category | Folder | Tag | What goes there |
| --- | --- | --- | --- |
| Home | top of the vault | home, todo | Home, To Do, Changelog, Bug Reports, Suggestions, CLAUDE.md. Nothing else. |
| Tech | Tech/ | tech | How we work, tools, testing |
| Design | Design/ | design | Scope, rules, roadmap |
| Bug Reports | Bug Reports/ | bug | One note per bug |
| Suggestions | Suggestions/ | suggestion | One note per suggestion |
| Archive | Archive/ | archive | Old notes kept for history |

Add a new category folder only when several notes clearly need one. Give it a "00 <Category> Index" note and add it to [[Home]].

## Making a new note
1. Put it in its category folder.
2. Start it with front matter, then the title, then the Back line:
   ```
   ---
   tags: [tech]
   category: "Tech"
   ---
   # Note name

   Back to [[00 Tech Index]]
   ```
3. Add one line for it in that folder's 00 index, inside the callout box, saying what the note answers:
   `> - [[Testing and Debug]]: how to test a change and the traps we've hit`
   Claude picks notes by these lines, so keep them accurate when a note changes.

## Design notes
- Start from [[Game Concept]]. The [[00 Design Index]] lists the rest.
- A new design note: copy [[Design Note Template]], rename it, and add its line to the index.
- Front matter `status:` is Draft, Agreed, Built or Out of date. Set `updated:` to the date you change it.
- Every decision goes in [[Design Decisions]] with its date and why. Unsure things go under "Open questions".

## Colors
Each category has one color, in the file list and in the graph:

| Category | Color |
| --- | --- |
| Top-level notes (Home, To Do, Changelog, Bug Reports, Suggestions) | green #3FB37F |
| Tech | blue #4C8FDB |
| Design | purple #A274E0 |
| Bug Reports | red #E05D5D |
| Suggestions | amber #E3A33B |
| Archive | gray #8B929C |
| Assets | teal #36A9A3 (file list only; the graph hides it) |

- The file list colors come from `.obsidian/snippets/vault-colors.css`, which syncs and is turned on for everyone.
- Graph settings (`.obsidian/graph.json`) are per device. The shared look is `Assets/tools/graph-preset.json`: copy it over graph.json with Obsidian closed. The graph hides templates, assets and links to notes that don't exist.
- A new category folder: add its color to the snippet, the preset and this table.

## Out-of-date notes
When a note goes out of date but is kept for its history, put this under its Back line, linking to the current note:
```
> [!warning] Partly out of date
> See [[Current note]] for how it works now.
```

## Names and links
- Links are `[[Note name]]` with no folder, so notes can move.
- Note names never repeat anywhere in the vault.
- Settings > Files and links > "Automatically update internal links" is on, so renaming a note in Obsidian fixes its links.

## Changelog
[[Changelog]] is the one and only changelog. Never make separate changelog notes, per day or per topic. Newest day first, a "# YYYY-MM-DD" heading per UTC day, one "## YYYY-MM-DD – short title" entry per change at the top of its day, a few bullets each: what changed, who asked, where, how it was checked. Keep the "Jump to a day" row updated.

## Assets
Everything that is not a note goes in Assets/. Notes never go there.
- Assets/Images: pasted pictures. Obsidian saves pastes here. Synced.
- Assets/tools: scripts, such as check_vault.js. Synced.
- Assets/Audio, Models, Textures, Video, screenshots: big files. Not synced (git-ignored). Each has a README saying so. Get these files from the person who made them.
- Pictures you paste: JPEG or a downscaled PNG, at most about 1600 px wide and well under 1 MB. A shared check refuses any file over 1 MB at commit.

## Bugs and suggestions
- Report bugs from [[Bug Reports]], ideas from [[Suggestions]]. The tables there fill themselves from each note's front matter.
- Spell values exactly, or a note drops out of the tables:
  - Bug status: Open, In progress, Needs info, Fixed. Severity: Critical, High, Medium, Low.
  - Suggestion status: Open, Planned, Done. Priority: High, Medium, Low.
- Keep the Unique note creator core plugin on, with its settings as they are (it makes new bug reports). The Templates folder setting points at Bug Reports/Templates.

## Git settings, and why
New members: follow [[Joining the Vault]].

Set these in Obsidian on every member's PC (Settings > Community plugins > Git):
- Auto commit-and-sync interval: 1 minute
- Auto pull interval: 0
- Auto push interval: 0
- Auto commit-and-sync after stopping file edits: OFF
- Pull on startup: ON
- Pull before push: ON
- Sync method: Merge

Why: a separate pull that runs while a note has unsaved changes stops with "Your local changes would be overwritten by merge". One combined commit, pull and push each minute avoids that.

Also run `git config core.hooksPath .githooks` once in your copy of the vault. It turns on the shared check that refuses files over 1 MB. Git does not sync this setting, so each member runs it.

Notes merge line by line (`*.md merge=union` in .gitattributes), so two people's edits to one note are both kept instead of stopping the sync.

## Two people on the same lines
Both versions are kept, one after the other. Delete the one you don't want. Then check the front matter: each property must appear only once, or the tables misread it.

## If syncing stops with an error
Ctrl+P, then "Git: Commit-and-sync" once. If it still fails, don't delete or copy notes. Ask Claude to finish the merge.

## Not shared
- .obsidian/workspace.json and graph.json (your open tabs and graph layout)
- Plugin settings files (.obsidian/plugins/*/data.json), so set the Git settings above yourself
- The big Assets folders listed above
