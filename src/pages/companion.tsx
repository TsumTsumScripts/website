import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import FeltPage from '@site/src/components/felt/FeltPage';
import PageHead from '@site/src/components/felt/PageHead';
import Patch, {Kicker, type Tone} from '@site/src/components/felt/Patch';
import DiscordMark from '@site/src/components/felt/DiscordMark';
import CompanionGet from '@site/src/components/felt/CompanionGet';
import Media from '@site/src/components/felt/Media';
import landing from '@site/src/data/landing';
import {addons, appFeatures, type AddonId, type AppId} from '@site/src/data/companion';

const shots = landing.companionShots;
const videos = landing.companionVideos;
const selectShots = landing.selectShots;

/** The free script next to the script with Companion. */
const compare: {what: string; free: string; companion: string; addon?: boolean}[] = [
  {what: 'Auto-play, skills, bubbles, chores', free: 'Yes', companion: 'Yes'},
  {what: 'Settings and presets', free: 'On the device', companion: 'From your phone or browser, on every device at once'},
  {what: 'Round stats', free: 'A file on the device', companion: 'Live totals, a coins chart and recent rounds'},
  {what: 'Medals, coins, rubies and hearts', free: 'No', companion: 'Checked after every round', addon: true},
  {what: 'Start, pause and stop', free: 'From the Quick Bar on the device', companion: 'Any device, or all of them at once'},
  {what: 'Change My Tsum', free: 'No', companion: 'One tap, or automatically in a workflow', addon: true},
  {what: 'The right skill for each Tsum', free: 'Set it by hand', companion: 'Switched for you when the Tsum changes', addon: true},
  {what: 'Workflows', free: 'No', companion: 'Yes'},
  {what: 'Alerts on your phone', free: 'No', companion: 'Yes'},
  {what: 'Get the script unstuck from your phone', free: 'No', companion: 'Yes', addon: true},
  {what: 'Stop, update and restart devices in one go', free: 'No', companion: 'Maintenance, on one device or all of them', addon: true},
  {what: 'Chores after a stop and start', free: 'All of them run again first', companion: 'Only the ones that are due', addon: true},
  {what: 'Monthly event screens', free: 'May need your help', companion: 'Handled for you', addon: true},
  {what: 'Logs', free: 'Files on the device', companion: 'Download or share them from your phone or browser', addon: true},
];

function Heading({tone, kicker, title, only}: {tone: Tone; kicker: string; title: string; only?: boolean}) {
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start'}}>
      <div style={{display: 'flex', gap: 10, flexWrap: 'wrap'}}>
        <Kicker tone={tone}>{kicker}</Kicker>
        {only && <OnlyBadge />}
      </div>
      <h2 style={{fontSize: 40}}>{title}</h2>
    </div>
  );
}

function OnlyBadge() {
  return <span className="kicker kicker--surface">Companion only</span>;
}

/** Marks a comparison row that an add-on provides. */
function AddonTag() {
  return <span className="addon-tag">Add-on</span>;
}

