---
title: Conventions
description: Rules for the code, comments and documents, most of which give no error when broken.
---

# Conventions

You get **no error** when you break almost any of these rules. You might end up with
a file the bundle never loads, a method the compiler cannot see, a setting that
renders and does nothing, or a document that is no longer true. The build catches
some of these, and the rest have to be caught in review.

## The code

1. **No imports, no modules.** Every `src/*.ts` is concatenated into one
   bundle sharing one global scope. Order in `tsconfig.json` matters for
   load-time work, and duplicate names silently overwrite each other. See
   [The bundle](../architecture/the-bundle).
2. **Adding a `Tsum` method means adding its signature to `interface Tsum`**
   in `globals.d.ts`, under the header for the implementing file. Prototype
   assignments carry no annotations of their own, because `this` and the parameters
   get their types from the interface.
3. **Three compilations.** The game bundle (`strict`, ES2023), the settings
   page and the Quick Bar page (ES5, for the WebView). They share only the
   `.d.ts` vocabularies and the files listed in both page configs. `npm run
   typecheck` runs these and a fourth (`tsconfig.workflow.json`, type check only).
4. **A setting is named by `SettingKey`, never by a literal.** The enum keys
   `interface Settings`, the schema row, the share slot and the read in
   `buildRun`. Misspelling one is a build error, but *forgetting* the read is not.
5. **String vocabularies are `const enum`s**: `PageName`, `SkillType`,
   `SettingKey`, `RecordKey`, `Log`, `Emit`, `UiText`. Always use the member
   instead of the literal. If a string is used twice, make it a member.
6. **`PAGE_DISPATCH.md` and `EVENTS.md` are generated.** Change the source and
   rebuild, because a hand edit is lost at the next build.
7. **Some oddities are deliberate.** The script's behaviour was held identical
   to a working original for a long time, so a value or ordering that looks
   arbitrary may matter. Measure before you tidy one up. The drag timing in `link`
   (10/10/10 ms) and the `minMs` floor on `settleBoard` are two that cause problems
   when changed.
8. **The version lives in `package.json` and nowhere else.** The pages carry a
   `$VERSION` placeholder substituted at build time, and so does the bundle.
9. **Robotmon is gone on purpose.** ES2023, quality-100 captures, no
   `BOOTCLASSPATH`, and no guards around optional natives, because every documented
   native is present. Do not reintroduce a fallback for a host that no longer
   exists.
10. **The settings page is a WebView in an overlay.** No native popups (a
    `<select>` does nothing when tapped), no `location.reload()` (it navigates
    to the script directory). Redraw with `renderPage()`.
11. **A log line is one JSON record.** Everything goes through `logInfo` and the
    other log functions, and values go in *fields*. Don't add anything new at the
    top level of the record. See [Logging and events](../guides/logging-and-events).
12. **Every timestamp is UTC.** `Date.now()`, `toISOString()`, and the stats
    CSV's `getUTC*` getters. A local-time reading makes files from two devices
    unmergeable.
13. **There is no benefit to `async`/`await`.** The host has no timers or workers, and
    every native call is synchronous and blocking. Script-side JavaScript is only
    about 1 % of a detection sweep. The rest is captures and native image work.
14. **`index.ts` stays thin.** It is concatenated near the end, so anything
    living there can quietly overwrite anything.
15. **Bubble taps go through the Bubble Strategy, or say why not** with
    `sweepsBubbles` or `claimsBubbles` on the skill. A new bubble tap that
    reads neither undoes the player's setting.
16. **A subscription's band limits what it may do.** `observe` takes no captures and
    taps nothing. `record` may capture but not tap. `notify` decides nothing. The
    rest may tap. Nothing checks this for you.
17. **A mode of a screen is not a page.** Read it from its own probe table and
    never from the matched key.

## The comments

Every source file opens with a header comment that says what the file owns
and why it is written the way it is, in more detail than its one clause in the code
map. Do the same for a new file. Inline comments say *why*, concisely, at a level a
junior developer can follow. Put the reasoning behind a number beside the number
instead of in a separate document.

## The documents

- **`CODEMAP.md` is the index and is read before anything is searched**, so keep
  each row there to one clause. `map:check` checks it against the tree.
- **`CHANGELOG.md`** is filed under the version in `package.json`. `### Summary` is the
  release note, with one line per player-visible feature, and the rest goes below
  it. Keep it succinct.
- **`README.md`** is written for users. It covers the settings table, the Quick Bar,
  presets, sharing and reporting.
- **The header comments** are where a decision and its reasoning are kept
  together. When a file's job changes, its header and its code-map row change
  with it.
- **The site is for contributors and is not a full specification.** It says what the
  rules are and which file owns each one. The derivations, the failures that
  produced an invariant and the measured constants stay in the header comments,
  where someone editing the code will see them. If someone could use a page to
  rebuild part of the script without reading the source, the page has too much
  detail.

## What must not be in the tree

The tree is public, and so is the documentation site built from it. Neither
may name the private maintainers' repository or describe what it holds. Neither may
carry anything of the game's, including screenshots, art and the readers of its data
files. Nothing from the host app's code is copied here. Its behaviour is described
in prose, and its natives are declared but not implemented.
