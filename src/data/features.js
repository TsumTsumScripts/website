// Everything the Features page and the landing cards say, in one place.
//
// Media is declared where it is used: every `{id, alt, capture}` here is a
// screenshot to take, every `video` a clip to record or a Remotion composition
// to build. `npm run media:plan` reads this file (and landing.js) and writes
// MEDIA_PLAN.md, so the shopping list cannot drift from the pages.
//
// Copy follows app.gap.Tsum/README.md and the settings page's own help text.
// Defaults come from app.gap.Tsum/src/settingDefaults.ts. Every visible row on
// the settings page appears under some feature; a dropdown lists its options.

/**
 * @typedef {{id: string, alt: string, capture: string}} Shot
 * @typedef {{id: string, kind: 'capture'|'remotion', seconds: number, brief: string, note: string, youtube?: string}} Video
 * @typedef {{x: number, label: string, desc: string}} BarButton  x: the button's centre, as a share of the image width (0-1)
 * @typedef {{shot: Shot, buttons: BarButton[]}} Annotated  a screenshot with a numbered marker under each button
 * @typedef {{title: string, body: string, shot?: Shot, annotated?: Annotated}} Step
 * @typedef {{name: string, desc: string, group?: string}} SettingOption
 * @typedef {{name: string, def?: string, desc: string, options?: SettingOption[]}} Setting
 * @typedef {{to: string, label: string, text: string}} SeeAlso  a page elsewhere on the site that builds on the feature
 * @typedef {{key: string, title: string, category: string, summary: string, card: string,
 *   tone: string, hero?: Shot, steps: Step[], settings: Setting[], tip: string, shots: Shot[], video?: Video, see?: SeeAlso}} Feature
 */

