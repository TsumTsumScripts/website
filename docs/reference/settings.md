---
title: Settings reference
description: What every setting means, tab by tab, plus the Quick Bar, presets, sharing and reporting.
---

# Settings reference

The settings page has seven tabs: **Skills**, **Round**, **Hearts**,
**Gameplay**, **Chores**, **General** and **Debug**. It opens on the one you
used last. You'll probably use the first three most. The **Run order** card on
General shows every job the run will do with your current settings, in order, and
what one board scan looks like. The button in the app bar switches between light
and dark.

**Changing a setting while the script is running**: the script pauses when you
open the panel, because the panel covers the screen it taps. If a round is
running, it presses the game's own Pause too. Change what you want and press
▶ Play, which always means "start with these settings" while the panel is open.
If you close the panel instead, the run carries on where it left off.

<ImagePlaceholder id="settings-tabs-general" alt="The settings page open on the General tab, showing the Run order card and the tab bar" />

## Skills

| Setting | What it does |
|:--|:--|
| Skill Type | Which skill the play loop plays, grouped by what the skill leaves behind: **Burst** (fires and clears), **Bubble** (turns tsums into bubbles the script sweeps), **Unique** (changes how the script plays while it is up). `Burst` is the general-purpose entry; `Burst + clear bubbles` adds a sweep after the wait; `Pair Tsum` activates either half as soon as it is ready; `No Skill` never activates one. Skills named after a tsum are tuned for it, and [Add a skill](../guides/add-a-skill) explains what a tuned one can do. |
| Skill Level | Only read by skills whose choreography changes with it: Cinderella, Cpt. Lightyear (how many aiming taps), Gaston, Rapunzel+ (how long her chain may be) and Sorcerer Mickey+ (how many hats). With Auto Set Skill Level on, it is the fallback for a tsum the Tsum List does not hold. |
| Auto Set Skill Level | On by default. Takes the selected MyTsum's skill level from the latest Tsum List export, for every skill type, and records that level in the round stats. If the list is missing or over a week old when you press Play, the settings page opens with a warning. You can run Export Tsum List or start anyway. Changing tsums during a pause updates the level when the run resumes. |
| Lorcana Card | For the Lorcana tsums, which transform partway through. Pops the ink-stone bubble after each skill and taps the card when it appears. Works with any skill type, and picking *Lorcana Aurora* switches it on. |
| Auto Tap Skill | Tap the skill the moment the gauge fills, even mid-batch, for skills that can take it. |
| Wait for Settle (s) | Once the gauge is full, wait up to this long for the board to refill before firing, so the skill lands on a full board. 0 fires at once. |
| No skill last fever seconds | Do not fire the skill if the running fever ends within this many seconds. |
| Skill Waiting time | The most time the script leaves the board alone after a skill. It plays on as soon as the tsums stop falling, so a high value doesn't slow it down. |
| Delay Skill ReActivation (sec) | After firing, hold a full gauge this long so a skill with a duration is not restarted while it runs. 0 never holds. |

## Round

| Setting | What it does |
|:--|:--|
| Auto Play Game | Play rounds when nothing else is due. Mail and hearts have priority, so if those chores run very often there may be little time left for rounds. |
| Chains per board scan | How many chains are linked before the board is looked at again. With fewer, the tsums are less likely to have moved. With more, the script spends less time scanning. |
| Maximum Chain Number | Caps how many tsums one chain links (3–15, or 0 for no limit; default 5). Stepping down from 3 goes to 0, and up from 0 back to 3. A low cap plays more, shorter chains, which suits tsums that score off chain count and gets more out of a high-FPS setup. It also makes each scan faster. |
| +Score, +Coin, +Exp, +Time, +Bubble, 5>4, +Combo | Play with that bonus item on. Bought on the pre-round screen, so each spends coins every round. |

## Hearts

**Receive all**

| Setting | What it does |
|:--|:--|
| Receive All Hearts | Use Claim All. This is fast, but *Unknown* senders get no heart back. |
| Waiting time (min) before repeat | The Claim All interval. |

**Send hearts**

| Setting | What it does |
|:--|:--|
| Auto Send Hearts | Send hearts to the friends list on a schedule. |
| Send to 0 score | Send even to friends without a score. |
| Max run time | Limit one heart-sending pass. |
| Waiting time (min) before repeat | The heart-sending interval. |

**Mailbox, one by one**

