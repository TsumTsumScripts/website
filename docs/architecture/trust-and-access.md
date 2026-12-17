---
title: Trust and access
description: What the host lets a script do without asking, what it asks the player for, and why a release is signed.
---

# Trust and access

A script runs with a lot of reach. It sees everything on the screen, taps
anywhere, and its natives run as Android's shell user, which can do far more
than an ordinary app. The person running it is usually playing a game on their
own phone, often with an account they care about, and has no practical way to read a
compacted bundle before pressing Play.

For that reason, **anything that can move data off the device, or do something the
player cannot see, is off until the player turns it on for that one script.**
Releases are also signed, which tells the host which script it is actually
running. A copy someone has edited therefore does not get the trust the original
was given.

This page explains the reasons for these rules, so that a change does not
accidentally work against them. It does not cover the host's internals, and the
host's own documentation is the authority on how each gate is enforced.

## What a script gets without asking

Everything needed to play: captures, colour reads, image matching, taps and
swipes, reading and writing its own files, and a set of **named
device calls** (launch or stop an app, check what is in the foreground, read the
UI tree, read touch events, device facts). The host composes each of those
commands itself, so a script only says *what* it wants and never hands the shell a
string.

The named calls cover most of what scripts used the shell for, so the shell itself
is locked unless the player allows it. This script uses environment variables and
the network for one opt-in setting. It also runs a few read-only shell commands to
learn things no named call reports yet, such as which window is in front when the
named call cannot tell.

## What the player has to allow

Each installed script has an access screen, reached from its card in the
app's Library. It holds three switches, which are **all off by default**. Turning
one on shows a warning to confirm, and it applies to that script alone:

| Switch | What it unlocks | Why it is gated |
|:--|:--|:--|
| **Use environment variables** | The values set for this script, read with `getEnv`. A script can suggest a default and the player can change it | They are the player's own settings for things like a server address, and a script should only see them once the player has decided to use them. |
| **Allow network requests** | Requests to the addresses in those values | It is the one route data can take off the device. |
| **Allow shell commands** | `execute()` | A shell can reach the network on its own (`curl` is just a command), so leaving it open would make the network switch meaningless. |

Copying values to another script never copies the switches, because trusting one
script does not mean the player trusts another. Turning a switch off takes effect
on the next request, even in the middle of a run.

<ImagePlaceholder id="app-script-access" alt="A script's access screen in the app: the three switches with their warnings, and the form for its environment values" />

### The network never takes a literal address

A script cannot name a URL. It declares the values it would like in
`gap-env.json` beside the bundle, and sends to `env:KEY`, which the host
resolves to the value set for that key, which is the script's default until the
player changes it. That takes both the
environment and the network switch. A literal address is refused, and loading
code from the network is refused outright.

This protects the player in three ways:

- **The player decides where their data goes.** The destination is a value they
  can see and change, and nothing is sent until they turn the switches on.
- **An update cannot add a destination.** A new release that wanted to send
  somewhere new would need a new key, which the player would see on the
  access screen.
- **A request is visible.** Every one is queued, rate-limited and size-capped,
  and reported to the script as it goes (queued, sent, then done, failed or
  refused), so a script cannot send data in the background unnoticed.

This script's only use is **Share round stats**, a setting that is off by default. It declares one key, and the default is the global
Tsum Tsum Stats site:

```json reference title="app.gap.Tsum/gap-env.json"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/gap-env.json
```

Environment values are ordinary settings and are not meant to hold secrets. Never
ask a player to put a password or a token in one.

### The pages are off the network too

The settings page and the Quick Bar are web pages, and a web page could
otherwise `fetch` around every gate above. The host blocks every non-local load
from a script's pages. That costs nothing here, because both pages are built as
self-contained files with their styles, fonts and code inlined
([Three worlds](three-worlds)). Keep them that way, and do not load fonts, images
or anything else from a CDN or another remote address.

## Why a release is signed

A release build carries a signature over every file it ships, tied to this
script's id. The host checks it when the script loads. It proves two things that a
hash in a catalogue cannot:

- **The build is the one that was published.** Editing any shipped file, or adding
  one the signature does not cover, breaks the signature.
- **The build came from this project.** Only the maintainers hold the signing key,
  so someone who renamed a copy could not have signed it.

What a valid signature changes:

- **On a device linked for remote management, an unsigned or edited script
  gets no network**, whatever the switches say. The rule is stricter there because
  the player is not watching that device.
- **A signed script does not need the shell switch.** The signature already says
  whose code it is, so its access screen shows that row as on and fixed.

Everywhere else, the player's switches are the only gate. This keeps local
development working. Your own build is unsigned, and on a device that is not
linked it behaves exactly as a release would once you allow what it needs.

The key never enters this repository, and signing is a maintainer step at
release time. A contributor never needs it, and a pull request should never try
to work around its absence.

## Installing is checked too

- **Every catalogue entry carries the archive's SHA-256**, and the app discards a
  download that does not match before writing anything
  ([Your own library source](../publishing/your-own-library-source)).
- **The app lists no third-party source by itself.** The starter can *offer* the
  Tsum Tsum catalogue through a link, and the app still asks the player to
  confirm it, with a warning that a source is unverified.
- **The name `Official GAP` is reserved** for the app's own source, and any other
  source claiming it is refused.
- **Settings backup** saves only the page keys a script lists in
  `gap-backup.json`, so one script's backup never carries another's settings.

## What this means for a change

- **Use a named call instead of `execute()`.** If a named call is missing, the fix
  is to add one to the host rather than a shell command here. The few `execute()`
  calls left in this script only read facts about the device or the game. An
  unsigned build may be refused the shell, so don't make anything depend on it.
- **New network use needs a new `gap-env.json` key**, an opt-in setting that
  is off by default, and a line in the setting's description saying network
  access has to be allowed. The script must carry on normally when the switch
  is off or the request is refused.
- **Never ship a hard-coded address**, a remote asset in a page, or a fallback
  that tries another route when the gate says no.
- **Do not collect more than the feature needs.** Share round stats sends only the
  rows of the round stats file. It does not send friend names, account details or
  anything from outside the game.
- **Do not retry a refused request.** Log the refusal once and carry on.
