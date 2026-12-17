---
title: Build and deploy to a device
description: How to build a channel and the three ways to get that build onto a device.
---

# Build and deploy to a device

## Build a channel

```bash
npm run build                       # the default channel (config.json's DefaultChannel: Alpha)
npm run build -- --channel Beta     # or Production
./build.sh -c Beta                  # the same, from a shell
npm run build:ps                    # build.ps1, from PowerShell
```

The channel decides which unfinished skills and settings the build offers.
`config.json` gives each channel a `Status`, and a skill or row whose
`ReleaseStatus` is below it is not listed. For example, an Alpha skill is in the
bundle but cannot be picked on a Beta build. The channel also names the archive.
`TsumTsum-Beta-5.0a2.zip` comes from the channel's `Archive` and `package.json`'s
`version`.

The build writes `dist/index.js`, `dist/index.html`, `dist/quickbar.html`, the
`dist/*.dat` libraries, `dist/LICENSE`, `dist/NOTICE`, the `gap-*.json`
manifests (the signature only when the build had the key), and the zip with its `.sha256` sidecar in the package root. `build/` keeps the readable bundle the
offline tools load. [Setup and first build](../getting-started/setup-and-first-build)
lists them, and [Build and release](../architecture/build-and-release) explains how
the build works.

Some useful flags are `--jobs N`, which caps the concurrency and makes a failure
easier to read, `--adb`, which pushes afterwards, and `--device <serial>`, which
picks the device to push to.

## Push to a device

```bash
npm run adb            # push an existing dist/ over the installed script
npm run buildAndAdb    # build, then push to its own scripts/DEV folder
```

`adb` pushes `dist/` to
`/sdcard/Download/GeneralAutomationPlatform/scripts/Tsum Tsum Scripts/Tsum Tsum/Tsum-Tsum/`,
the folder of the installed Production script. `buildAndAdb` pushes every `dist/` file to
`.../scripts/DEV` on each connected emulator instead (listed in the app as
"Tsum Tsum DEV"). The app's script root is
`/sdcard/Download/GeneralAutomationPlatform/`. The Library lists what it finds
under `scripts/` up to three levels deep, stopping at the first folder that
holds an `index.js` or `index.html`.

`debug_deploy.ps1` is the Windows debug loop. It builds and pushes over the
*installed* script's folder, derived from `config.json` as
`<Publisher>/<Game>/<Name with spaces dashed>`, so your build lands on top of
the release the app already has rather than beside it. `-Channel` points it at
another channel's folder.

Your builds are unsigned. An old `gap-signature.json` left beside them would no
longer match, so `buildAndAdb` removes it from the DEV folder on an unsigned
push. `npm run adb` does not, so delete it by hand if you push over a signed
install. On most devices being unsigned makes no difference, but on one linked for
remote management the copy gets no network until a signed build is installed again
([Trust and access](../architecture/trust-and-access)).

On an emulator that mounts a shared folder as `/sdcard/Download` (MuMu does),
copying `dist/` into that folder on the PC is the same thing without adb. To
get the log, the stats and the screenshots back onto the PC, see
[Files on the device](../guides/files-on-the-device).

<ImagePlaceholder id="app-library-tab" alt="The app's Library tab with the installed script's card, showing its version and the Play action" />

## Check what is on the device

- The settings page shows the **build date** in its footer. Use the date to tell
  builds apart, because the version string does not change between them.
- `run.start` in the log carries the version (`ScriptVersion`, stamped at
  build time).
- A copied archive can be checked against the build it came from:

```bash
ZIP=TsumTsum-Beta-5.0a2.zip
[ "$(sha256sum -b "$ZIP" | cut -d' ' -f1)" = "$(cat "$ZIP.sha256")" ] && echo match
```

The sidecar holds only the digest, with no filename or newline, so you have to
compare it like this. `sha256sum -c` cannot read it.

## Install from an archive

The app installs a script from a catalogue entry ([Release to the catalogue](release-to-catalogue),
[Your own library source](your-own-library-source)). The app also
unpacks a zip copied into the scripts folder by hand as `index.zip`. This is an
older convention that is still supported.
