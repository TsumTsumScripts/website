# Production release notes

Copied from the script repo's app.gap.Tsum/CHANGELOG.md by
`node scripts/sync-changelog.js --releases`, for releases the public script repo
does not have yet; edit them there, not here.

## [6.0]

### Summary

**Additions**

*Skills*
- Five new skills: Sorcerer Mickey+, KH2 Cloud, Alice & Cheshire, Magic Wand Change and Colorful Mickey (Set).
- Auto Set Skill Level takes the skill level from your Tsum List for the tsum you have selected.
- Rapunzel+ and Cinderella clear more, and Villains Set uses its skill as soon as the gauge is full.
- Coronation Day Elsa now plays as Burst, which earns about 2.6x the coins of her old skill.
- Marie, Miss Bunny, Rabbit, Moana and Horn Hat Mickey are now played by Burst+Bubbles. Saved settings switch over by themselves.

*Gameplay*
- Faster play, with shorter taps, quicker large Tsum detection and less waiting between chains and rounds.
- Maximum Chain Number can be set to 0 for no limit.
- Max round duration goes up to 24 hours.

*Quick Bar and presets*
- New Time out button that stops playing and lets the current round run out.
- New Screenshot button that saves the game screen without GAP's bar (needs GAP 4.17).
- Last round can be tapped while the script is running.
- Presets can be renamed, and No preset brings back your own settings.

*GAP Companion*
- Take over pauses the script so you can direct the game from your phone, and it can ask you for help on a screen it does not know.
- Your phone is notified when a run stops, a chore finishes or the script is stuck.
- Presets sync between your devices and your phone.
- Chore Now buttons work while the script is stopped, and workflows can restart the device.
- Tsum pickers show each tsum's level and skill level from your last Tsum List export.
- Supports GAP Companion add-ons, including one for monthly events.

*Boxes and stats*
- Buy open box can buy 10 at a time until the box is sold out.
- Buy 5▸4 Tickets buys as many 5▸4 Ticket ×1 as you set from the Item Store with Medals.
- When your tsum is not recognised, Which tsum? on the Quick Bar lets you pick it so its rounds are recorded.

*Platform*
- Requires General Automation Platform 4.0 or newer.

**Fixes**
- The game is reopened after a crash mid-round, and restarted when it is stuck on its startup screen.
- Bingo cards, the daily Login Bonus and the coloring event's tip no longer leave the script stuck.
- Sending hearts no longer stops partway down the friend list.
- Receiving mail one by one no longer crashes the game after 87 gifts or gets stuck on a new-tsum card.
- Bonus items no longer all flip on and off before a round.
- A round interrupted by another app picks up where it left off.
- Chernabog's and Dapper Hat Mickey's skills no longer make the script think the round is over.
- Auto Unlock MyTsum Level now works for a capped MyTsum on JP.
- Tall phones and phones with a camera cutout are lined up automatically, so the Special Screen Ratio setting is gone.
