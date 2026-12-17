---
title: Page router
description: How the script works out which screen it is looking at, and how the queue of handlers reacts to it.
---

# Page router

The page router recognises the screen and also runs the code that reacts to it.
`gPages` (a `PageRouter`, in `pages.ts`) is the only object that checks which
screen is up, and it **broadcasts** what it found. Code that needs to react
registers a subscription in `pageHandlers.ts` rather than adding its own branch
somewhere else.

```mermaid
flowchart TD
  cap["capture a frame"]
  sweep["<b>sweep</b>: score every Page entry"]
  event["<b>PageEvent</b><br/>page, previous, changed, goal, kind…"]
  cap --> sweep --> event
  event --> observe["observe · 100<br/>read-only state"]
  observe --> record["record · 80<br/>measurements before any tap"]
  record --> guard["guard · 60<br/>not a game screen at all"]
  guard --> dismiss["dismiss · 40<br/>interruptions in the way"]
  dismiss --> navigate["navigate · 20<br/>toward the goal, only inside navigate()"]
  navigate --> notify["notify · 10<br/>logging; runs even after the queue stopped"]
  guard -. "first one to tap ends the queue" .-> notify
  dismiss -. "first one to tap ends the queue" .-> notify
```

## Detection

Every screen the script knows is a **fingerprint** in the `Page` table in
`data.ts`. It is a handful of probe pixels, each with the colour expected there
and a tolerance. `sweep` scores every entry against a captured frame and takes
the best. The number of probes confirmed counts first, so an entry confirming
more probes beats one that matched more loosely on fewer.

Several `PageName`s have more than one `Page` entry, for regional, emulator and
resolution variants of the same screen. The table's keys identify fingerprints
and the enum's names identify screens, which is why the enum is written by hand
rather than derived from the table.

A caller that knows what it is watching can pass an `expect` list, which
narrows which entries are scored at all.

<ImagePlaceholder id="page-fingerprint-probes" alt="A game screen with its fingerprint's probe points drawn on it, each labelled with the expected colour and threshold" />

## Broadcast

Every detection produces a `PageEvent`: the page, the previous page, whether
the screen actually turned over since the last look (`changed`), the goal the
look was made with, the page's kind and, for a transient page, how long it has
left. The router files it in a bounded **history** (`gPages.history`, rendered
by `gPages.trail()`) and runs the queue over it.

## The queue

Subscriptions are grouped into **bands** with fixed priorities, ordered within
a band, and topologically sorted by their declared `after` dependencies. They
run **one at a time**, and the first one to touch the screen ends the queue,
because everything after it would be acting on a frame that no longer exists.

```ts reference title="app.gap.Tsum/src/pages.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/pages.ts#L144-L166
```

A subscription does not return whether it touched the screen. The router takes
that from its **band**: `guard`, `dismiss` and `navigate` count as having acted
unless their `acts` predicate declined. Joining a band therefore commits a
subscription to that band's rules:

| Band | Promise |
|:--|:--|
| `observe` | Takes no captures, taps nothing. Always runs. |
| `record` | Takes measurements that need an untouched screen, including captures. |
| `guard` | Handles what is not a game screen at all: system dialogs, the root warning. |
| `dismiss` | Closes interruptions standing between the script and where it is going. |
| `navigate` | Moves toward the goal. **Silent when the look had no goal, and never on the destination page.** |
| `notify` | Logging and bookkeeping. Decides nothing, and runs even after the queue has stopped. |

Nothing checks this, and `PAGE_DISPATCH.md` will document a wrong choice without
complaint. A handler that captures belongs in `record`, and one that taps belongs
in `guard`, `dismiss` or `navigate`.

Two rules prevent most unwanted taps:

- **`navigate` is silent with no goal.** The goal is passed as an argument to the
  look and is not kept as router state, so other callers can detect on every cycle
  without anything tapping the game away.
- **`navigate` never fires on the destination.** Arriving is `navigate()`'s job.

Navigation does not guess how to leave a page. It presses a page's `back` only
where that page's `PageRoutes` row says `back` is a way out. A page with no such
row is not tapped. Instead, `navigate()` logs `nav.noRoute` once and the stall
guard takes over. So **a new page that navigation has to leave needs its exit
declared**, or navigation will stay on it and log that it has no route.

## Subscriptions are data

A subscription is written as a list of `steps` rather than a function body. The
steps are `tap`, `tapAt`, `settle`, `sleep`, `waitOut`, `log`, and `call` for
anything that is neither a tap nor a wait. `tap` takes an anchor of the entry
that matched and never a coordinate, because variants of a page put the same
button in different places. Because the taps and the budgets are data,
`PAGE_DISPATCH.md` can print every one, and `tools/dispatchEval` can pin them.
The order of `pageHandlers.ts` from top to bottom is the dispatch order:

```ts reference title="app.gap.Tsum/src/pageHandlers.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/pageHandlers.ts#L1-L45
```

[Handle a page](../guides/handle-a-page) walks through adding one.

## Permanent and transient

Every `PageName` declares in `PageProfiles` (`data.ts`) how it leaves the
screen:

- A **permanent** page waits for input, and the only way past it is a tap. The
  navigate band taps these.
- A **transient** page dismisses itself after `durationMs`. It should not be
  tapped, because by the time the tap lands the page is gone and the tap hits
  whatever replaced it. `nav.wait.transient` waits for these to pass.

`PageProfiles` is a mapped type over `PageName`, so a name with no profile is a
build error. Durations are quoted in frames rather than milliseconds, because
that is how the game counts these windows, and the **Device frame rate** setting
scales them.

## The five looks

```ts
gPages.detect()            // → PageName, after the subscriptions have run
gPages.observe()           // → the PageEvent, filed in the history, nothing run over it
gPages.react(event)        // run the queue over an event `observe` returned
gPages.peek()              // → detection with no broadcast and no history
gPages.matches(name)       // → is *this* page up? A cheaper, per-page check
gPages.navigate(PageName.FriendPage)   // look and act until we are there
```

`detect` is `observe` followed by `react`. `peek` is for code that needs to know
which screen is up without triggering any handlers. To write the *caller*, meaning
a task that walks through a flow rather than reacting to one screen, see
[Driving screens](../guides/driving-screens).

## Modes are not pages

A fever does not count as a separate screen, because it is the same board with
the lights down and the gauge turned into a timer. State like that is read from
its own probe table (`ts.isFeverTime()`, `fever.ts`) and never from the matched
key. A `Page` entry's `variant` is only for documentation and tooling, and the
script only ever learns the page *name*. Formal Beast's twin gauge and the
Lorcana transformation are the other two modes, and each has a watcher modelled
on `fever.ts`.
