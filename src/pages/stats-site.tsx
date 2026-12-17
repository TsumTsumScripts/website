import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import FeltPage from '@site/src/components/felt/FeltPage';
import PageHead from '@site/src/components/felt/PageHead';
import Patch, {type Tone} from '@site/src/components/felt/Patch';
import DiscordMark from '@site/src/components/felt/DiscordMark';
import Media from '@site/src/components/felt/Media';
import landing from '@site/src/data/landing';

const statsRepo = 'https://github.com/TsumTsumScripts/tsum-stats';

/** What the site does, one patch each. */
const parts: {title: string; tone: Tone; body: React.ReactNode}[] = [
  {
    title: 'Expected coins an hour',
    tone: 'marigold',
    body: (
      <>
        This is how much a Tsum earns in an hour after taking off the cost of items and evening out the luck of the +Coin bonus. The ± next to it shows how accurate the number is. You can see medals an hour too, including the time between rounds.
      </>
    ),
  },
  {
    title: 'Charts and tables',
    tone: 'jade',
    body: (
      <>
        The charts show your coins per day, where they came from and how your items, chain settings and skill type affect them. There's also a table of every round. You can filter everything by Tsum, device, date range or game version.
      </>
    ),
  },
  {
    title: 'A page for every Tsum',
    tone: 'periwinkle',
    body: (
      <>
        See which Tsums earn you the most and how often you played them each month. Each Tsum has its own page with results by setting, script version and device, and <b>Best settings</b> shows what worked best at its skill level.
      </>
    ),
  },
  {
    title: 'Head to head',
    tone: 'rose',
    body: (
      <>
        Pick two or more Tsums to compare them side by side. The best number in each row is marked, and a chart shows how each one did per day.
      </>
    ),
  },
  {
    title: 'Catalog and cost to max',
    tone: 'marigold',
    body: (
      <>
        The catalog has every Tsum in the international and Japanese games. It uses your latest Tsum List to show which ones you own and their levels. <b>Cost to max</b> adds up the boxes you still need to buy and estimates how many days that will take.
      </>
    ),
  },
  {
    title: 'Global stats and presets',
    tone: 'jade',
    body: (
      <>
        If you press <b>Contribute</b>, your rounds are added to the global stats at <a href="https://tsumstats.page">tsumstats.page</a>. Device names are never sent. The site also has a gallery where players share their presets.
      </>
    ),
  },
  {
    title: 'Sharing your stats',
    tone: 'grape',
    body: (
      <>
        You can copy any panel as a picture to paste into Discord, or publish a read-only copy of your stats to GitHub Pages. If you link your computer to <Link to="/companion">GAP Companion</Link>, you can open them on your phone. Your stats stay on your computer unless you choose to share them.
      </>
    ),
  },
  {
    title: 'Themes and language',
    tone: 'surface',
    body: (
      <>
        Themes include Winter Village, Frosted Hearth, Halloween and Ember, plus Midnight and Daylight Felt, which look like this site. Tsum names can be in English or Japanese.
      </>
    ),
  },
];

