---
title: Workflow
description: How to get a change merged, the checks to run, and the documents to update with it.
---

# Workflow

## The short version

1. Fork, branch, make the change in `app.gap.Tsum/`.
2. Run the checks (below) and fix what they say.
3. Add the bookkeeping the change needs: a `CHANGELOG.md` line, a `CODEMAP.md`
   row, regenerated documents.
4. Open a pull request against `main` that says what changed and why, and
   what you measured it against.

## The checks

Run these from `app.gap.Tsum/`. A build fails on a compile error or a
failed `live:check`. It also runs the document, trace and code-map checks, but those
only report what they find. It doesn't run `i18n:check` or `workflow:check`. Before a
pull request, run everything here yourself and make sure it passes:

| Command | Fails when |
|:--|:--|
| `npm run typecheck` | Any of the four compilations (game, settings page, Quick Bar page, workflow runner) has an error. |
| `npm run pages:docs:check` | `PAGE_DISPATCH.md` does not match the bundle. Run `pages:docs` and commit the result. |
| `npm run events:docs:check` | `EVENTS.md` does not match the emit sites. Run `events:docs` and commit. |
| `npm run dispatch:eval` | A dispatch or scheduler trace row changed. If the change is yours and intended, `dispatch:update` and **read the diff** before committing it. |
| `npm run map:check` | `CODEMAP.md` names a path that does not exist, misses a source file, tool directory or document, or a name family escaped its file. |
| `npm run i18n:check` | A `data-i18n` names no key. (Missing translations are reported, not failed.) |
| `npm run live:check` | A setting a preset carries has no `LiveSettings` answer, or the answer and the code disagree. |
| `npm run workflow:check` | The workflow runner, or Tsum's run mode, does not behave as expected in the built bundle. |

Then run `npm run build` once to see that the archive is produced.

## What a change carries

**A `CHANGELOG.md` entry, under `## [<the version in package.json>]`.** There
is no `[Unreleased]` section, because the next section is opened by a version bump.
Inside it:

- `### Summary` is the user-facing note and ships as the release note. Write one
  line per *feature* (several changes to one feature share a line), and only include
  what a player sees or interacts with. A new skill is "Coronation Day Elsa skill
  added", and later work on it goes into that same line ("… improved by making
  clears faster").
  Lay it out as `**Additions**` (bullets under an italic `*Area*` line each),
  then `**Fixes**`.
- Everything else (implementation detail, refactors, tooling, docs) goes in
  `### Added`, `### Changed`, `### Fixed`, `### Removed` below it. Keep it
  succinct.

**A `CODEMAP.md` or `SOURCEMAP.md` row** when the change adds a file, a tool, a
document, a name family or a script (`SOURCEMAP.md`, beside the package, holds
the per-file and skills tables, and `CODEMAP.md` is the index). Keep a row to one
clause and put the reasoning in the file's own header comment. `map:check` enforces
the rows.

**Regenerated documents** where the change touches what they are generated
from: `PAGE_DISPATCH.md` for anything in `pageHandlers.ts`, `data.ts`'s page
tables or `pages.ts`; `EVENTS.md` for an emit. Never edit either by hand.

**A `README.md` row** for a new setting, because the settings table there is the
user documentation.

**A measurement** for anything tuned: a threshold, a timing, a coordinate. The
pull request should say what it was measured against (which device, which
frame rate, which frames). "It looked right" is not enough, and it
is how some of the existing values came to look arbitrary.

## What the tree does not accept

- **Anything naming the private maintainers' repository or describing what it
  holds.** This tree is public, and so is this site.
- **Anything copied from the host app's code.** Describe its behaviour in
  prose. The only other thing the tree has from it is the native declarations in
  `globals.d.ts`.
- **Game art or screenshots.** They belong in the private frame corpus.
- **A behaviour reintroduced because the original Robotmon script had it.**
    The script no longer follows it, and there is no upstream.
- **CRLF line endings.** `.gitattributes` pins LF. See
  [Windows and line endings](windows-and-line-endings).

## Reviewing a change to a page or a skill

Two diffs tell the reviewer most of what they need: the `PAGE_DISPATCH.md`
diff (did the queue for any page you did not mean to touch change?) and the
`dispatchEval` golden diff (did any trace row move?). A skill change should
name the skill's own log events (`skill.<name>.*`) and what a run's log
showed for them.

## Where to talk

Bugs and wanted features are in
[`BACKLOG.md`](../reference/generated/backlog). Read it before proposing
something. If you have a change in mind that you are not about to make yourself, add
it there rather than to an issue tracker.