| Setting | What it does |
|:--|:--|
| Receive Hearts One By One | Open every message in turn. Slower, but sends a heart back to each sender, unknown ones included. The ad mail some regions pin at the top is always left alone. |
| Skip ruby | Do not open messages containing rubies (they are not shared between Apple and Android). |
| Skip Medals | Leave Mission Clear medals in the mailbox. |
| Claim All old mails | Claim coin mails one by one until none carry coins, then Claim All. |
| Max Times to Open Mailbox | How many consecutive openings before the next task runs. |
| Waiting time before repeat | How long after the mailbox has been emptied before it is opened again. |

## Gameplay

| Setting | What it does |
|:--|:--|
| Link reach (% of a tsum) | How far apart two tsums may be and still be linked. If it's too low, there are no long chains to find. If it's too high, the game refuses the drag. |
| Link MyTsum first | Prefer chains of your own tsum, which fills the skill gauge faster. |
| Bubble Strategy | What to do with bubbles left on the board. A bubble popped while a chain is clearing takes a bigger area with it, so popping one at any other time wastes that. `One Bubble Mid Chain` (default) pops exactly one as a chain lands. `All Bubbles Mid Chain` pops every bubble the last scan found, still only as a chain lands. `Save One Mid Chain` pops all but the best one as a chain lands. The Mid Chain options pop all but two at once when four or more pile up. `Save One` pops every bubble as soon as seen except the best one, which goes on the next long chain. `All Bubbles ASAP` pops them as soon as seen and sweeps the bottom of the board when a pile builds. Skills that turn tsums into bubbles clear those bubbles whichever option you pick. |
| Hold bubbles last fever seconds | Leave every bubble alone this near the end of a fever, so they are there to refill the gauge after it. 0 never holds. |
| Use Fan? | Shake the board with the Fan every few scans. Players disagree about how much this helps, so try it. |

## Chores

| Setting | What it does |
|:--|:--|
| Unlock Level every hours | Every N hours, sort the collection by Level Lock, raise the cap on each capped tsum (spends coins), and restore the order. 0 disables. **Now** runs one sweep immediately, ahead of everything but a round in progress. |
| Auto Unlock MyTsum Level | When the level-up screen after a round shows your tsum's cap reached, raise that one cap (spends coins). |
| Buy boxes every hours | Every N hours, go to the store and buy the chosen box until it sells out or coins run out. 0 disables. **Now** works like the one above. The three box rows are read at each sweep. Rubies are never spent. |
| Box to buy | Premium Box+, Premium Box, Select Box, Pick-Up Capsule or Happiness Box. The script only buys this one. Select Box and Pick-Up Capsule share the limited-time slot. |
| Boxes per purchase | There are three options. One buys one at a time. Another buys ten at a time, ending the sweep once the store refuses ten because the box is almost sold out. The third buys ten at a time, then one at a time until the box sells out. A box that only sells single ones is bought singly whichever is picked. |
| Purchases per sweep | The safety limit (1–50) on a chore that spends coins. |
| Buy open capsule box until sold out | Open the capsule in the store yourself first. **Now** buys it one at a time until it is sold out or the coins run out, then stops the run. Never buys from any other box. |
| Buy open box 10 at a time until sold out | The same for a box with a 10-Time purchase: 10 at a time, then one at a time once fewer than 10 are left. At most 50 purchases. |
| Buy 5▸4 Tickets | In the Item Store group. How many 5▸4 Ticket ×1 (600 Medals each) **Now** buys, 1–500 (default 50). Finds the ticket wherever it sits in the Item Store list, and stops early when it is sold out or the Medals run out. |
| Export Tsum list | Taps through the collection sorted by Date acquired and writes each tsum's name, level, skill, acquisition month and favourite star to `stats/tsum_list_<stamp>.csv`, a few seconds per tsum. **Now** starts it, and a run started this way stops when it is done. Auto Set Skill Level and the workflow's Select Tsum node read this file (see `WORKFLOWS.md`). |

## General