/** One add-on: a patch with its title and pitch. */
function AddonCard({id, tone, title, children, tilt}: {id: AddonId; tone: Tone; title: string; children: React.ReactNode; tilt: number}) {
  return (
    <Patch id={id} tone={tone} radius="34px" inset={8} tilt={tilt} style={{padding: '28px 30px', display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start'}}>
      <h3 style={{fontSize: 28}}>{title}</h3>
      {children}
    </Patch>
  );
}

/** A section: heading, then words beside the pictures. */
function Feature({
  id,
  tone,
  kicker,
  title,
  only,
  children,
  media,
}: {
  id: string;
  tone: Tone;
  kicker: string;
  title: string;
  only?: boolean;
  children: React.ReactNode;
  media: React.ReactNode;
}) {
  return (
    <section id={id} style={{display: 'flex', flexDirection: 'column', gap: 28}}>
      <Heading tone={tone} kicker={kicker} title={title} only={only} />
      <div className="felt-grid" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', alignItems: 'start', gap: 36}}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 14, fontSize: 17, lineHeight: 1.65}}>{children}</div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 26}}>{media}</div>
      </div>
    </section>
  );
}

/** A desktop screenshot of the web dashboard. */
function Desk({shot, tone, tilt = 0}: {shot: {id: string; alt: string; capture: string}; tone: Tone; tilt?: number}) {
  return (
    <Patch tone={tone} radius="30px" inset={8} tilt={tilt} style={{padding: 14}}>
      <Media id={shot.id} alt={shot.alt} hint={shot.capture} />
    </Patch>
  );
}

/** A phone screenshot. */
function Phone({shot, tone, tilt = 0}: {shot: {id: string; alt: string; capture: string}; tone: Tone; tilt?: number}) {
  return (
    <Patch tone={tone} radius="40px" inset={6} tilt={tilt} className="phone" style={{width: 'min(100%, 280px)', justifySelf: 'center', alignSelf: 'center'}}>
      <Media id={shot.id} alt={shot.alt} hint={shot.capture} />
    </Patch>
  );
}

/** A how-to video, 9:16. */
function Howto({video, tone}: {video: {id: string; note: string; brief: string; seconds: number}; tone: Tone}) {
  return (
    <figure style={{margin: 0, display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center'}}>
      <Patch tone={tone} radius="36px" inset={6} style={{width: 'min(100%, 300px)', padding: 12}}>
        <Media id={video.id} alt={`How to: ${video.note}`} hint={video.brief} aspect="9 / 16" seconds={video.seconds} poster />
      </Patch>
      <figcaption style={{fontSize: 15, color: 'var(--ground-ink-soft)', textAlign: 'center'}}>How to: {video.note}</figcaption>
    </figure>
  );
}

/** Each add-on's card, by id. The order on the page comes from src/data/companion.ts. */
const addonCards: Record<AddonId, React.ReactNode> = {
  resume: (
    <AddonCard id="resume" tone="periwinkle" title="Pick up where you left off" tilt={0.5}>
      <p style={{fontSize: 17, lineHeight: 1.65}}>
        Stop the script, start it again, and it goes straight back to playing rounds. Hearts, boxes and other chores
        that ran a short while ago wait for their own timers instead of all running again first.
      </p>
      <p style={{fontSize: 16, lineHeight: 1.6}}>
        A <b>Chores</b> card on the Stats tab shows what's up next and when. Want them all done
        anyway? Press <b>Run chores now</b>.
      </p>
    </AddonCard>
  ),
  maintenance: (
    <AddonCard id="maintenance" tone="jade" title="Maintenance in one tap" tilt={-0.4}>
      <p style={{fontSize: 17, lineHeight: 1.65}}>
        Pick one device or all of them and press <b>Run</b>. Each one, in turn:
      </p>
      <ol className="addon-steps">
        <li><span><b>Stops the script</b> once its round is over.</span></li>
        <li><span><b>Updates GAP</b> when a newer build is out.</span></li>
        <li><span><b>Checks for script and add-on updates.</b></span></li>
        <li><span><b>Restarts the device.</b></span></li>
      </ol>
      <p style={{fontSize: 16, lineHeight: 1.6}}>
        Tick <b>Start again afterwards</b> and the run picks back up; a workflow starts from its first step. Each
        device card shows how far along it is, and you can cancel at any point.
      </p>
    </AddonCard>
  ),
  logs: (
    <AddonCard id="logs" tone="marigold" title="Logs without the cable" tilt={0.4}>
      <p style={{fontSize: 17, lineHeight: 1.65}}>
        Something went wrong overnight? Press <b>Get logs</b> on a device and its logs and issue reports arrive as one
        zip file, in the app or the web dashboard.
      </p>
      <p style={{fontSize: 16, lineHeight: 1.6}}>
        Download it, or make a link to send to whoever is helping you. Links last 1 or 7 days, and you can
        stop one at any time. Making links needs a paid plan; downloading works in the free trial too.
      </p>
    </AddonCard>
  ),
  events: (
    <AddonCard id="events" tone="rose" title="Monthly events, handled" tilt={-0.5}>
      <p style={{fontSize: 17, lineHeight: 1.65}}>
        Some monthly events add screens of their own before a round. This add-on gets through them: it picks a mission
        and presses Play, so the script keeps going during the event.
      </p>
      <p style={{fontSize: 16, lineHeight: 1.6}}>
        If a mission needs a different My Tsum, your phone asks you to change it. Support for new events reaches your
        devices on its own.
      </p>
    </AddonCard>
  ),
  'user-direction': (
    <AddonCard id="user-direction" tone="grape" title="Get the script unstuck from your phone" tilt={0.6}>
      <p style={{fontSize: 17, lineHeight: 1.65}}>
        When the script hits a screen it doesn't recognize, it asks you what to do:
      </p>
      <ol className="addon-steps">
        <li><span><b>A screenshot arrives</b> on your phone, and the script waits.</span></li>
        <li><span><b>Tap or drag</b> on it to show what to do.</span></li>
        <li><span><b>Tap Continue</b>, and the script carries on.</span></li>
      </ol>
      <p style={{fontSize: 16, lineHeight: 1.6}}>If nobody answers within 10 minutes, the script handles the screen as usual.</p>
      <Phone shot={shots.direct} tone="surface" tilt={1} />
    </AddonCard>
  ),
  'currency-stats': (
    <AddonCard id="currency-stats" tone="marigold" title="Coins and rubies, checked after every round" tilt={-0.6}>
      <p style={{fontSize: 17, lineHeight: 1.65}}>
        After every round the device checks your medals, coins, rubies and hearts. The Stats tab shows them in a
        Currency card with when they were last checked, so you can see whether you can afford a box or a new Tsum
        without opening the game. Each day's balances are also saved to a file on the device.
      </p>
      <Patch tone="surface" radius="24px" inset={6} style={{padding: 10, width: '100%', boxSizing: 'border-box'}}>
        <Media id={shots.currency.id} alt={shots.currency.alt} hint={shots.currency.capture} />
      </Patch>
    </AddonCard>
  ),
  select: (
    <Patch id="select" tone="rose" radius="44px 110px 52px 120px" inset={10} style={{padding: 'clamp(26px, 4vw, 48px)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: 36, alignItems: 'center'}}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start', fontSize: 17, lineHeight: 1.65}}>
        <h3 style={{fontSize: 36}}>Tsum Select</h3>
        <p>
          Change My Tsum from your phone, without walking over to the device or scrolling through your collection.
          Give each Tsum a default preset and the script puts on the right skill whenever the Tsum changes, with a
          short notice over the Quick Bar saying what it did.
        </p>
        <ul style={{margin: 0, paddingLeft: 22}}>
          <li>One tap to change My Tsum, from the app or the web dashboard</li>
          <li>The right skill for each Tsum, switched for you</li>
          <li>A different Tsum on every loop of a workflow</li>
        </ul>
        <Patch as={Link} to="/companion/tsum-select" tone="surface" className="fbtn" style={{marginTop: 6}}>See how Tsum Select works</Patch>
      </div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'center'}}>
        <Phone shot={selectShots.dialog} tone="surface" tilt={-1} />
        <Patch tone="surface" radius="26px" inset={6} tilt={1} style={{padding: 10, width: 'min(100%, 380px)'}}>
          <Media id={selectShots.notice.id} alt={selectShots.notice.alt} hint={selectShots.notice.capture} />
        </Patch>
      </div>
    </Patch>
  ),
};

/** Each app feature's section, by id. The order on the page comes from src/data/companion.ts. */
const appSections: Record<AppId, React.ReactNode> = {
  alerts: (
    <section id="alerts">
      <Patch tone="periwinkle" radius="34px" inset={8} style={{padding: '28px 30px', display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start'}}>
        <div style={{display: 'flex', gap: 10, flexWrap: 'wrap'}}>
          <Kicker tone="surface">Alerts</Kicker>
          <OnlyBadge />
        </div>
        <h2 style={{fontSize: 34}}>Your phone tells you when something happens</h2>
        <p style={{fontSize: 17, lineHeight: 1.65, maxWidth: '44em'}}>
          Get notified when a device goes offline, a run stops, a chore finishes or a workflow ends. Choose which alerts
          you want.
        </p>
      </Patch>
    </section>
  ),
  workflows: (
    <Feature
      id="workflows"
      tone="grape"
      kicker="Workflows"
      title="Routines that run themselves"
      only
      media={
        <>
          <Desk shot={shots.workflow} tone="grape" tilt={0.5} />
          <Desk shot={shots.assign} tone="surface" tilt={-0.8} />
          <Howto video={videos.workflow} tone="rose" />
        </>
      }>
      <p>
        Build a list of steps, assign it to your devices and press Start. Each device keeps its own copy, so it carries
        on even when your phone is off.
      </p>
      <ul style={{margin: 0, paddingLeft: 22}}>
        <li><b>Select Tsum</b>: play a different Tsum on each loop, and on each device. Copy one device's choices to the others.</li>
        <li><b>Skill</b>: use a skill or one of your presets, and change it from loop to loop.</li>
        <li>Other steps: <b>Play rounds</b>, <b>Send hearts</b>, <b>Receive hearts</b>, <b>Restart app</b>, <b>Restart device</b> and <b>Restart if slow</b>.</li>
        <li><b>Loop</b> repeats the steps a set number of times, or forever. <b>Stop</b> ends the workflow.</li>
        <li>Before you save, warnings point out steps that will never run, settings left empty, and devices that can't run the workflow.</li>
        <li>Each device card shows its progress, for example "Loop 2 · Step 4 of 5 · Play rounds · 4/10 rounds".</li>
      </ul>
      <p>
        Every step explained, with four ready-made workflows to copy:{' '}
        <Link to="/guides/companion/workflows">Workflows, step by step</Link>.
      </p>
    </Feature>
  ),
  presets: (
    <Feature
      id="presets"
      tone="marigold"
      kicker="Presets"
      title="Set it once, send it everywhere"
      only
      media={
        <div className="felt-grid" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 26}}>
          <Phone shot={shots.preset} tone="marigold" tilt={-1} />
          <Phone shot={shots.applied} tone="jade" tilt={1} />
          <Howto video={videos.presets} tone="periwinkle" />
        </div>
      }>
      <p>
        The script already lets you save presets on each device. Companion stores them in your account instead, so every
        device running the Tsum script shares the same list.
      </p>
      <ul style={{margin: 0, paddingLeft: 22}}>
        <li>Include only the settings you want to change. Everything else stays as it is on each device.</li>
        <li>Apply a preset to one device from its Settings tab, or to several selected devices at once.</li>
        <li>See whether it worked on each device: Applied, Offline, or Runs another script.</li>
        <li><b>Import</b> copies presets you've already saved on a device into your account.</li>
        <li>Workflows can switch presets between loops.</li>
      </ul>
    </Feature>
  ),
  settings: (
    <Feature
      id="settings"
      tone="rose"
      kicker="Settings"
      title="Change settings without touching the device"
      only
      media={<Desk shot={shots.settings} tone="rose" tilt={-0.5} />}>
      <p>
        The Settings tab has the same settings as the script, in the same groups. Flip a switch, change a number or
        pick a skill, and the change reaches the device right away.
      </p>
      <ul style={{margin: 0, paddingLeft: 22}}>
        <li>A label shows each change's progress: Pending, Syncing, then Synced.</li>
        <li>Changes to round settings take effect from the next round, just like with the Quick Bar.</li>
        <li>On an idle device, <b>Load settings</b> lets you change its settings before you press Start.</li>
        <li><b>Last run settings</b> shows what the device's last run started with.</li>
      </ul>
    </Feature>
  ),
  stats: (
    <Feature
      id="stats"
      tone="periwinkle"
      kicker="Stats"
      title="Stats the moment a round ends"
      only
      media={
        <>
          <Desk shot={shots.stats} tone="periwinkle" tilt={0.5} />
          <Phone shot={shots.device} tone="rose" tilt={-1} />
        </>
      }>
      <p>Each device's Stats tab updates as soon as a round ends. No copying files, no spreadsheets.</p>
      <ul style={{margin: 0, paddingLeft: 22}}>
        <li><b>Totals</b>: rounds, coins earned, medals, best round and average coins since you last reset them. Still there when the device is offline.</li>
        <li><b>This run</b>: rounds played, run time, average round length, and average coins before and after bonuses.</li>
        <li><b>Coins per round</b>: a chart of the last 20 rounds, with coins before and after bonuses side by side.</li>
        <li><b>Recent rounds</b>: the last 10 rounds, with each one's length, base coins and total coins.</li>
        <li><b>My Tsum</b>: which Tsum is playing, with a <b>Change My Tsum</b> button right below (<Link to="/companion/tsum-select">Tsum Select</Link>).</li>
      </ul>
      <p>
        For long-term charts on your own computer, <Link to="/stats-site">Tsum Tsum Stats</Link> uses the same round data.
      </p>
    </Feature>
  ),
  fleet: (
    <Feature
      id="fleet"
      tone="jade"
      kicker="Fleet"
      title="Every device on one screen"
      only
      media={
        <>
          <Desk shot={shots.fleet} tone="jade" tilt={-0.6} />
          <div className="felt-grid" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 26}}>
            <Phone shot={shots.bulk} tone="periwinkle" tilt={1} />
            <Howto video={videos.fleet} tone="marigold" />
          </div>
        </>
      }>
      <p>
        See all your phones, tablets and emulators in one list, each showing what it's doing right now: "Playing
        Mickey Mouse · Round 12", "Sending hearts", "Round 31: 1,855 coins". Filter the list by Active, Idle or
        Offline.
      </p>
      <ul style={{margin: 0, paddingLeft: 22}}>
        <li>Pause, resume or stop a device, or use <b>Stop after round</b> to let the current round finish first.</li>
        <li>Long-press to select several devices and control them all at once.</li>
        <li>See each device's speed, with a warning when it's slower than it was after its last restart.</li>
        <li><b>Restart when slow</b> restarts a slow device for you, with a cooldown and a daily limit.</li>
        <li>On the web dashboard, switch to a sortable table and see rounds and coins totalled across all devices.</li>
      </ul>
    </Feature>
  ),
};

