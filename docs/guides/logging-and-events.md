---
title: Logging and events
description: How to write a log record that can be filtered, and how to emit an event that other tools can react to.
---

# Logging and events

Log records and emitted events look alike but have different jobs:

- A **log record** is for a person reading a run afterwards. It is one JSON
  object per line, and you filter it by `event`, never by sentence.
- An **emitted event** is an interface another program reacts to *as the run
  happens*, such as a recorder that starts on `round.start` and stops on
  `round.end`. If you rename a log event you only have to grep for it, but
  renaming an emitted one breaks somebody's tooling.

## Log records

Every line the script writes is one JSON object (JSONL):

```json
{"timestamp":"2026-08-22T14:30:00.123Z","level":"info","component":"play","event":"play.gameOver","message":"Game Over","runId":"mt4uenqrug","roundId":7,"data":{"chains":63,"hudLostMs":1840}}
```

The top level is a **fixed envelope** of `timestamp`, `level`, `component`,
`event`, `message`, `runId`, `roundId`, `dropped` and `data`. Everything a
call site has to say goes under `data`. The envelope holds only what would be
true of a log line in any program, and anything about *this* program is payload.
[Log schema](../reference/log-schema) has the field table.

The format is like this because runs are unattended and overnight, and the
question afterwards is something like *"which rounds did the Tiara skill give up
on, and what were the scan timings when it did?"* You can answer that with a
filter over fields (`event = skill.tiara.unsure`, `data.scanCostMs > 40`), but not
from a sentence with the numbers spliced in.

### The four functions, two shapes each

```ts
logInfo(Log.Play.GameStart);                                    // message from the catalogue
logInfo(Log.Play.GameOver, { chains: 63 });                     // …plus context
logWarn(Log.Unlock.SlotColor, 'Slot colour did not settle', { slot: slot });   // its own English
logError(Log.Task.Threw, 'Task threw', { task: name, errorText: '' + e });
logDebug(Log.Board.PathDone, { paths: paths.length, durationMs: Date.now() - t0 });
```

```ts reference title="app.gap.Tsum/src/logging.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/logging.ts#L417-L435
```

The **two-argument shape** (`event, fields`) accepts only a *catalogued* event,
meaning one with a sentence in `logsEn.ts`, so a user-visible line cannot go out
without its message. The **three-argument shape** (`event, message, fields`)
carries its own English, for lines that were never translated. `logDebug`
takes either. Debug lines are never shown to a user, so their event name is
their whole description.

| Level | When |
|:--|:--|
| `error` | Something failed, for example a task threw, a file would not write or a dialog would not go. Carry `errorText: '' + e`. |
| `warn` | The script recovered, but not as intended, for example by a restart, a retry, a fallback or giving up on a reading. |
| `info` | What a person watching the bar wants to see about the run. |
| `debug` | Developer detail. Not *written* unless *Debug logs* is on, but always built and kept in the ring (below). |

### Fields, never sentences with numbers in

- Field names are always **camelCase**.
- **Values keep their types**: a count is a number, a flag a boolean, a list
  an array. You can type `chainLength > 20` as a filter, but not `"Chain lengths
  21,14,9"`. Round floats at the call site with `+x.toFixed(2)`.
- **Durations name their unit**: `durationMs`, `scanCostMs`, `waitedSec`.
- **An `undefined` value drops its key.** A real `null` means "looked, found
  nothing".
- **Any field may be a function**, which is called only when the record is
  built. Keep these functions cheap, because the ring means every debug record is
  built.

### Adding an event

1. Add a member in `logEvents.ts`, in its component's enum. The loggers will not
   take an event that is not declared there.
2. If the line is user-visible, add a catalogue entry in `logsEn.ts` keyed by that
   constant. English is required (`LogCatalogue` is `typeof LogsEn`, so a
   missing sentence is a build error at the call site). The same key in
   `logsZhTw.ts` is wanted, and `npm run i18n:check` lists the gaps.
3. Name it `component.thing.happened`. Use the past tense for things that happened
   (`unlock.unlocked`) and the plain form for things being done
   (`hearts.sendStart`). The component prefix matters, because the record's
   `component` field is derived from it.

```ts reference title="app.gap.Tsum/src/logEvents.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/logEvents.ts#L19-L39
```

A new component needs its enum added to the `LogEvent` union in `logging.ts`.
This is deliberate, because if you leave one out, every call site using it fails
to compile.

### The ring, and issue reports

The last 300 records are held in memory **whether or not they were written
out**, and an issue report carries them (`report.ts`). The records that explain a
stuck run are almost all debug ones, and by the time somebody has hit the bug it
is too late to turn the setting on. So `logDebug` always builds the record, and
*Debug logs* only decides whether it is written out.

To make a failure collect a report on its own, add **one entry in
`ReportTriggers`**, keyed by the `Log` constant the failure already writes. The
call site needs no change, because the logger checks the list. The failure has to
be genuinely rare. There is a per-run cap, but it is only a backstop.

```ts reference title="app.gap.Tsum/src/report.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/report.ts#L63-L76
```

### Where the records go

One call sends the record to the log file (`<script root>/logs/script-<device id>.log`,
pure JSONL, rotated at 2 MB × 4), the floating log bar (rendered back to a
human line), the settings page's `onLog`, and the ring. Point a log viewer at the
file. Logdy auto-detects JSON lines, and `runId`, `roundId`, `component` and
`event` are the columns worth adding.

<ImagePlaceholder id="logdy-view" alt="Logdy showing a run's JSONL log with level, component, event and roundId columns" />

The settings page is a separate compilation and carries its own small
implementation of the same schema (`settingsLog` at the bottom of
`settings.ts`), so the stream never contains a plain-text line that a reader
cannot parse.

## Emitted events

Names live in `scriptEvents.ts`, one `const enum` per component in a
namespace, exactly like `Log`:

```ts reference title="app.gap.Tsum/src/scriptEvents.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/scriptEvents.ts
```

Emit with `this.emit(Emit.X.Y, {...})` from a `Tsum` method, or
`emitScriptEvent(...)` where there is no `ts` yet (`start()` does, for
`run.started`). The one guard on the host native lives in `tsum.ts`:

```ts reference title="app.gap.Tsum/src/play.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/play.ts#L365-L371
```

To add one, add a member with a line of JSDoc (`EVENTS.md` prints it) and the
emit. Nothing else is needed. **`EVENTS.md` is generated** from the call sites by `npm
run events:docs`, with the file and line and each payload field's type, and
`events:docs:check` fails the build if it is stale. It also reports a name
outside `Emit`, one not known at compile time, and an event emitted with two
payload shapes.

Other programs depend on the payload, so emit the same shape from every site and
treat a field's removal as a breaking change. The current list is in
[Emitted events](../reference/generated/events).
