---
title: Glossary
description: Definitions of the terms used in the code and the docs.
---

# Glossary

**Access screen**: a script's page of switches in the app, reached from its
Library card. The switches cover environment variables, network requests and shell
commands. All are off by default, and the player decides on each one for that
script alone. See [Trust and access](../architecture/trust-and-access).

**Anchor**: a named button position on a `Page` entry (`back`, `next`,
`tsums`, `store`, `mail`, `home`). A subscription taps an anchor of the entry
that matched, never a coordinate, because variants of a page put the same
button in different places.

**Band**: one of the six groups a page subscription can join: `observe`,
`record`, `guard`, `dismiss`, `navigate` and `notify`, which run in that order.
The band a subscription joins determines whether it may capture or tap.

**Bubble**: what some skills and long chains leave on the board. A bubble popped
inside a chain clears a bigger area, so the play loop saves bubbles up and
the **Bubble Strategy** setting says how many a chain may spend.

**Bundle**: `build/index.js` (readable) or `dist/index.js` (whitespace
stripped): every `src/*.ts` concatenated in `tsconfig.json` order into one
classic script with one global scope.

**Catalogue**: a JSON index of scripts the app can download, and the public
`tsum-tsum-catalogue` repository that builds this script's. A **source** is a
catalogue URL added in the app, and the player has to confirm each one.

**Chain**: a run of adjacent same-colour tsums drawn as one drag. Its length
is capped by the *Maximum Chain Number* setting or the skill's own limits.

**Channel**: a release identity in `config.json`, which is Alpha, Beta or
Production. Each has its own archive name, its own catalogue folder and the lowest
`ReleaseStatus` it offers.

**Chore**: a scheduled task other than the round, such as the mailbox, the hearts,
the level-cap sweep or the box buying.

**`env:KEY`**: how a script names a network destination. It uses the key of a value
the player entered (declared in `gap-env.json`) and never a literal URL.

**Fever**: a mode of the board where the lights go down and the gauge turns into a
timer. It is not a page. `fever.ts` reads it from its own probes and broadcasts it
through `gFever`.

**Fingerprint**: a `Page` entry's list of probe pixels. A screen is
recognised when enough of them read the expected colour within threshold.

**Gauge**: the ring round the skill button that fills as chains clear. `useSkill`
fires when it is full.

**Goal**: the destination a look is made with. Only `gPages.navigate()`
passes one, and only a look with a goal lets the `navigate` band act.

**Host**: the General Automation Platform app. It provides the natives (capture,
colour reads, taps, named device calls), the WebViews, the floating bar, the
installer, and the gates on what a script may reach.

**Look**: one detection, made up of a capture, a sweep and a broadcast. `detect`
runs the queue over it, and `peek` does not.

**Mode**: a state of a screen that does not count as a separate screen. The modes
are fever, Formal Beast's twin gauge and the Lorcana transformation. A mode is read
by a watcher and never from the matched page key.

**Page**: a screen the script recognises, named by `PageName`. One name can
have several `Page` entries (variants).

**Permanent / transient**: whether a page waits for a tap or dismisses
itself after a window measured in frames. This is declared per page in
`PageProfiles`.

**Preset**: a named configuration that stores the values of the settings a share
code carries. The script finds out which preset is loaded by comparing the current
settings with each one.

**Probe**: one pixel of a fingerprint: a coordinate, an expected colour and a
threshold.

**Report**: the folder the script writes when something goes wrong. It holds the
screen, the screens before it, the settings and the last few hundred log records.
It stays in the device folder's `reports/` until the player sends it.

**Ring**: the last few hundred log records, held in memory whether or not they
were written out. A report includes them.

**Round**: one game, from the whistle to the tally. It has its own `roundId` and a
frozen copy of the settings it was played under.

**Run**: everything between one `start()` and its `stop()`. It has its own `runId`
and owns a world.

**Signature**: `gap-signature.json`, written by a release build. It holds every
shipped file's hash and is signed with a key only the maintainers hold. It tells
the app that the build is the published one and has not been edited.

**Settle**: wait for the screen (or the play square) to stop moving, up to a
budget. It is used instead of a fixed sleep because the game animates in frames.

**Share code / share slot**: the one-line encoding of how a round is played,
and a setting's fixed position in it.

**Skill**: what happens when a tsum's gauge fills, which is the activation tap and
a choreography. There is one file per skill under `src/skills/`.

**Subscription**: a registered reaction to a page (`gPages.subscribe`) or to a
fever (`gFever.subscribe`). It has an id, a sentence saying what it does, the pages
it fires on and a list of steps.

**Starter**: the PC tool in `starter/`. It opens a page in the browser that
starts the app's helper service, installs the app, offers the Tsum Tsum
library and exports logs and stats.

**Toolkit**: the development toolkit, which is private. Source comments
occasionally cite one of its commands. None of them is a script in this package,
and nothing here needs the toolkit.

**Tsum**: a game piece on the board. `Tsum` in code is the object that is the world
one run is played in, and `ts` is the global that holds it.

**Whistle**: the moment a round starts, where held-back settings land and
the `roundId` opens.

**World**: everything a run owns, which is `ts`, the router's binding, the scheduler
and its jobs. `buildRun` builds it and `endRun` dismantles it.
