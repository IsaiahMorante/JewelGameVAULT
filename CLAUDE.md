# CLAUDE.md

This is the Obsidian notes vault for Scroll For Memes, a Roblox game. Isaiah and sbweev work in it, along with Claude sessions. Several people and Claude sessions edit it at the same time. Paths below start at this folder. The game's code is in a separate repo (ScrollForMemesRojo): don't edit it from here.

This vault is Claude's notebook for the project. Keep design, plans, decisions and findings here, not in chat or in the code repo, so the next session can find them.

## Team rules (always)
- Rojo: Studio stays on port 34872. Never ask anyone to use another port. Show a branch only with `tools\rojo-port live`, then hand back with `live main`. See `Tech/Rojo Ports.md`.
- Ask the member before connecting to the Blender MCP, every time.
- Before building any UI design or sound effect, show a mockup, description or sample and wait for explicit approval.
- Details and reasons: `Tech/Team Rules for Claude.md`. Slash commands: `Tech/Claude Skills.md`.

## Start of every session
1. Pull (commit first). Stop if `.git/MERGE_HEAD` exists.
2. Read `To Do.md` and the newest day in `Changelog.md`.
3. Open the 00 index for the area you are working on, and pick notes by their index lines.

## Look things up
| You need | Read |
| --- | --- |
| Where a note is, what it answers | The 00 index of its folder: `Tech/00 Tech Index.md`, `Design/00 Design Index.md`, `Archive/00 Archive Index.md` |
| What changed and when | `Changelog.md`. Once it is big, grep its `## ` headings instead of opening it whole. |
| What needs doing | `To Do.md` |
| Open bugs | Notes in `Bug Reports/` by `status:` (Open, In progress, Needs info, Fixed) |
| Open ideas | Notes in `Suggestions/` by `status:` (Open, Planned, Done) |
| What the game is | `Design/Game Concept.md`, then `Design/Core Loop.md` |
| A design rule or number | `Design/00 Design Index.md` picks the note: Mechanics, Economy, UI and Screens, Content List |
| What we build next | `Design/Roadmap.md` |
| Why something is the way it is | `Design/Design Decisions.md` |
| What a game word means | `Design/Glossary.md` |
| The full vault rules | `Tech/Vault Guide.md` |

No note is too big to open whole yet.

## Two notes disagree?
A dated entry in `Design/Design Decisions.md` wins. Otherwise the later date wins (`updated:` in front matter, or the Changelog). Then check the real source: the code shows how the game works now, the design notes show what we intend. Say which is which when they differ.

## After every change
1. Add a Changelog entry at the top of today's UTC day.
2. Update the affected note so it says what is true now, not only what changed.
3. Update To Do, the bug report or the suggestion if one opened or closed. Spell status values exactly.
4. A design choice someone made: add it to `Design/Design Decisions.md`, then update the notes it affects and their `updated:` date.

## Writing design notes
- Write what is decided as plain statements. Put anything unsure under "Open questions", never as fact.
- Don't invent design. Fill a section only from what a team member said, and say who.
- A new design note starts from `Design/Templates/Design Note Template.md`.
- Write short sentences, what is true now, dates as YYYY-MM-DD (UTC).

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
