---
title: Lifecycle hooks
description: Where to put code that should run when something happens.
---

# Lifecycle hooks

The script has no event bus. Each "when X happens" is already decided in one
place, and that is where you add code that reacts to it. This table lists those
places.

| I want to run code when… | Hook into | Notes |
|:--|:--|:--|
| a run starts | `buildRun` in `index.ts` | After `ts` exists and before the scheduler starts. Reset per-run state here (`gFever.reset()`, `lorcanaReset()` are the models). |
| a run ends | `endRun` in `index.ts` | The only place that dismantles the run's state. It runs on the thread that owns that state. |
| a stop is requested | `ts.isRunning` | Not a hook. Long loops poll it, `sleep` returns early on it, and the touch wrappers refuse on it. A task body that wants the run to end calls `requestStop()`. |
| a round is about to start | `openRound` in `play.ts` | Called from the pre-round screen with the items set. `round.start` goes out here with the frozen `roundSettings`. |
| the whistle goes, the last moment a setting can shape this round | `quickBarApplyPending` in `quickbar.ts` | Held-back settings are applied, and the walk to the board follows. |
| the round is over | `watchRoundEnd` in `play.ts` | Stamps `roundEndedAt` and emits `round.over`. |
| the tally has been read | after `finishRoundStats` in `taskPlayGameQuick` | `round.end` goes out with the figures. |
| a screen is recognised | `gPages.subscribe({...})` in `pageHandlers.ts` | [Handle a page](handle-a-page). Every reaction to a page is one of these, so pick the band carefully. |
| a fever starts or ends | `gFever.subscribe({...})` | Below. |
| the Lorcana transformation happens | `gLorcana` in `lorcana.ts` | The watcher is modelled on `fever.ts`, and the skill file reads `gLorcana.transformed`. |
| a skill is about to fire / has fired | `beforeActivate` / `afterActivate` on the handler | [Add a skill](add-a-skill). `orderPaths` is the one hook that runs while the skill is *not* activating. |
| a chain was just linked | `popBubblesAfterChain` on the handler | Only for a skill that claims the bubbles. |
| a setting changes on a running script | a `case` in `quickBarApplyOne` | [Add a setting](add-a-setting). Both pages go through it. |
| the run is paused from the strip | `onPause()` in `quickbar.ts` | Evaluated by the host *after* it parks the engine. One of the two hooks allowed to tap while paused. |
| the run is resumed | `onResume()` in `quickbar.ts` | Evaluated by the host *before* it un-parks the engine. It presses Continue and waits for the board, so the parked touch does not land on the pause menu. |
| the game app has restarted | `awaitAppUp` in `appLifecycle.ts`, then `observe.startupPhase` | The root warning is the first page after a restart, and the observe handler flips `isStartupPhase`. |
| a scheduled interval elapses | a row in `runTaskTable` | [Add a scheduled task](add-a-task). |
| a failure should collect an issue report | `ReportTriggers` in `report.ts` | Keyed by the `Log` event the failure already writes. [Logging and events](logging-and-events). |

## Run start and end

```ts reference title="app.gap.Tsum/src/index.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/index.ts#L329-L355
```

Reset anything created per run (a watcher's state, a counter, a cached reading)
in `buildRun` and not lazily on first use, so nothing from the last round carries
over into the next run. Anything that must be *undone* goes in `endRun`, in the
order the parts can safely go: flags, then `ts.isRunning`, then the scheduler,
then the router, then `ts` itself.

## Stop

`requestStop()` raises every flag and returns. `stop()` calls it and then
waits for the run to hand back. A task body may call `requestStop()`, as the Max
Round Duration cap does. It must not call `stop()`, which would wait for
itself.

```ts reference title="app.gap.Tsum/src/index.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/index.ts#L366-L411
```

## Round start and end

```ts reference title="app.gap.Tsum/src/play.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/play.ts#L467-L490
```

`openRound` is gated so that one round is announced once. The pre-round
screen's handler calls it with the items in frame, and `taskPlayGameQuick`
calls it again once the board is up for the round that never passed that
screen. If you need per-round state, initialise it just after `openRound()`
in `taskPlayGameQuick` (the loop's locals are the model). If it depends on a
setting, read it off `roundSettings`. That copy is frozen at the whistle, so a
mid-round Quick Bar change applies to the *next* round.

## Fever

`fever.ts` reads the fever off its own probes and needs two agreeing readings
before the state flips. It refuses an unreadable frame as evidence for up to
two seconds, because a burst animation covers the HUD while a fever underneath
runs on. Subscribe with an `id`, a `what` and a handler:

```ts
gFever.subscribe({
  id: 'mySkill.feverEdge',
  what: 'Re-arm the choreography when a fever ends.',
  handler: function(event) {
    // event.active: true at a start, false at an end
    // event.lastedMs: how long the state it replaced had been up
    // event.page: the page the change was seen on
    // this: the Tsum
  }
});
```

```ts reference title="app.gap.Tsum/src/globals.d.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/globals.d.ts#L502-L521
```

You can register a subscription at load time, because the watcher is a global like
`gPages`. Subscriptions run one at a time in registration order, and one that
throws does not stop the others from running. Readings arrive from
`record.feverTime` in `pageHandlers.ts` on every look the router makes, so
the events fire on their own during a round.

For a one-off look, `ts.isFeverTime()` answers with no memory. If you pass it a
frame you already hold, it costs only the probe read.

<ImagePlaceholder id="fever-gauge" alt="The board during fever time: the gauge turned into a glowing timer and the lights turned down" />

## Skill activation

`useSkill` in `skillCore.ts` is the one caller. It does the gauge read, the fever
hold-off and the activation tap(s), then calls the handler's `afterActivate`. The
play loop runs it in a `while` after each link batch, so a skill that is ready
never waits behind a blind sweep. `maybeAutoTapSkill` is the cheaper path inside
a link batch for skills that declare `bareTapActivates` or `overloadProbe`.

## Adding a new kind of watcher

Use this pattern for a **mode** of the board rather than a screen. Fever is the
worked example, and Formal Beast's gauge is the second. You need a probe table in
`data.ts`, a watcher modelled on `fever.ts`, and something that feeds it readings.
That is a `record` subscription in `pageHandlers.ts` when everything has to know,
or the one caller when only one does. Types go in `globals.d.ts`. Then test it
offline by driving the built bundle over a real frame under the
`tools/runtime/` shim.
