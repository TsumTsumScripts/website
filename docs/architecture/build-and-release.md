---
title: Build and release
description: How the build turns src/ into a zip, and how a release puts that zip in the catalogue the app reads.
---

# Build and release

## The build is a dependency graph

`tools/build/build.js` does not run its steps in a fixed order. Each step
declares what it `needs`, and any step whose needs are met runs, up to one job
per core. This takes the build from about 16 s of sequential steps to about 4 s,
which is the length of the longest chain. Output is buffered and printed in
declaration order, so the log still reads top to bottom.

```mermaid
flowchart LR
  tscg["tsc:game<br/>build/index.js"]
  docsp["docs:pages ⁽ᵒ⁾<br/>PAGE_DISPATCH.md"]
  docse["docs:events ⁽ᵒ⁾<br/>EVENTS.md"]
  evald["eval:dispatch ⁽ᵒ⁾<br/>golden traces"]
  map["check:codemap ⁽ᵒ⁾"]
  live["check:live<br/><b>required</b>"]
  tscs["tsc:settings"]
  tscq["tsc:quickbar"]
  minp["minify:pages"]
  stage["stage:assets<br/>index.css, GAP fonts…"]
  di["dist:index<br/>index.html inlined"]
  dq["dist:quickbar<br/>quickbar.html inlined"]
  db["dist:bundle<br/>index.js, whitespace only"]
  dl["dist:library<br/>tsums.dat + 2"]
  dn["dist:notices<br/>LICENSE, NOTICE"]
  de["dist:env<br/>gap-env.json"]
  dk["dist:backup<br/>gap-backup.json"]
  sg["sign<br/>gap-signature.json, if a key is set"]
  arc["archive<br/>zip + .sha256"]
  tscg --> docsp & evald & live & db
  tscs --> tscq --> minp --> di & dq
  stage --> di & dq
  di & dq & db & dl & dn & de & dk --> sg --> arc
```

Steps marked ⁽ᵒ⁾ are **optional**: a stale document, a drifted code map or a
changed trace row prints its findings and never blocks a build. To make them
fail on a finding, run `npm run pages:docs:check`, `events:docs:check`,
`dispatch:eval` or `map:check` on its own. `check:live` is the one check in the
build that is *not* optional, because it catches settings that silently do
nothing on a running script.

```js reference title="app.gap.Tsum/tools/build/build.js"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/tools/build/build.js#L184-L227
```

`build.sh` and `build.ps1` only translate their flags and call this script. Each
used to hold its own copy of the build recipe, and the two copies had drifted
apart.

The `sign` step runs only when the build is given the maintainers' signing key.
It comes after every `dist:` step and before the archive and the adb push, so
the signature covers exactly the files that ship. Without the key the build is
complete and unsigned, and the release tool warns loudly, because an unsigned
release gets no network on a device linked for remote management. The reasons
are in [Trust and access](trust-and-access#why-a-release-is-signed).

## Channels

`config.json` names three channels: **Alpha**, **Beta** and **Production**.
Each has a display name, an archive base name, a catalogue directory, a note
appended to every release message, and a `Status`, which is the lowest
`ReleaseStatus` that channel offers. A skill or setting marked `Alpha` is
listed on Alpha builds only, and promoting it later is a one-word edit.

```json reference title="app.gap.Tsum/config.json"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/config.json
```

The **version is not in this file**. It comes from `version` in `package.json`,
so `npm version` and the release cannot disagree. The archive name combines the
channel's base name and the version, as in `TsumTsum-Alpha-5.0a2.zip`. The settings page carries a `$VERSION` placeholder
substituted at build time, and so does the game bundle (`ScriptVersion` in
`data.ts`), so the stats CSV can say which build played a round.

## What ships is compacted only in ways that cannot change it

terser runs with `compress: false` and `mangle: false`, so the output is the
same program without the whitespace. `toplevel` mangling could never be turned
on, because other code calls the top-level names directly. The settings page
evaluates `start({...})` and `stop()` by name, and the host calls `onEvent` and
`onLog`. `--verify bundle` evaluates the shipped file under the Node host shim
and fails the build if a name the bridge needs is missing.

The archive is written by `tools/build/zip.js`, a small deterministic writer,
because `zip` and `Compress-Archive` disagree about entry order and metadata
and the same `dist/` used to produce two different digests. The `.sha256`
sidecar holds only the bare 64-character digest, so you can check a copy on a
device against the build it came from.

## The release pipeline

```mermaid
flowchart LR
  cl["CHANGELOG.md<br/>## [5.0a2] › ### Summary"]
  review["review.js<br/>approve · edit · deny"]
  build["build the channel"]
  cat["tsum-tsum-catalogue<br/>LineTsumTsum/&lt;Channel&gt;/<br/>zip · metadata.json · CHANGELOG.md"]
  official["build-catalogue<br/>catalogue.json"]
  pages["GitHub Pages"]
  app["the app's Library"]
  cl --> review --> build --> cat --> official --> pages --> app
```

`npm run release:<channel>`:

1. Reads the `### Summary` bullets of the `## [<version>]` section of
   `CHANGELOG.md`. There is no `[Unreleased]` section. If the version's section
   is missing or has no Summary, the release fails **before** anything is built.
2. Renders the note exactly as the app and Discord will show it, with the Summary's
   `**Additions**` / `*Area*` / `**Fixes**` groups (a numbered list when it has no
   headings), the channel's note and the character count against `MessageMaxChars`.
   It then waits for you to press `a` to approve, `e` to edit in `$EDITOR` or `d` to
   deny. If you approve an edit, it offers to write the edit back to `CHANGELOG.md`.
   `--yes` skips this step, and `--dry-run` writes nothing.
3. Builds the channel.
4. Writes the zip, `metadata.json` and a per-channel `CHANGELOG.md` into
   `<Catalogue>/<Directory>` in the sibling catalogue checkout. The top-level
   fields of `metadata.json` describe this build, and its `Versions` array lists
   the last `HistoryLimit` builds so a player can roll back. Archives past the
   limit are deleted. The hash is taken from the bytes just written, so an entry
   can never describe a build other than the one beside it.
5. Prints what to do next, which is to check the entry with the catalogue's own
   `build-catalogue` script and then commit and push there.

```js reference title="app.gap.Tsum/tools/release/release.js"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/tools/release/release.js#L2-L28
```

[Release to the catalogue](../publishing/release-to-catalogue) has the
step-by-step instructions. [Your own library source](../publishing/your-own-library-source)
explains the format the catalogue publishes and how to host one yourself.
