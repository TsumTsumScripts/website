---
title: Code map
description: Which file owns what, condensed from the repository's CODEMAP.md.
---

# Code map

This is a condensed copy of [`CODEMAP.md`](https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/CODEMAP.md)
and its detail half, [`app.gap.Tsum/SOURCEMAP.md`](https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/SOURCEMAP.md),
which `npm run map:check` checks against the tree. If this page disagrees with them, go
by them. SOURCEMAP.md also has the "what a change has to touch" table, and CODEMAP.md
has the rules the [conventions page](../contributing/conventions) summarises. Paths are
under `app.gap.Tsum/`. Each file's own header comment has more detail than its row here.

## Source — `src/`

In bundle order.

| File | Owns |
|:--|:--|
| `shared.d.ts` | Types in all three compilations: `SettingKey`, `Settings`, `SkillType`, `BubbleStrategy`, `RecordKey`, `Locale`. |
| `globals.d.ts` | The host API declarations, the shared value shapes, and `interface Tsum`, which has every prototype method's signature. |
| `settings.d.ts` | The settings page schema (`SettingSpec`, `GroupSpec`, `TabSpec`, `RowKey`), `Preset`, `PageMessage`. Both page compilations. |
| `strings.d.ts` | `UiText`, and `UiStrings` mapped over it. Both page compilations. |
| `i18n.ts` | The page-side i18n runtime, which resolves at render time. |
| `uiEn.ts`, `uiZhTw.ts`, `uiJa.ts` | One language each, keyed by `UiText`. English must be complete. |
| `taskController.ts` | `TsumTaskController`, the cooperative scheduler. Five consecutive throws from one job restart the app. |
| `runPlan.ts` | The run's task table, in the game and settings compilations, so the Run order card lists exactly what runs. |
| `settingDefaults.ts` | Every setting's default, in the game and settings compilations. |
| `state.ts` | The two script-wide globals: `ts`, `gTaskController`. |
| `utils.ts` | `isSameColor`, `absColor`, `channelDiff`. |
| `data.ts` | Every coordinate and tuning constant, with no logic: the page fingerprints, the navigation plans, one table per screen a chore walks. Shared tables only. |
| `logEvents.ts` | `Log`, the log event vocabulary, with one `const enum` per component. |
| `scriptEvents.ts` | `Emit`, the emitted event vocabulary. |
| `logs.ts`, `logsEn.ts`, `logsZhTw.ts`, `logsJa.ts` | The log sentence registry and one table per language. |
| `logging.ts` | The structured logger: the JSONL record, the correlation ids, the flood guard, the ring of recent records a report carries. |
| `trace.ts` | The trace stream a dev tool attaches to: `Trace.Kind`, `traceOn`, `traceSend`, and the frame helpers. |
| `pathfinding.ts` | Board reading and chain planning, without any tapping: circle detection (tsums, bubbles, large tsums), clustering, `calculatePaths`, the chroma colour model. |
| `pages.ts` | `PageRouter` and `gPages`: score, `observe`, `react`, `detect`, `peek`, `navigate`, the page sets, and `perform`. |
| `tsum.ts` | The `Tsum` object: the fields, the geometry, the capture and touch wrappers, the coordinate conversions. Reopened by most files below. |
| `waits.ts` | `sleep`, `sleepUntil`, `settleScreen`, `settleBoard`, `mayContinue`. |
| `appLifecycle.ts` | Checking if the game is in front, getting it there, and the waits either side of a restart. |
| `board.ts` | `scanBoardQuick`, `link`, and how the Bubble Strategy setting is applied. |
| `play.ts` | One round from start to finish, including proving game over, the dead-scan block, the Max Round Duration cap. |
| `mail.ts` | The mailbox chore. |
| `hearts.ts` | The send-hearts sweep and the sent/received tally. |
| `levelCap.ts` | The level-cap sweep. `awaitPage` is shared with `boxes.ts`. |
| `boxes.ts` | The Box Buying chore. |
| `itemStore.ts` | Buy 5▸4 Tickets: the Item Store tab, finding the single ticket wherever it sits, and buying it with Medals. |
| `tsumList.ts` | The Tsum List export: walk the collection by Date acquired and write `stats/tsum_list_<stamp>.csv`. |
| `addons.ts` | The add-on hook API: what a script add-on may register, such as handlers for unknown screens and checks before a run starts. |
| `tsumNames.dat`, `tsumsCollection.dat` | Generated, not part of the bundle: the collection screen's name and portrait libraries, deployed beside it. |
| `fever.ts` | Fever time: a single stateless read of the screen, plus `gFever`, the debounced state and its start/end broadcast. |
| `lorcana.ts` | The Lorcana transformation: the medallion reader, the state with hysteresis, the ink-stone bubbles. |
| `skills/` | One file per skill plus `skillCore.ts`. See the table below. |
| `clickAssist.ts` | Manual-play mode: draw a chain where the user taps. |
| `dialogs.ts` | Android system dialogs, and the `checkStall` watchdog. |
| `corpus.ts` | Capture of unrecognised screens, rate-limited. |
| `report.ts` | The issue-report folder a player sends in, and `ReportTriggers`. |
| `walkthrough.ts` | The walkthrough recorder, which watches instead of playing and feeds `docs/transitions.json`. |
| `roundStats.ts` | The per-round CSV, template digit reading, the row id created when the round starts. |
| `chainCounter.ts` | The game's own count of a chain, read off the number it draws beside the head. Logged as `registered` beside `chain`. |
| `roundShare.ts` | Share round stats: POSTs a CSV's unsent rows to the `ROUND_STATS_URL` env var, at most every 15 minutes, with a cursor and backoff. |
| `tsums.dat` | Generated, not part of the bundle: the tsum library, deployed beside it. |
| `forecast.ts` | What the script is about to do, without doing it. Read forward only. |
| `pageHandlers.ts` | Every reaction to a page, one subscription each. Their order in the file, top to bottom, is the dispatch order. |
| `gapWorkflow.ts` | The workflow runner. It is generic and references nothing else here. |
| `index.ts` | The entry point: `start()` / `stop()` / `requestStop()`, the run lifecycle, the globals the settings page evaluates by name. Kept thin. |
| `workflow.ts` | Tsum's workflow half: the node catalog, each node's implementation, the Tsum List check, and the run mode `startWorkflow` arms. |
| `quickbar.ts` | The engine half of the Quick Bar, and `LiveSettings`. |
| `settings.ts` | The settings page: the `tabs` schema, rendering, persistence, share codes, the Run order card, presets. |
| `index.html`, `index.css` | The settings page shell, one `<template>` per piece of structure. |
| `releaseStatus.ts` | `ReleaseStatus` and the channel floor, which decide what this build may offer. |
| `skillOptions.ts`, `bubbleOptions.ts`, `stopAfterOptions.ts` | The Skill, Bubble Strategy and Stop-after-action dropdown lists, written once for both pages. |
| `presets.ts` | Named configurations, and the store both pages read them from. |
| `qrCode.ts` | A QR encoder for the share code. Settings compilation only. |
| `quickbarPage.ts` | The Quick Bar's page script: wiring only, by `data-key`. |
| `quickbar.html`, `quickbar.css` | The Quick Bar's whole appearance: two pages of cells. |
| `gapTokens.css`, `fonts/` | The GAP Design System's tokens (copied verbatim, never hand-edited) and font subsets. |

