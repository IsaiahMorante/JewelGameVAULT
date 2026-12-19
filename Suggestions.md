---
tags: [suggestion, index]
category: "Suggestions"
---
# Suggestions

Back to [[Home]]

For things that work but could be better. Broken things go in [[Bug Reports]].

> [!tip] Make a suggestion
> 1. Click how much it matters in the box below. A new note opens in the Suggestions folder.
>    - 🔴 High: it would make a big difference soon
>    - 🟡 Medium: worth doing when there is time
>    - 🟢 Low: nice to have
> 2. Next to suggestion, write a short description.
> 3. Fill in the area, your name (suggested_by), what to change and why. Paste screenshots straight in.

```base
filters:
  and:
    - file.path == "Suggestions.md"
formulas:
  high: 'link("obsidian://new?file=Suggestions%2FNew%20suggestion%20" + now().format("YYYY-MM-DD") + "%20" + now().format("HHmmss") + "&content=---%0Asuggestion%3A%20%22%22%0Aarea%3A%20%22%22%0Apriority%3A%20High%0Asuggested_by%3A%20%22%22%0Astatus%3A%20Open%0Adate%3A%20%22" + now().format("YYYY-MM-DD") + "%22%0Adone%3A%20%22%22%0Atags%3A%20%5Bsuggestion%5D%0Acategory%3A%20%22Suggestions%22%0A---%0ABack%20to%20%5B%5BSuggestions%5D%5D%0A%0A%23%23%20What%20to%20change%0A%0A%0A%23%23%20Why%0A%0A%0A%23%23%20Screenshots%0A%0A%0A%23%23%20Notes%0A", "🔴 High")'
  medium: 'link("obsidian://new?file=Suggestions%2FNew%20suggestion%20" + now().format("YYYY-MM-DD") + "%20" + now().format("HHmmss") + "&content=---%0Asuggestion%3A%20%22%22%0Aarea%3A%20%22%22%0Apriority%3A%20Medium%0Asuggested_by%3A%20%22%22%0Astatus%3A%20Open%0Adate%3A%20%22" + now().format("YYYY-MM-DD") + "%22%0Adone%3A%20%22%22%0Atags%3A%20%5Bsuggestion%5D%0Acategory%3A%20%22Suggestions%22%0A---%0ABack%20to%20%5B%5BSuggestions%5D%5D%0A%0A%23%23%20What%20to%20change%0A%0A%0A%23%23%20Why%0A%0A%0A%23%23%20Screenshots%0A%0A%0A%23%23%20Notes%0A", "🟡 Medium")'
  low: 'link("obsidian://new?file=Suggestions%2FNew%20suggestion%20" + now().format("YYYY-MM-DD") + "%20" + now().format("HHmmss") + "&content=---%0Asuggestion%3A%20%22%22%0Aarea%3A%20%22%22%0Apriority%3A%20Low%0Asuggested_by%3A%20%22%22%0Astatus%3A%20Open%0Adate%3A%20%22" + now().format("YYYY-MM-DD") + "%22%0Adone%3A%20%22%22%0Atags%3A%20%5Bsuggestion%5D%0Acategory%3A%20%22Suggestions%22%0A---%0ABack%20to%20%5B%5BSuggestions%5D%5D%0A%0A%23%23%20What%20to%20change%0A%0A%0A%23%23%20Why%0A%0A%0A%23%23%20Screenshots%0A%0A%0A%23%23%20Notes%0A", "🟢 Low")'
properties:
  formula.high:
    displayName: Click how much it matters
  formula.medium:
    displayName: " "
  formula.low:
    displayName: "  "
views:
  - type: table
    name: New suggestion
    order:
      - formula.high
      - formula.medium
      - formula.low
```

## Open

```base
filters:
  and:
    - file.folder == "Suggestions"
    - status != "Planned" && status != "Done"
formulas:
  rank: 'if(priority == "High", 1, if(priority == "Medium", 2, if(priority == "Low", 3, 4)))'
  open: 'file.asLink("Open")'
  level: 'if(priority == "High", "🔴 High", if(priority == "Medium", "🟡 Medium", if(priority == "Low", "🟢 Low", "❔ Not set")))'
properties:
  formula.open:
    displayName: Open
  formula.level:
    displayName: Priority
views:
  - type: table
    name: Open
    order:
      - formula.open
      - suggestion
      - area
      - formula.level
      - status
      - suggested_by
      - date
    sort:
      - property: formula.rank
        direction: ASC
      - property: date
        direction: ASC
```

## Planned

```base
filters:
  and:
    - file.folder == "Suggestions"
    - status == "Planned"
formulas:
  rank: 'if(priority == "High", 1, if(priority == "Medium", 2, if(priority == "Low", 3, 4)))'
  open: 'file.asLink("Open")'
  level: 'if(priority == "High", "🔴 High", if(priority == "Medium", "🟡 Medium", if(priority == "Low", "🟢 Low", "❔ Not set")))'
properties:
  formula.open:
    displayName: Open
  formula.level:
    displayName: Priority
views:
  - type: table
    name: Planned
    order:
      - formula.open
      - suggestion
      - area
      - formula.level
      - status
      - suggested_by
      - date
    sort:
      - property: formula.rank
        direction: ASC
      - property: date
        direction: ASC
```

## Done

```base
filters:
  and:
    - file.folder == "Suggestions"
    - status == "Done"
formulas:
  rank: 'if(priority == "High", 1, if(priority == "Medium", 2, if(priority == "Low", 3, 4)))'
  open: 'file.asLink("Open")'
  level: 'if(priority == "High", "🔴 High", if(priority == "Medium", "🟡 Medium", if(priority == "Low", "🟢 Low", "❔ Not set")))'
properties:
  formula.open:
    displayName: Open
  formula.level:
    displayName: Priority
views:
  - type: table
    name: Done
    order:
      - formula.open
      - suggestion
      - area
      - formula.level
      - status
      - suggested_by
      - date
      - done
    sort:
      - property: done
        direction: DESC
```

> [!info]- For whoever picks one up
> - status values are exactly Open, Planned, Done. priority is exactly High, Medium, Low. The tables read them.
> - Set Planned when the team agrees to do it, and add it to [[To Do]].
> - When done: status Done, done = date, and a line under Notes saying what changed. The note stays where it is.
> - Add it to the [[Changelog]] like any other change.
