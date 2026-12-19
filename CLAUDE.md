# CLAUDE.md

This is the Obsidian notes vault for Scroll For Memes, a Roblox game. Isaiah and sbweev work in it, along with Claude sessions. Several people and Claude sessions edit it at the same time. Paths below start at this folder. The game's code is in a separate repo (ScrollForMemesRojo): don't edit it from here.

## Look things up
| You need | Read |
| --- | --- |
| Where a note is, what it answers | The 00 index of its folder: `Tech/00 Tech Index.md`, `Design/00 Design Index.md`, `Archive/00 Archive Index.md` |
| What changed and when | `Changelog.md`. Once it is big, grep its `## ` headings instead of opening it whole. |
| What needs doing | `To Do.md` |
| Open bugs | Notes in `Bug Reports/` by `status:` (Open, In progress, Needs info, Fixed) |
| Open ideas | Notes in `Suggestions/` by `status:` (Open, Planned, Done) |
| The full vault rules | `Tech/Vault Guide.md` |

No note is too big to open whole yet.

## Two notes disagree?
The later date wins. Then check the real source (code, file, tool).

## After every change
1. Add a Changelog entry at the top of today's UTC day.
2. Update the affected note so it says what is true now, not only what changed.
3. Update To Do, the bug report or the suggestion if one opened or closed. Spell status values exactly.

## Keeping the vault in order
- A new note goes in its category folder, with front matter (tags, category), "# Title", a `Back to [[...]]` line, and one line in that folder's 00 index.
- Links are `[[Note name]]`, no folders. Note names are unique.
- Nothing loose at the top except Home, To Do, Changelog, Bug Reports, Suggestions and this file.
- Don't move `Bug Reports/`, `Suggestions/`, `Tech/Testing and Debug.md`, `Tech/Fixing Reported Bugs.md` or `.claude/skills/`. Commands read them by path.
- Run `node Assets/tools/check_vault.js` after big changes. It lists broken links, notes missing from an index, notes without front matter, and duplicate names.

## Git
Obsidian Git commits, pulls and pushes every minute. Before pulling by hand, commit first. If `.git/MERGE_HEAD` exists, stop and say so. Don't rename or delete notes someone may be editing.

## Pictures
Save screenshots and renders as JPEG or a downscaled PNG, at most about 1600 px wide and well under 1 MB. Files over 1 MB are refused at commit. Put them in `Assets/Images`.

Full rules: [[Vault Guide]].