/** @type {Feature[]} */
const features = [
  {
    key: 'autoplay',
    title: 'Auto-play',
    category: 'Gameplay',
    card: 'Plays rounds for you by finding and linking the longest chains on the board.',
    summary:
      'The script reads the board, draws chains and starts the next round when one ends. You can set how long its chains are, how many it draws at a time and if it uses the fan.',
    hero: {
      id: 'shot-autoplay-hero',
      alt: 'A board mid-round with the script drawing a long chain',
      capture: 'Mid-round, finger down on a chain of 8+ tsums, chain-count number visible. Crop to the board and score bar.',
    },
    steps: [
      {
        title: 'Open the Round tab',
        body: 'Open the script\'s settings and go to Round. This is where you\'ll find Auto Play Game, the chain limits and the bonus items.',
        shot: { id: 'shot-autoplay-round-tab', alt: 'The Round tab of the settings page', capture: 'Settings page on the Round tab, scrolled to the top, light theme.' },
      },
      {
        title: 'Choose how long chains get',
        body: 'Maximum Chain Number caps a chain (3 to 15, or 0 for no limit). A low limit makes the script play more, smaller chains. That works well for Tsums that score on chain count.',
        shot: { id: 'shot-autoplay-max-chain', alt: 'Maximum Chain Number and Chains per board scan rows', capture: 'Close-up of the Maximum Chain Number and Chains per board scan rows.' },
      },
      {
        title: 'Press Play',
        body: 'Tap Play on the floating bar from the Tsum Tsum home screen. The script starts a round and keeps playing until you stop it. The buttons on the bar are explained below.',
        annotated: {
          shot: {id: 'shot-floating-bar', alt: 'The floating bar with six numbered buttons: Pause, Stop, Log, Quick Bar, Settings and Close', capture: 'Floating bar close up, running.'},
          buttons: [
            {x: 0.094, label: 'Pause / Play', desc: 'Pauses the script and the game. Tap it again to continue. It shows Play when the script isn\'t running.'},
            {x: 0.252, label: 'Stop', desc: 'Ends the run.'},
            {x: 0.409, label: 'Log', desc: 'Opens the live log. Long-press to send a problem report.'},
            {x: 0.567, label: 'Quick Bar', desc: 'Shows or hides the Quick Bar along the bottom of the screen.'},
            {x: 0.724, label: 'Settings', desc: 'Opens the settings page over the game.'},
            {x: 0.882, label: 'Close', desc: 'Hides the floating bar.'},
          ],
        },
      },
    ],
    settings: [
      { name: 'Auto Play Game', def: 'On', desc: 'Plays rounds whenever no other chore is due. Hearts and mailbox chores go first, so very frequent chores can leave no time for rounds. Turn it off to run chores only.' },
      { name: 'Chains per board scan', def: '3', desc: 'How many chains are drawn before the board is read again (1 to 12). A higher number plays faster, but some tsums may have moved by the time the last chain is drawn.' },
      { name: 'Maximum Chain Number', def: '5', desc: 'Caps how many Tsums are linked in one chain (3 to 15). A low limit plays more, shorter chains, which works well for Tsums that score on chain count. It also makes each board scan faster. Set it to 0 for no limit. The values 1 and 2 are skipped, so going down from 3 takes you to 0.' },
      { name: 'Link reach (% of a tsum)', def: '190', desc: 'The largest gap allowed between two linked Tsums, as a share of one Tsum\'s width (150 to 350). If it\'s too low, chains will be short. If it\'s too high, the game won\'t accept the chain.' },
      { name: 'Link MyTsum first', def: 'On', desc: 'Links your own Tsum first so the skill gauge fills faster.' },
      { name: 'Use Fan?', def: 'Off', desc: 'Shakes the board with the fan every few scans. Players disagree about how much this helps, so try it and compare your results.' },
      { name: 'Max round duration (min)', def: '0 (no limit)', desc: 'Gives up on a round that never ends, such as a stuck skill or an unrecognised screen. Set what happens next under Schedules and limits.' },
    ],
    tip: 'Most players use a low chain limit for Roxas, Maleficent and other Tsums that score on chain count.',
    shots: [],
    video: {
      id: 'vid-autoplay',
      youtube: '1HmHhnLJcUE',
      kind: 'remotion',
      seconds: 25,
      brief: 'Raw gameplay (one full round, sped up 2x in the middle) with Remotion callouts: chain-length badge following the finger, "Max chain 4" label, then the score tally.',
      note: 'A full round played by the script.',
    },
  },
  {
    key: 'skills',
    title: 'Skill timing',
    category: 'Gameplay',
    card: 'Uses your Tsum\'s skill when the gauge is full, and knows how to play the more complicated ones.',
    summary:
      'The script uses your Tsum\'s skill when the gauge is full and waits for the board to settle. Some skills need more than a tap, so Tsums like Gaston, Sorcerer Mickey+ and Lorcana Aurora have their own settings. It can read your skill level from your Tsum List.',
    hero: {
      id: 'shot-skills-hero',
      alt: 'The skill gauge full and the skill button lit',
      capture: 'Board with the skill gauge just full, skill button glowing. Crop to include the gauge.',
    },
    steps: [
      {
        title: 'Pick your skill type',
        body: 'On the Skills tab choose the Skill Type that matches your Tsum. Burst works for most Tsums. If your Tsum has its own entry, use that one.',
        shot: { id: 'shot-skills-type', alt: 'The Skill Type dropdown open, showing its Burst, Bubble and Unique groups', capture: 'Skill Type dropdown open on the Skills tab, three groups visible.' },
      },
      {
        title: 'Let it set the skill level',
        body: 'Auto Set Skill Level is on by default. It reads your MyTsum\'s skill level from your Tsum List, so you need to export the list once from the Chores tab. You\'ll see a warning before the run starts if the list is missing or more than a week old.',
      },
      {
        title: 'Tune the timing',
        body: 'Wait for Settle holds the tap until the board stops falling. Delay Skill ReActivation stops a second tap restarting a skill that is still running.',
        shot: { id: 'shot-skills-timing', alt: 'Wait for Settle and Delay Skill ReActivation rows', capture: 'Close-up of Skill Waiting time, Wait for Settle and Delay Skill ReActivation rows.' },
      },
    ],
    settings: [
      {
        name: 'Skill Type',
        def: 'Burst',
        desc: 'The skill the script plays. Pick the entry named after your Tsum if there is one, otherwise Burst or Burst + clear bubbles.',
        options: [
          { group: 'Burst', name: 'Burst', desc: 'Works for most Tsums. Uses the skill and waits for the board to settle (up to Skill Waiting time) before playing again.' },
          { group: 'Burst', name: 'Alice & Cheshire', desc: 'Plays as Pair Tsum and taps the Cheshire faces that appear during Cheshire\'s skill.' },
          { group: 'Burst', name: 'Cabbage Mickey', desc: 'Searches the cabbages for Mickey and taps him. If it can\'t find him, it pops the bubbles instead.' },
          { group: 'Burst', name: 'Colorful Mickey (Set)', desc: 'Plays like Burst. While the set\'s timer bar is up, it links tsums from across the board with no chain limit.' },
          { group: 'Burst', name: 'Coronation Day Elsa', desc: 'Plays as Burst, which earns about 2.6 times the coins she used to.' },
          { group: 'Burst', name: 'Cpt. Lightyear', desc: 'Randomises, lands timed aiming taps (more at a higher Skill Level), then sweeps the bubbles.' },
          { group: 'Burst', name: 'Cpt. Lightyear 120', desc: 'The same as Cpt. Lightyear, timed for an emulator running at 120 fps.' },
          { group: 'Burst', name: 'Donald', desc: 'Taps the whole play area on a grid, three times over, to hit the targets the skill scatters.' },
          { group: 'Burst', name: 'Holiday Donald', desc: 'Plays the same way as Donald.' },
          { group: 'Burst', name: 'Jedi Luke', desc: 'Taps four spots before and after the skill, and flies it with five upward drags.' },
          { group: 'Burst', name: 'Lightning McQueen+', desc: 'Waits for the car to reach top speed before the second tap so it clears more tsums.' },
          { group: 'Burst', name: 'Magic Wand Change', desc: 'For Magic Wand Minnie, Daisy and Clarice (Change). Plays like Burst. It also pops the heart bubble and taps the locket when they appear.' },
          { group: 'Burst', name: 'Nightmare Before Christmas (Set)', desc: 'Keeps playing through each character\'s cut-in and as Oogie Boogie\'s rolls shrink the tsums. It waits while his dice roll and only rerolls if the first roll is under 7.' },
          { group: 'Burst', name: 'Disney Villains (Set)', desc: 'Uses the skill as soon as the gauge is full. It recognises the neon villain tsums by colour so it can link more of them.' },
          { group: 'Burst', name: 'Pair Tsum', desc: 'Like Burst, but uses either of the two skills when it\'s ready.' },
          { group: 'Burst', name: 'Sheriff Woody', desc: 'Swings the lasso with three left-and-right drags across the board.' },
          { group: 'Bubble', name: 'Burst + clear bubbles', desc: 'Burst, then a sweep of the whole play area for a skill that leaves the board covered in bubbles, such as Marie, Miss Bunny, Rabbit, Moana and Horn Hat Mickey. The rest of the round still follows Bubble Strategy.' },
          { group: 'Bubble', name: 'Cinderella', desc: 'Draws winding lines over the whole board and then clears the bubbles that are left. It goes slowly enough for the game to keep up and avoids tsums that are still clearing.' },
          { group: 'Bubble', name: 'Snow White', desc: 'Pops the bubbles when the animation ends, then does the lower half again for any that moved.' },
          { group: 'Unique', name: 'Formal Beast', desc: 'Plays like Burst, then picks chains by colour so both halves of the gauge fill evenly.' },
          { group: 'Unique', name: 'Gaston', desc: 'Chains the Gaston tsums through his window, cancels with bubbles, and times the closing chain off his antlers.' },
          { group: 'Unique', name: 'KH2 Cloud', desc: 'Waits for the stronger second charge of his gauge unless the round is about to end.' },
          { group: 'Unique', name: 'Lorcana Aurora', desc: 'Plays as Burst + clear bubbles until she transforms, then links every bubble on the board in one long chain. It also turns Lorcana Card on.' },
          { group: 'Unique', name: 'Rapunzel+', desc: 'Draws one chain through tsums of any colour while the board is colour-blind. Skill Level sets how many it may take (9 to 24).' },
          { group: 'Unique', name: 'Sorcerer Mickey+', desc: 'While his hats are up, links the longest chain it can for each magic bubble. It then spreads the bubbles out so they clear more of the board.' },
          { group: 'Unique', name: 'Tiara Minnie+', desc: 'Finds the present shown in Minnie\'s thought bubble and taps its match.' },
          { name: 'No Skill', desc: 'Doesn\'t use the skill, so you can tap it yourself.' },
        ],
      },
      { name: 'Skill Level', def: '6', desc: 'Read by Cinderella, Cpt. Lightyear, Gaston, Rapunzel+ and Sorcerer Mickey+. Other skills ignore it. If Auto Set Skill Level is on, this is only used for Tsums that aren\'t in your Tsum List.' },
      { name: 'Auto Set Skill Level', def: 'On', desc: 'Uses your selected MyTsum\'s skill level from the Tsum List, and records that level in your round stats. If the list is missing or over a week old when you press Play, the settings page opens with a warning. You can run Export Tsum List or start anyway. If you change Tsums while the script is paused, the level updates when you resume.' },
      { name: 'Lorcana Card', def: 'Off', desc: 'Turn this on for Lorcana Tsums. It pops the ink-stone bubble after each skill and taps the transformation card when it appears. It works with any Skill Type.' },
      { name: 'Auto Tap Skill', def: 'On', desc: 'Uses the skill as soon as the gauge is full, even in the middle of a chain.' },
      { name: 'Wait for Settle (s)', def: '0.0', desc: 'Waits up to this long for the board to settle before using the skill (0.0 to 3.0 s). If the board has already settled, it doesn\'t wait.' },
      { name: 'No skill last fever seconds', def: '0 (off)', desc: 'Holds the skill when a fever ends within this many seconds (0 to 10), so it starts the next fever instead.' },
      { name: 'Skill Waiting time (sec)', def: '0', desc: 'The longest the board is left alone after an activation (0 to 15). Play resumes as soon as the tsums stop falling.' },
      { name: 'Delay Skill ReActivation (sec)', def: '0 (never hold)', desc: 'Holds a full gauge for this long after a skill fires (0 to 30). Set it to how long the skill lasts so it isn\'t used again while it\'s still running.' },
    ],
    tip: 'If a skill leaves bubbles behind, set Skill Waiting time long enough to cover its effect.',
    shots: [
      { id: 'shot-skills-gaston', alt: 'Gaston\'s antlers and a long chain', capture: 'Gaston window open, antlers in the chrome, a chain being drawn.' },
    ],
    video: {
      id: 'vid-skills',
      youtube: '6LaCN7cpbnw',
      kind: 'remotion',
      seconds: 30,
      brief: 'Three short cuts (Burst, Coronation Day Elsa, Gaston), each with a lower-third naming the skill type and a "gauge full" ring pulse at the moment the tap lands.',
      note: 'Three skills, three different choreographies.',
    },
  },
  {
    key: 'bubbles',
    title: 'Bubble strategy',
    category: 'Gameplay',
    card: 'Lets you choose when the script pops bubbles.',
    summary:
      'Popping a bubble as a chain clears takes out a bigger area. You can choose how the script uses its bubbles, and tell it to save them near the end of a fever.',
    hero: {
      id: 'shot-bubbles-hero',
      alt: 'A bubble popping as a chain clears',
      capture: 'The instant a bubble pops inside a clearing chain, big clear area visible.',
    },
    steps: [
      {
        title: 'Choose a strategy',
        body: 'On the Gameplay tab set Bubble Strategy. One Bubble Mid Chain is the default and keeps spare bubbles on the board for later chains.',
        shot: { id: 'shot-bubbles-strategy', alt: 'The Bubble Strategy dropdown', capture: 'Bubble Strategy dropdown open on the Gameplay tab, all five options visible.' },
      },
      {
        title: 'Hold bubbles for fevers',
        body: 'Hold bubbles last fever seconds saves your bubbles when a fever is about to end. Using them afterwards starts the next fever sooner.',
      },
      {
        title: 'Change it between rounds',
        body: 'The Quick Bar has a Bubble chip that switches strategy without opening settings.',
        shot: { id: 'shot-bubbles-quickbar', alt: 'The Bubble chip on the Quick Bar', capture: 'Quick Bar strip with the Bubble chip highlighted.' },
      },
    ],
    settings: [
      {
        name: 'Bubble Strategy',
        def: 'One Bubble Mid Chain',
        desc: 'What to do with the bubbles on the board. Popping a bubble as a chain clears takes out a bigger area, but waiting for a chain means bubbles stay on the board longer. If four or more pile up, the three Mid Chain options pop all but the best two. Skills that make bubbles clear them up no matter what you pick here.',
        options: [
          { name: 'One Bubble Mid Chain', desc: 'Pops one bubble with each chain and keeps the rest for later.' },
          { name: 'All Bubbles Mid Chain', desc: 'Pops every bubble it can see with each chain.' },
          { name: 'Save One Mid Chain', desc: 'Pops every bubble except the best one with each chain, so there\'s always one left.' },
          { name: 'Save One', desc: 'Pops bubbles as soon as it sees them, but saves the best one for the next long chain.' },
          { name: 'All Bubbles ASAP', desc: 'Pops every bubble as soon as it is seen, without waiting for a chain, and taps across the bottom of the board when a pile builds up.' },
        ],
      },
      { name: 'Hold bubbles last fever seconds', def: '0 (never hold)', desc: 'Saves bubbles when a fever has this many seconds or less left (0 to 10), so the next fever starts sooner.' },
    ],
    tip: 'Skills that turn Tsums into bubbles (Snow White, Cinderella and anything played as Burst + clear bubbles) clear their own bubbles no matter what this is set to.',
    shots: [],
  },
  {
    key: 'items',
    title: 'Bonus items',
    category: 'Gameplay',
    card: 'Turns on the items you want before each round.',
    summary: 'The script can turn on +Score, +Coin, +Exp, +Time, +Bubble, 5>4 and +Combo on the screen before each round.',
    steps: [
      {
        title: 'Open the Round tab',
        body: 'The bonus items are on the Round tab. Each one can be turned on or off.',
        shot: { id: 'shot-items-switches', alt: 'The bonus item switches on the Round tab', capture: 'Round tab scrolled to the seven bonus item switches.' },
      },
      {
        title: 'Switch on the ones you want',
        body: 'The script sets them on the pre-round screen before every round.',
      },
      {
        title: 'Change them from the Quick Bar',
        body: 'The Quick Bar has +Coin and 5>4 chips. A change applies from the next round.',
      },
    ],
    settings: [
      { name: '+Score', def: 'Off', desc: 'Buys the score bonus before each round.' },
      { name: '+Coin', def: 'Off', desc: 'Buys the bonus that earns more Coins from the round.' },
      { name: '+Exp', def: 'Off', desc: 'Buys the bonus that earns more experience from the round.' },
      { name: '+Time', def: 'Off', desc: 'Buys a few more seconds of play.' },
      { name: '+Bubble', def: 'Off', desc: 'Buys more bubbles on the board.' },
      { name: '5>4', def: 'Off', desc: 'Buys one Tsum colour fewer, so chains come easier.' },
      { name: '+Combo', def: 'Off', desc: 'Buys more time to keep a combo going.' },
    ],
    tip: 'Items are bought before a round starts, so if you change them during a round it applies to the next one.',
    shots: [],
  },
  {
    key: 'hearts',
    title: 'Heart sending',
    category: 'Social',
    card: 'Sends hearts to your friends on a timer.',
    summary: 'The script goes down your friend list and sends hearts until it reaches the end. It also keeps count of how many it has sent.',
    hero: {
      id: 'shot-hearts-hero',
      alt: 'The friend list with hearts being sent',
      capture: 'Friend list mid-sweep with several rows showing sent hearts. Blur or crop names.',
    },
    steps: [
      {
        title: 'Open the Hearts tab',
        body: 'Switch on Auto Send Hearts.',
        shot: { id: 'shot-hearts-tab', alt: 'The Hearts tab with Auto Send Hearts on', capture: 'Hearts tab, Auto Send Hearts on, Send to 0 score visible.' },
      },
      {
        title: 'Set how often and how long',
        body: 'Waiting time sets how often hearts are sent. Max run time limits how long it spends each time, which helps if you have more than 400 friends.',
      },
      {
        title: 'Let it run',
        body: 'Hearts are sent between rounds. They come before playing, so a very short waiting time can leave no time for rounds.',
      },
    ],
    settings: [
      { name: 'Auto Send Hearts', def: 'Off', desc: 'Regularly works down your friends list sending hearts.' },
      { name: 'Send to 0 score', def: 'Off', desc: 'Also sends to players with no score. This helps if your friends use auto-senders, but it wastes time on friends who have stopped playing.' },
      { name: 'Max run time (min)', def: '0 (no limit)', desc: 'Limits how long one pass down the list runs (0 to 80), so you don\'t miss coins from heart mail. If you set a limit, the next pass continues where this one stopped. At 0, every pass starts from the top.' },
      { name: 'Waiting time (min) before repeat', def: '26', desc: 'How long to wait before the next pass down the friends list (1 to 60).' },
    ],
    tip: 'You can turn heart sending on or off during a run with the Send chip on the Quick Bar.',
    shots: [],
  },
  {
    key: 'mailbox',
    title: 'Mailbox collection',
    category: 'Rewards',
    card: 'Collects hearts and rewards from your mailbox.',
    summary: 'The script can claim all your mail at once, or open each message so every sender gets a heart back. It skips the ad mail, and you can tell it to skip rubies too.',
    hero: {
      id: 'shot-mailbox-hero',
      alt: 'The mailbox with the Claim All button',
      capture: 'Mailbox list with heart mails and the Claim All button.',
    },
    steps: [
      {
        title: 'Choose a style',
        body: 'Receive All Hearts is fast. Receive Hearts One By One also returns a heart to each sender, even unknown ones.',
        shot: { id: 'shot-mailbox-settings', alt: 'The mailbox settings on the Hearts tab', capture: 'Mailbox settings groups on the Hearts tab.' },
      },
      {
        title: 'Decide about rubies',
        body: 'Skip ruby leaves ruby mail unopened. This is useful if your sending device is on a different platform, because rubies aren\'t shared between Android and iOS.',
      },
      {
        title: 'Set the interval',
        body: 'Waiting time before repeat sets how long the mailbox rests after it has been emptied.',
      },
    ],
    settings: [
      { name: 'Receive All Hearts', def: 'Off', desc: 'Uses Claim All. This is fast, but senders you don\'t know won\'t get a heart back.' },
      { name: 'Waiting time (min) before repeat', def: '40', desc: 'How long to wait before the next Claim All (5 to 60).' },
      { name: 'Receive Hearts One By One', def: 'Off', desc: 'Opens each message so every sender gets a heart back. It\'s slower than Claim All. The pinned ad mail is always skipped.' },
      { name: 'Skip Ruby', def: 'Off', desc: 'Leaves messages containing rubies in the mailbox. Useful when your main device is on iOS and your sender on Android, since rubies do not carry across.' },
      { name: 'Skip Medals', def: 'Off', desc: 'Leaves Mission Clear medals in the mailbox.' },
      { name: 'Claim All old mails', def: 'Off', desc: 'Collects coin-bearing heart mails one by one, then finishes with Claim All.' },
      { name: 'Max Times to Open Mailbox', def: '2', desc: 'Most consecutive openings before the next task starts (1 to 20). Ends early when the mailbox is empty.' },
      { name: 'Waiting time (min) before repeat', def: '25', desc: 'Minutes before the mailbox is opened again, once it is empty or the limit above is reached (1 to 60).' },
    ],
    tip: 'One By One is slower, but players you don\'t know are more likely to send you hearts again.',
    shots: [],
  },
  {
    key: 'boxes',
    title: 'Box buying',
    category: 'Rewards',
    card: 'Buys boxes for you on a schedule. It never spends rubies.',
    summary: 'The script goes to the store on a timer and buys the box you picked until it sells out or you run out of coins. It can also buy out a box you have open, or buy 5▸4 Tickets with Medals. You can set a limit on how much it buys.',
    hero: {
      id: 'shot-boxes-hero',
      alt: 'The Tsum Tsum store with a box selected',
      capture: 'Store screen with a Premium Box selected and the 10-Time Purchase button visible.',
    },
    steps: [
      {
        title: 'Pick the box',
        body: 'Set Box to buy to Premium Box+, Premium Box, Select Box, Pick-Up Capsule or Happiness Box. The script only buys the one you pick.',
        shot: { id: 'shot-boxes-settings', alt: 'Box buying settings on the Chores tab', capture: 'Box buying group on the Chores tab with all four rows.' },
      },
      {
        title: 'Choose how many at a time',
        body: 'You can buy one at a time, ten at a time, or ten at a time and then singles until the box sells out.',
      },
      {
        title: 'Set a schedule and a limit',
        body: 'Set how often to buy boxes, and use Purchases per sweep as a safety limit. Press Now to buy right away.',
      },
    ],
    settings: [
      { name: 'Buy boxes every hours', def: '0 (off)', desc: 'Hours between sweeps (0 to 24). A sweep buys until the box sells out or you run out of Coins. The Now button runs one whatever the schedule says. Rubies are never spent.' },
      {
        name: 'Box to buy',
        def: 'Premium Box',
        desc: 'The script won\'t buy any other box if this one isn\'t available.',
        options: [
          { name: 'Premium Box+', desc: 'The Premium Box+ in the store.' },
          { name: 'Premium Box', desc: 'The standard Premium Box.' },
          { name: 'Select Box', desc: 'Shares the limited-time slot with Pick-Up Capsule, so most of the time it is not on sale and the sweep buys nothing.' },
          { name: 'Pick-Up Capsule', desc: 'Shares the limited-time slot with Select Box, so it\'s often not on sale either.' },
          { name: 'Happiness Box', desc: 'Always bought one at a time, since it has no 10-Time button.' },
        ],
      },
      {
        name: 'Boxes per purchase',
        def: 'One at a time',
        desc: 'Which purchase button the sweep presses.',
        options: [
          { name: 'One at a time', desc: 'Never presses 10-Time.' },
          { name: 'Ten at a time', desc: 'Uses 10-Time Purchase where the box offers it, and ends the sweep when the store refuses ten because the box is almost sold out.' },
          { name: 'Ten, then one until sold out', desc: 'The same as above, but when ten are refused it buys one at a time until the box sells out.' },
        ],
      },
      { name: 'Purchases per sweep', def: '10', desc: 'Safety limit, 1 to 50. A 10-Time purchase counts as one.' },
      { name: 'Buy open capsule box until sold out (Now)', desc: 'Open the capsule in the store first. Now buys it one at a time until it sells out or the Coins run out, then stops the run. It never buys from any other box.' },
      { name: 'Buy open box 10 at a time until sold out (Now)', desc: 'Does the same for a box with a 10-Time purchase. Open the box in the store first. Now buys 10 at a time, then singles for the last few, until it sells out or you run out of Coins. It makes 50 purchases at most.' },
      { name: 'Buy 5▸4 Tickets (Now)', def: '50', desc: 'In the Item Store group. How many 5▸4 Ticket ×1 (600 Medals each) Now buys, 1 to 500. It finds the ticket in the Item Store for you and stops early if it sells out or you run out of Medals.' },
    ],
    tip: 'If the game offers to trade rubies for coins, the script cancels and stops buying.',
    shots: [],
    video: {
      id: 'vid-boxes',
      youtube: 'tLmZvj7onv4',
      kind: 'remotion',
      seconds: 20,
      brief: 'Capture of a sweep: store, box tab, 10-Time purchase, reveals clearing. Remotion coin counter dropping, and a "rubies untouched" badge at the end.',
      note: 'One buying sweep.',
    },
  },
  {
    key: 'levels',
    title: 'Level unlocking',
    category: 'Rewards',
    card: 'Raises the level cap on your Tsums for you.',
    summary: 'The script finds Tsums at their level cap and raises it. It can also do this for your MyTsum right after a round.',
    hero: {
      id: 'shot-levels-hero',
      alt: 'The level-up screen with Raise level cap on the MyTsum',
      capture: 'Post-round level-up panel with "Raise level cap!" on the first card.',
    },
    steps: [
      {
        title: 'Schedule a sweep',
        body: 'Unlock Level every N hours checks for capped Tsums, sorts them first and buys raises until it meets one that is not capped.',
        shot: { id: 'shot-levels-settings', alt: 'Unlock Level and Auto Unlock MyTsum Level rows', capture: 'Chores tab rows: Unlock Level every hours (with Now) and Auto Unlock MyTsum Level.' },
      },
      {
        title: 'Or just your MyTsum',
        body: 'Auto Unlock MyTsum Level buys one raise after a round, only when the game says the MyTsum is capped.',
      },
      {
        title: 'Run it on demand',
        body: 'Press the Now button, or the lock chip on the Quick Bar\'s second page, to raise levels when the current round ends.',
      },
    ],
    settings: [
      { name: 'Unlock Level every hours', def: '0 (off)', desc: 'Hours between checks (0 to 24). This costs coins. The Now button works at any time. Your sort order is put back afterwards.' },
      { name: 'Auto Unlock MyTsum Level', def: 'Off', desc: 'Raises the selected Tsum\'s cap after a round if it needs it. If you don\'t have enough coins, it tries again after half an hour.' },
    ],
    tip: 'Both options cost coins, so keep some aside if you also buy boxes.',
    shots: [],
    video: {
      id: 'vid-levels',
      kind: 'capture',
      seconds: 21,
      brief: 'Capture of a sweep sorted by Level Lock, raises bought one by one. Remotion "coins spent" ticker.',
      note: 'A level-cap sweep.',
    },
  },
  {
    key: 'tsumlist',
    title: 'Tsum List export',
    category: 'Data',
    card: 'Exports a list of every Tsum you own to a spreadsheet.',
    summary: 'The script goes through your collection and saves each Tsum\'s name, level and skill level to a CSV file. It also saves the month you got it and if it\'s a favourite.',
    steps: [
      {
        title: 'Open Chores',
        body: 'Find Export Tsum list on the Chores tab.',
        shot: { id: 'shot-tsumlist-row', alt: 'The Export Tsum list row with its Now button', capture: 'Chores tab: Export Tsum list row with the Now button.' },
      },
      {
        title: 'Press Now',
        body: 'The script sorts your collection by Date acquired and goes through every Tsum you own. It takes a few seconds per Tsum.',
      },
      {
        title: 'Open the file',
        body: 'Look for stats/tsum_list_<stamp>.csv in the script\'s storage folder on the device. The starter tool can copy it to your computer.',
      },
    ],
    settings: [
      { name: 'Export Tsum list (Now)', desc: 'Exports every owned Tsum: position, id, name, level and cap, skill level, month acquired, favourite, game build and device name.' },
    ],
    tip: 'If you press Now during a run, the export waits for the current round to end. The run continues afterwards. Auto Set Skill Level reads your skill levels from the latest export, so run it again after levelling up.',
    see: {to: '/stats-site', label: 'Tsum Tsum Stats', text: 'turns the export into a catalog and shows what it would cost to max the rest of your Tsums.'},
    shots: [],
  },
  {
    key: 'stats',
    title: 'Round stats',
    category: 'Data',
    card: 'Records the score, coins, medals and settings for every round.',
    summary: 'The script reads the score screen after each round and saves it to a CSV file. There\'s one file per day. You can also share your rounds with the global Tsum Tsum Stats site.',
    steps: [
      {
        title: 'Switch on Record round stats',
        body: 'It is on the General tab. Only rounds the script plays itself are recorded.',
        shot: { id: 'shot-stats-setting', alt: 'Record round stats on the General tab', capture: 'General tab with Record round stats and Share round stats rows.' },
      },
      {
        title: 'Find the files',
        body: 'stats/stats_<date>.csv in the script\'s storage folder. If the script couldn\'t read a number, it leaves it empty.',
      },
      {
        title: 'Optionally share',
        body: 'Share round stats adds your rounds to the global Tsum Tsum Stats site. It\'s for players who don\'t use the starter, and it\'s off by default.',
      },
    ],
    settings: [
      { name: 'Record round stats', def: 'On', desc: 'Appends a row per round: id, UTC time, skill, seconds, score, coins, medals and the gameplay settings used. When the selected Tsum is not recognised, its pre-round screen is saved so those rounds can be filled in later. Each day\'s screenshots are zipped into one file (GAP 4.15 or later).' },
      { name: 'Share round stats', def: 'Off', desc: 'Sends new rows to the global Tsum Tsum Stats site every 15 minutes. Needs Record round stats, and Use environment variables and Allow network requests turned on in GAP (Library > this script > settings). Not needed if the starter already uploads your stats.' },
    ],
    tip: 'Each round has a unique id, so you can combine files from different devices without counting any twice.',
    see: {to: '/stats-site', label: 'Tsum Tsum Stats', text: 'makes charts and tables from these files on your own computer.'},
    shots: [
      { id: 'shot-stats-quickbar-readout', alt: 'The Quick Bar readout showing average coins', capture: 'Quick Bar right-hand readout with Base, Final and Medals rows filled.' },
    ],
  },
  {
    key: 'quickbar',
    title: 'Quick Bar',
    category: 'Control',
    card: 'Lets you change settings from the bottom of the screen without leaving the game.',
    summary: 'The Quick Bar sits below the game\'s buttons, so you can leave it open. Use it to change your skill, chain length, items, bubbles and preset. It also shows your average coins per round.',
    hero: {
      id: 'shot-quickbar-hero',
      alt: 'The Quick Bar along the bottom of the screen',
      capture: 'Quick Bar page one over a paused round, every chip visible, readout filled.',
    },
    steps: [
      {
        title: 'Open it',
        body: 'Tap the sliders button on the floating bar.',
        shot: { id: 'shot-quickbar-open', alt: 'The floating bar with the sliders button', capture: 'Floating bar over the game, sliders button highlighted.' },
      },
      {
        title: 'Pause to edit',
        body: 'You can only change settings while the script is paused, because otherwise the bar could block the script\'s own taps. Pausing the script also pauses the game. Time out, Last round, Copy code, Screenshot and Which tsum? work while it\'s playing too.',
      },
      {
        title: 'Read the bars',
        body: 'During a round, a teal bar means the change applies to this round. Amber means it applies to the next one.',
        shot: { id: 'shot-quickbar-bars', alt: 'Quick Bar chips with teal and amber bars', capture: 'Quick Bar during a round with teal and amber bars visible, "Applies at the next round" banner up.' },
      },
      {
        title: 'Use page two',
        body: 'Tap the page dots for page two. It has hearts, Unlock Level, Copy code, Screenshot, Games and Then, Time out and Last round. The play-on-repeat button under the dots turns Auto Play on or off.',
        shot: { id: 'shot-quickbar-page2', alt: 'Quick Bar page two', capture: 'Quick Bar page two, readout showing times.' },
      },
    ],
    settings: [
      { name: 'Skill, Lv, Scan, Chain', desc: 'Skill type, skill level, chains per board scan and maximum chain.' },
      { name: '+Coin, 5>4, Bubble', desc: 'Two bonus items and the bubble strategy.' },
      { name: 'Preset', desc: 'Loads a saved configuration.' },
      { name: 'Auto Play (⟳▶)', desc: 'Under the page dots. It\'s solid when it\'s on. If you turn it off, the current round finishes and no more are played.' },
      { name: '♥ Send, ♥ 1-by-1', desc: 'Page two. Turn Auto Send Hearts and Receive Hearts One By One on or off.' },
      { name: 'Lvl (padlock)', desc: 'Page two. Raises level caps once the current round is over, like the Now button beside Unlock Level.' },
      { name: 'Copy code', desc: 'Page two. Copies your settings code to the clipboard. Works while the script is running.' },
      { name: 'Screenshot (camera)', desc: 'Page two. Saves a screenshot of the game without GAP\'s bar. You can use it at any time. It needs GAP 4.17.' },
      { name: 'Time out', desc: 'Page two. Stops playing the current round and lets the clock run out. The round is still recorded, but the extra time isn\'t counted in your coins per second.' },
      { name: 'Last round', desc: 'Page two. Stops the script when the current round is over. Tap it again to cancel.' },
      { name: 'Games, Then', desc: 'Stop after games and what happens afterwards.' },
      { name: 'Readout', desc: 'Shows your average base coins, final coins and medals per round. Page two shows round and run times. Tap it to copy the numbers.' },
      { name: 'Which tsum?', desc: 'Appears when the script doesn\'t recognise the selected Tsum. Pick the right one from the list, or None of these. Rounds are recorded under that name for the rest of the run.' },
      { name: 'Notices', desc: 'A short notice appears above the Quick Bar when the script or an add-on changes something by itself, such as the skill. Tap it to close it.' },
      {
        name: 'Appearance (Aa)',
        def: 'Accessible, Device, Small',
        desc: 'The Aa button at the top of the settings page. The style and theme apply to the settings page and the Quick Bar. The size only applies to the settings page.',
        options: [
          { group: 'Style', name: 'Accessible', desc: 'The default. It has larger text and buttons, high contrast and a light Quick Bar.' },
          { group: 'Style', name: 'Felt', desc: 'Looks like this website. It has cream and midnight themes.' },
          { group: 'Theme', name: 'Dark, Light or Device', desc: 'Device follows your phone or emulator\'s own setting.' },
          { group: 'Size', name: 'Extra small to Large', desc: 'Accessible style only.' },
        ],
      },
      { name: 'Language', desc: 'The language of the settings page and the Quick Bar. On the General tab.' },
    ],
    tip: 'Tap the readout to copy base and final coins, medals, per-second rates and round durations to the clipboard.',
    shots: [],
  },
  {
    key: 'presets',
    title: 'Presets and sharing',
    category: 'Control',
    card: 'Save your settings under a name so you can switch to them later or share them.',
    summary: 'A preset saves the settings for how a round is played. You can share it with other players as a short code or a QR code.',
    hero: {
      id: 'shot-presets-hero',
      alt: 'The preset dropdown and the share code with its QR',
      capture: 'Settings top bar with the preset dropdown open, the Share settings card with code and QR below.',
    },
    steps: [
      {
        title: 'Save a preset',
        body: 'Change your settings, then tap the save button beside the dropdown. Type a name and choose Save as new. You can also update, rename or delete presets from here. Workflows keep working if you rename a preset they use.',
        shot: { id: 'shot-presets-save', alt: 'The save preset panel', capture: 'Save panel open with a name typed, Save as new / Update / Delete visible.' },
      },
      {
        title: 'Switch presets',
        body: 'Pick one from the dropdown, or from the Quick Bar between two rounds.',
      },
      {
        title: 'Share a code',
        body: 'The Code button at the top of the settings page, or Share settings → Copy, copies a code to the clipboard. Share settings also shows a QR code that another player can scan.',
        shot: { id: 'shot-presets-share', alt: 'The share code and QR', capture: 'Share settings card with a code and QR.' },
      },
    ],
    settings: [
      { name: 'Preset dropdown', desc: 'Shows which preset your settings match. Pick No preset to bring back your own settings from before you loaded one.' },
      { name: 'Code button', desc: 'At the top of the settings page, beside the preset dropdown. Copies your settings code in one tap.' },
      { name: 'Copy with settings list', def: 'On', desc: 'Adds the skill type and every setting changed from its default under the code, so whoever gets it can read what it does.' },
      { name: 'Share settings', desc: 'Copy, Paste and a QR. A code only has settings in it and nothing about your account.' },
      { name: 'Export presets', desc: 'One settings code per preset, with Copy to the clipboard or Save file to presets.txt beside the round stats. Paste the export back into the code box to save every preset in it. If you paste a single line, it\'s applied as well.' },
      {
        name: 'What a code or preset carries',
        desc: 'Codes and presets have the same settings in them, from the Skills, Round and Gameplay tabs. When you load one, it changes every setting below. Any setting that isn\'t in it goes back to its default.',
        options: [
          { group: 'Skills tab', name: 'Skill Type', desc: 'A skill your version does not list is skipped.' },
          { group: 'Skills tab', name: 'Skill Level', desc: '' },
          { group: 'Skills tab', name: 'Auto Set Skill Level', desc: '' },
          { group: 'Skills tab', name: 'Lorcana Card', desc: '' },
          { group: 'Skills tab', name: 'Auto Tap Skill', desc: '' },
          { group: 'Skills tab', name: 'Wait for Settle (s)', desc: '' },
          { group: 'Skills tab', name: 'No skill last fever seconds', desc: '' },
          { group: 'Skills tab', name: 'Skill Waiting time (sec)', desc: '' },
          { group: 'Skills tab', name: 'Delay Skill ReActivation (sec)', desc: '' },
          { group: 'Round tab', name: 'Chains per board scan', desc: '' },
          { group: 'Round tab', name: 'Maximum Chain Number', desc: '' },
          { group: 'Round tab', name: 'Items', desc: '+Score, +Coin, +Exp, +Time, +Bubble, 5>4 and +Combo, each on or off.' },
          { group: 'Gameplay tab', name: 'Link reach (% of a tsum)', desc: '' },
          { group: 'Gameplay tab', name: 'Link MyTsum first', desc: '' },
          { group: 'Gameplay tab', name: 'Bubble Strategy', desc: '' },
          { group: 'Gameplay tab', name: 'Hold bubbles last fever seconds', desc: '' },
          { group: 'Gameplay tab', name: 'Use Fan?', desc: '' },
        ],
      },
      {
        name: 'What they leave alone',
        desc: 'Loading a code or preset doesn\'t change these settings.',
        options: [
          { name: 'Auto Play Game', desc: 'It\'s on the Round tab, but it isn\'t saved in codes or presets.' },
          { name: 'General tab', desc: 'Language, the device settings, Auto Launch Tsum App, Game Region, Delay between rounds, Max round duration and its action, Stop after games and its action, Record round stats and Share round stats.' },
          { name: 'Hearts and Chores tabs', desc: 'Receiving and sending hearts, the mailbox, level caps, box buying and the Tsum List.' },
          { name: 'Debug tab', desc: 'Logging and diagnostics.' },
        ],
      },
    ],
    tip: 'If a code leaves out a round setting, that setting goes back to its default when you load the code. Your other settings don\'t change.',
    see: {to: '/companion', label: 'GAP Companion', text: 'syncs your presets between your phone and your devices, and lets you assign them to Tsums.'},
    shots: [],
  },
  {
    key: 'runcontrol',
    title: 'Schedules and limits',
    category: 'Control',
    card: 'Controls how many rounds are played and how long the script waits between them.',
    summary: 'These settings control how a run starts and ends. You can open the game automatically, add a delay between rounds, set a time limit for rounds and stop after a certain number of games.',
    hero: {
      id: 'shot-runcontrol-hero',
      alt: 'The General tab with the Run order card',
      capture: 'General tab with the Run order card showing the jobs a run will do, in order.',
    },
    steps: [
      {
        title: 'Look at the Run order card',
        body: 'It lists everything the script will do with your current settings, in order. Check it before you press Play.',
        shot: { id: 'shot-runcontrol-order', alt: 'The Run order card close up', capture: 'Run order card close up with 5-6 jobs listed.' },
      },
      {
        title: 'Set your limits',
        body: 'You can set Delay between rounds, Max round duration and Stop after games. For Stop after games, you also choose what happens next.',
      },
      {
        title: 'Stop after this one',
        body: 'The Quick Bar\'s Last round button stops the script after the current round. Time out only gives up on the round being played.',
      },
    ],
    settings: [
      { name: 'Tsum app restart frequency (min)', def: '0 (off)', desc: 'Restarts the game this often on long runs (0 to 7200). Needs Auto Launch Tsum App.' },
      { name: 'Auto Launch Tsum App', def: 'On', desc: 'Starts the game when the script starts, and opens it again if it crashes or gets stuck during a run. Tall screens and camera cutouts are handled for you.' },
      {
        name: 'Game Region',
        def: 'Automatic',
        desc: 'Which Tsum Tsum the script opens and plays when both the International and the Japanese game are installed. Takes effect on the next start.',
        options: [
          { name: 'Automatic', desc: 'The one already open, otherwise the one installed.' },
          { name: 'International', desc: 'Always the International game.' },
          { name: 'Japan', desc: 'Always the Japanese game.' },
        ],
      },
      { name: 'Delay between rounds (min)', def: '0', desc: 'How long to wait after a round (0 to 120). Chores still run on their own timers. The Now button ends the wait.' },
      { name: 'Max round duration (min)', def: '0 (no limit)', desc: 'Gives up on a round that never ends (0 to 1440).' },
      {
        name: 'When a round runs long',
        def: 'Stop playing, let the clock run out',
        desc: 'What happens when Max round duration is reached. The script stops playing but doesn\'t pause the game.',
        options: [
          { name: 'Stop playing, let the clock run out', desc: 'Waits for the round to time out, then carries on as normal with the score screen, stats and the next round.' },
          { name: 'Stop the script', desc: 'Stops at once, like the Stop button. The round times out unwatched and is not recorded.' },
        ],
      },
      { name: 'Stop after games', def: '0 (never)', desc: 'Rounds to play before the action below (0 to 999). The last round is always played out.' },
      {
        name: 'When the games are played',
        def: 'Turn off Auto Play',
        desc: 'What happens once Stop after games is reached.',
        options: [
          { name: 'Turn off Auto Play', desc: 'Doesn\'t start any more rounds. Mailbox, hearts and other chores keep running.' },
          { name: 'Pause the script', desc: 'Pauses like the overlay\'s Pause button. Resume plays that many rounds again.' },
          { name: 'Stop the script', desc: 'Stops like the Stop button.' },
        ],
      },
    ],
    tip: 'If you change Stop after games during a run, the count starts over.',
    shots: [],
  },
  {
    key: 'reports',
    title: 'Problem reports',
    category: 'Support',
    card: 'Saves the information we need to fix a problem you run into.',
    summary: 'If something goes wrong, you can save a report with the current screen, a list of recent screens and the latest log entries. Pictures of the recent screens are only included if Debug game is on.',
    steps: [
      {
        title: 'Long-press Log',
        body: 'Long-press the Log chip on the floating bar, or use Report a problem on the Debug tab, and add a note.',
        shot: { id: 'shot-reports-debug', alt: 'The Debug tab Report row', capture: 'Debug tab with the Report row and note field.' },
      },
      {
        title: 'Share it',
        body: 'In the app, open Run History and choose Share report or Save to device.',
      },
      {
        title: 'Post in Discord',
        body: 'Share the report in the support channel and say what you expected to happen.',
      },
    ],
    settings: [
      { name: 'Copy debug info', desc: 'Copies your device details and every setting, to paste when asking for help.' },
      { name: 'Report a problem', desc: 'Writes the report folder, including debug records the normal log never gets.' },
      { name: 'Detect MyTsum', desc: 'Checks which Tsum the script reads off the pre-round screen. Open that screen, stop the script, then press Detect.' },
      { name: 'Direct from phone', desc: 'Closes the settings page and pauses the script so you can tap and drag on the device from GAP Companion. Needs the add-on that gets the script unstuck.' },
      { name: 'Debug logs', def: 'Off', desc: 'Adds more detail to the log file. Reports include these lines even when this is off.' },
      { name: 'Debug game', def: 'Off', desc: 'Saves working screenshots while playing, and a picture of every screen visited, which a report then includes. For development.' },
      { name: 'Walkthrough recorder', def: 'Off', desc: 'Records what you do instead of playing. You play by hand, and each screen and tap is saved to walkthrough/. Turn it off when you want the script to play again.' },
      { name: 'Collect unknown screens', def: 'Off', desc: 'Saves screens the script cannot recognise to corpus/, so they can be sent in for a fix.' },
      { name: 'Page history depth', def: '20', desc: 'How many recent screens are remembered for a report (0 to 100). 0 turns the history off.' },
    ],
    tip: 'If the script can\'t take a screenshot, send the report anyway. It says so, and that helps us.',
    shots: [],
  },
];

const tones = ['marigold', 'jade', 'rose', 'periwinkle'];
features.forEach((f, i) => {
  f.tone = tones[i % tones.length];
});

module.exports = {features};
