---
title: Add a scheduled task
description: How to add a job that the scheduler runs on an interval, between rounds.
---

# Add a scheduled task

A **task** is a job the scheduler runs on an interval, such as the mailbox, the
hearts, the level-cap sweep, the box buying or the round itself. Each is a
`Tsum` method in its own file, registered from one table in `runPlan.ts`. The
game bundle and the settings page's Run order card both read that table, so the
card always matches what runs.

## What a change has to touch

| # | File | What |
|:--|:--|:--|
| 1 | `src/runPlan.ts` | A `TaskName` member, a `JobPriority` no other job in the same run uses, and a row in `runTaskTable`. |
| 2 | `src/<chore>.ts` | The method: `Tsum.prototype.taskX = function() {...}`. |
| 3 | `src/globals.d.ts` | Its signature in `interface Tsum`, under the file's `// --- <file>.ts ---` header. |
| 4 | `src/index.ts` | A `case` in `taskBody` binding the name to the method. |
| 5 | `src/settings.ts` | A `case` in `taskLabel` and `taskDetail`, which the Run order card shows for the job (a `UiText` each). |
| 6 | `tools/dispatchEval/presets/` | A preset, if the job changes who goes first. |
| 7 | `app.gap.Tsum/SOURCEMAP.md` | A row in the source map if it is a new file. |

The two switches are exhaustive over `TaskName`, so a name without a body or
a label is a build error. Then run `npm run typecheck` and `npm run
dispatch:update`, and read the scheduler diff.

## 1. The table

```ts reference title="app.gap.Tsum/src/runPlan.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/runPlan.ts#L15-L60
```

A `TaskSpec` is a name, a priority, an interval and whether it is due on the
loop's first pass or only after a whole interval. The rows are built from the
settings, so a job that has a switch registers only when the switch is on:

```ts reference title="app.gap.Tsum/src/runPlan.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/runPlan.ts#L88-L133
```

Two jobs in the same run cannot share a priority. When several jobs are due at once the loop
takes the lowest number, then the name, and the scheduler throws on two jobs at
one priority. Put the new job where it belongs in the order the comment above
`JobPriority` describes: sweeps asked for with a Now button first, then the app
restart, the coin-spending sweeps, the mailbox and hearts, and the round last.

## 2. The method

A task is a method on `Tsum` that runs to completion and returns. It can use
everything the script has: `gPages.navigate` to get somewhere, `gPages.detect` /
`peek` to ask where it is, `this.tap`, `this.settleScreen` and the loggers. The
mailbox chore is a short one:

```ts reference title="app.gap.Tsum/src/mail.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/mail.ts#L19-L46
```

Every chore follows three habits:

- **Return early when the run is stopping.** `this.isRunning` goes false on
  Stop. Loops inside a task check it, and `this.sleep` returns early when it
  drops. `this.mayContinue()` does the check in one call.
- **Use the router to move between screens.** `gPages.navigate(PageName.X)`
  polls and acts until the fingerprint confirms arrival. A bare `tap` + `sleep`
  is a guess that is right only on the device it was tuned on. Where a screen
  has no entry yet, call `settleScreen` after the tap and treat its time as a
  maximum.
- **Log what happened, with fields.** Open with the chore's `Log.X.Start` and
  close with what it did. A wait that can time out says what it saw
  ([Logging and events](logging-and-events)).

Flows that walk several screens have their own rules, which are in
[Driving screens](driving-screens).

## 3. The declaration

Every `Tsum.prototype.x` needs its line in `interface Tsum`, grouped under the
implementing file. The compiler reports an error if you forget it.

## 4. The binding

```ts reference title="app.gap.Tsum/src/index.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/index.ts#L308-L320
```

## 5. The Run order card

The card at the top of the General tab lists every job the run will register,
in order, with a detail line (the interval, what it will do). Add the job's
label and detail in `settings.ts`, each as a `UiText` with English in
`uiEn.ts`.

<ImagePlaceholder id="settings-run-order-card" alt="The Run order card listing the registered jobs in scheduler order with a detail line each" />

## A job with a Now button

The level-cap sweep and the box buying have a **Now** button beside their
schedule that runs one sweep ahead of everything else, even when the schedule
is 0. The button queues a one-shot task at a lower priority number
(`JobPriority.UnlockNow`). The settings page reaches it through a global it
evaluates by name (`unlockLevelsNow`, `buyBoxesNow` in `index.ts`). A round in
progress finishes first, and a chore hands over at its next step through
`yieldAsked`. Model a new one on those two.

## Testing it

`npm run dispatch:update` rewrites the scheduler golden in
`tools/dispatchEval/golden/`, and you review the change by reading that diff. The
scheduler half drives `tick()` under a fake clock over each preset in
`tools/dispatchEval/presets/` and pins the order the jobs really come in. If a
new job should run before the round and does not, it shows up there before you
try it on a device.
