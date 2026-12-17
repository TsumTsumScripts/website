---
title: Repository tour
description: The folders and files in the script repository and what each one is for.
---

# Repository tour

```
tsum-tsum-script/
├── CODEMAP.md             the index: which file owns what, which document answers what
├── CONTRIBUTING.md        the short version of this site
├── LICENSE · NOTICE       Apache-2.0, and what was inherited from where
├── starter/               the service starter: opens a page in the browser that
│                          starts GAP's helper service, installs the app, adds
│                          the Tsum Tsum library and exports logs and stats
└── app.gap.Tsum/          the only package: the Disney Tsum Tsum script
    ├── SOURCEMAP.md       CODEMAP.md's detail half: one row per source file, the
    │                      skills table, the tools, what a change has to touch
    ├── src/               the script -- concatenated into one bundle, no imports
    │   └── skills/        one file per skill, plus the shared core
    ├── tools/             the build and what runs inside it, the checks, the release
    ├── docs/              data the generated documents are built from
    ├── build/ · dist/     build output, git-ignored
    ├── config.json        release identity: the game, one entry per channel
    ├── package.json       the version lives here and nowhere else
    ├── tsconfig*.json     game, settings page and Quick Bar page, plus type-check-only ones
    └── build.sh · build.ps1 · debug_deploy.ps1
```

## `CODEMAP.md` first

The repository's own rule is **read `CODEMAP.md` before searching the tree**.
It is the index. It has the repo shape, which document answers which question, one
row per name family (`Tsum#*`, `Page*`, `skill*`…), and the rules that give no
error when broken. `app.gap.Tsum/SOURCEMAP.md` holds the detail: one row per
source file, one per skill, one per tool directory and the table of *what a
change has to touch*. Grep it for the row you need. `npm run map:check` checks
every row in both files against the tree, so they are current. This site's
[code map](../reference/code-map) is a condensed copy, so if the two disagree, go
by the original.

## `src/` in five groups

The bundle is one global scope and the files import nothing, so it is easiest to
understand them by what they own. In load order:

| Group | Files | Owns |
|:--|:--|:--|
| **Types and vocabularies** | `shared.d.ts`, `globals.d.ts`, `settings.d.ts`, `strings.d.ts`, `logEvents.ts`, `scriptEvents.ts` | The host API declarations, `interface Tsum`, and every `const enum` the code names things by: `SettingKey`, `SkillType`, `PageName`, `Log`, `Emit`. |
| **The run** | `index.ts`, `runPlan.ts`, `taskController.ts`, `state.ts` | `start()` / `stop()`, the table of scheduled jobs, the cooperative scheduler, the two globals `ts` and `gTaskController`. |
| **Seeing the screen** | `data.ts`, `pages.ts`, `pageHandlers.ts`, `forecast.ts`, `dialogs.ts`, `corpus.ts`, `walkthrough.ts` | Every coordinate and fingerprint (`data.ts`), the router that decides which screen is up (`pages.ts`), every reaction to one (`pageHandlers.ts`), and the special cases: system dialogs, unknown screens, the recorder. |
| **Playing** | `tsum.ts`, `waits.ts`, `appLifecycle.ts`, `board.ts`, `pathfinding.ts`, `play.ts`, `fever.ts`, `lorcana.ts`, `skills/`, `clickAssist.ts`, `roundStats.ts`, `roundShare.ts`, `mail.ts`, `hearts.ts`, `levelCap.ts`, `boxes.ts` | The `Tsum` object (the world one run is played in), the waits, reading the board and drawing chains, one round start to finish, the skills, and the chores. |
| **The two pages** | `settings.ts`, `index.html`, `index.css`, `quickbar.ts`, `quickbarPage.ts`, `quickbar.html`, `quickbar.css`, `presets.ts`, `skillOptions.ts`, `bubbleOptions.ts`, `releaseStatus.ts`, `i18n.ts`, `uiEn.ts`, `uiZhTw.ts`, `qrCode.ts`, `logs.ts`, `logsEn.ts`, `logsZhTw.ts`, `logging.ts`, `report.ts`, `utils.ts` | The settings page and the Quick Bar (separate compilations), the lists both share, translations, the logger, and the issue report. |

The entry point is deliberately thin, and its header comment says why:

```ts reference title="app.gap.Tsum/src/index.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/index.ts#L1-L22
```

## `tools/`

Everything here runs in Node on the PC against the **built** bundle. None of it
runs on the device.

| Directory | What it does | Run with |
|:--|:--|:--|
| `tools/build/` | The build, as a dependency graph of steps | `npm run build` |
| `tools/runtime/` | A Node stand-in for the host: loads `build/index.js` in a vm and shims the ~15 natives under it. Every offline tool goes through this, so the code under test is the production code | required by the others |
| `tools/pageDocs/` | Renders `PAGE_DISPATCH.md` by asking the compiled router for its real dispatch order | `npm run pages:docs` |
| `tools/eventDocs/` | Renders `EVENTS.md` from the `emitEvent` call sites | `npm run events:docs` |
| `tools/dispatchEval/` | Golden traces for the dispatch queue and the scheduler. If a change for page A also moves page B's trace, it fails here | `npm run dispatch:eval` |
| `tools/liveSettings/` | When each setting reaches a run in progress, checked by driving the bundle | `npm run live:check` |
| `tools/workflowCheck/` | Drives the workflow runner and Tsum's run mode in the built bundle | `npm run workflow:check` |
| `tools/codemap/` | Checks `CODEMAP.md` against the tree | `npm run map:check` |
| `tools/i18n/` | What each language is missing | `npm run i18n:check` |
| `tools/inline/`, `tools/minify/` | Fold the pages into single files; strip whitespace from what ships | by the build |
| `tools/release/` | Cut a release into the catalogue | `npm run release:<channel>` |

## `docs/`

This folder holds data, despite its name. `transitions.json` is the observed page graph (which
screen followed which, recorded by the walkthrough mode) and `media.json` a
clip library. `PAGE_DISPATCH.md`'s sitemap is drawn from the first.
