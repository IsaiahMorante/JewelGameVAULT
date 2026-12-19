---
name: vaultcheck
description: Check the Scroll For Memes vault for broken links, notes missing from an index, missing front matter and duplicate names, and fix them. Use when someone types /vaultcheck or asks to tidy or check the vault.
---

Find the Scroll For Memes vault (the ScrollForMemesVAULT folder, usually next to the game repo). Read its CLAUDE.md, then run `node Assets/tools/check_vault.js` there. Fix each problem by following the vault's rules: fix links without adding folders, add index lines that say what the note answers, never rename or delete a note someone may be editing. Run the check again until it passes, then add a Changelog entry if you changed anything.
