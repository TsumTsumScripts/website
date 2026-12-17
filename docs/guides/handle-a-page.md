---
title: Handle a page
description: How to teach the script to recognise a screen and what to do when it sees one.
---

# Handle a page

There are two separate jobs here, and most changes need only the second:

1. **Recognise** a screen nothing recognises yet: a fingerprint, a profile,
   and a route off it.
2. **React** to a screen the script already recognises: one subscription in
   `pageHandlers.ts`.

This guide assumes you have read [Page router](../architecture/page-router).

## Part 1 — recognise a new screen

| # | File | What |
|:--|:--|:--|
| 1 | a frame of the screen | Captured on a device (turn on *Collect unknown screens*), then turned into probes. |
| 2 | `src/data.ts` | A `PageName` member, and a `Page` entry with the probes. |
| 3 | `src/data.ts` | Its `PageProfiles` entry: permanent or transient, and its `roles`. |
| 4 | `src/data.ts` | A `PageRoutes` row if navigation may have to leave it. |

Then run `npm run pages:docs` and `npm run dispatch:update`. A fingerprint change
also has to clear the detection regression, which lives outside this package, so
open a pull request and say which frames you measured against.

### The fingerprint

A `Page` entry is a name, a list of probe pixels, and the anchors that locate its
buttons. Each probe has the colour expected there and how far a reading may drift
before the probe fails:

```ts reference title="app.gap.Tsum/src/data.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/data.ts#L690-L699
```

Coordinates are in the table's own space (a 1080 × 1920 portrait), and `Tsum`
converts them to the device. The entry's shape is `PageDef`:

```ts reference title="app.gap.Tsum/src/globals.d.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/globals.d.ts#L191-L259
```

A screen that can be drawn two ways, such as the level-up panel with five tsums or
four, gets a second entry under the same `name` with a `variant`. The variant is
for documentation and tooling only, and the script learns just the name.

Two things should not be added as pages:

- **A mode of a screen is not a page.** "A fever is running" is read from its
  own probe table, never from the matched key. Declaring an entry with a
  `variant` for it is still usually worth doing, so the detection corpus has
  something to test. Give it the plain entry's probes *plus* the new ones,
  because the ranking prefers more probes and a shorter entry can never win.
- **Something too small to survive the capture path cannot have an entry.**
  Probes are read off a downscaled capture, so a thin sliver of the screen is
  a few pixels by the time a probe sees it. Such a mode is read at native
  resolution off a crop instead, and its frames stay plain `GamePlaying`. Formal
  Beast's twin gauge is the existing case.

<ImagePlaceholder id="page-fingerprint-probes" alt="A captured screen with the entry's probe points marked, showing which pixels the fingerprint reads" />

### The profile

`PageProfiles` is a mapped type over `PageName`, so a new name with no profile
is a build error. Say whether the page **waits for input** (`Permanent`) or
**dismisses itself** (`Transient`, with `durationMs` at 60 fps). Also say which
`roles` it plays, for example a screen a round can end on, one the heart sweep
branches on, or an interruption. The narrowed sweeps are drawn from those roles:

```ts reference title="app.gap.Tsum/src/data.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/data.ts#L1968-L2001
```

To measure a transient page's duration, turn on *Debug game* and *Page history
depth*, reproduce the screen, and read the visit's duration out of the
`[Pages]` trail line. Durations are stored in frames, so convert from the rate
the device was running at, and set `measured: true`.

### The route

If navigation may ever have to leave the page, declare how. `PageRoutes` says
which anchor leads where, and a row with `via: PageAnchor.Back` and no `to` means
"back is a way out". Without a row, **nothing taps the page blind**. Instead
`navigate()` logs `nav.noRoute` once and the stall guard takes over.

```ts reference title="app.gap.Tsum/src/data.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/data.ts#L2735-L2762
```

The hub must never have that row, because its `back` is Play. A fingerprint that
once aliased it started rounds nobody asked for.

