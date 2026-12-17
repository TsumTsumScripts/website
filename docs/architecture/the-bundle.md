---
title: The bundle
description: How the source files are combined into one script with a single global scope, and what that means when you edit them.
---

# The bundle

## There are no imports

Every `.ts` file under `src/` is concatenated, in the order listed in
`tsconfig.json`, into a single `build/index.js` that the host loads. All files
share **one global scope**, so a `function` or `var` declared in `data.ts` is
visible in `play.ts` without an `import`.

```mermaid
flowchart LR
  src["src/*.ts<br/>in tsconfig.json order"]
  tsc["tsc<br/>module: none, outFile"]
  build["build/index.js<br/>readable, comments stripped"]
  min["terser<br/>whitespace only"]
  dist["dist/index.js<br/>what ships"]
  src --> tsc --> build --> min --> dist
```

This has two consequences:

- **Order in `tsconfig.json` matters, but only for load-time work.** Anything that
  *executes as the bundle evaluates* (a top-level table, the `registerSkill(...)`
  calls in every skill file, `var gPages = new PageRouter()`) must be listed
  after what it depends on. Function declarations hoist across the whole bundle,
  so calls made *at runtime* are order-independent.
- **Names have to be unique across every file.** Declaring the same function, class
  or `const` in two files is a compile error. Two things are not caught: a `var`
  declared twice with the same type, and a `Tsum.prototype` method assigned in two
  files. In both cases the later file wins.

The file list carries a comment per slot saying why it is where it is:

```jsonc reference title="app.gap.Tsum/tsconfig.json"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/tsconfig.json#L31-L143
```

## `Tsum` is typed by declaration merging

`Tsum` is a `class` in `tsum.ts`, but **every one of its methods is attached
from outside the class body** as `Tsum.prototype.name = function ...`, spread
over twenty-odd files. With no modules a class cannot be reopened, and without
splitting the object across files the package would be one enormous file.

The two halves are joined by declaration merging: `interface Tsum` in
`globals.d.ts` declares every method, and TypeScript merges the interface into
the class of the same name. Because of this, `ts.foo()` is type-checked and you
can find its references across the bundle. Each `Tsum.prototype.name =
function (...)` takes its `this` and parameter types from the interface rather
than annotating them again, and defining a method under a name the interface does
not declare is an error.

**Adding a method to `Tsum` therefore means adding its signature to
`interface Tsum` as well.** The interface is grouped by the file that
implements each member:

```ts reference title="app.gap.Tsum/src/globals.d.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/globals.d.ts#L1077-L1093
```

For a similar reason, `Button`, `Page` and the log tables carry **no type
annotation**. A broad index signature would erase the key set, and then
go-to-definition would stop working and a misspelt key would not be caught.
`Page` uses `satisfies PageMap`, which validates each entry without losing its
keys.

## The string vocabularies are `const enum`s

Several values are passed around as bare strings, and most branches in the code
test one of them. Each set is a `const enum`, and code should always refer to the
member rather than the string:

| Enum | Declared in | Names |
|:--|:--|:--|
| `PageName` | `data.ts`, above the `Page` table | every screen the router can report |
| `SkillType` | `shared.d.ts` | every entry in the Skill Type dropdown |
| `SettingKey` | `shared.d.ts` | every setting; `interface Settings` is keyed from it, so the enum and the object that crosses the bridge are one list |
| `RecordKey`, `Locale` | `shared.d.ts` | the keys of `hearts.json`; the language tags |
| `Log` | `logEvents.ts` | every log event name, one enum per component inside a namespace |
| `Emit` | `scriptEvents.ts` | every event broadcast to outside tooling |
| `SkillReadiness`, `KeyCode` | `globals.d.ts` | the gauge read's answer; the host's key codes |

A const enum is erased at compile time, so it costs nothing at runtime, and it
gives each name one definition to jump to and rename. It matters here mainly
because it is the only kind of shared constant that *can* span the three
compilations, since they share no memory.

A misspelt member is an error everywhere. A correctly spelled raw string still
compiles, so reviewers have to check that code **uses the member**.

## Three compilations

| Config | Output | Target | Shares |
|:--|:--|:--|:--|
| `tsconfig.json` | `build/index.js`, the game bundle | ES2023, `strict` | `shared.d.ts`, `logEvents.ts` |
| `tsconfig.settings.json` | `build/settings.js`, the settings page | ES5 (the WebView), looser | the above plus the page-side files: the string catalogues, the option lists, `presets.ts`, `runPlan.ts` |
| `tsconfig.quickbar.json` | `build/quickbar.js`, the Quick Bar page | ES5, `strict` | the same page-side files |

Only the first has a name an editor discovers automatically, so `settings.ts`
opens with `/// <reference>` lines that exist purely so a TypeScript language
server checks it against the right files. `npm run typecheck` runs these three and a fourth, `tsconfig.workflow.json`,
which proves `gapWorkflow.ts` compiles on its own.

## What ships is compacted, and only in ways that cannot change it

`tools/minify/minify.js` runs terser over both outputs with **`compress:
false` and `mangle: false`**, so it parses and reprints the code without the
formatting. Nothing is renamed, inlined, folded or dropped. The script runs
unattended for hours on a phone, with no source map and an error handler that
logs `String(e)`, so a smaller file is not worth the risk of a behaviour change.
`build/index.js` is left alone entirely so the offline tools and a stack trace
stay readable.

TypeScript is pinned to 6.x on purpose: 7 removes `outFile` and `module:
none`, and the no-imports design depends on both. Moving to 7 would mean migrating
the build to a bundler that emits a single IIFE and preserves global scope, which
is much more than a config edit.
