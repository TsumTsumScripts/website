---
title: Windows and line endings
description: Every file in the tree uses LF line endings. This page covers what adds CRLF on Windows and how to avoid it.
---

# Windows and line endings

Every file uses **LF** line endings. Two files at the repository root set this:

- `.gitattributes`: `* text=auto eol=lf`, with `*.png`, `*.jpg`, `*.zip`,
  `*.mp4`, `*.webp`, `*.mkv` marked binary and `*.dat` as LF text.
- `.editorconfig`: `end_of_line = lf`, `charset = utf-8`,
  `insert_final_newline = true`.

Set `git config core.autocrlf false` in your clone. Note that `text=auto`
will not renormalise a file whose committed blob already has CRLF, which git does on
purpose to avoid churn. A file that arrives with CRLF therefore has to be converted
by hand before it is committed.

## What puts CRLF back

Both shells on Windows can cause line-ending problems, in different ways, so it is
best to edit files with an editor or a tool that writes exactly the bytes it is
given:

- **PowerShell**: `Set-Content`, `Out-File`, `>` and here-strings all
  terminate lines with CRLF. `[IO.File]::WriteAllText` preserves what it is
  given. The package's own `build.ps1` goes through the Node build for
  this reason, because it used to write CRLF into `dist/*.html`.
- **Git Bash** writes LF, but a Windows path is a string of escapes there
  (`d:\Projects\...` arrives as `d:Projects...`), and a carriage return
  written as `$'\r'` silently vanishes inside `$( )`. That means
  `c=$(grep -c $'\r' "$f")` runs `grep -c ''`, matches every line, and reports
  a pure-LF file as fully CRLF. Other escapes are not affected.

If a command prints nothing, don't assume the files are fine. Check them:

```bash
git ls-files --eol app.gap.Tsum/src | grep -v 'i/lf'     # empty means all LF in the index
```

## Building on Windows

`npm run build` is the same Node build on every platform, and `build.ps1` and
`build.sh` only translate flags. `debug_deploy.ps1` is the Windows debug loop
onto an emulator. adb from Git Bash needs `MSYS_NO_PATHCONV=1` (or quoting)
for any argument starting with `/sdcard/…`, or the shell rewrites it into a
Windows path before adb sees it.

The emulator's WebView is Chromium 110, which lays out flex containers
differently from desktop Chrome. Read [Test without a device](../guides/test-without-a-device)
before you rely on the desktop browser to check a layout change.
