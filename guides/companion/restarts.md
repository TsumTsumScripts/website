---
title: Restart a device from GAP Companion
sidebar_label: Restart a device
description: What each phone or emulator needs so GAP Companion's Restart device, Restart when slow and workflow restart steps bring the script back by themselves.
---

# Restart a device from GAP Companion

GAP Companion can restart a device for you: **⋮** › **Restart device** on a device's page, **⋮** › **Restart when
slow…**, and the **Restart device** and **Restart if slow** steps in [workflows](workflows.md). GAP stops the run, the
device restarts, and the run or workflow carries on where it left off.

After the restart, something has to start GAP again. What that is depends on the device. This guide says what each kind
needs.

## What each device needs

| Your device | What you need to do |
|:--|:--|
| **Rooted phone or emulator** | Nothing. GAP starts itself after the restart and carries on. GAP's **Start on boot** setting isn't needed for this. |
| **MuMu Player 12** | Keep the [starter tool](/starter) running on that PC. That's all: see [MuMu Player 12](#mumu-player-12). |
| **Other emulators without root** (LDPlayer, BlueStacks and others) | Keep the starter tool running on that PC and turn on **watch mode** for the device on the starter page. |
| **Phone without root** | A restart can't bring GAP back by itself. Companion warns you before it restarts; afterwards, start GAP again from a PC. |

To see which way your device comes back, open it in Companion and tap **⋮** › **Restart device**. The window says one
of:

- **GAP starts again by itself after the restart.**
- **The PC's watch mode starts GAP again.** This is also what a MuMu emulator with restart help shows.
- **GAP can't bring this device back by itself after a restart.** Companion asks you to confirm, and the device stays
  offline until you start GAP from a PC.

## MuMu Player 12

MuMu can only be restarted from its PC: a restart from inside the emulator hangs or freezes it. The starter tool does it
for you.

You need:

1. **GAP 4.19 or newer** on the emulator.
2. **The starter tool running on the PC**, with its terminal window open. It updates itself while it runs.
3. **The MuMu instance running.** The starter never opens an instance you closed.

**Restart help is on by default.** Every running MuMu instance with GAP installed gets it, with nothing to turn on. On
the starter page, the device shows **Restart help (automatic)**.

Restart help only answers Companion's restarts. It doesn't keep GAP running or recover a stuck emulator. For that, turn
on **watch mode** for the device.

- To stop it for one emulator, press **Turn off restart help** on the starter page. **Use restart help again** turns it
  back on.
- Turning watch mode off doesn't turn restart help off.
- Only one starter on a PC handles restarts. If you run two, the page says which one does.

## What happens during a restart

1. Companion tells you the device is restarting (with **Devices** notifications on).
2. The device goes offline for a minute or two. On MuMu it usually takes about a minute.
3. GAP starts again and carries on: a workflow at the step after the restart, or the run you had going.
4. Companion tells you the device is back. If it didn't come back, you get an alert instead.

## If something goes wrong

| Companion says | What to do |
|:--|:--|
| "Only its PC can restart this emulator…" | A MuMu emulator with no starter to restart it. Open the starter tool on that PC, check the device shows **Restart help (automatic)** or watch mode, then try again. |
| "The PC restarted this emulator recently. Try again later." | The starter limits how often it restarts an emulator, so a problem can't cause a restart loop. Wait a while and try again. |
| "This device can't start GAP again after a restart." | The device has no root and no starter to bring it back. See [What each device needs](#what-each-device-needs). |
| "The device didn't restart." | Nothing restarted it within a minute. Check the PC is awake and the starter tool is running. |
| "A restart is already under way." | Wait for the current restart to finish. |

## Automatic restarts

**Restart when slow…** and the workflow restart steps need the same setup. The device also keeps its own limits: a
cooldown between restarts, a most-per-day and a minimum uptime. On a device that can't come back, GAP doesn't try them,
and the workflow editor warns "… can't start GAP again after a restart".

## Next

- [Workflows, step by step](workflows.md): restart steps in a plan of their own.
- [Set up with the starter tool](/starter): install and run the starter on your PC.
