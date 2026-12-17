---
title: UI text and languages
description: Where every piece of page text and every log sentence lives, and how a language is added.
---

# UI text and languages

There are two catalogues, one for each kind of text:

| Text | Vocabulary | English | Other languages |
|:--|:--|:--|:--|
| Settings page and Quick Bar | `UiText` in `strings.d.ts` | `uiEn.ts` (**must be complete**) | `uiZhTw.ts`, `uiJa.ts` (partial, fall back key by key) |
| Log sentences | `Log` in `logEvents.ts` | `logsEn.ts` (**must be complete** for catalogued events) | `logsZhTw.ts`, `logsJa.ts` (partial, fall back key by key) |

In both, the code refers to text by its key, so you can change the wording freely
without touching anything else.

## Page text

Never write page text as a literal in `settings.ts` or the markup. Every string
the pages show is a `UiText` member, dotted and grouped by where it appears
(`tab.*`, `group.*`, `setting.*`, `skill.*`, `qb.*`):

```ts reference title="app.gap.Tsum/src/strings.d.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/strings.d.ts#L18-L40
```

English is typed `UiStrings`, which is the full mapping, so a new member fails the
build until it has text:

```ts reference title="app.gap.Tsum/src/uiEn.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/uiEn.ts#L1-L30
```

A value may carry `{named}` placeholders (`'Waits {min} min between rounds.'`),
filled by `tf()` in `i18n.ts`. They are named rather than positional because
translations often change the word order.

Text is resolved at **render** time, never at load. The language can change
while the page is up, and the page redraws rather than reloads because there is no
URL to reload ([Three worlds](../architecture/three-worlds)). A string that
has to sit in a data structure is wrapped in `i18nThunk` so it resolves when
drawn.

In the markup, a static element names its key with `data-i18n="qb.scan"`.
`npm run i18n:check` fails on a `data-i18n` that names no key, which is the one
thing the compiler cannot see.

### Adding a string

1. Add a `UiText` member in `strings.d.ts`, in the group it belongs to.
2. Add the English in `uiEn.ts`. This is required.
3. Add the same key in `uiZhTw.ts`, `uiJa.ts` and any other language, or it falls back.
4. Run `npm run typecheck` and `npm run i18n:check`.

## Log sentences

Log sentences work the same way. A log event is a `Log` constant. If a person
should read the line, `logsEn.ts` has its sentence keyed by that constant,
and the two-argument `logInfo(event, fields)` will only accept an event that
has one. Translations may omit keys, and `logStringsFor` fills a gap from English
rather than writing a record with no `message`. Debug events need no sentence
at all. See [Logging and events](logging-and-events).

## Adding a language

Adding a language only adds to what is there, and no existing text changes:

1. A `Locale` member in `shared.d.ts`.
2. A page catalogue beside `uiEn.ts` (`ui<Tag>.ts`) calling `i18nRegister`
   with the locale, its display name and a `UiStringsPartial`.
3. A log catalogue beside `logsEn.ts` (`logs<Tag>.ts`) calling
   `logRegisterStrings`.
4. The new files listed in the two page tsconfigs (`tsconfig.settings.json`,
   `tsconfig.quickbar.json`), in `tsconfig.json`, and in `PAGE_SCRIPTS` in `tools/build/build.js`.
5. A `<script>` tag for the compiled catalogue in `src/index.html` and
   `src/quickbar.html`.

The picker, the fallback and the `start()` payload need no edit. Languages
register themselves as they load, in load order, and English loads first so
it is the fallback. `npm run i18n:check` then lists what the new language is
still missing.

## Share codes are language-agnostic

A dropdown entry encodes its `key` (a `SkillType`, a `BubbleStrategy`), never
its label, and a share code names a skill by its one-character `share` field.
This is why a code pasted from a Chinese settings page applies on an English
one. Never introduce a label into anything that crosses the bridge or the wire.
