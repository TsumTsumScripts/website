import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import FeltPage from '@site/src/components/felt/FeltPage';
import PageHead from '@site/src/components/felt/PageHead';
import Patch, {Kicker, type Tone} from '@site/src/components/felt/Patch';
import DiscordMark from '@site/src/components/felt/DiscordMark';

// What's new in 6.0: the big picture of the 6.0 alphas and betas, gathered from the Summary
// lines of the script's CHANGELOG.md, plus what GAP Companion can do so far. The Changelog page
// (/changelog) has the version-by-version list.

/** Review ids (1, 1.1, 1.2 ...) beside each section and item. Turn off before publishing. */
const SHOW_IDS = true;

type Item = {text: React.ReactNode; tag?: 'Beta' | 'Alpha' | 'Add-on' | 'Companion'};
type Group = {title: string; tone: Tone; intro?: React.ReactNode; items: Item[]};

const script: Group[] = [
  {
    title: 'Faster play',
    tone: 'marigold',
    intro: <>Most of 6.0's speed comes from waiting less. You'll see it most on long runs.</>,
    items: [
      {text: <>Taps are shorter and large Tsums are found sooner, so each round packs in more chains.</>},
      {text: <>Less waiting between chains, between rounds, and while sending hearts and opening mail.</>},
      {text: <>Long runs used to earn a little less each hour until the script was restarted. They now keep their pace.</>},
      {text: <>Sending hearts through the ranking is about 15% faster, and the Japanese game no longer pauses for about 5 seconds after every heart.</>},
      {text: <>A ready skill goes off right away, even while effects cover the Pause and Fan buttons.</>},
    ],
  },
  {
    title: 'Skills',
    tone: 'rose',
    items: [
      {text: <><b>Auto Set Skill Level</b> reads the skill level from your Tsum List for whichever Tsum is selected. If the list is missing or more than a week old, you're told before the run starts. Change Tsums during a pause and it follows.</>},
      {text: <><b>Coronation Day Elsa</b> now plays as Burst and earns about 2.6 times the coins she used to.</>},
      {text: <><b>Sorcerer Mickey+</b>: while his hats are up, each magic bubble comes from the longest chain and gets dragged apart, biggest first, to cover as much of the board as it can. Drop spots are set for each skill level.</>, tag: 'Beta'},
      {text: <><b>Alice &amp; Cheshire</b> plays as Pair Tsum and taps the Cheshire faces the moment they show up.</>, tag: 'Beta'},
      {text: <><b>KH2 Cloud</b> holds out for the stronger second charge of his gauge, and uses the first one if the round is about to end.</>},
      {text: <><b>Magic Wand Change</b> Tsums play as Burst. The locket is tapped as soon as it appears, and the heart bubble is popped right away.</>},
      {text: <><b>Colorful Mickey (Set)</b> has its own skill.</>, tag: 'Beta'},
      {text: <><b>Rapunzel+</b> draws faster and no longer runs her chain into dead ends or tsums that are still clearing. She starts from a lantern when there is one, and a stall no longer cuts her chain short.</>},
      {text: <><b>Cinderella</b> clears far more. Her strokes are drawn slowly enough for the game to keep up, and they steer around tsums still clearing from the last one.</>},
      {text: <><b>Villains Set</b> fires as soon as the gauge fills, and <b>Tiara Minnie+</b> no longer stands still for several seconds on a false trigger.</>},
      {text: <>Dapper Hat Mickey and Chernabog play through their skills instead of ending the round early.</>},
    ],
  },
  {
    title: 'Quick Bar',
    tone: 'periwinkle',
    items: [
      {text: <><b>Time out</b> stops playing the current round and lets the clock run down. The round's time stops counting when you tap it, so your coins per second stay fair.</>},
      {text: <><b>Last round</b> and <b>Copy code</b> work while the script is running, not only when it's paused.</>},
      {text: <><b>Screenshot</b> saves a clean picture of the game with GAP's bar out of the way, whether the script is running, paused or stopped. Needs GAP 4.17.</>},
      {text: <>When the script or an add-on changes something on its own, a short notice above the Quick Bar tells you what it did. Tap it to make it go away.</>},
      {text: <><b>Which tsum?</b> appears when the selected Tsum isn't recognised. Pick it from the closest matches and its rounds are recorded under the right name.</>},
    ],
  },
  {
    title: 'Settings and presets',
    tone: 'jade',
    items: [
      {text: <><b>Game Region</b> picks which game to launch, International or Japanese, when both are installed.</>},
      {text: <><b>Maximum Chain Number</b> can be set to 0 for no limit, and the script links the longest chain it can find.</>},
      {text: <><b>Max round duration</b> now goes up to 1440 minutes (24 hours).</>},
      {text: <><b>Coin target</b> plays each round to an exact number of coins, for bingo missions. These rounds stay out of your round stats.</>, tag: 'Alpha'},
      {text: <>Presets can be renamed from the Save panel, and workflows that use them keep working.</>},
      {text: <><b>No preset</b> at the top of the preset list brings back your own settings.</>},
      {text: <>Applying a preset sets every setting in it, using the defaults for anything it leaves out, so nothing from before gets mixed in.</>},
      {text: <>Picking a skill sets <b>Record round stats</b> for you: off for an Alpha skill, on for the rest.</>},
    ],
  },
  {
    title: 'Chores and boxes',
    tone: 'grape',
    items: [
      {text: <><b>Buy open capsule</b>: open a capsule in the store yourself, press Now, and it's bought one at a time until it sells out.</>},
      {text: <><b>Buy open box</b>: the same for boxes with a 10-Time purchase. They're bought 10 at a time, then one at a time for the last few.</>},
      {text: <><b>Buy 5▸4 Tickets</b> buys as many as you ask for from the Item Store with Medals, wherever the ticket sits in the list.</>, tag: 'Beta'},
      {text: <>Box Buying finds the Select Box on the Japanese game, where it can be the third of three boxes.</>},
      {text: <>Buy Open Capsule and Export Tsum List are out of beta.</>},
      {text: <>Sending hearts no longer stops partway down the friend list, including at a run of look-alike friends or low scores, and waits out a slow connection instead of skipping the rest.</>},
      {text: <>Receiving mail one by one no longer gets stuck on a new-tsum card, or crashes the game after a long run of gifts.</>},
    ],
  },
  {
    title: 'Round stats',
    tone: 'marigold',
    items: [
      {text: <><b>Share round stats</b> sends your rounds to the global Tsum Tsum Stats site on its own. The starter doesn't need to be running.</>},
      {text: <>Base coins are recorded for the Change and Magic Wand Tsums, Hero Style Stitch, Daisy and Minnie, and more reliably on emulators.</>},
      {text: <>When a Tsum isn't recognised, its pre-round screen is saved once so those rounds can be filled in later.</>},
      {text: <>Stats screenshots are zipped into one file a day. Needs GAP 4.15.</>},
      {text: <>JP-only Tsums have English names, shown on the international game until it names them itself.</>},
    ],
  },
  {
    title: 'Keeps itself going',
    tone: 'rose',
    intro: <>A lot of 6.0 went into runs that carry on through the night without you.</>,
    items: [
      {text: <>If the game crashes mid-round, Auto launch reopens it, and tries again if it crashes a second time while relaunching.</>},
      {text: <>A game that sits on its startup screen, or on a screen nobody answered, gets restarted instead of waiting for hours.</>},
      {text: <>Startup taps straight through the opening video and TAP TO START, whatever the month's title art looks like.</>},
      {text: <>If another app interrupts a round, the script presses Continue on the pause menu and picks up where it was.</>},
      {text: <>When the game shows an error and drops back to its title screen, the script closes the error and carries on.</>},
      {text: <>Tall phones with a letterboxed game, and screens with a camera cutout, are recognised by themselves. The Special Screen Ratio setting is gone.</>},
      {text: <>Pressing Play twice no longer starts two copies of the script fighting over the board.</>},
    ],
  },
  {
    title: 'Changed or removed',
    tone: 'surface',
    items: [
      {text: <>6.0 needs General Automation Platform 4.0 or newer.</>},
      {text: <>The Marie, Miss Bunny, Rabbit, Moana and Horn Hat Mickey skills are gone. Burst+Bubbles plays them the same way, and saved settings that picked one switch to it.</>},
    ],
  },
];

const starter: Group[] = [
  {
    title: 'A page instead of a menu',
    tone: 'periwinkle',
    items: [
      {text: <>The starter opens a page in your browser. Pick your device and press Start service; the old terminal menu is gone.</>},
      {text: <>No GAP yet? The page downloads the latest release, installs it, and adds the Tsum Tsum library to GAP for you.</>},
      {text: <>A Stop button on the page closes the tool, so you no longer need Ctrl+C or to close the window.</>},
    ],
  },
  {
    title: 'Looks after itself',
    tone: 'jade',
    items: [
      {text: <>The starter updates itself while it runs, and keeps Tsum Tsum Stats up to date too. You never need to download it again.</>},
      {text: <>On Windows it can open by itself when you sign in. Turn on <b>Start with Windows</b> on its page.</>},
      {text: <>On Windows each run is logged to <code>starter-log.txt</code>, and the window stays open on an error so you can see what went wrong.</>},
    ],
  },
  {
    title: 'More devices',
    tone: 'marigold',
    items: [
      {text: <>Emulators on another computer on your network can show up in the device list too. It takes a little setup, which the starter's README walks through.</>},
      {text: <>Left running, it restarts MuMu Player 12 for you when GAP Companion asks, and with watch mode on, other emulators as well. See <Link to="/guides/companion/restarts">Restart a device</Link>.</>},
    ],
  },
];

const companion: Group[] = [
  {
    title: 'Every device in one place',
    tone: 'jade',
    items: [
      {text: <>One list of all your phones, tablets and emulators, each saying what it's doing right now, on the Android app and the web dashboard.</>},
      {text: <>Pause, resume or stop any device, or all of them at once. <b>Stop after round</b> and <b>Time out</b> are in the run bar too.</>},
      {text: <>Each device's speed is tracked, with a warning when it has slowed down since its last restart.</>},
      {text: <>Restart a device from your phone, or let <b>Restart when slow</b> do it for you, with a cooldown and a daily limit.</>},
      {text: <>Update GAP, and install or update scripts from a device's Library, without going over to it.</>},
      {text: <>Chore <b>Now</b> buttons work while the script is stopped: it starts, does the chore, and stops again.</>},
    ],
  },
  {
    title: 'Stats as rounds finish',
    tone: 'periwinkle',
    items: [
      {text: <>Totals, this run, a coins-per-round chart and your last 10 rounds, updated the moment a round ends.</>},
      {text: <>This run shows coins and medals per second, and Recent rounds shows each round's medals.</>},
    ],
  },
  {
    title: 'Settings and presets',
    tone: 'rose',
    items: [
      {text: <>Every script setting, in the same groups, changed from your phone or browser.</>},
      {text: <>Presets sync both ways. Save, rename or delete one on any device or on your phone and every device gets it.</>},
      {text: <>Assign presets to Tsums, with one default for each, for add-ons that use them.</>},
      {text: <>Export and import presets as a file or a link, and turn them into share codes for the settings page.</>},
      {text: <>Tsum pickers show each Tsum's level and skill level, and on the Japanese game its English name as well. You can search by either.</>},
    ],
  },
  {
    title: 'Workflows',
    tone: 'grape',
    items: [
      {text: <>Chain rounds, hearts, Tsum changes, skills and restarts into a routine each device runs on its own, even with your phone off.</>},
      {text: <><b>Restart device</b> and <b>Restart if slow</b> steps, so a long workflow can freshen up a device and carry on at the next step.</>},
      {text: <>Duplicate a workflow, or export one and import it somewhere else along with its presets.</>},
    ],
  },
  {
    title: 'Alerts and taking over',
    tone: 'marigold',
    items: [
      {text: <>Your phone hears about it when a run stops after its round (with that round's score and coins), when a chore finishes, and when a device goes idle or offline.</>},
      {text: <>When the script meets a screen it doesn't know, it can wait for you. A screenshot comes to your phone, you tap or drag to show what to do, and it carries on.</>, tag: 'Add-on'},
      {text: <><b>Take over</b> pauses the script wherever it is, even mid-round or while stopped, so you can drive the game from your phone until you press Continue.</>},
    ],
  },
  {
    title: 'Add-ons',
    tone: 'jade',
    intro: <>Add-ons come with Companion and reach your devices by themselves.</>,
    items: [
      {text: <><Link to="/companion/tsum-select">Tsum Select</Link> changes My Tsum from your phone and puts on the right skill when the Tsum changes.</>, tag: 'Add-on'},
      {text: <>Your medals, coins, rubies and hearts are checked after every round and shown on the Stats tab.</>, tag: 'Add-on'},
      {text: <>Monthly event screens are handled for you: a mission is picked and Play pressed. If a mission needs a different My Tsum, your phone asks you.</>, tag: 'Add-on'},
    ],
  },
  {
    title: 'Account',
    tone: 'surface',
    items: [
      {text: <>Sign in with Google, Apple, Discord or your email.</>},
      {text: <>Link your Discord to get the subscriber role and its channels.</>},
      {text: <>Android app and web dashboard, with notifications in the browser too. The iPhone app is on the way.</>},
    ],
  },
];

const stats: Group[] = [
  {
    title: 'The Tsum page',
    tone: 'periwinkle',
    intro: <>Tsums now come first in the menu, and each one has a page of its own.</>,
    items: [
      {text: <>Every Tsum broken down by setting, script version and device.</>},
      {text: <><b>Best settings</b> ranks the combinations of settings that did best for a Tsum at one skill level, once it has 50 rounds to go on.</>},
      {text: <>The Tsum list shows your best coin and medal earners, and how often you played each Tsum month by month.</>},
      {text: <>Coin-bonus jackpots are left out of final coins, so one lucky round doesn't skew a Tsum.</>},
      {text: <>The Catalog stars your favourite Tsums, shows the day each one came out, and keeps a list of new Tsums.</>},
    ],
  },
  {
    title: 'New numbers',
    tone: 'marigold',
    items: [
      {text: <><b>Medals an hour</b>, counting the time between rounds as well. The medal charts and Head to head use it.</>},
      {text: <><b>Coin bonus</b>: how often each +Coin multiplier came up next to its stated odds, over time and by Tsum.</>},
      {text: <>Skill types, chains per scan, max chain length and bubble strategy, with a By chain settings view.</>},
      {text: <><b>Less item costs</b> takes what you spent on boost items off a round's coins.</>},
      {text: <>Rounds recorded at the wrong skill level are counted at the right one, using your Tsum Lists. <b>Show as recorded</b> turns that off.</>},
    ],
  },
  {
    title: 'Easier to use',
    tone: 'rose',
    items: [
      {text: <>Copy any panel, or the whole overview, to the clipboard as a picture ready to paste into Discord. <b>Copy all</b> on a Tsum page puts every panel in one image.</>},
      {text: <>Works on a phone: filters you can reach, and nothing running off the edge of the screen.</>},
      {text: <>An EN/JP switch for Tsum names, with English names for the JP-only Tsums.</>},
      {text: <>Pick any number of days for the time range, not only 7 or 30.</>},
      {text: <>New felt themes, with Winter Village as the default. Maxed Tsums get a gold patch.</>},
      {text: <>Install is one step, and adb is downloaded for you if your computer doesn't have it. After that the site updates itself, waiting until no round would be cut short.</>},
    ],
  },
  {
    title: 'Global stats and presets',
    tone: 'jade',
    items: [
      {text: <>The global site at <a href="https://tsumstats.page">tsumstats.page</a> combines everyone's shared rounds and refreshes every hour. Only players who press Contribute are included, and device names are never sent.</>},
      {text: <>It opens on the Tsums overview, with the Tsum page, new Tsums and each Tsum's player count. Tsums with fewer than 3 players are marked.</>},
      {text: <>A preset gallery: browse and search the presets players have shared, by Tsum or skill, and copy a share code or open it in GAP Companion.</>},
      {text: <>The Presets page on your own site turns share codes into GAP Companion links and back, and shares a preset to the gallery.</>},
      {text: <>Link your computer to GAP Companion and your stats come with you, to open on your phone.</>, tag: 'Companion'},
    ],
  },
];

const gap: Group[] = [
  {
    title: 'The Library',
    tone: 'grape',
    items: [
      {text: <>A new Library: one card per game, a row for each of Production, Beta and Alpha, and a count of waiting updates on the bottom bar.</>},
      {text: <>The menu button shows which script build is running. Beta and Alpha builds show their tag, such as b34, in colour.</>},
      {text: <>After an update, GAP offers to restart its service if it's still running the older build. An open script page reloads by itself.</>},
      {text: <>The update banner's Update button works again.</>},
    ],
  },
  {
    title: 'Faster and steadier',
    tone: 'marigold',
    items: [
      {text: <>Screen capture is faster and uses less memory, and commands are picked up almost at once instead of every 50 ms.</>},
      {text: <>When Android kills GAP in the background, GAP resumes the run it was in.</>},
      {text: <>A slow storage folder no longer freezes the script or the bar, and stopping and restarting are more reliable.</>},
      {text: <>A game that crashes while restarting is opened again instead of the run ending. The log says why the game closed, and Send logs includes Android's crash records.</>},
      {text: <>Several MuMu instances sharing one folder no longer lock each other out, and a MuMu update no longer loses the device folder.</>},
      {text: <>An optional Start on boot switch, on rooted devices.</>},
    ],
  },
  {
    title: 'The bar, Companion and safety',
    tone: 'jade',
    items: [
      {text: <>Scripts can hide GAP's bar for a moment: to find the game on tall phones, and for the Quick Bar's clean screenshot (GAP 4.17). It always comes back within 3 seconds.</>},
      {text: <>GAP is what GAP Companion talks to: screenshots, restarts, GAP updates, Library changes and the run picking up again afterwards.</>, tag: 'Companion'},
      {text: <>Only GAP, adb and root can reach GAP's engine. Other apps can no longer drive it or watch the screen.</>},
      {text: <>Signed scripts and add-ons have to match their signature before they run.</>},
    ],
  },
];

/** The page's parts, in order. Card numbers run on from one part to the next. */
const parts: {id: string; tone: Tone; kicker: string; title: string; groups: Group[]; children: React.ReactNode}[] = [
  {id: 'script', tone: 'marigold', kicker: 'Tsum Tsum script', title: 'In the script', groups: script,
    children: <p>Everything here comes with the free script.</p>},
  {id: 'stats', tone: 'periwinkle', kicker: 'Tsum Tsum Stats', title: 'Tsum Tsum Stats', groups: stats,
    children: <p>The charts on your own computer, and the global site that adds up everyone's shared rounds. See <Link to="/stats-site">Tsum Tsum Stats</Link>.</p>},
  {id: 'starter', tone: 'rose', kicker: 'Starter tool', title: 'The starter tool', groups: starter,
    children: <p>The <Link to="/starter">starter tool</Link> starts GAP's service from your computer after every device restart.</p>},
  {id: 'gap', tone: 'grape', kicker: 'GAP', title: 'GAP, the app the script runs in', groups: gap,
    children: <p>6.0 needs GAP 4.0 or newer. These came in the 4.x updates, up to 4.20.</p>},
  {id: 'companion', tone: 'jade', kicker: 'GAP Companion', title: 'GAP Companion so far', groups: companion,
    children: <p>Companion isn't open to everyone yet, so all of it is new. This is what it can do today. Items marked Add-on come with Companion. More on the <Link to="/companion">Companion page</Link>.</p>},
];

/** A review id, shown only while SHOW_IDS is on. */
function Id({children}: {children: React.ReactNode}) {
  if (!SHOW_IDS) return null;
  return <span className="wn-id">{children}</span>;
}

function GroupCard({g, n, tilt}: {g: Group; n: string; tilt: number}) {
  return (
    <Patch tone={g.tone} radius="30px" inset={7} tilt={tilt} style={{padding: '26px 28px', display: 'flex', flexDirection: 'column', gap: 12}}>
      <h3 style={{fontSize: 26}}>
        <Id>{n}</Id>
        {g.title}
      </h3>
      {g.intro && <p style={{fontSize: 16, lineHeight: 1.6}}>{g.intro}</p>}
      <ul className="wn-list">
        {g.items.map((it, i) => (
          <li key={i}>
            <Id>{`${n}.${i + 1}`}</Id>
            <span>
              {it.text}
              {it.tag && <span className="addon-tag">{it.tag}</span>}
            </span>
          </li>
        ))}
      </ul>
    </Patch>
  );
}

function Section({id, tone, kicker, title, children, groups, start}: {
  id: string; tone: Tone; kicker: string; title: string; children: React.ReactNode; groups: Group[]; start: number;
}) {
  return (
    <section id={id} style={{display: 'flex', flexDirection: 'column', gap: 28}}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start'}}>
        <Kicker tone={tone}>{kicker}</Kicker>
        <h2 style={{fontSize: 44}}>{title}</h2>
        <div style={{fontSize: 18, lineHeight: 1.6, maxWidth: '42em', color: 'var(--ground-ink-soft)'}}>{children}</div>
      </div>
      <div className="felt-grid wn-grid">
        {groups.map((g, i) => (
          <GroupCard key={g.title} g={g} n={String(start + i)} tilt={[-0.5, 0.4, -0.3, 0.5][i % 4]} />
        ))}
      </div>
    </section>
  );
}

export default function WhatsNew(): React.JSX.Element {
  const {siteConfig} = useDocusaurusContext();
  const discord = siteConfig.customFields!.discordUrl as string;
  return (
    <FeltPage
      wide
      title="What's new in 6.0"
      description="The biggest changes in the Tsum Tsum script 6.0, and what GAP Companion can do so far.">
      <PageHead tone="marigold" kicker="What's new" title="What's new in" accent="6.0">
        <p>
          6.0 plays faster, picks its own skill level, and gets itself out of trouble far more often than 5.0 did. It
          also adds new skills, more Quick Bar buttons, and a few chores that used to be done by hand.
        </p>
        <p style={{marginTop: 12}}>
          6.0 is in beta and needs GAP 4.0 or newer. This page covers the big picture. For every change, version by
          version, see the <Link to="/changelog">changelog</Link>.
        </p>
      </PageHead>

      {parts.map((p, i) => (
        <Section key={p.id} {...p} start={parts.slice(0, i).reduce((n, q) => n + q.groups.length, 1)} />
      ))}

      <Patch tone="surface" radius="34px" inset={8} style={{padding: '28px 32px', maxWidth: 820, ['--thread' as string]: '#6c6890'}}>
        <h2 style={{fontSize: 30, marginBottom: 12}}>Try it</h2>
        <p style={{fontSize: 17, lineHeight: 1.6}}>
          The <Link to="/starter">starter tool</Link> sets up GAP and the script. Questions, or something not working
          the way this page says? Ask on Discord.
        </p>
        <div style={{display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 20}}>
          <Patch as={Link} to="/features" tone="jade" className="fbtn">What the script does</Patch>
          <Patch as="a" href={discord} tone="grape" className="fbtn"><DiscordMark />Discord</Patch>
        </div>
      </Patch>
    </FeltPage>
  );
}
