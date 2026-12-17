---
title: Files on the device
description: Where the log, the round stats and the screenshots land, and how to get them onto the PC from MuMu or another emulator.
---

# Files on the device

Everything the script writes lands under the app's script root on shared
storage. This is the same root `npm run adb` and `buildAndAdb` push into
([Build and deploy](../publishing/build-and-deploy)):

```
/sdcard/Download/GeneralAutomationPlatform/
```

Everything the script itself writes goes in **this device's own folder**:

```
/sdcard/Download/GeneralAutomationPlatform/devices/<name>_<id>/
```

`<name>` is the device's name (from the app's Settings, else its model) and
`<id>` is the twelve-hex device id. Several emulator instances sharing one root,
which is what MuMu does by default, therefore each keep their own files instead of
overwriting one another. `name.txt` beside the files records the current name, and
renaming a device keeps the folder it already has.

| Where | What |
|:--|:--|
| `logs/script-<device id>.log` | The log: one JSON record per line, rotated at 2 MB into `.1.log` … `.3.log`. The id is the device's own, so each emulator has one file, and it ends every round `id` in the stats. The log is at the root and not in the device folder because the host writes it. To read it, see [Log schema](../reference/log-schema) |

And inside `devices/<name>_<id>/`:

| Where | What |
|:--|:--|
| `stats/stats_<YYYYMMDD>.csv` | The round statistics, one file per UTC day |
| `stats/tsum_list_<stamp>.csv` | What **Export Tsum list** writes |
| `stats/unread-<field>-<stamp>.png` | The score screen a stat could not be read from |
| `history/` | The last screens the router visited, numbered and named for the page it matched: `01562_GamePlaying.png`, `01563_unknown.png` |
| `reports/` | The issue-report folders, newest eight. Copy one off to send it |
| `hearts.json`, `presets.txt` | The heart tally and the exported presets |
| `corpus/`, `walkthrough/` | Unrecognised screens with their sidecars, and walkthrough recordings. Each is behind its developer option |
| `tmp/` | Scratch files: the *Debug game* frames and the UI dump a dialog check leaves. Safe to empty |

Names and timestamps are UTC throughout, so a stats file named for today may
be yesterday's by the PC's clock.

:::note Upgrading from an older release
Files written before this layout stay where they were, in `tsum_record/` at the
root. Nothing moves them, and the only thing that still reads them is Tsum Tsum
Stats, which scans the whole tree and so still imports the old CSVs. Delete the
old folder once you have what you want out of it.
:::

The quickest route for the log and the stats is the starter's page. **Export
logs & stats** there zips them for one device or all of them and asks where to
save the zip. It does not include `reports/`, so copy that folder by one of the
routes below.

## MuMu Player 12

You do not need to pull anything. MuMu mounts its shared folder *as* the guest's
`Download`, so the root is already a folder on the PC:

```
C:\Users\<you>\Documents\MuMuSharedFolder\Download\GeneralAutomationPlatform\
```

`Documents` is wherever Windows keeps it (often under OneDrive). If you moved the
shared folder in MuMu's settings, look under that path instead. The files are
live, so you can open a CSV or tail the log while the script plays. MuMu's own
toolbar screenshot lands beside it in `MuMuSharedFolder\Screenshots`.

**Every instance mounts the same folder.** Each one still writes its own log and has
its own folder under `devices/`, so their stats, `hearts.json`, `history/` and
reports stay separate. The id at the end of the folder name tells you which
instance it belongs to.

## Other emulators

The guest path is the same, but the route onto the PC differs.

1. **The shared folder.** Copy from `Download/GeneralAutomationPlatform/…` into
   it with the guest's *Files* app. These defaults come from each emulator's own
   documentation:
   - Nox: `Nox_share` in the user folder (guest `/mnt/shared`).
   - BlueStacks 5: `C:\ProgramData\BlueStacks_nxt\Engine\UserData\SharedFolder`
     (guest `/sdcard/windows/BstSharedFolder`). Its *Media Manager* does the copying.
   - LDPlayer: the *Shared folder* toolbar button.

2. **adb.** Each emulator listens on a local port:
   - MuMu 12: `127.0.0.1:16384` for the first instance and 32 higher per further
     one. Its `adb.exe` is beside `MuMuManager.exe` under `nx_main`.
   - Nox: `127.0.0.1:62001`.
   - LDPlayer and BlueStacks 5: `127.0.0.1:5555`. On BlueStacks, enable *Android
     Debug Bridge* under Advanced settings.

   ```sh
   adb connect 127.0.0.1:16384
   adb pull /sdcard/Download/GeneralAutomationPlatform/devices .
   adb pull /sdcard/Download/GeneralAutomationPlatform/logs .
   ```

   A pulled directory is created *inside* the target (`./devices/`,
   `./logs/`). From Git Bash on Windows prefix `MSYS_NO_PATHCONV=1`, or the
   shell rewrites `/sdcard/…` into a path under `C:\Program Files\Git`. See
   [Windows and line endings](../contributing/windows-and-line-endings).

3. **A phone** shows the folder under *Download* in the Files app and over USB
   in Explorer.

## A screenshot of your own

These commands capture what the display shows right now, floating bar included:

```sh
adb shell screencap -p /sdcard/Download/screen.png
adb pull /sdcard/Download/screen.png .
```

On MuMu the first line is enough, because the file appears in
`MuMuSharedFolder\Download\` as it is written. From Git Bash or cmd, you can use
`adb exec-out screencap -p > screen.png` on its own. PowerShell's `>` is
not byte-clean, so use the two-step form there.

To see what the *script* saw, look in `history/` and the report folders. *Debug
game* on the Debug tab keeps a frame of every screen the router visits rather than
the last few. The offline harness reads any of these like a capture, as described
in [Test without a device](test-without-a-device).