## Skills — `src/skills/`

| File | `SkillType` | What makes it unlike the others |
|:--|:--|:--|
| `skillCore.ts` | (none) | The registry and everything shared: gauge read, fever hold-off, activation taps, `useSkill`, auto-tap, and the declarations a skill makes about the play loop. |
| `burst.ts` | `Burst`, `BurstBubbles`, `CoronationElsa` | A bare tap activates, so the play loop may fire these blind between chains. Coronation Day Elsa plays as a burst since 6.0. |
| `pairTsum.ts` | `PairTsum` | Two-button activation. |
| `aliceCheshire.ts` | `AliceCheshire` | Pair Tsum, plus tapping the Cheshire faces while his window (read off the background) is open. |
| `donald.ts` | `Donald`, `HolidayDonald` | |
| `lukeJ.ts` | `JediLuke` | Aimed taps. |
| `snowWhite.ts` | `SnowWhite` | |
| `cinderella.ts` | `Cinderella` | Its own `useCinderellaSkill`. |
| `woody2.ts` | `SheriffWoody` | A drag choreography. |
| `cabbageMickey.ts` | `CabbageMickey` | Face-colour probe. |
| `cptLy.ts` | `CptLightyear`, `CptLightyear120` | Timing tables, one per frame rate. |
| `lightningMcQueenPlus.ts` | `LightningMcQueenPlus` | |
| `colorfulMickeySet.ts` | `ColorfulMickeySet` | Reads the set's timer bar each scan and, while it is up, links at long reach with no chain cap. |
| `magicWandChange.ts` | `MagicWandChange` | A burst that pops its own heart bubble at once and taps the locket, watched on every scan and every game-over poll. |
| `kh2Cloud.ts` | `KH2Cloud` | Reads its own two-charge gauge and answers ready only on the second charge. |
| `formalBeast.ts` | `FormalBeast` | Steers the play loop: reads his twin gauge and picks chains by colour. |
| `tiaraMinniePlus.ts` | `TiaraMinniePlus` | The largest: board signature, cloud sampling, candidate scoring. |
| `nbcSet.ts` | `NightmareSet` | Watches every scan for Oogie Boogie's cut-in, rerolls a low dice roll, and scales the board for the shrinking tsums. |
| `villainsSet.ts` | `VillainsSet` | A burst that turns the board into big neon villains; narrows the colour blur and caps chroma. |
| `lorcanaAurora.ts` | `LorcanaAurora` | Two skills with one gauge; after the card, the bubbles become a standing claim. |
| `gaston.ts` | `Gaston` | The longest chain over the Gastons, from wherever it starts; ignores the chain settings. |
| `rapunzelPlus.ts` | `RapunzelPlus` | The one chain that ignores colour, with its own paced drag. |
| `sorcererMickeyPlus.ts` | `SorcererMickeyPlus` | Arms his hats for the round, then links one longest chain a scan and drags each magic bubble to a spread of drop spots. |

