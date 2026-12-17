---
title: Overview
description: The layers of the script and three couplings between files that are easy to miss.
---

# Architecture overview

The script is one bundle with one global scope, but the code is still layered,
and dependencies point downward. The entry point schedules tasks, and the tasks
ask the page router what is on screen. The router broadcasts to handlers. Both
handlers and tasks call into the board reader, the skills and the dialog guard.
All of these depend on a few leaf files of data and on the host's natives.

```mermaid
flowchart TD
  index["<b>index.ts</b><br/>start() / stop()"]
  tc["<b>taskController.ts</b><br/>the scheduler"]
  tasks["<b>play.ts · mail.ts · hearts.ts · levelCap.ts · boxes.ts</b><br/>the scheduled jobs, task*"]
  pages["<b>pages.ts</b> gPages<br/>detect · broadcast · queue"]
  handlers["<b>pageHandlers.ts</b><br/>observe · record · guard · dismiss · navigate · notify"]
  path["<b>pathfinding.ts</b><br/>what to link"]
  skills["<b>skills/</b><br/>which skill, how"]
  dialogs["<b>dialogs.ts</b><br/>system popups"]
  leaves["<b>data.ts · logs.ts · utils.ts</b><br/>coordinates · strings · colour maths"]
  host["<b>host API</b><br/>declared in globals.d.ts, implemented in the app"]
  index --> tc --> tasks
  tasks -- "what screen is this?" --> pages
  pages -- broadcasts to --> handlers
  handlers --> path & skills & dialogs
  tasks --> path & skills & dialogs
  path & skills & dialogs --> leaves --> host
```

`data.ts`, `logs.ts` and `utils.ts` do not depend on the rest. Everything above
the middle row goes through `tsum.ts` and the files that reopen its prototype.
`logEvents.ts` sits below even the leaves. It is erased at compile time, so
nothing depends on it at runtime.

## Three couplings that are easy to miss

**`pages.ts` ↔ `pageHandlers.ts` looks like a cycle and is not.** The router
knows nothing about any particular handler; the handlers call back into `Tsum`
methods and into `gPages` itself. This works because of the load order:
`pages.ts` constructs `gPages` as the bundle evaluates, and `pageHandlers.ts`,
which is concatenated near the end, registers into it. Anything that must run
when a page changes belongs in `pageHandlers.ts`, never in `pages.ts`.

**`board.ts` / `play.ts` → `skills/` is more than `useSkill`.** After each
chain, `link()` calls `maybeAutoTapSkill`, which asks `skillBareTapActivates`
whether a single tap is all the skill needs. The play loop also calls
`fanWouldBeWasted`. All of those live in `skills/skillCore.ts`, which is why that one file is part of the main bundle
while every other skill file is a leaf nothing references.

**`settings.ts` ↔ `index.ts` agree on setting names through `SettingKey`.** Both
sides name a setting by an enum member, so a misspelling is a build error
rather than a control that silently does nothing. The compiler cannot catch an
*omission*, though: a row that `buildRun` never reads still compiles. Follow the
checklist in [Add a setting](../guides/add-a-setting) to avoid that.

## Read next

- [Three worlds](three-worlds) explains why the settings page, the Quick Bar and
  the script share no memory.
- [The bundle](the-bundle) covers how the files are combined without modules, and
  what to watch for when they all share one global scope.
- [Run lifecycle](run-lifecycle) follows a run from Play to Stop.
- [Page router](page-router) describes how the script recognises a screen and
  decides what to do about it.
- [Play loop](play-loop) describes how one round is played.
- [Settings model](settings-model) explains how the three copies of every setting
  are kept in step.
- [Build and release](build-and-release) covers the path from `src/` to the
  catalogue.
