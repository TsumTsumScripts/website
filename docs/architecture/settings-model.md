---
title: Settings model
description: Where the three copies of every setting live during a run, and how the code keeps them the same.
---

# Settings model

While a run is on, a setting is written down in **three places**: the settings
form, the world the script is playing under (`ts`), and the Quick Bar's strip.
This part of the code keeps the three the same, so that changing a setting on one
page does not leave the others out of date.

```mermaid
flowchart LR
  form["<b>settings form</b><br/>index.html · settings.ts<br/>rows keep their live value"]
  store[("localStorage<br/>StorageKey.Settings")]
  world["<b>the running world</b><br/>ts.* fields · ts.settings<br/>the one authority"]
  strip["<b>Quick Bar</b><br/>quickbar.html · quickbarPage.ts"]
  form -- "flushSettings → applyLiveSettings(form)" --> world
  strip -- "qbApply → quickBarApply(key, value)" --> world
  world -- "quickBarState()" --> form
  world -- "quickBarState()" --> strip
  form <-- "read at load / recordSettings" --> store
  strip -- "qbRemember patches" --> store
  world -. "broadcast(LiveSettings) after the engine confirms" .-> form
  world -. "…and to the strip" .-> strip
```

## The engine is the authority

Both pages go through one switch, `quickBarApplyOne` in `quickbar.ts`. It
writes the value onto the same field `buildRun` would have written it to, and
onto `ts.settings` beside it, so nothing is rebuilt and the round, the stats row
and the coin averages survive. That switch is the only list of what a run in
progress will take, and it ignores any key it does not know. Most of the form
falls in that group, because a run reads those settings once in `buildRun` and
only a fresh `start()` can change them.

The reverse must also hold: **anything `quickBarApplyOne` can take,
`quickBarState()` has to report.** Both pages re-read the world from that reply
rather than trusting what they sent, because the engine clamps, and a skill can
hold another setting off.

## When a change lands: `LiveSettings`

When the Quick Bar opens, the round underneath is **paused** and has not ended, so
a setting the round was *set up* under cannot be changed halfway through it.
Applying one to a board already dealt would leave the play loop reading that board
under different rules from the ones it was dealt under.

Every live setting therefore declares, once, when it reaches a run:

| `LiveWhen` | Meaning |
|:--|:--|
| `NextRound` | **The default.** Set aside in `ts.pendingSettings` and applied at the whistle, before the walk to the next round. |
| `Now` | Applied to the running world at once. A setting may use this only if it is *read fresh, during play, by the pass that wants it*, so a board already dealt is simply played differently from the next scan on. |
| `Restart` | Decides which tasks a run registers, so only a fresh `start()` can move it. |

```ts reference title="app.gap.Tsum/src/quickbar.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/quickbar.ts#L409-L425
```

The pages still draw the new value straight away, and the engine banners
*"Applies at the next round"*, so a round carrying on under the old skill does
not look like the pick being dropped. While a round is being played, every
Quick Bar chip wears a bar along its bottom edge saying which kind it is.

<ImagePlaceholder id="quick-bar-chip-pending" alt="A Quick Bar chip mid-round showing the amber 'applies at the next round' bar along its bottom edge, with the 'Applies at the next round' banner over the game" />

## Why this is a table and not a convention

Mistakes here cause no error, and they may only be noticed **on a device, weeks
later**. A row might have no `case`, a preset might carry a row that nothing
applies, or a row might act when it should have waited for the whistle. The type
system does not complain about a `switch` that is missing an arm.

For that reason the timing is declared per setting in `LiveSettings`, and **`npm
run live:check`** checks the code against it by running the built bundle in a vm
and driving it. It checks that:

- every row is declared
- every declaration has a `case`
- the key is reported back
- the value survives the round trip
- a held key waits and then lands
- the play loop still applies what was held

The check cannot decide *which* of the three a new setting is. You have to judge
whether a pass reads the setting during a round, against a board that was dealt
before the change. The table means that decision is written down next to the
`case`, where a reviewer sees it.

## How the pages tell each other about a change

The two WebViews can reach each other through the host:
`JavaScriptInterface.broadcast(topic)` hands one page's message to the other as
`onGapMessage(topic)`. Whichever page has just had a change **confirmed** sends
`PageMessage.LiveSettings`, and the other re-reads `quickBarState()` at once.
Three things about it are deliberate:

- **It carries no values.** The engine is the authority, and a message carrying
  values would be a fourth copy to keep in step.
- **It is sent after the engine confirms** the change, so the read cannot overtake
  the write that caused it.
- **The form still polls as a fallback.** A desktop browser has no `broadcast`.
  The engine also changes settings nobody tapped, for example when it clamps a
  value or a skill holds another setting off, and it has no way to announce that.
  So the form also re-reads periodically while it is on screen.

A second topic, `PageMessage.Presets`, means *a preset was saved, deleted or
loaded*. A preset is a whole form, and a run cannot take most of it live. The
change is therefore in the **store**, and the form re-reads that as well as the
run.

## Share codes and presets

A **share code** is a short, one-line encoding of how a round is played, built
from `SHARE_SLOTS` in `settings.ts`. `SHARE_SLOTS` is the fixed list of settings
a code carries, each at its own position. A code is short enough to paste into a
chat.

```ts reference title="app.gap.Tsum/src/settings.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/settings.ts#L1308-L1336
```

Share codes follow four rules:

- **A code is a whole configuration.** Any setting in the set that a code omits is
  *defined* as default, so applying the code resets it. Rows outside the set
  (language, chores, mailbox, hearts, box buying, and the run-shaped rows on the
  shared tabs) are never touched.
- **The list is append-only.** A code identifies a setting only by its position,
  so reordering or reusing a position silently turns one setting into another in
  every code in circulation. A setting that goes away leaves its slot empty. Read
  the comments above `SHARE_SLOTS` before appending a row, because they say what a
  new row has to satisfy.
- **A preset holds the settings in `SHARE_SLOTS`.** It is a named copy of *how a
  round is played*, which covers the Skills, Round and Gameplay tabs
  (`SHARE_TABS`). The rows that shape the run rather than the round
  (`neverShared`) are on General. Exporting presets writes one settings code per
  preset.
- **A damaged code is refused entirely.** The format is positional, so a code cut
  short would otherwise decode as one that merely mentions less.

The script does not store which preset is loaded. Both pages work it out
(`presetMatchName`, `presets.ts`) by comparing the stored form against every
preset when they redraw, so nothing has to invalidate a label when a stepper moves.

<ImagePlaceholder id="share-code-dialog" alt="The Share settings card with a code in its box and the QR drawn under it" />

[Add a setting](../guides/add-a-setting) is the checklist that touches all of
this.
