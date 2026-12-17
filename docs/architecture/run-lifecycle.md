---
title: Run lifecycle
description: What the script does between Play and Stop, including how it starts, schedules its jobs, pauses and shuts down.
---

# Run lifecycle

A **run** is everything between one `start()` and its `stop()`. It owns a world,
made up of the `Tsum` object, the page router's binding and a scheduler with a
table of jobs. When the run ends, it dismantles that world itself.

```mermaid
sequenceDiagram
  participant P as settings page
  participant S as start() [thread 1]
  participant C as TsumTaskController
  participant T as stop() [thread 2]
  P->>S: runScript("start({...})")
  S->>S: logBeginRun(), emit run.started
  S->>S: buildRun(): new Tsum, gPages.attach, register runTaskTable()
  S->>C: controller.start()
  loop on a short tick until isRunning is false
    C->>C: tick(): run the first due job to completion
  end
  P->>T: runScript("stop()")
  T->>T: requestStop(): ts.isRunning = false, drain the controller
  T-->>T: wait, bounded, for gRunActive to clear
  C-->>S: loop() returns
  S->>S: endRun(): detach gPages, ts = undefined, emit run.stopped
  S-->>P: start() returns
```

## `start()`

1. Pick the log catalogue for the run's language and open a new `runId`, so
   every line from here on carries it.
2. If a run is already active, `stop()` it first. If it does not end, log
   `run.startBusy` and refuse to start rather than build a second world over the
   first.
3. Broadcast `run.started` to outside tooling.
4. `buildRun(settings)`: construct `ts = new Tsum(...)`, copy every setting onto
   it, attach the page router, reset the fever and Lorcana watchers, build a
   `TsumTaskController` and register one job per row of `runTaskTable(settings)`.
5. Yield once so a `stop()` that arrived mid-build can set its flag, then
   `controller.start()`, which **does not return** until the loop ends.
6. In a `finally`, `endRun()`: clear `gRunActive`, stop the controller, detach
   the router, drop `ts`, broadcast `run.stopped`, close the `runId`.

```ts reference title="app.gap.Tsum/src/index.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/index.ts#L57-L107
```

## The scheduler

`TsumTaskController` is a cooperative scheduler. On a short fixed tick it takes
the first job that is due and runs it **to completion**. A long job like a round
blocks the loop for the whole round, and nothing else runs meanwhile. There are
no timers or workers and every native call is synchronous, so `async`/`await`
has no benefit here.

The jobs are listed by `runTaskTable` in `runPlan.ts`. That table is compiled
into both the game bundle and the settings page, so the Run order card shows
exactly what a run will register:

```ts reference title="app.gap.Tsum/src/runPlan.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/runPlan.ts#L15-L60
```

When more than one job is due, they run in order of `JobPriority` (lowest first).
Two jobs in the same run cannot share a priority, so the table alone decides the
order. A few jobs that never run together do share a number, such as playing rounds
and the walkthrough recorder. One-shot
sweeps queued by a **Now** button go first. The app restart is next, so the
chores after it run on a fresh app. Then come the coin-spending sweeps, the
mailbox and the hearts. The round is last, because it is the job that never
finishes early.

If one job throws repeatedly, the game app is restarted. Throws are counted per
job, so a healthy round cannot hide a chore that throws every time.

<ImagePlaceholder id="settings-run-order-card" alt="The Run order card at the top of the General tab, listing every job the run will register and the steps of one board scan" />

## `stop()`, on a second thread

`start()` is still on the stack while the run goes, so every `stop()` arrives
on **another thread**. The host dispatches each `runScript` on its own pool
thread, and the engine hands the interpreter lock over at every `sleep()`.

`stop()` therefore does not dismantle anything. It calls `requestStop()`, which
sets `gStopRequested`, clears `ts.isRunning`, removes every task and stops the
controller. It then waits, up to `StopWaitMs`, for `gRunActive` to clear. The
running task notices `isRunning` at its next loop boundary, the controller's
loop returns, and `start()`'s `finally` does the dismantling on the thread that
owns the world.

Keep one rule in mind before moving any of this code: **a run dismantles its own
world.** Clearing `ts` or detaching `gPages` from inside `stop()` removes objects
that a task is still using. The header comment in `index.ts` explains this in
more detail.

A task body may also call `requestStop()` when it decides the run should end, so
a task never has to know about threads. The Max Round Duration cap's "stop the
script" action does this.

## Pausing a run

Opening the settings panel or the Quick Bar **pauses** the run without stopping
it. The host sets a flag that parks `sleep()` and every touch injector, so the
script freezes where it is. `onPause()` (`quickbar.ts`) is evaluated once *after* that flag is
set, and presses the game's own Pause button if a round is running, so the
round's clock stops too. Closing the panel resumes the run. `onResume()` runs
*before* the flag lifts, presses Continue and waits for the board. It has to come
first because the script is parked inside its next touch, often mid-chain, and that
touch would otherwise land on the pause menu.

The one thing you can do from the open panel that ends the run is press Play,
which sends a fresh `start()` with the settings on screen.

## Rounds inside a run

The play job (`taskPlayGameQuick`) opens a round, plays it, and returns; the
scheduler calls it again shortly after. Each round gets a `roundId` that every
`round.*` event and log record carries. [Play loop](play-loop) describes the round
itself.
