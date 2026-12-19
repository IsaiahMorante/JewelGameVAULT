---
tags: [tech, testing]
category: "Tech"
---
# Testing and Debug

Back to [[00 Tech Index]]

## Test a change before calling it done
- Test it for real, don't assume. Run the thing you changed and watch it work.
- Check the case that was broken, then one or two nearby cases that could break.
- Write down how you tested it: in the [[Changelog]] entry, and under Fix notes for a bug.
- If you could not test something, say so plainly. Don't call it done.

## Sharing one tool or environment
Several people and Claude sessions may need the same thing at once, such as one Studio test place, one server or one account. To avoid breaking each other's work:
1. Take a lock before you start. A lock is a small note or file named for the tool, holding your name and the time (UTC), like `Isaiah 2026-12-19 03:50`.
2. Keep your run short.
3. Release the lock as soon as you finish, even if the run failed.
4. A lock older than a few minutes is stale. You may take it, and say so.
5. Never stop someone else's run.
6. If the lock is taken, wait and retry about every 30 seconds, adding a few random seconds so two waiters don't retry at the same moment.

## Gotchas
Add traps here as you find them, newest first, each with its date.

- 2026-12-19: Obsidian Git can stop with "Your local changes would be overwritten by merge" if a separate auto pull runs while a note has unsaved changes. Use one combined commit-and-sync every minute instead (see [[Vault Guide]]).
