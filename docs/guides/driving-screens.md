---
title: Driving screens
description: How to write a task that walks the game through several screens, and the rules to follow when you do.
---

# Driving screens

[Handle a page](handle-a-page) is about reacting to one screen. This page is about
writing a task that moves through the game itself: it navigates to a screen,
waits for one, taps something that changes what is under it, and reads a list
while changing it. The level-cap sweep (`levelCap.ts`) is the fullest example in
the tree.

## What is shared, and what you write

| | Shared, already there to use | Yours to write, per flow |
|:--|:--|:--|
| **Which screen is up** | `gPages` (`sweep` / `detect` / `peek` / `matches`), the `Page` table and `PageProfiles` | a `PageDef` per new screen, and a corpus frame for it |
| **Getting to a screen** | `gPages.navigate`, the `PageDef` anchors, `AnchorRoutes` | a `NavPlans` entry if the destination is a navigable one, and a `pageHandlers.ts` subscription for the tap that reaches it |
| **Leaving a screen** | the router (`navigate` plus the `dismiss` band) | nothing, if the screen has an edge in the graph |
| **Anything inside a screen**, such as a grid, a list, a row or a badge | **nothing** | all of it |

Pay particular attention to the last row. There is deliberately no shared list or
grid abstraction. The collection's grid, the mailbox's rows and the friend list's
heart column each have their own table, read by one flow, and a second list means
a second table. The router owns which screen you are on and how to get between
screens. Your flow owns everything drawn inside one.

## The rules

### 1. "What is on screen?" and "is *this* on screen?" are different questions

`sweep` / `detect` / `peek` score every entry against each probe's own
tolerance and take the best. `matches(name)` scores only that page's entries,
against a fixed tolerance, and ignores the entry's own. So if a page is only
ever asked about by `matches()`, the thresholds written in its entry have no
effect. Put its probes on flat colour, where a pixel of drift cannot cost much.

### 2. Aliasing runs both ways

`targeted` stops an entry winning a sweep it should not win. It does
**not** stop some *other* entry answering with your page's screen. If a device log
says a flow "saw" a page it could not possibly have navigated to, the cause is
usually an alias and not a wrong turn. Usually you can leave it, and check instead
whether the real screen tolerates the claiming page's taps. Retuning the claiming
entry needs a corpus frame of *its* page.

### 3. Navigation is a loop with a budget

The cost of `navigate()` is set by a plan in `NavPlans`. Each pass takes a number
of captures. On a hit it then spends a hold *looking*, a settle and a confirming
look, and on a miss it spends the whole timeout. Three rules avoid paying that
needlessly:

- **Do not navigate when you are already there, or one tap from it.** Take a look
  at that moment instead of trusting a stale `this.page`.
- **Do not treat a waypoint as an arrival.** A screen you tap straight off again
  needs no settle, rest or second look, because the outer loop confirms the real
  goal.
- **Keep looking while you wait.** If a wait is there to protect against
  something, it has to be watching for it, or it is only a delay.

Anywhere outside the drive loop, such as in a guard or a diagnostic, use **`peek`**
and not `detect` to find out where you are. `detect` broadcasts, and a handler may
tap, so calling it can change the screen.

### 4. A screen that waits for a tap can swallow one

A toast with no button waits for a tap anywhere, but a tap that lands while the
toast is still animating in is swallowed by the animation. `tap` followed by a
passive wait therefore fails occasionally. The pattern that works:

```
until the deadline:
  is the destination up?      -> done
  is the blocking screen up?  -> tap it
  rest
still here?                   -> gPages.navigate(destination)
```

On a screen you are *staying on*, use a **read-back**: tap, read what the screen
now says, and tap again if it did not change. A fingerprint is chosen from the
parts that identify a page, and those are painted first. A screen can therefore be
recognisable a good while before the control you mean to press has been drawn.

### 5. An animation is measured in frames, so never wait a fixed number of milliseconds for one

