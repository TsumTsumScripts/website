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
const SHOW_IDS = false;

type Item = {text: React.ReactNode; tag?: 'Add-on' | 'Companion'};
type Group = {title: string; tone: Tone; intro?: React.ReactNode; items: Item[]};

const script: Group[] = [
  {
    title: 'Faster play',
    tone: 'marigold',
    intro: <>6.0 is faster mostly because the script spends less time waiting. You'll notice it most on long runs.</>,
    items: [
      {text: <>Taps are shorter and large Tsums are found sooner, which leaves time for more chains in each round.</>},
      {text: <>The script waits less between chains and rounds, and when it sends hearts or opens mail.</>},
      {text: <>Long runs used to earn a little less each hour until the script was restarted. That no longer happens.</>},
      {text: <>Sending hearts through the ranking is about 15% faster, and the Japanese game no longer pauses for about 5 seconds after every heart.</>},
      {text: <>Skills are used as soon as they're ready, even if effects are covering the Pause and Fan buttons.</>},
    ],
  },
  {
    title: 'Skills',
    tone: 'rose',
    items: [
      {text: <><b>Auto Set Skill Level</b> reads the skill level from your Tsum List for whichever Tsum is selected. If the list is missing or more than a week old, you'll see a warning before the run starts. It also updates if you change Tsums while the script is paused.</>},
      {text: <><b>Coronation Day Elsa</b> now plays as Burst and earns about 2.6 times the coins she used to.</>},
      {text: <><b>Sorcerer Mickey+</b> makes each magic bubble from the longest chain while his hats are up. The script then spreads the bubbles out to cover more of the board, depending on your skill level.</>},
      {text: <><b>Alice &amp; Cheshire</b> plays as Pair Tsum and taps the Cheshire faces when they show up.</>},
      {text: <><b>KH2 Cloud</b> waits for the stronger second charge of his gauge unless the round is about to end.</>},
      {text: <><b>Magic Wand Change</b> Tsums play as Burst. The script taps the locket and pops the heart bubble as soon as they appear.</>},
      {text: <><b>Colorful Mickey (Set)</b> now has its own skill type.</>},
      {text: <><b>Cinderella</b> clears far more tsums. The script now draws slowly enough for the game to keep up and avoids tsums that are still clearing.</>},
      {text: <><b>Villains Set</b> uses its skill as soon as the gauge fills. <b>Tiara Minnie+</b> no longer stops for several seconds when the script thinks her skill went off and it didn't.</>},
      {text: <>Rounds with Dapper Hat Mickey and Chernabog no longer end early because of their skills.</>},
    ],
  },
  {
    title: 'Quick Bar',
    tone: 'periwinkle',
    items: [
      {text: <><b>Time out</b> stops playing the current round and lets the clock run down. The extra time isn't counted in your coins per second.</>},
      {text: <><b>Last round</b> and <b>Copy code</b> now work while the script is running. Before, you had to pause it first.</>},
      {text: <><b>Screenshot</b> saves a picture of the game without GAP's bar in it. You can use it at any time. It needs GAP 4.17.</>},
      {text: <>When the script or an add-on changes something on its own, a short notice above the Quick Bar tells you what it did. Tap the notice to close it.</>},
      {text: <><b>Which tsum?</b> appears when the selected Tsum isn't recognised. Pick the right one from the list so its rounds are recorded under the correct name.</>},
    ],
  },
  {
    title: 'Settings and presets',
    tone: 'jade',
    items: [
      {text: <><b>Game Region</b> picks which game to launch, International or Japanese, when both are installed.</>},
      {text: <><b>Maximum Chain Number</b> can be set to 0 for no limit. The script then links the longest chain it can find.</>},
      {text: <><b>Max round duration</b> now goes up to 1440 minutes (24 hours).</>},
      {text: <>You can rename presets from the Save panel. Workflows that use them will keep working.</>},
      {text: <><b>No preset</b> at the top of the preset list brings back your own settings.</>},
      {text: <>When you apply a preset, any setting it leaves out goes back to its default. Your previous settings no longer get mixed in.</>},
    ],
  },
  {
    title: 'Chores and boxes',
    tone: 'grape',
    items: [
      {text: <><b>Buy open capsule</b> buys the capsule you have open in the store, one at a time, until it sells out.</>},
      {text: <><b>Buy open box</b> does the same for boxes with a 10-Time purchase. It buys 10 at a time and then singles for the last few.</>},
      {text: <><b>Buy 5▸4 Tickets</b> buys as many tickets as you ask for from the Item Store, using Medals.</>},
      {text: <>Box Buying can now find the Select Box in the Japanese game when three boxes are on sale.</>},
      {text: <>Buy Open Capsule and Export Tsum List are out of beta.</>},
      {text: <>Sending hearts no longer stops partway down the friend list. If your connection is slow, the script waits instead of skipping the rest.</>},
      {text: <>Receiving mail one by one no longer gets stuck on a new-tsum card. It also no longer crashes the game after a lot of gifts.</>},
    ],
  },
  {
    title: 'Round stats',
    tone: 'marigold',
    items: [
      {text: <><b>Share round stats</b> sends your rounds to the global Tsum Tsum Stats site without the starter running.</>},
      {text: <>Base coins are recorded for the Change and Magic Wand Tsums, Hero Style Stitch, Daisy and Minnie. They're also more reliable on emulators.</>},
      {text: <>When a Tsum isn't recognised, its pre-round screen is saved once so those rounds can be filled in later.</>},
      {text: <>Stats screenshots are zipped into one file a day. Needs GAP 4.15.</>},
      {text: <>JP-only Tsums now have English names. These are ours until the international game gives them official ones.</>},
    ],
  },
  {
    title: 'Recovering from problems',
    tone: 'rose',
    intro: <>A lot of the work in 6.0 went into keeping overnight runs going.</>,
    items: [
      {text: <>If the game crashes mid-round, Auto launch reopens it. It tries again if the game crashes while reopening.</>},
      {text: <>If the game gets stuck on its startup screen or another screen, the script restarts it instead of waiting for hours.</>},
      {text: <>The script gets past the opening video and TAP TO START even when the title art changes for the month.</>},
      {text: <>If another app interrupts a round, the script presses Continue on the pause menu and keeps playing.</>},
      {text: <>When the game shows an error and drops back to its title screen, the script closes the error and starts again.</>},
      {text: <>The script now detects tall phones and screens with a camera cutout, so the Special Screen Ratio setting is gone.</>},
      {text: <>Bingo cards are played through after a round and their rewards are closed. The daily Login Bonus is closed too.</>},
      {text: <>If restarting the game doesn't get a stuck run going again, you'll get a notification on your phone.</>, tag: 'Companion'},
      {text: <>Pressing Play twice no longer starts two copies of the script.</>},
    ],
  },
  {
    title: 'Changed or removed',
    tone: 'surface',
    items: [
      {text: <>6.0 needs General Automation Platform 4.0 or newer.</>},
      {text: <>The Marie, Miss Bunny, Rabbit, Moana and Horn Hat Mickey skills are gone. Burst+Bubbles plays them the same way. If your saved settings used one of them, they switch to it.</>},
    ],
  },
];

const starter: Group[] = [
  {
    title: 'New browser page',
    tone: 'periwinkle',
    items: [
      {text: <>The starter now opens a page in your browser instead of a terminal menu. Pick your device there and press Start service.</>},
      {text: <>If you don't have GAP, the page can install the latest version and add the Tsum Tsum library to it.</>},
      {text: <>A Stop button on the page closes the tool, so you no longer need Ctrl+C or to close the window.</>},
    ],
  },
  {
    title: 'Updates and startup',
    tone: 'jade',
    items: [
      {text: <>The starter updates itself and Tsum Tsum Stats while it's running, so you don't need to download it again.</>},
      {text: <>On Windows it can open by itself when you sign in. Turn on <b>Start with Windows</b> on its page.</>},
      {text: <>On Windows it keeps a log in <code>starter-log.txt</code>. If there's an error, the window stays open so you can read it.</>},
    ],
  },
  {
    title: 'More devices',
    tone: 'marigold',
    items: [
      {text: <>Emulators on another computer on your network can show up in the device list too. The starter's README explains how to set this up.</>},
      {text: <>If you leave it running, GAP Companion can restart MuMu Player 12 through it. With watch mode on, this works for other emulators too. See <Link to="/guides/companion/restarts">Restart a device</Link>.</>},
    ],
  },
];

const companion: Group[] = [
  {
    title: 'Maintenance',
    tone: 'marigold',
    intro: <>This add-on updates and restarts your devices for you.</>,
    items: [
      {text: <>Choose one or more devices and press Run. Each device finishes its round, installs any updates for GAP, scripts and add-ons, and then restarts.</>, tag: 'Add-on'},
      {text: <>If you tick <b>Start again afterwards</b>, the script starts again when the device is back. Workflows start from their first step.</>},
      {text: <>Each device card shows its progress, such as "Maintenance: updating GAP". You can cancel at any time, but steps that are already done aren't undone.</>},
    ],
  },
  {
    title: 'Device list',
    tone: 'jade',
    items: [
      {text: <>The app and the web dashboard list all your phones, tablets and emulators and show what each one is doing.</>},
      {text: <>You can pause, resume or stop one device or all of them. The run bar also has <b>Stop after round</b> and <b>Time out</b>.</>},
      {text: <>You'll get a warning if a device has slowed down since its last restart.</>},
      {text: <>Restart a device from your phone, or let <b>Restart when slow</b> do it for you. It has a cooldown and a daily limit.</>},
      {text: <>You can update GAP on a device remotely, and install or update scripts from its Library.</>},
      {text: <>The <b>Now</b> buttons for chores also work while the script is stopped. It starts, does the chore and stops again.</>},
    ],
  },
  {
    title: 'Live stats',
    tone: 'periwinkle',
    items: [
      {text: <>Each device has totals, a coins-per-round chart and a list of its last 10 rounds. They update when a round ends.</>},
      {text: <>You can also see coins and medals per second for the current run.</>},
    ],
  },
  {
    title: 'Settings and presets',
    tone: 'rose',
    items: [
      {text: <>You can change any of the script's settings from your phone or browser.</>},
      {text: <>Presets sync both ways. If you save, rename or delete one on a device or on your phone, it changes everywhere.</>},
      {text: <>You can assign presets to a Tsum and choose its default. Add-ons like Tsum Select use these.</>},
      {text: <>Presets can be exported and imported as a file or a link. You can also turn them into share codes for the settings page.</>},
      {text: <>When you pick a Tsum, you'll see its level and skill level. Tsums from the Japanese game also show an English name, and you can search by either name.</>},
    ],
  },
  {
    title: 'Workflows',
    tone: 'grape',
    items: [
      {text: <>A workflow is a list of steps, such as playing rounds, sending hearts or changing Tsums. Devices keep running it while your phone is off.</>},
      {text: <>The <b>Restart device</b> and <b>Restart if slow</b> steps restart the device partway through a long workflow. It continues at the next step.</>},
      {text: <>You can duplicate a workflow, or export it with its presets and import it somewhere else.</>},
    ],
  },
  {
    title: 'Alerts and remote control',
    tone: 'marigold',
    items: [
      {text: <>You can get a notification when a run stops, a chore finishes or a device goes idle or offline. If a run stops after its round, the notification includes the score and coins.</>},
      {text: <>When the script doesn't know what to do on a screen, it can send a screenshot to your phone. You tap or drag on it to show the script what to do.</>, tag: 'Add-on'},
      {text: <><b>Take over</b> pauses the script so you can control the game from your phone. Press Continue when you're done.</>},
    ],
  },
  {
    title: 'Add-ons',
    tone: 'jade',
    intro: <>Add-ons are included with Companion and install themselves on your devices.</>,
    items: [
      {text: <><Link to="/companion/tsum-select">Tsum Select</Link> lets you change My Tsum from your phone. It also sets the skill for you when the Tsum changes.</>, tag: 'Add-on'},
      {text: <>The Stats tab shows how many medals, coins, rubies and hearts you have.</>, tag: 'Add-on'},
      {text: <>Some monthly events add extra screens. The script now picks a mission and presses Play on those. If the mission needs a different My Tsum, you'll get a request on your phone.</>, tag: 'Add-on'},
    ],
  },
  {
    title: 'Account',
    tone: 'surface',
    items: [
      {text: <>Sign in with Google, Discord or your email.</>},
      {text: <>Link your Discord to get the subscriber role and its channels.</>},
      {text: <>Companion is available as an Android app and a web dashboard. The iPhone app is pending App Store review. Notifications work in the browser too.</>},
    ],
  },
];

const stats: Group[] = [
  {
    title: 'The Tsum page',
    tone: 'periwinkle',
    intro: <>Each Tsum now has its own page.</>,
    items: [
      {text: <>The page shows how the Tsum did by setting, script version and device.</>},
      {text: <><b>Best settings</b> shows which settings worked best for a Tsum at its skill level. It needs at least 50 rounds.</>},
      {text: <>The Tsum list shows which Tsums earn you the most and how often you played them each month.</>},
      {text: <>Coin-bonus jackpots are left out of final coins, so one lucky round doesn't skew a Tsum.</>},
      {text: <>The Catalog marks your favourite Tsums and shows when each one was released. It also has a list of new Tsums.</>},
    ],
  },
  {
    title: 'New numbers',
    tone: 'marigold',
    items: [
      {text: <><b>Medals an hour</b> includes the time between rounds. The medal charts and Head to head use it.</>},
      {text: <><b>Coin bonus</b> compares how often you got each +Coin multiplier with the game's stated odds.</>},
      {text: <>You can compare results by skill type, chains per scan, max chain length and bubble strategy.</>},
      {text: <><b>Less item costs</b> subtracts what you spent on items from a round's coins.</>},
      {text: <>Rounds recorded at the wrong skill level are counted at the right one, using your Tsum Lists. <b>Show as recorded</b> turns that off.</>},
    ],
  },
  {
    title: 'Easier to use',
    tone: 'rose',
    items: [
      {text: <>You can copy any panel as a picture and paste it into Discord. <b>Copy all</b> on a Tsum page puts every panel in one image.</>},
      {text: <>The site now fits on a phone screen.</>},
      {text: <>You can switch Tsum names between English and Japanese. JP-only Tsums have English names too.</>},
      {text: <>The time range can be any number of days.</>},
      {text: <>There are new felt themes, and Winter Village is the default. Maxed Tsums get a gold patch.</>},
      {text: <>It installs in one step and downloads adb if your computer doesn't have it. After that it updates itself between rounds.</>},
    ],
  },
  {
    title: 'Global stats and presets',
    tone: 'jade',
    items: [
      {text: <>The global site at <a href="https://tsumstats.page">tsumstats.page</a> combines everyone's shared rounds and refreshes every hour. It only includes rounds that players chose to share, and device names are never sent.</>},
      {text: <>You can see each Tsum's stats and how many players use it. Tsums with fewer than 3 players are marked.</>},
      {text: <>The preset gallery has presets that players have shared. You can search it by Tsum or skill, then copy a share code or open the preset in GAP Companion.</>},
      {text: <>The Presets page on your own site converts between share codes and GAP Companion links. You can also share a preset to the gallery from there.</>},
      {text: <>If you link your computer to GAP Companion, you can open your stats on your phone.</>, tag: 'Companion'},
    ],
  },
];

/** The page's parts, in order. Card numbers run on from one part to the next. */
const parts: {id: string; tone: Tone; kicker: string; title: string; groups: Group[]; children: React.ReactNode}[] = [
  {id: 'script', tone: 'marigold', kicker: 'Tsum Tsum script', title: 'In the script', groups: script,
    children: <p>Everything here comes with the free script.</p>},
  {id: 'stats', tone: 'periwinkle', kicker: 'Tsum Tsum Stats', title: 'Tsum Tsum Stats', groups: stats,
    children: <p>Tsum Tsum Stats makes charts from your rounds on your own computer. There's also a global site for everyone's shared rounds. <Link to="/stats-site">Read more about it here</Link>.</p>},
  {id: 'starter', tone: 'rose', kicker: 'Starter tool', title: 'The starter tool', groups: starter,
    children: <p>The <Link to="/starter">starter tool</Link> starts GAP's service from your computer after every device restart.</p>},
  {id: 'companion', tone: 'jade', kicker: 'GAP Companion', title: 'Introducing GAP Companion', groups: companion,
    children: <p>GAP Companion 1.0 is out alongside 6.0. It's a phone app and web dashboard for the devices running the script. Items marked Add-on are included with it. You can read more on the <Link to="/companion">Companion page</Link>.</p>},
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
      description="The main changes in version 6.0 of the Tsum Tsum script, plus an introduction to GAP Companion 1.0.">
      <PageHead tone="marigold" kicker="What's new" title="What's new in" accent="6.0">
        <p>
          6.0 plays faster than 5.0 and is much better at recovering when something goes wrong. It can also set the skill level for you, and it has new skills and Quick Bar buttons.
        </p>
        <p style={{marginTop: 12}}>
          6.0 needs GAP 4.0 or newer. This page covers the main changes. The <Link to="/changelog">changelog</Link> lists everything by version.
        </p>
      </PageHead>

      {parts.map((p, i) => (
        <Section key={p.id} {...p} start={parts.slice(0, i).reduce((n, q) => n + q.groups.length, 1)} />
      ))}

      <Patch tone="surface" radius="34px" inset={8} style={{padding: '28px 32px', maxWidth: 820, ['--thread' as string]: '#6c6890'}}>
        <h2 style={{fontSize: 30, marginBottom: 12}}>Try it</h2>
        <p style={{fontSize: 17, lineHeight: 1.6}}>
          The <Link to="/starter">starter tool</Link> sets up GAP and the script. If you have questions or something isn't working, ask on Discord.
        </p>
        <div style={{display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 20}}>
          <Patch as={Link} to="/features" tone="jade" className="fbtn">What the script does</Patch>
          <Patch as="a" href={discord} tone="grape" className="fbtn"><DiscordMark />Discord</Patch>
        </div>
      </Patch>
    </FeltPage>
  );
}