export default function StatsSite(): React.JSX.Element {
  const {siteConfig} = useDocusaurusContext();
  const discord = siteConfig.customFields!.discordUrl as string;
  const repo = siteConfig.customFields!.repoUrl as string;
  return (
    <FeltPage title="Tsum Tsum Stats" description="A website on your own computer with charts of your Tsum Tsum rounds and a catalog of your collection.">
      <PageHead tone="periwinkle" kicker="Tsum Tsum Stats" title="Charts for your" accent="rounds">
        <p>
          Tsum Tsum Stats is a small program that turns the script's{' '}
          <Link to="/features/stats">round stats</Link> and <Link to="/features/tsumlist">Tsum List</Link> into a website
          on your own computer. You can see which Tsum earns the most coins per second and what it will cost to max the rest of your collection. It comes with the <Link to="/starter">starter tool</Link>, so you don't need to install it separately. Your data stays on your computer.
        </p>
        <div style={{display: 'flex', gap: 16, flexWrap: 'wrap'}}>
          <Patch as="a" href={`${repo}/releases/latest`} tone="marigold" className="fbtn">Download the starter tool</Patch>
          <Patch as={Link} to="/starter" tone="jade" className="fbtn">How the starter works</Patch>
          <Patch as="a" href={statsRepo} tone="surface" className="fbtn">Read the source</Patch>
        </div>
      </PageHead>

      <div className="felt-grid" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))'}}>
        {landing.statsShots.map((s, i) => (
          <Patch key={s.id} tone={(['periwinkle', 'rose', 'jade'] as Tone[])[i % 3]} radius="34px" inset={9} tilt={[-1.2, 1, -0.6][i % 3]} style={{padding: 18}}>
            <Media id={s.id} alt={s.alt} hint={s.capture} aspect="16 / 10" />
          </Patch>
        ))}
      </div>

      <Patch tone="surface" radius="34px" inset={8} style={{padding: '30px 32px', maxWidth: 820, ['--thread' as string]: '#6c6890'}}>
        <h2 style={{fontSize: 30, marginBottom: 14}}>What it needs</h2>
        <ul style={{lineHeight: 1.8, fontSize: 17, margin: 0, paddingLeft: 22}}>
          <li>A computer running Windows, macOS or Linux. The site runs there and opens in your browser.</li>
          <li>
            The <Link to="/starter">starter tool</Link>. The first time it runs it asks to download Tsum Tsum Stats (about 25 MB) and checks that the download is intact. It also fetches Google's <code>adb</code>, which it uses to copy
            files off your devices, unless your computer already has one.
          </li>
          <li>
            The Tsum script with <b>Record round stats</b> on, on the General tab. It's on by default. If you turn it off, the script doesn't read the score screen and there won't be any coins to chart.
          </li>
          <li>
            For the Catalog, a <Link to="/features/tsumlist">Tsum List export</Link> from the Chores tab.
          </li>
          <li>
            For live updates, the GAP app on an emulator on the same computer. A phone or another computer works too, with a
            setting explained in the program's Help.
          </li>
        </ul>
      </Patch>

      <div>
        <h2 style={{fontSize: 34, marginBottom: 22}}>What it does</h2>
        <div className="felt-grid" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))'}}>
          {parts.map((p, i) => (
            <Patch key={p.title} tone={p.tone} radius="30px" inset={7} tilt={[-0.8, 0.6, -0.4][i % 3]} style={{padding: '24px 26px', display: 'flex', flexDirection: 'column', gap: 10}}>
              <h3 style={{fontSize: 22}}>{p.title}</h3>
              <p style={{fontSize: 16, lineHeight: 1.6, margin: 0}}>{p.body}</p>
            </Patch>
          ))}
        </div>
      </div>

      <Patch tone="surface" radius="34px" inset={8} style={{padding: '30px 32px', maxWidth: 820, ['--thread' as string]: '#6c6890'}}>
        <h2 style={{fontSize: 30, marginBottom: 14}}>Get started</h2>
        <ol style={{lineHeight: 1.8, fontSize: 17, margin: 0, paddingLeft: 22}}>
          <li>
            Download the <Link to="/starter">starter tool</Link>, extract it and run <b>Start-Windows</b>, or{' '}
            <b>Start-Linux</b> on macOS and Linux.
          </li>
          <li>The first time, let it download Tsum Tsum Stats and <code>adb</code>. Later starts skip this.</li>
          <li>
            The starter page opens in your browser. Press <b>Stats site ↗</b> at the top, or go to{' '}
            <code>http://127.0.0.1:8090</code>.
          </li>
          <li>
            Open <b>Help</b> and copy the address it shows. In the GAP app, paste it into <b>Settings › Script events</b> and tap <b>Apply</b>. New rounds will show up as they finish.
          </li>
          <li>
            To add older rounds, go to the starter page. <b>Export logs &amp; stats › Import round stats into Stats</b> copies
            them off the device you picked. <b>Help › Import from devices</b> on the Stats site does the same for several
            devices. You can also drop <code>stats_*.csv</code> files on the page. Rounds you already have won't be counted twice.
          </li>
          <li>To fill in the Catalog, run a Tsum List export and import it the same way.</li>
        </ol>
        <p style={{marginTop: 18, color: 'var(--ground-ink-soft)'}}>
          Keep the starter's terminal window open while you use either page. Pressing <b>Stop</b> on the starter page stops both.
          Questions? Ask in the{' '}
          <a href={discord}><DiscordMark />Discord</a>.
        </p>
      </Patch>
    </FeltPage>
  );
}