The game animates on a frame counter, so the same animation takes half as long
on a device running twice as fast. A fixed `sleep` after a tap is a guess that
only fits the device it was measured on. On a faster device it wastes time, and on
a slower one it expires mid-animation, where the next tap is swallowed.

Wait for the screen to stop moving instead. `ts.settleScreen(maxMs)` samples a
coarse grid twice and returns as soon as almost nothing moved, so `maxMs` is only
the longest it can take. There are four caveats:

- The board never goes still, so `settleScreen` over one can only time out. Use
  `ts.settleBoard`, which watches the play square alone, and keep its `minMs`
  floor, because a cut-in can hold the board motionless before the clear.
- Small perpetual motion does not count as an animation. "Still" allows a few
  moving points, so a pulsing badge does not hold up the wait.
- **A still screen may not be ready.** A screen whose contents are still loading
  is motionless behind its fingerprint, and a placeholder can read as real
  content. Read for the content itself, in a poll with its own budget, and give
  "not there yet" an answer of its own.
- Put the settle in the shared wait (`awaitPage`, `drive`) and not at each call
  site.

```ts reference title="app.gap.Tsum/src/waits.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/waits.ts#L1-L19
```

### 6. Re-read a list you are changing

If what you do to slot *i* can move what is in slot *i+1*, do not read the
viewport once and walk it. Re-read after every action and take **the first slot
that still qualifies**. If the game reorders, the next item has slid into slot 0.
If it does not, slot 0 no longer qualifies and you take slot 1. The same rule is
correct in both cases, so you never have to know which one applies. It also tells
"viewport done" from "list done": when nothing qualifies, move on by one and look
again.

### 7. Opening a dialog can scroll the list behind it

Opening and closing a dialog over a list can scroll it to keep the *selected*
item in view, which is wherever the player last was. **Read your position off a
control's absence, rewind to a known end unconditionally, and bound the rewind
by the real length of the list.** Send the taps in a burst and look once, because
the capture is the expensive half of a page turn. Overshooting is free only when
the control is drawn just while it applies, so check that first.

### 8. One hiccup should not end a flow

A dialog that opened a beat late is not a disagreement between two readings.
Give a flow a small **miss budget**, with a re-grounding step between tries and a
loud stop when it is spent. Add a separate **runaway guard** for the opposite
failure. "Repeat until you find X" never ends if X never comes, and each turn may
spend something the player owns.

### 9. Every wait that can time out must say what it saw

```ts
const seen = gPages.peek(1, 500);
logWarn(Log.Unlock.PageMissed, 'Waited for a screen that did not come',
  {want: page, saw: seen === null ? 'nothing' : seen.name, waitedMs: timeoutMs});
```

Put it in the *wait* and not at each call site. If a timeout does not say what
was on screen instead, nobody can act on the bug report.

### 10. Test the flow offline

Load the built bundle under the shim, make a `Tsum` with real methods and
stubbed leaves, and drive the task:

```js
const { ctx, host } = load.createRuntime();      // rebuilds if src/ is newer
const ts = Object.create(ctx.Tsum.prototype);    // real methods, stubbed leaves
ts.tap = ...; ts.sleep = ...; ts.readCappedCards = ...;
ts.taskAutoUnlockLevel();
```

Stub only the leaves (`tap`, `sleep`, whatever reads pixels) and let the loop,
the counters and the give-up conditions be the real ones. Model the game's
behaviour as a parameter (re-sorts or not, swallows *n* taps) and assert the
flow is right for every value. The bundle has its own realm, so patch `Date.now`
*inside* it with `vm.runInContext`, or a deadline test spins against the real
clock. See [Test without a device](test-without-a-device).

### 11. Before believing a behaviour report, confirm what is on the device

The version string does not change between builds, but the **build date does**, and
the settings page shows it. The offline tools read `build/index.js`, while
`dist/index.js` is what ships. Only the second is deployed.
