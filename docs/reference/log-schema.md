---
title: Log schema
description: The JSONL record, its field conventions, the components, and how to read a run.
---

# Log schema

Every line the script writes is **one JSON object on one line**. This page describes
what is in that object. To write one yourself, see
[Logging and events](../guides/logging-and-events).

```json
{"timestamp":"2026-08-22T14:30:00.123Z","level":"info","component":"play","event":"play.gameOver","message":"Game Over","runId":"mt4uenqrug","roundId":7,"data":{"chains":63,"hudLostMs":1840}}
```

## The record

Keys are written in this order.

| Field | Always | What |
|:--|:--|:--|
| `timestamp` | yes | ISO 8601 with milliseconds, UTC. |
| `level` | yes | `debug` · `info` · `warn` · `error`. |
| `component` | yes | The event's first segment (`play`). A good first filter. |
| `event` | yes | The stable, dotted, language-independent id. **This is what you filter on.** It never changes when the wording does, and it is the same string whichever language the run was started in. |
| `message` | when the event has one | The human sentence, in the run's language. Absent on debug events with no catalogue entry. |
| `runId` | inside a run | One id per `start()`…`stop()`. The logger adds it, so it is on *every* line of the run. It lets you separate the runs in a rotated overnight file. |
| `roundId` | inside a round | Counts from 1 within a run. |
| `dropped` | after a flood | How many lines the flood guard dropped since the line before. A burst of 100 goes out untouched, and past that the guard keeps 100 lines a second. It never drops a `warn` or `error`. |
| `data` | yes, `{}` when empty | Everything the call site said. Nothing else is ever at the top level. |

The top level holds only what would be true of a log line in any program, and
anything about *this* program goes in `data`. Use that test when you add something.
It is why the correlation ids are at the top level and the heart tally is not.
Because everything else goes in `data`, the top-level keys are fixed and can be
checked. A field called `level` becomes `data.level` and does not clash.

## Field conventions

Please follow these strictly. You can't filter reliably in a viewer if some lines say
`roundId` and others say `round_id`.

- **Field names are always camelCase.**
- **Values keep their types.** A count is a number, a flag a boolean, a list
  an array. Round floats at the call site with `+x.toFixed(2)`.
- **Durations name their unit**: `durationMs`, `scanCostMs`, `waitedSec`.
- **Exceptions go in `errorText`**, as `'' + e`.
- **An `undefined` value drops its key.** A real `null` means the script looked and
  found nothing, and the stats CSV writes those deliberately.
- **No name is reserved** inside `data`. Prefer the clearer name anyway
  (`skillLevel`) for the reader.

## Components

`run` · `task` · `app` · `screen` · `page` · `nav` · `forecast` · `board` ·
`bubble` · `play` · `tsums` · `skill` · `fever` · `lorcana` · `hearts` ·
`gifts` · `unlock` · `box` · `stats` · `dialog` · `stall` · `corpus` ·
`report` · `walk` · `assist` · `log` · `settings` · `host` (the host app's
own lines).

There is one `const enum` per component in `logEvents.ts`, and the enums are the only
place an event name is spelled out: `Log.Play.GameOver` is `'play.gameOver'`.
A third segment folds into the member name (`Log.Skill.TiaraNoDream`).

## The `forecast.state` record

`forecast.ts` writes one of these records from the notify band each time there is a
change in what the script is about to do. It is the only record that carries arrays
of objects, and it is meant to be read in a viewer rather than filtered:

| Field | Is |
|:--|:--|
| `page`, `previous`, `goal` | where it is, where it came from, where `navigate()` is heading |
| `actor` | the subscription expected to touch this frame |
| `stoppedBy` | the one that really did. It is next to the prediction on purpose, because a record where they differ means an `acts` has drifted |
| `nextVia`, `nextPage` | the button about to be pressed, and where the route graph says it leads |
| `steps[]` | the whole dispatch queue, each entry `acts` / `passes` / `skipped` |
| `tasks[]` | the scheduler, due-first, with `dueInMs` per task |
| `routes[]`, `intent` | every way off this screen, and which one is being taken |
| `path[]` | the screens between here and `goal` |

It is only written at debug level, and not while the answer is unchanged.

## Where the records go

| Sink | Gets |
|:--|:--|
| `<script root>/logs/script-<device id>.log` | The record, verbatim. Pure JSONL, rotated at 2 MB × 4. **Open this file in your viewer.** The id is the device's, because emulator instances on one PC can share the root. |
| The floating log bar | Rendered back to `14:30:00.123 [info] [R:3 S:5/12] play.gameStart Game Start roundId=7`. |
| The settings page's `onLog` | The same rendered line. |
| The ring | The last 300 records, including any that were not written out. An issue report carries these. Cleared at every run start. |

The heart tally (`heartsReceived` / `heartsSent` / `heartsSendDueMin`) rides in
`data` on `hearts.*` records and nowhere else. The bar shows it as the
`[R:3 S:5/12]` prefix.

## Reading a run

Logdy auto-detects JSON lines. Read from the file, because it survives a service
restart:

```sh
adb shell "tail -f /sdcard/Download/GeneralAutomationPlatform/logs/script-<id>.log" | logdy
```

Use `-f`, because the device's `tail` has no `-F`. Quote the remote
command, because Git Bash on Windows rewrites a bare `/sdcard/…` into a Windows path
before `adb` sees it. The service prints the resolved log path at every start.
On MuMu the file is already on the PC, in the shared folder (see
[Files on the device](../guides/files-on-the-device)).

Useful columns to add are `level`, `component`, `event`, `message` and `roundId`.
Payload fields need a column of their own (`line.json_content.data.scanCostMs`).

| Question | Filter |
|:--|:--|
| What did this run do? | `runId = …` |
| What happened in round 40? | `roundId = 40` |
| Everything the skill did | `component = skill` |
| Only warnings and errors | `level in (warn, error)` |
| Slow board reads | `event = board.recognitionTime`, `data.durationMs > 200` |
| Slow page detection | `event = page.matched`, `data.durationMs > 300`. Then compare `captureMs` with `scoreMs` to see which one was slow |
| A board the game stopped taking chains from | `event = board.stalled` |
| Why a round ended | the record before `event = play.gameOver`. `play.gameOverConfirmed` names the screen, and `play.gameOverAssumed` means no screen was recognised within the grace window |
| What a run collected to send in | `event = report.saved`, where `data.reason` is the trigger and `data.dir` the folder |

You can also use `jq`:

```sh
jq -r 'select(.level=="error") | "\(.timestamp) \(.roundId) \(.event) \(.message)"' script.log
```

<ImagePlaceholder id="logdy-view" alt="Logdy with a run's log loaded: the level, component, event and roundId columns, and a row drawer open on a data payload" />
