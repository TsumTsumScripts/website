---
title: Add a setting
description: Every place a new setting has to be added, from its key and settings row to share codes and the Quick Bar.
---

# Add a setting

A setting is named by a `SettingKey` member and drawn by a row in the settings
schema. It crosses the `start({...})` bridge in the `Settings` object and is
read once by `buildRun`. If it is about how a round is played, share codes and
presets also carry it, and the Quick Bar applies it live. Almost every step
here fails **silently** if you forget it. A row nobody reads still compiles,
and a setting that does nothing until a restart is the oldest bug in this area,
so follow the list in order.

## What a change has to touch

| # | File | What |
|:--|:--|:--|
| 1 | `src/shared.d.ts` | A `SettingKey` member, then its field in `interface Settings`. |
| 2 | `src/strings.d.ts` + `src/uiEn.ts` | `UiText` keys for the title and the help text, with English. |
| 3 | `src/settings.ts` | A row in `tabs`. |
| 4 | `src/index.ts` | The read in `buildRun`, where the value lands on `ts` or `Config`. |
| 5 | `src/settings.ts` | If the row is on a `SHARE_TABS` tab (Skills, Round, Gameplay): a slot appended to `SHARE_SLOTS`, or `neverShared: true`. |
| 6 | `src/quickbar.ts` | An entry in `LiveSettings`, and a `case` in `quickBarApplyOne` if it is `Now` or `NextRound`. |
| 7 | `src/quickbar.html` (optional) | A cell with `data-key`, if the setting belongs on the Quick Bar. |
| 8 | `src/settings.ts` (optional) | `status: ReleaseStatus.Alpha` while the setting is unfinished. |

Then run `npm run typecheck` and `npm run live:check`, open the settings page
once and read the log. `checkShareSlots` logs a warning there if you forgot a
slot.

## 1. The key and the field

```ts reference title="app.gap.Tsum/src/shared.d.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/shared.d.ts#L231-L250
```

`interface Settings` is keyed by `SettingKey`, so the enum and the object that
crosses the bridge are one list. Misspelling a key anywhere is now a build
error.

## 2. The text

Never write the text as a literal in `settings.ts` or the markup. Add a `UiText`
member in `strings.d.ts` and its English in `uiEn.ts`. The English is required,
and the build fails without it. Other languages fall back to it key by key. See
[UI text and languages](ui-text-and-languages).

## 3. The row

The settings page has three levels: a **tab** is one button in the tab bar, a
**group** is one card, and a **row** is one setting. Only rows carry state. A
toggle row needs a `key`, `title`, `help` and a boolean `default`:

```ts reference title="app.gap.Tsum/src/settings.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/settings.ts#L287-L292
```

A number row adds `min`, `max` and `step`, and a dropdown row adds a `dropdown`
list. If the Quick Bar offers the setting too, write the list once and share it
between the two (`skillOptions.ts`, `bubbleOptions.ts`):

```ts reference title="app.gap.Tsum/src/settings.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/settings.ts#L352-L369
```

The row's type is inferred from its `default`. A pasted value of the wrong type
is refused, and numbers are clamped into `min`/`max`. Moving a row between tabs
is only a cosmetic change. Changing its `key` or its position in `SHARE_SLOTS`
is not, because `start()` depends on the key and every share code in circulation
depends on the position.

## 4. The read

`buildRun` copies each setting to where the run reads it. Most go onto a `ts.*`
field and a few onto the global `Config`:

```ts reference title="app.gap.Tsum/src/index.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/index.ts#L114-L142
```

If the setting is new on `ts`, declare the field on the class in `tsum.ts`
and set its default in the constructor. Nothing checks this step, and if you
forget it the setting renders but does nothing.

## 5. Share codes and presets

A row on the **Gameplay** or **Skills** tab needs one of two things. If it
controls *how a round is played*, give it a slot on the end of `SHARE_SLOTS`,
which is what puts it into share codes and presets. If it shapes the *run*
instead, mark it `neverShared: true`, as Auto Play Game, the between-rounds
delay, Track round statistics, Share round stats, and the Max Round Duration
and Stop after games pairs do. A row on any other tab needs neither.

```ts reference title="app.gap.Tsum/src/settings.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/settings.ts#L1277-L1336
```

The list is **append-only**, and there are two traps:

- A boolean that defaults to `true` must be appended at a slot index that is a
  multiple of six, or given a `false` default. The bitmap is packed six bits
  per character, and an older code's padding would otherwise switch it off.
- A setting that goes away leaves `''` in its slot rather than being removed.

Neither trap is checked by a tool. `checkShareSlots` (run when the page loads)
does catch a row on a shared tab with neither a slot nor `neverShared`.

## 6. When it reaches a running script

Every slotted row must say, in `LiveSettings` (`quickbar.ts`), when a change
reaches a run in progress. [Settings model](../architecture/settings-model)
explains the three answers in full. In short:

- **`NextRound`** is the default. Use it if a pass reads the setting during a
  round, against a board that was dealt before the change. The change then waits
  for the whistle.
- **`Now`** is only for a value the play loop re-reads fresh on every pass
  that wants it. Name the read site in the comment.
- **`Restart`** is for a setting that decides which tasks a run registers.

`Now` and `NextRound` keys need a `case` in `quickBarApplyOne` that writes the
same field `buildRun` wrote. `Restart` keys must not have one:

```ts reference title="app.gap.Tsum/src/quickbar.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/quickbar.ts#L211-L239
```

`quickBarState()` has to report every setting the switch takes, or the settings
page pushes its stale value back at the next save. `npm run live:check` checks
all of this together. It fails on a slotted row with no entry, an entry with no
case, a case whose value does not survive the round trip, and a held key that
writes to the running script anyway.

## 7. A Quick Bar cell

Only settings that can change mid-run belong on the strip. The markup is the
source of truth there. You add a cell with the `SettingKey` as `data-key`, and
`quickbarPage.ts` finds it by that attribute. Nothing in the page script changes
unless the cell is a *dropdown*, which needs its list in `qbOptionsFor`.

```html reference title="app.gap.Tsum/src/quickbar.html"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/quickbar.html#L132-L141
```

A stepper cell carries `data-min` / `data-max`, and the engine clamps to the same
range in its `case`. Add a matching `data-status` if the setting is `Alpha`.

<ImagePlaceholder id="quick-bar-strip" alt="The Quick Bar with its stepper cells (Scan, Chain, Lv), toggles (+Coin, 5>4) and dropdowns (Skill, Bubble)" />

## 8. Gating an unfinished setting

`status: ReleaseStatus.Alpha` on the row keeps it off Beta and Production
builds. There the row is not drawn and takes no stored, shared or preset value,
but it keeps its slot and its default in `start()`. To promote it, change the
status.

## Checklist for the pull request

- `npm run typecheck` and `npm run live:check` pass.
- Opening the settings page logs no `checkShareSlots` warning.
- The setting has a `README.md` row (the settings table is user documentation)
  and a `CHANGELOG.md` Summary line if a player will see it.
- You ran `dispatch:update` if the setting changes which tasks run or their order.