## Part 2 — react to a page

Add one `gPages.subscribe({...})` in `pageHandlers.ts`, in the right band. The
file is in dispatch order from top to bottom, so put the new subscription with
the others in its band.

```ts reference title="app.gap.Tsum/src/globals.d.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/globals.d.ts#L399-L470
```

### Pick the band

| You want to… | Band | Notes |
|:--|:--|:--|
| update a flag, take no capture | `observe` | Always runs. |
| measure something off the untouched frame | `record` | Captures are allowed but taps are not. |
| get past something that is not a game screen | `guard` | Taps. |
| close an offer, popup or panel in the way | `dismiss` | Taps. Runs on every look, including the play loop's. |
| move toward a destination | `navigate` | Taps. **Only** on a look made with a goal, never on the goal page. |
| log or count what was seen | `notify` | Runs even after something above tapped. |

Nothing checks this. A capture in `observe` or a tap in `record` silently
breaks what every band below it relies on.

### Write the subscription

- **`id`**: unique, written `band.thing`, as in `dismiss.magicalTime` or
  `nav.move.friendToGame`.
- **`what`**: one sentence, which `PAGE_DISPATCH.md` prints as the documentation.
- **`pages`**: required, with no wildcard. Give names, or a set off the tables:
  `allPages()`, `pagesOfKind(PageKind.Transient)`, `pagesWithAnchor(PageAnchor.Mail)`,
  `pagesWithRole(PageRole.GameUp)`.
- **`goals`**: for `navigate` only, the destinations this is a step toward.
- **`every: true`**: fire on every look instead of only when the page changed. The
  navigation movers need it, and almost nothing else should use it.
- **`acts`**: if the subscription can decline, say so here and nowhere else.
  The dispatch tests it before the steps, and the forecast reads the same
  declaration, so the two cannot disagree.
- **`steps`**: a list of steps, not a function body. `tap` taps an anchor of the
  entry that matched (never a coordinate, because variants put the same button in
  different places), and `tapAt` taps a fixed `Button`. `settle` waits for the
  screen to stop moving, up to a budget, and `sleep` waits blind, for where there
  is no still frame. `waitOut` waits for a transient page to pass, `log` writes a
  record, and `call` is for anything the others do not cover.

An `observe` that sets a flag:

```ts reference title="app.gap.Tsum/src/pageHandlers.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/pageHandlers.ts#L81-L93
```

A `dismiss` that logs, taps and waits:

```ts reference title="app.gap.Tsum/src/pageHandlers.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/pageHandlers.ts#L226-L244
```

A `dismiss` that can decline, through `acts`:

```ts reference title="app.gap.Tsum/src/pageHandlers.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/pageHandlers.ts#L372-L398
```

A `navigate` mover with a goal and a settle:

```ts reference title="app.gap.Tsum/src/pageHandlers.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/pageHandlers.ts#L518-L532
```

If the first tap presses a button no `PageRoutes` row declares yet, add the
edge with `source: RouteSource.Handler`, because the code is now the evidence.

### Wait for the screen to settle

Use `settle` by default after a tap that opens a screen. The game measures
animations in frames, so a fixed `sleep` is right only on the device it was
tuned on. On a slower device the next tap lands inside the animation and is
swallowed. Two waits are deliberately still blind. They cover the board, which is
animating from its first frame to its last, so waiting for it to be still can only
time out. [Driving screens](driving-screens) has the reasoning.

### After the change

```bash
npm run pages:docs         # regenerate PAGE_DISPATCH.md -- never edit it by hand
npm run dispatch:update    # rewrite the golden traces, then READ THE DIFF
```

Review the change by reading the diff. `dispatchEval` exists to catch a row that
moved for a page the change was not about. `gPages.validate()` at the bottom of
`pageHandlers.ts` refuses an `after` that names nothing registered, and
`pages:docs` reports a page no handler can leave.