/** Cards that take the full width; the others share rows. */
const wideAddons: AddonId[] = ['select'];

/** The add-on cards in order: runs of small cards share a grid, a wide one gets its own row. */
function AddonCards() {
  const rows: AddonId[][] = [];
  for (const {id} of addons) {
    const last = rows[rows.length - 1];
    if (last && !wideAddons.includes(id) && !wideAddons.includes(last[0])) last.push(id);
    else rows.push([id]);
  }
  return rows.map((ids) =>
    wideAddons.includes(ids[0]) ? (
      <React.Fragment key={ids[0]}>{addonCards[ids[0]]}</React.Fragment>
    ) : (
      <div key={ids[0]} className="felt-grid" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: 32, alignItems: 'start'}}>
        {ids.map((id) => <React.Fragment key={id}>{addonCards[id]}</React.Fragment>)}
      </div>
    ),
  );
}

/** The short list near the top: one line for each add-on and feature, linked to its section. */
function Overview() {
  const groups = [
    {title: 'Add-ons', note: 'New things the script can do in the game.', list: addons},
    {title: 'In the app and on the web', note: 'See and control every device.', list: appFeatures},
  ];
  return (
    <section id="overview" aria-label="What Companion does">
      <Patch tone="surface" radius="34px" inset={8} style={{padding: 'clamp(24px, 3.4vw, 38px)', ['--thread' as string]: '#6c6890'}}>
        <h2 style={{fontSize: 34, marginBottom: 22}}>What you get, newest first</h2>
        <div className="co-overview">
          {groups.map((g) => (
            <div key={g.title}>
              <h3 style={{fontSize: 22}}>{g.title}</h3>
              <p className="co-overview__note">{g.note}</p>
              <ul>
                {g.list.map((f) => (
                  <li key={f.id}>
                    <span className={`co-overview__dot patch--${f.tone}`} aria-hidden="true" />
                    <span><a href={`#${f.id}`}>{f.title}</a> {f.short}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Patch>
    </section>
  );
}

export default function Companion(): React.JSX.Element {
  const {siteConfig} = useDocusaurusContext();
  const discord = siteConfig.customFields!.discordUrl as string;
  useBrokenLinks().collectAnchor('start');
  return (
    <FeltPage
      title="GAP Companion"
      description="Watch and steer every device running the Tsum Tsum script from your phone or browser: fleet controls, live stats, currency, presets and workflows.">
      <PageHead tone="jade" kicker="GAP Companion" title="Run every device from" accent="your pocket.">
        <p>
          GAP Companion is a phone app and web dashboard for every device running the Tsum Tsum script. See which ones
          are playing and how many coins each round earned, and change settings without walking over to the device. Make
          a preset once and apply it everywhere, and leave a workflow running overnight.
        </p>
        <p style={{marginTop: 12}}>
          Get it for Android, for iPhone through TestFlight, or use it in any browser. The script and GAP stay free;
          Companion is <b>$10 a month</b> for up to 3 linked devices, add-ons included, after a 7-day free trial (no
          card needed).
        </p>
        <CompanionGet style={{marginTop: 8}} />
        <p style={{marginTop: 4}}>
          <Link to="/guides/companion/connect">How to connect a device</Link>
        </p>
      </PageHead>

      <Overview />

      <section id="addons" style={{display: 'flex', flexDirection: 'column', gap: 36}}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start'}}>
          <div style={{display: 'flex', gap: 10, flexWrap: 'wrap'}}>
            <Kicker tone="rose">Add-ons</Kicker>
            <OnlyBadge />
          </div>
          <h2 style={{fontSize: 44}}>Add-ons that play along in the game</h2>
          <p style={{fontSize: 18, lineHeight: 1.6, maxWidth: '40em', color: 'var(--ground-ink-soft)'}}>
            Add-ons give the script new things to do in the game. They come with Companion and reach every linked
            device on their own; there's nothing to install by hand.
          </p>
        </div>

        <AddonCards />
      </section>

      {appFeatures.map(({id}) => <React.Fragment key={id}>{appSections[id]}</React.Fragment>)}

      <section id="compare" style={{display: 'flex', flexDirection: 'column', gap: 28}}>
        <Heading tone="periwinkle" kicker="Compare" title="The free script vs. the script with Companion" />
        <Patch tone="surface" radius="34px" inset={8} style={{padding: 'clamp(16px, 3vw, 28px)', ['--thread' as string]: '#6c6890', overflowX: 'auto'}}>
          <table className="felt-table" style={{display: 'table', width: '100%', borderCollapse: 'collapse', fontSize: 16, lineHeight: 1.5}}>
            <thead>
              <tr>
                <th scope="col" style={{textAlign: 'left', padding: '10px 12px'}}></th>
                <th scope="col" style={{textAlign: 'left', padding: '10px 12px'}}>Free script</th>
                <th scope="col" style={{textAlign: 'left', padding: '10px 12px'}}>With Companion</th>
              </tr>
            </thead>
            <tbody>
              {compare.map((r) => (
                <tr key={r.what} style={{borderTop: '1px solid var(--surface-rule)'}}>
                  <th scope="row" style={{textAlign: 'left', padding: '10px 12px', fontWeight: 700}}>
                    {r.what}
                    {r.addon && <AddonTag />}
                  </th>
                  <td style={{padding: '10px 12px'}}>{r.free}</td>
                  <td style={{padding: '10px 12px'}}>{r.companion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Patch>
      </section>

      <Patch id="start" tone="surface" radius="34px" inset={8} style={{padding: '30px 32px', maxWidth: 820, ['--thread' as string]: '#6c6890'}}>
        <h2 style={{fontSize: 30, marginBottom: 14}}>Get started</h2>
        <ol style={{lineHeight: 1.8, fontSize: 17, margin: 0, paddingLeft: 22}}>
          <li>
            Set up GAP and the script as usual with the <Link to="/starter">starter tool</Link>. Companion works alongside
            them; it doesn't play the game itself.
          </li>
          <li>
            Install the Android app, the iPhone app through TestFlight, or open the web dashboard. Sign in with Google,
            Apple, Discord or your email. Every version shows the same devices.
          </li>
          <li>
            On each device, open GAP's <b>Settings › GAP Companion › Link to GAP Companion</b>. It shows a QR code and a
            short code.
          </li>
          <li>
            In Companion, tap <b>+</b> and scan the QR code or type in the code. GAP confirms it's linked, and the
            device appears in your list.
          </li>
          <li>Start the script. Its stats, controls and Companion-only features appear automatically.</li>
        </ol>
        <p style={{marginTop: 18}}>
          For screenshots of each step, and help if a device won't link, see{' '}
          <Link to="/guides/companion/connect">Connect GAP to GAP Companion</Link>.
        </p>
        <p style={{marginTop: 18, color: 'var(--ground-ink-soft)'}}>
          GAP Companion is an Android app, an iPhone app (through TestFlight) and a web dashboard. It's $10 a month
          for up to 3 linked devices, after a 7-day free trial. Questions? Ask on the <a href={discord}><DiscordMark />Discord</a>.
        </p>
        <CompanionGet style={{marginTop: 20}} />
      </Patch>
    </FeltPage>
  );
}
