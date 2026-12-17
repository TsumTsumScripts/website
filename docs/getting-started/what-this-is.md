---
title: What this is
description: The host app, the script, and what the script does.
---

# What this is

## The host app

**General Automation Platform** is an Android app that runs automation scripts
against games. It does everything that touches the device, such as taking screenshots,
reading pixel colours, tapping and dragging, and launching apps. Anything that
could send data off the device or act out of sight is off until the player
allows it for that script ([Trust and access](../architecture/trust-and-access)).
A script is a folder the app loads:

| File | What it is |
|:--|:--|
| `index.js` | The automation itself, run on the app's embedded JavaScript engine (QuickJS-ng). It has to declare a global `start(settings)` and `stop()`. |
| `index.html` | The settings page, shown in a floating window over the game. It builds the settings object and calls `start(...)` when you press Play. |
| `quickbar.html` | Optional. A strip of live controls the app draws along the bottom of the screen. |
| `tsums.dat` | This script's own data files (`tsums.dat` and two more libraries): tsum portraits, deployed beside the bundle. |
| `gap-env.json`, `gap-backup.json` | Optional. The values a script asks the player for, and which page settings the app may back up. |
| `gap-signature.json` | Release builds only. The signature that tells the app this is the published build, unedited. |

The app installs scripts from **sources**, which are catalogues it downloads, or
from a folder copied in by hand. It lists no third-party source by itself. The
starter offers to add the Tsum Tsum library, and the player confirms. Its floating bar has Play, Stop, a Log panel, a
settings button and, for scripts that ship one, the Quick Bar.

<ImagePlaceholder id="app-library-tab" alt="The app's Library tab showing the Tsum Tsum script card with its Download / Play controls" />

<ImagePlaceholder id="floating-bar" alt="The floating bar drawn over the game: Play, Stop, Log, Settings and the Quick Bar toggle" />

## The script

This repository's one script plays **Disney Tsum Tsum**. While it runs, it:

- plays rounds: it reads the board, links chains of matching tsums, uses the
  tsum's skill, pops bubbles, sets bonus items, and records what each round
  scored;
- receives items from the mailbox, one by one or with Claim All;
- sends hearts to friends;
- raises level caps on tsums that have reached them;
- buys boxes in the store, on a schedule and up to a limit.

Everything it does is driven by **screen recognition**. A screen is
"fingerprinted" by a handful of probe pixels, which the script uses to decide
which screen it is looking at. A table of subscriptions then says what happens on
each one. The whole codebase works this way, so keep it in mind as you read.

The script has no view of the game's memory or network. It can only read pixels
and tap. The timings, coordinates and colour thresholds in the source were all
**measured** against the real game, so don't change one just to make the code
tidier. Measure it again first.

## Where it came from

The script was forked from a Robotmon script (`r2-studio/robotmon-scripts`,
Apache-2.0) and rewritten since. There is no
upstream to compare against any more and no compatibility layer, and you don't need
to keep a behaviour because the original had it. A few constants still look
arbitrary because they were tuned against a working script rather than derived. `NOTICE` in the repository root records what was inherited.

## What you need to know already

You need to know TypeScript. You should also expect to read header comments. Each
source file opens with one that says what the file owns and why it is written the
way it is, in more detail than this site does. You do not need Android experience,
because the host app has a documented API and most changes never touch it.
