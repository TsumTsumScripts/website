import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import FeltPage from '@site/src/components/felt/FeltPage';
import PageHead from '@site/src/components/felt/PageHead';
import Patch, {Kicker, type Tone} from '@site/src/components/felt/Patch';
import DiscordMark from '@site/src/components/felt/DiscordMark';
import CompanionGet from '@site/src/components/felt/CompanionGet';
import {HolidayCard, HolidayNote} from '@site/src/components/felt/HolidayOffer';
import Media from '@site/src/components/felt/Media';
import landing from '@site/src/data/landing';
import {addons, appFeatures, type AddonId, type AppId} from '@site/src/data/companion';

const shots = landing.companionShots;
const videos = landing.companionVideos;
const selectShots = landing.selectShots;

/** The free script next to the script with Companion. */
const compare: {what: string; free: string; companion: string; addon?: boolean}[] = [
  {what: 'Auto-play, skills, bubbles, chores', free: 'Yes', companion: 'Yes'},
  {what: 'Settings and presets', free: 'On the device', companion: 'From your phone or browser, for all devices'},
  {what: 'Round stats', free: 'A file on the device', companion: 'Live totals, a coins chart and recent rounds'},
  {what: 'Medals, coins, rubies and hearts', free: 'No', companion: 'Shown on the Stats tab', addon: true},
  {what: 'Start, pause and stop', free: 'From the Quick Bar on the device', companion: 'Any device, or all of them at once'},
  {what: 'Change My Tsum', free: 'No', companion: 'From your phone or in a workflow', addon: true},
  {what: 'Set the skill for each Tsum', free: 'Set it by hand', companion: 'Automatic', addon: true},
  {what: 'Workflows', free: 'No', companion: 'Yes'},
  {what: 'Alerts on your phone', free: 'No', companion: 'Yes'},
  {what: 'Get the script unstuck from your phone', free: 'No', companion: 'Yes', addon: true},
  {what: 'Update and restart your devices', free: 'By hand', companion: 'With Maintenance', addon: true},
  {what: 'Chores after a stop and start', free: 'All of them run again first', companion: 'Only the ones that are due', addon: true},
  {what: 'Monthly event screens', free: 'May need your help', companion: 'Yes', addon: true},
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
    <AddonCard id="resume" tone="periwinkle" title="Restart without repeating chores" tilt={0.5}>
      <p style={{fontSize: 17, lineHeight: 1.65}}>
        Normally the script runs all its chores before the first round, even if you only stopped it for a minute. With this add-on it remembers when each chore last ran and goes back to playing if none are due.
      </p>
      <p style={{fontSize: 16, lineHeight: 1.6}}>
        A <b>Chores</b> card on the Stats tab shows when each chore will run next. To run them all right away, press <b>Run chores now</b>.
      </p>
    </AddonCard>
  ),
  maintenance: (
    <AddonCard id="maintenance" tone="jade" title="Maintenance" tilt={-0.4}>
      <p style={{fontSize: 17, lineHeight: 1.65}}>
        Choose the devices you want and press <b>Run</b>. Each device then goes through these steps:
      </p>
      <ol className="addon-steps">
        <li><span><b>Stops the script</b> once its round is over.</span></li>
        <li><span><b>Updates GAP</b> when a newer build is out.</span></li>
        <li><span><b>Checks for script and add-on updates.</b></span></li>
        <li><span><b>Restarts the device.</b></span></li>
      </ol>
      <p style={{fontSize: 16, lineHeight: 1.6}}>
        If you tick <b>Start again afterwards</b>, the script starts again once the device is back. Workflows start from their first step. You can follow the progress on each device's card and cancel if you need to.
      </p>
    </AddonCard>
  ),
  logs: (
    <AddonCard id="logs" tone="marigold" title="Get a device's logs" tilt={0.4}>
      <p style={{fontSize: 17, lineHeight: 1.65}}>
        If something went wrong, press <b>Get logs</b> on the device's page to download its logs and issue reports as a zip file. This works in the app and on the web dashboard.
      </p>
      <p style={{fontSize: 16, lineHeight: 1.6}}>
        You can also create a link to send to someone who's helping you. Links last 1 or 7 days and can be turned off early. They aren't available during the free trial.
      </p>
    </AddonCard>
  ),
  events: (
    <AddonCard id="events" tone="rose" title="Monthly event screens" tilt={-0.5}>
      <p style={{fontSize: 17, lineHeight: 1.65}}>
        Some monthly events add extra screens before a round. This add-on picks a mission and presses Play for you so the script can keep playing during the event.
      </p>
      <p style={{fontSize: 16, lineHeight: 1.6}}>
        If a mission needs a different My Tsum, you'll get a request on your phone to change it.
      </p>
    </AddonCard>
  ),
  'user-direction': (
    <AddonCard id="user-direction" tone="grape" title="Help the script when it's stuck" tilt={0.6}>
      <p style={{fontSize: 17, lineHeight: 1.65}}>
        When the script doesn't recognize a screen, it can ask you what to do:
      </p>
      <ol className="addon-steps">
        <li><span>The script waits and sends <b>a screenshot</b> to your phone.</span></li>
        <li><span>You <b>tap or drag</b> on the screenshot to show it what to do.</span></li>
        <li><span>You press <b>Continue</b> and the script takes over again.</span></li>
      </ol>
      <p style={{fontSize: 16, lineHeight: 1.6}}>If nobody answers within 10 minutes, the script tries to get past the screen by itself.</p>
      <Phone shot={shots.direct} tone="surface" tilt={1} />
    </AddonCard>
  ),
  'currency-stats': (
    <AddonCard id="currency-stats" tone="marigold" title="Keep track of your coins and rubies" tilt={-0.6}>
      <p style={{fontSize: 17, lineHeight: 1.65}}>
        The script reads your medals, coins, rubies and hearts after each round and shows them on the Stats tab. You can see if you have enough for a box without opening the game. It also saves each day's balances to a file on the device.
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
          Tsum Select lets you change My Tsum from your phone. If you give a Tsum a default preset, the script also switches to that preset's skill whenever you change to that Tsum. A notice above the Quick Bar tells you what changed.
        </p>
        <ul style={{margin: 0, paddingLeft: 22}}>
          <li>Works from the app and the web dashboard</li>
          <li>Sets the skill for each Tsum automatically</li>
          <li>Can play a different Tsum on each loop of a workflow</li>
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
        <h2 style={{fontSize: 34}}>Get notified on your phone</h2>
        <p style={{fontSize: 17, lineHeight: 1.65, maxWidth: '44em'}}>
          Companion can notify you when a device goes offline, a run stops, a chore finishes or a workflow ends. You can turn off the alerts you don't need.
        </p>
      </Patch>
    </section>
  ),
  workflows: (
    <Feature
      id="workflows"
      tone="grape"
      kicker="Workflows"
      title="Automate a routine with workflows"
      only
      media={
        <>
          <Desk shot={shots.workflow} tone="grape" tilt={0.5} />
          <Desk shot={shots.assign} tone="surface" tilt={-0.8} />
          <Howto video={videos.workflow} tone="rose" />
        </>
      }>
      <p>
        A workflow is a list of steps that a device runs in order. Each device you assign it to keeps its own copy, which means it will keep running while your phone is off.
      </p>
      <ul style={{margin: 0, paddingLeft: 22}}>
        <li><b>Select Tsum</b> can use a different Tsum for each loop and each device. You can copy one device's choices to the others.</li>
        <li><b>Skill</b> sets a skill or applies one of your presets. It can be different on each loop.</li>
        <li>Other steps: <b>Play rounds</b>, <b>Send hearts</b>, <b>Receive hearts</b>, <b>Restart app</b>, <b>Restart device</b> and <b>Restart if slow</b>.</li>
        <li><b>Loop</b> repeats the steps forever or a set number of times. <b>Stop</b> ends the workflow.</li>
        <li>The editor warns you about steps that will never run, empty settings and devices that can't run the workflow.</li>
        <li>Each device card shows its progress, for example "Loop 2 · Step 4 of 5 · Play rounds · 4/10 rounds".</li>
      </ul>
      <p>
        The <Link to="/guides/companion/workflows">workflows guide</Link> explains every step and has four examples you can copy.
      </p>
    </Feature>
  ),
  presets: (
    <Feature
      id="presets"
      tone="marigold"
      kicker="Presets"
      title="Use the same presets on every device"
      only
      media={
        <div className="felt-grid" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 26}}>
          <Phone shot={shots.preset} tone="marigold" tilt={-1} />
          <Phone shot={shots.applied} tone="jade" tilt={1} />
          <Howto video={videos.presets} tone="periwinkle" />
        </div>
      }>
      <p>
        The script already lets you save presets on a device. With Companion they're saved to your account and shared by every device running the Tsum script.
      </p>
      <ul style={{margin: 0, paddingLeft: 22}}>
        <li>A preset only needs the settings you care about. Any setting you leave out goes back to its default when you apply it.</li>
        <li>Apply a preset from a device's Settings tab, or select several devices and apply it to all of them.</li>
        <li>Afterwards you'll see which devices it was applied to and which were offline or running another script.</li>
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
      title="Change settings remotely"
      only
      media={<Desk shot={shots.settings} tone="rose" tilt={-0.5} />}>
      <p>
        The Settings tab has all the settings you'd find in the script, grouped the same way. Changes are sent to the device right away.
      </p>
      <ul style={{margin: 0, paddingLeft: 22}}>
        <li>Each change is marked Pending, Syncing or Synced so you know if the device has it yet.</li>
        <li>Round settings change from the next round, the same as when you use the Quick Bar.</li>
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
      title="Live round stats"
      only
      media={
        <>
          <Desk shot={shots.stats} tone="periwinkle" tilt={0.5} />
          <Phone shot={shots.device} tone="rose" tilt={-1} />
        </>
      }>
      <p>Each device has a Stats tab that updates when a round ends.</p>
      <ul style={{margin: 0, paddingLeft: 22}}>
        <li><b>Totals</b>: rounds, coins earned, medals, best round and average coins since you last reset them. You can still see these when the device is offline.</li>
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
      title="See all your devices in one list"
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
        The list has all your phones, tablets and emulators and shows what each one is doing, such as "Playing Mickey Mouse · Round 12" or "Sending hearts". You can filter it by Active, Idle or Offline.
      </p>
      <ul style={{margin: 0, paddingLeft: 22}}>
        <li>Pause, resume or stop a device, or use <b>Stop after round</b> to let the current round finish first.</li>
        <li>Long-press to select several devices and control them all at once.</li>
        <li>Check each device's speed. You'll get a warning if it has slowed down since its last restart.</li>
        <li><b>Restart when slow</b> restarts a slow device for you. It has a cooldown and a daily limit.</li>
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
        <h2 style={{fontSize: 34, marginBottom: 6}}>What Companion can do</h2>
        <p style={{fontSize: 17, marginBottom: 22}}>The newest features are at the top of each list.</p>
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
      description="GAP Companion is a phone app and web dashboard for controlling the devices that run the Tsum Tsum script.">
      <PageHead tone="jade" kicker="GAP Companion" title="Control your devices from" accent="your phone">
        <p>
          GAP Companion is a phone app and web dashboard for every device running the Tsum Tsum script. You can check what each device is doing, see how many coins it's earning and change its settings from wherever you are.
        </p>
        <p style={{marginTop: 12}}>
          Get it for Android or iPhone, or use it in any browser. The script and GAP stay free.
          Companion is <b>$10 a month</b> or <b>$100 a year</b> for up to 4 linked devices, add-ons included, after a 7-day free trial (no
          card needed). You can add more devices for $2 a month each, or $24 a year each on the yearly plan.
        </p>
        <CompanionGet style={{marginTop: 8}} />
        <p style={{marginTop: 4}}>
          <Link to="/guides/companion/connect">How to connect a device</Link>
        </p>
      </PageHead>

      <HolidayCard />

      <Overview />

      <section id="addons" style={{display: 'flex', flexDirection: 'column', gap: 36}}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start'}}>
          <div style={{display: 'flex', gap: 10, flexWrap: 'wrap'}}>
            <Kicker tone="rose">Add-ons</Kicker>
            <OnlyBadge />
          </div>
          <h2 style={{fontSize: 44}}>Companion add-ons</h2>
          <p style={{fontSize: 18, lineHeight: 1.6, maxWidth: '40em', color: 'var(--ground-ink-soft)'}}>
            Add-ons give the script new things to do in the game. They're included with Companion and install themselves on every device you link.
          </p>
        </div>

        <AddonCards />
      </section>

      {appFeatures.map(({id}) => <React.Fragment key={id}>{appSections[id]}</React.Fragment>)}

      <section id="compare" style={{display: 'flex', flexDirection: 'column', gap: 28}}>
        <Heading tone="periwinkle" kicker="Compare" title="Free script vs. Companion" />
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
            Set up GAP and the script as usual with the <Link to="/starter">starter tool</Link>. You need both, because Companion controls the script and doesn't play the game itself.
          </li>
          <li>
            Install the Android app or open the web dashboard. Sign in with Google, Discord or your email. Both show the
            same devices.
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
          GAP Companion is an Android app, an iPhone app and a web dashboard. It's $10 a month
          or $100 a year for up to 4 linked devices, after a 7-day free trial. More devices are $2 a month each, or $24 a year each on the yearly plan. If you have questions, ask on the <a href={discord}><DiscordMark />Discord</a>.
        </p>
        <HolidayNote />
        <CompanionGet style={{marginTop: 20}} />
      </Patch>
    </FeltPage>
  );
}