| Setting | What it does |
|:--|:--|
| Language | The language of the settings page and the log's sentences. |
| Auto Launch Tsum App | Start the game as soon as the script starts, and open it again if it crashes or sticks during a run. Long screens with uneven black bars are found by themselves. |
| Game Region | Which game to open and play when both the International and Japanese ones are installed. **Automatic** uses the one already open, else the one installed. Takes effect on the next start. |
| Delay between rounds (min) | Rest after a round before the next (0–120, default 0). Only auto-play waits, and the chores keep to their schedules. The **Now** button ends a rest already running without changing the setting. |
| Max round duration (min) | How long one round may last before the script gives up on it (0–1440, default 0 = no limit). Timed from the board coming up. |
| When a round runs long | What happens at that limit. `Stop playing, let the clock run out` (default) stops playing and lets the round finish on its own, so the score screen, the stats and the next round follow as normal. `Stop the script` stops immediately, and the round is not recorded. The game's Pause is never pressed, because it would also stop the clock that has to run out. |
| Record round stats | One CSV row per played round in `stats/stats_<YYYYMMDD>.csv`: a unique round id, UTC time, skill, duration, score, coins, medals, and the gameplay settings it was played under. Figures that could not be read are left empty and the screen saved beside the CSV. An unrecognised tsum's pre-round screen is saved once so its rows can be filled in later, and each finished day's screenshots are zipped (GAP 4.15 or later). |
| Share round stats | Off by default. Sends new rows of those CSVs to the global Tsum Tsum Stats site, at most every 15 minutes, for players who do not use the starter. Needs Record round stats, and **Use environment variables** and **Allow network requests** on for this script in GAP (Library › this script › settings). The server is the `ROUND_STATS_URL` variable there. |
| Stop after games | Rounds to play before the action below (0–999, default 0 = never). Counted at each round's end. It is never included in a settings code. |
| When the games are played | What happens at that count: `Auto Play off`, `Pause` or `Stop`. |
| Tsum app restart frequency (min) | Close and reopen the game this often to clear out a long run, in 30-minute steps. 0 is off. Needs Auto Launch. |
| Run order | A summary of the other settings. There is nothing to set here. |
| Share settings | **Copy** turns the gameplay settings into a short code, and **Paste** applies one. See [Sharing settings](#sharing-settings). |

## Debug

| Setting | What it does |
|:--|:--|
| Detect MyTsum | Checks which tsum the script reads off the pre-round screen. Open that screen, stop the script, then press **Detect**. |
| Direct from phone | Closes the settings page and pauses the script so you can tap and drag on the device from GAP Companion. Needs the direction add-on. |
| Report a problem | Save what is on screen, the screens before it, the settings and this run's recent log to `reports/` in the device's folder. This is the only row on this tab meant for everybody. See [Reporting a problem](#reporting-a-problem). |
| Debug logs | Write `debug` records to the log file. A report carries them whether or not this is on. |
| Debug game | Save annotated screenshots while playing, keep a frame of *every* screen visited in `history/`, and log the recent screens with how long each was up. |
| Walkthrough recorder | Records instead of playing. You play the game by hand and the script writes down every screen it recognises, where you tapped, and what followed, into `walkthrough/`. |
| Collect unknown screens | Save any screen the script cannot recognise to `corpus/`, rate-limited. |
| Page history depth | How many recent screens the script remembers (default 20). Frames of the last few are kept for a report. |

<ImagePlaceholder id="settings-debug-tab" alt="The Debug tab: the Report row with its note field, and the developer switches below it" />

## The Quick Bar

The Quick Bar has the settings you're most likely to change between rounds. It is a
strip along the very bottom of the screen, below the lowest button the game draws.
The sliders button on the floating bar opens it.

| Control | Changes |
|:--|:--|
| Skill | Which skill the play loop plays |
| Lv | Skill level |
| Scan | Chains per board scan |
| Chain | Maximum chain number |
| +Coin, 5>4 | Those two bonus items |
| Preset | Which saved configuration is loaded, which can change many settings at once |
| Bubble | Bubble strategy, short: **1 mid**, **All mid**, **Save 1 mid**, **Save 1**, **All now** |

- **The controls work while the script is paused or stopped.** Press ⏸ to
  use them. They grey out when you press ▶, because a strip that took taps would
  block the ones the script aims at the game underneath. The exceptions are the side
  column's page toggle and Auto Play toggle, and page two's Copy code,
  Screenshot, Time out and Last round, which all work while it plays.
- **Pausing the script also pauses the round.** The script presses the game's Pause
  when you pause and Continue when you resume.
- **Most changes wait for the next round, and the strip says which.** A
  teal bar along a chip's bottom edge means this round, and an amber one means the
  next. The Preset chip's bar is half of each. Between rounds the bars go away.
- **Page two** (the dots in the side column) holds: ♥ Send and ♥ 1-by-1 (the
  two hearts chores, added or dropped at once), 🔓 Lvl (raise level caps after
  the current round, like Unlock Level's **Now**), Copy code (your settings
  code, as on the settings page), the camera (a clean screenshot of the game
  with GAP's bar hidden, in any run state; GAP 4.17), Games / Then (Stop after
  games and its action), **Time out** (stop playing the round in progress and
  let its clock run out; the recorded time stops when you tap, so coins per second
  stay accurate) and **Last round** (stop once the round in progress is over; this
  applies to this run only and is never saved, and you can tap again to cancel). Its readout swaps the coin
  figures for **Avg**, **Played** and **Run** times, and tapping the readout
  copies the run's figures to the clipboard.
- The **Auto Play** toggle under the dots is Auto Play Game, and it takes effect at
  once. If you turn it off, the round in progress finishes and no more are played.
- Everything changed here is applied to the run already going *and* saved,
  so the settings page shows it and the next Play starts with it.
- On the right: this run's average base and final coins per round, and how
  many rounds those are over. Both reset at every Play.
- **Which tsum?** covers the strip when the script cannot recognise the tsum
  on the pre-round screen. Pick it from the closest matches (or *None of
  these*) and its rounds are recorded under it for the rest of the run.
- A short **notice** above the strip says what the script or an add-on just
  did by itself, such as switching the skill. Tap it to dismiss it.

<ImagePlaceholder id="quick-bar-strip" alt="The Quick Bar while a round is paused: the chips live with teal along the strip's top edge, and the coin averages on the right" />

## Presets

A preset is **a saved set of round settings with a name**. It has the same settings
in it as a settings code. For example, you can have one setup for farming coins with
one tsum and another for score with a different tsum, and swap them with two taps. It
covers the Skills, Round and Gameplay tabs. Everything on the other tabs (language,
the run settings on General, mailbox, hearts, chores) stays as you have it.

The dropdown at the top of the settings page names the preset your settings
currently are, or *No preset* when they are not any of them. The save button
opens a box with **Save as new**, **Update**, **Rename** and **Delete**. You can
only tap the ones that work for the name you typed. Workflows that use a renamed preset
keep working. Pick *No preset* in the dropdown to bring back your own settings
from before a preset was loaded. Loading a preset changes everything it
covers, and any row it does not mention goes back to its default. Pasting a code
works the same way.

The same dropdown is on the Quick Bar. **Export presets** writes one line per
preset (name and settings code) to the clipboard or to `presets.txt` beside the
round statistics. To import one again, paste its line into the share box.
With GAP Companion, presets sync both ways. If you save, rename or delete one on
any device or on the phone, it changes on every device.

<ImagePlaceholder id="preset-menu" alt="The preset dropdown open on the Quick Bar, listing the saved presets with the current one marked" />

## Sharing settings

**Copy** turns the current gameplay settings into one line of text and puts
it on the clipboard. **Paste** reads one back and applies it. The same code is
drawn as a QR under the box, for sharing between two phones. A whole
configuration is only 14 to 50 characters, because settings at their defaults are
left out:

```
TSUM4-c5.CBQA.C8.D7.M3.N5.OG.Pa.R5k.TA.Uc~
```

A code only covers how a round is played. Applying one gives you the sender's
setup, so a setting that codes cover but this one does not mention goes back to its
default. Codes from another version still work. The settings both versions have are
applied, the rest are skipped, and the line under the row says how many.
A damaged code is refused.

<ImagePlaceholder id="share-code-dialog" alt="The Share settings row with a code in its box, selected, and the QR drawn below it" />

## Reporting a problem

Press **Report** on the Debug tab, or hold the floating bar's Log button. The script
writes a folder holding the screen, the screens before it, your settings and
the last few hundred log lines. It also writes one by itself whenever it gives
up on a screen, a chore throws repeatedly, a round ends without the script
seeing the score, or it gets stuck on a screen with no way off.

The report stays in `reports/` inside the device's own folder
([Files on the device](../guides/files-on-the-device)) until you copy it off
and send it. Nothing leaves the device by itself, and the script has no way to
send a report anywhere.

Opening the settings panel pauses the run and presses the game's Pause, so a
report taken from there shows the pause menu. The screens *before* it are
saved too. To catch the live screen, hold the Log button on the floating bar while the
script is still playing.

The newest eight reports in `reports/` are kept.
