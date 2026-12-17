---
title: Play loop
description: How the script plays one round, from reaching the board to confirming the round has ended.
---

# Play loop

`taskPlayGameQuick` in `play.ts` plays one round. It handles the between-rounds
delay, navigates to the board, then repeats **scan, link, skill** until the round
is over. `board.ts` handles the board itself, including the scan, the chains and
the bubbles. Chain planning is in `pathfinding.ts` and the skills are in
`skills/`. This page is an outline, and the detail is in those files.

```mermaid
flowchart TD
  whistle["<b>the whistle</b><br/>held settings land · the roundId opens"]
  nav["navigate to the board<br/>the pre-round screen sets the bonus items"]
  scan["<b>scan</b> — one capture → tsums, colours, bubbles"]
  plan["<b>plan</b> — chains, under the chain cap<br/>the skill may reorder them"]
  link["<b>link</b> — drag each chain, spend bubbles per the Bubble Strategy"]
  skill["<b>skill</b> — if the gauge is full, activate and run its choreography"]
  live{"is the round still up?"}
  over["read the score page · write the stats row · emit round.end"]
  whistle --> nav --> scan --> plan --> link --> skill --> live
  live -- "board still there" --> scan
  live -- "over" --> over
```

## The walk in

The task returns early while a between-rounds delay is running, so the chores
still get their turns. Next is **the whistle**, which is the last moment a
setting can still affect this round. Settings held back by the Quick Bar are
applied (`quickBarApplyPending`), a new `roundId` opens, and `gPages.navigate`
walks to the board. On the way, the pre-round screen's handler sets the bonus items and
calls `openRound()`, which mints the round's id, freezes a copy of the settings
it is played under (`roundSettings`) and broadcasts `round.start`.

```ts reference title="app.gap.Tsum/src/play.ts"
https://github.com/TsumTsumScripts/tsum-tsum-script/blob/main/app.gap.Tsum/src/play.ts#L492-L551
```

## One turn of the loop

Each turn scans the board once, plans chains from what it saw, draws them, and
fires the skill if the gauge is ready. It then checks whether the round is still
running and repeats. Four things are worth knowing before changing any of it:

- **Each turn takes only one capture.** A capture is the expensive part of a
  turn, so everything else is read from that one.
- **The chain cap comes from the settings unless the skill overrides it**
  through `chainLimits`, and a skill may reorder what gets linked
  (`orderPaths`). Neither is written back into the settings.
- **Bubbles are saved up for chains.** They are worth more popped inside a chain,
  so the **Bubble Strategy** setting decides how many a chain may spend. A skill
  that makes its own bubbles declares `sweepsBubbles` or `claimsBubbles` rather
  than popping them without regard to the setting. See
  [Add a skill](../guides/add-a-skill).
- **One unreadable frame does not end the round.** A skill animation can cover
  the parts of the screen the liveness check reads. The round only counts as over
  when the script sees a page that a round can genuinely end on.

The *Max round duration* setting can stop the script or **coast**. Coasting means
it stops playing and keeps only the liveness check, so the round times out on its
own and the tally, the stats and the next round follow as usual.

## The end

On the turn the round is proven over, `watchRoundEnd` stamps `roundEndedAt` and
broadcasts `round.over`. The loop exits, `finishRoundStats` reads the score page
(by matching digit templates, since the engine has no OCR) and writes the CSV
row, and `round.end` goes out with the figures. If a delay is configured, it is
counted from when the game is back at the start screen.

<ImagePlaceholder id="board-chain-drawn" alt="The game board during a round, with one planned chain drawn over the tsums it links" />

<ImagePlaceholder id="score-page" alt="The post-round score page with the score, coins and medals the stats reader picks up" />

## Modes of the board

Two modes change how a round is played, although neither is a separate screen:

- **Fever.** `fever.ts` reads it from its own probe table, debounces the answer
  and broadcasts start/end to subscribers (`gFever.subscribe`). The *No skill
  last fever seconds* setting is a hold-off `useSkill` honours.
- **The Lorcana transformation.** `lorcana.ts` watches the skill button change
  appearance, taps the card when it appears, and clears what each activation
  leaves behind. It is a setting rather than a skill, because every Lorcana
  tsum transforms the same way whatever its skill does.

## Reading a round afterwards

Every record in the round carries its `roundId`; `round.start` … `round.end`
carry the same `id`. The stats CSV (`stats/stats_<YYYYMMDD>.csv`) has one
row per round with the settings it was played under, read from the frozen
`roundSettings` copy. A Quick Bar change made mid-round therefore shows up on the
*next* round's row.