## Tooling — `tools/`

| Directory | What | Entry point |
|:--|:--|:--|
| `runtime/` | The Node stand-in for the host: `load.js`, `host.js`, `imageio.js`, `matcher.js`, `transitions.js`. | required by the rest |
| `pageDocs/` | Renders `PAGE_DISPATCH.md` from the compiled router. | `pages:docs`, `pages:docs:check` |
| `eventDocs/` | Renders `EVENTS.md` from the `emitEvent` call sites; reads the TypeScript program. | `events:docs`, `events:docs:check` |
| `dispatchEval/` | Golden traces for the dispatch queue and the scheduler. | `dispatch:eval`, `dispatch:update` |
| `codemap/` | Checks `CODEMAP.md` against the tree; `symbols.js` is the reusable symbol extractor. | `map:check` |
| `i18n/` | What each language is missing. | `i18n:check` |
| `liveSettings/` | When each setting reaches a run in progress, by driving the bundle. | `live:check` |
| `workflowCheck/` | Drives the workflow runner and Tsum's run mode in the built bundle. | `workflow:check` |
| `release/` | Cuts a release into the catalogue; `review.js` is the note gate. | `release:alpha`, `release:beta`, `release:production` |
| `build/` | The build as a dependency graph; `zip.js` the deterministic archive writer. | `build`, `buildAndAdb` |
| `inline/`, `minify/` | Fold the pages into single files; whitespace-only terser. | by the build |

## Where a name lives

The prefix usually tells you which file a name is in, and `map:check` enforces every row.

| Name | Defined in |
|:--|:--|
| `Tsum#*` (any `ts.foo()` method) | the file that owns the behaviour, and every signature is also in `globals.d.ts` |
| `Tsum#task*` (the scheduled jobs) | `play.ts`, `mail.ts`, `hearts.ts`, `levelCap.ts`, `boxes.ts`, `appLifecycle.ts`, `clickAssist.ts`, `walkthrough.ts` |
| `TaskName`, `JobPriority`, `TaskSpec`, `runTaskTable` | `runPlan.ts` |
| `Config`, `Button`, `Page`, `PageName`, `PageProfiles`, `NavPlans`, `PageAnchor`, `PageRoutes` | `data.ts` |
| `PageRouter#*`, `PageKind`, `PageRole`, `PageCategory*`, `gPages` | `pages.ts` |
| `PageDef`, `PageSubscription`, `PageEvent`, `PageStep`, `PageRoute` | `globals.d.ts` |
| `Fever*`, `gFever` | `fever.ts` |
| `skill*`, `Skill*` | `skills/skillCore.ts`, `tsum.ts`, `globals.d.ts`, `shared.d.ts`, `skillOptions.ts` |
| `quickBar*`, `onPause`, `LiveSettings` | `quickbar.ts` |
| `qb*`, `onGapState` | `quickbarPage.ts` |
| `applyLiveSettings` / `pushLiveSettings`, `pullLiveSettings` | `index.ts` / `settings.ts` |
| `preset*`, `Preset*` | `presets.ts`, `settings.ts`, `settings.d.ts` |
| `stats*`, `myTsum*` | `roundStats.ts` |
| `roundShare*` | `roundShare.ts` |
| `chain*` (the counter's reader, `ChainDigits`) | `chainCounter.ts` |
| `tsumList*` | `tsumList.ts`, `data.ts` |
| `gapAddon*`, `GapAddon*` | `addons.ts` |
| `stopAfter*`, `wrapUp*` | `play.ts`, `index.ts`, `stopAfterOptions.ts` |
| `Trace`, `trace*` | `trace.ts` |
| `gapWorkflow*` / `workflow*`, `startWorkflow` | `gapWorkflow.ts` / `workflow.ts` |
| `maxRound*`, `RoundCoast*`, `watchRoundEnd` | `play.ts` |
| `Box*`, `buyBox*` | `boxes.ts`, `shared.d.ts`, `data.ts` |
| `dialog*`, `Stall*` | `dialogs.ts` |
| `report*`, `Report*` | `report.ts` |
| `Log`, `Emit` | `logEvents.ts`, `scriptEvents.ts` |
| `logInfo`, `logWarn`, `logError`, `logDebug`, `LogEvent`, `LogFields` | `logging.ts` (the settings page has its own small `logInfo` family) |
| `SHARE_*`, `share*`, `tabs`, `SettingSpec` | `settings.ts`, `settings.d.ts` |
| `qr*`, `QR_*` | `qrCode.ts` |
| `UiText`, `UiStrings`, `i18n*` | `strings.d.ts`, `i18n.ts` |

Two things are not where their names suggest. Page subscriptions are in
`pageHandlers.ts`, never in `pages.ts`. A skill's tuning tables are in its own file
under a "Tuning data" heading, not in `data.ts`.
