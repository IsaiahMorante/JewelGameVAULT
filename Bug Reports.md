---
tags: [bug, index]
category: "Bug Reports"
---
# Bug Reports

Back to [[Home]]

> [!bug] Report a bug
> 1. Click how bad it is. A new report opens in the Bug Reports folder.
>    - [🔴 Critical](obsidian://unique?content=---%0Aseverity%3A%20Critical%0A---%0A): crashes, lost work or data, nobody can carry on
>    - [🟠 High](obsidian://unique?content=---%0Aseverity%3A%20High%0A---%0A): a feature doesn't work or people get stuck
>    - [🟡 Medium](obsidian://unique?content=---%0Aseverity%3A%20Medium%0A---%0A): clearly wrong but you can work around it
>    - [🟢 Low](obsidian://unique?content=---%0Aseverity%3A%20Low%0A---%0A): small things like typos
> 2. Next to bug, write a short description.
> 3. Fill in the area, your name (reporter) and what happened. Paste screenshots straight in.
>
> Tip: Unrecognized URI action? Ctrl+P, Reload app without saving, try again.

## To fix

```base
filters:
  and:
    - file.folder == "Bug Reports"
    - status != "Fixed"
formulas:
  rank: 'if(severity == "Critical", 1, if(severity == "High", 2, if(severity == "Medium", 3, if(severity == "Low", 4, 5))))'
  open: 'file.asLink("Open")'
  level: 'if(severity == "Critical", "🔴 Critical", if(severity == "High", "🟠 High", if(severity == "Medium", "🟡 Medium", if(severity == "Low", "🟢 Low", "❔ Not set"))))'
properties:
  formula.open:
    displayName: Open
  formula.level:
    displayName: Severity
  bug:
    displayName: Bug
  area:
    displayName: Area
  status:
    displayName: Status
  reporter:
    displayName: Reporter
  date:
    displayName: Date
views:
  - type: table
    name: To fix
    order:
      - formula.open
      - bug
      - area
      - formula.level
      - status
      - reporter
      - date
    sort:
      - property: formula.rank
        direction: ASC
      - property: date
        direction: ASC
  - type: table
    name: By area
    groupBy:
      property: area
      direction: ASC
    order:
      - formula.open
      - bug
      - area
      - formula.level
      - status
      - reporter
      - date
    sort:
      - property: formula.rank
        direction: ASC
      - property: date
        direction: ASC
```

## Fixed

```base
filters:
  and:
    - file.folder == "Bug Reports"
    - status == "Fixed"
formulas:
  open: 'file.asLink("Open")'
  level: 'if(severity == "Critical", "🔴 Critical", if(severity == "High", "🟠 High", if(severity == "Medium", "🟡 Medium", if(severity == "Low", "🟢 Low", "❔ Not set"))))'
properties:
  formula.open:
    displayName: Open
  formula.level:
    displayName: Severity
views:
  - type: table
    name: Fixed
    order:
      - formula.open
      - bug
      - area
      - formula.level
      - reporter
      - date
      - fixed
    sort:
      - property: fixed
        direction: DESC
```

> [!info]- For whoever fixes it
> - status values are exactly Open, In progress, Needs info, Fixed. severity is exactly Critical, High, Medium, Low. The tables read them.
> - Set In progress when you start, so two people don't fix the same bug.
> - Needs info is only for a question a named team member must answer, written under Fix notes. Never ask the reporter there: answers don't reach them. A bug waiting on a test stays Open.
> - When fixed: status Fixed, fixed = date, and under Fix notes the cause, what changed, how it was tested. The note stays where it is.
> - Add the fix to the [[Changelog]] like any other change.
> - How Claude fixes bugs is in [[Fixing Reported Bugs]].
