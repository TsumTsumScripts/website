import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import FeltPage from '@site/src/components/felt/FeltPage';
import Patch, {Kicker, type Tone} from '@site/src/components/felt/Patch';
import FeltAccent from '@site/src/components/felt/FeltAccent';
import DiscordMark from '@site/src/components/felt/DiscordMark';
import Media from '@site/src/components/felt/Media';
import BestSetup from '@site/src/components/felt/BestSetup';
import {HolidayCard} from '@site/src/components/felt/HolidayOffer';
import {features} from '@site/src/data/features';
import landing from '@site/src/data/landing';

const steps: {title: string; body: React.ReactNode; tone: Tone}[] = [
  {
    title: 'Get the starter tool',
    body: (
      <>
        Download the <Link to="/starter">starter tool</Link> on your computer, extract it and run <b>Start-Windows</b>{' '}
        (or <b>Start-Linux</b> on macOS and Linux). A page opens in your browser.
      </>
    ),
    tone: 'marigold',
  },
  {
    title: 'Start the service',
    body: 'Pick your phone or emulator on that page and press Start service. Android only lets a computer start GAP\'s helper, so do this again after the device restarts.',
    tone: 'jade',
  },
  {
    title: 'Install GAP and the script',
    body: 'If you don\'t have GAP yet, press Install the latest APK on the same page. Tap Add when GAP offers the Tsum Tsum library, then add Tsum Tsum from GAP\'s Library.',
    tone: 'rose',
  },
  {
    title: 'Choose your settings and press Play',
    body: 'Pick a skill and turn on the chores you want. Then open Tsum Tsum and tap Play on the floating bar.',
    tone: 'periwinkle',
  },
];

/** The Companion teaser's add-ons, one card each. */
const companionAddons: {title: string; body: string; tone: Tone}[] = [
  {title: 'Tsum Select', tone: 'rose', body: 'Lets you change My Tsum from your phone and sets the skill to match.'},
  {title: 'Currency', tone: 'marigold', body: 'Shows how many medals, coins, rubies and hearts you have.'},
  {title: 'Get unstuck', tone: 'grape', body: 'Lets you show the script what to tap when it\'s stuck on a screen.'},
  {title: 'Maintenance', tone: 'jade', body: 'Updates GAP and your scripts, then restarts your devices for you.'},
];

const tilts = ['felt-tilt-a', 'felt-tilt-b', 'felt-tilt-c', 'felt-tilt-d', 'felt-tilt-e', 'felt-tilt-f'];
const cardTones: Tone[] = ['grape', 'rose', 'jade', 'marigold', 'periwinkle', 'grape'];

function Heading({tone, kicker, title}: {tone: Tone; kicker: string; title: string}) {
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start'}}>
      <Kicker tone={tone}>{kicker}</Kicker>
      <h2 style={{fontSize: 40}}>{title}</h2>
    </div>
  );
}

const section = {display: 'flex', flexDirection: 'column', gap: 32} as const;

export default function Home(): React.JSX.Element {
  const {siteConfig} = useDocusaurusContext();
  const discord = siteConfig.customFields!.discordUrl as string;
  const repo = siteConfig.customFields!.repoUrl as string;
  const cards = landing.landingFeatureKeys.map((k) => features.find((f) => f.key === k)!);

  return (
    <FeltPage description="An auto-player for Disney Tsum Tsum: chains, skills, bubbles, hearts, boxes and stats.">
      <section
        style={{
          position: 'relative',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
          gap: 56,
          alignItems: 'center',
          paddingTop: 24,
        }}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'flex-start'}}>
          <Patch tone="jade" radius="999px" inset={4} tilt={-2} lift={3} style={{padding: '7px 18px', fontWeight: 700, fontSize: 14}}>
            Runs on GAP · General Automation Platform
          </Patch>
          <h1 style={{fontSize: 'clamp(44px, 6.4vw, 72px)'}}>
            Auto-play for{' '}
            <Patch as="span" tone="rose" radius="22px 40px 26px 44px" inset={3} tilt={-2.5} lift={4} style={{display: 'inline-block', padding: '2px 18px 10px'}}>
              Tsum Tsum

            </Patch>
          </h1>
          <p style={{fontSize: 19, lineHeight: 1.6, maxWidth: '32em', color: 'var(--ground-ink-soft)'}}>
            This script plays Disney Tsum Tsum for you on an Android phone or emulator. It can also send hearts, collect your mail and buy boxes between rounds.
          </p>
          <div style={{display: 'flex', gap: 16, flexWrap: 'wrap'}}>
            <Patch as="a" href="#start" tone="marigold" className="fbtn">Get started</Patch>
            <Patch as="a" href="#video" tone="grape" className="fbtn">Watch the trailer</Patch>
          </div>
        </div>
        <Patch tone="periwinkle" radius="36px 48px 32px 52px" inset={10} tilt={2} style={{padding: 22, justifySelf: 'center'}}>
          <Media id={landing.hero.id} alt={landing.hero.alt} hint={landing.hero.capture} />
        </Patch>
        <FeltAccent kind="medal" width={118} top={-10} right={-6} rotate={12} />
      </section>

      <section id="video" style={section}>
        <Heading tone="grape" kicker="Trailer" title="A quick look at the script" />
        <Patch tone="grape" radius="48px" inset={9} style={{padding: 22}}>
          <Media id={landing.trailer.id} alt="The Tsum Tsum script trailer" hint={landing.trailer.brief} aspect="16 / 9" seconds={landing.trailer.seconds} poster />
        </Patch>
      </section>

      <Patch
        as="section"
        tone="jade"
        radius="48px 120px 56px 140px"
        inset={11}
        style={{maxWidth: 960, padding: 'clamp(32px, 5vw, 60px)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32, alignItems: 'start'}}>
        <FeltAccent kind="medal" width={84} top={-38} right={64} rotate={-10} />
        <div style={{display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start'}}>
          <span className="kicker kicker--surface">What it does</span>
          <h2 style={{fontSize: 40}}>How the script plays</h2>
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 14, fontSize: 17, lineHeight: 1.65}}>
          <p>
            The script runs inside the GAP app. It looks at the board, draws the chains it finds and uses your Tsum's skill when the gauge is full. You can set how many rounds it plays.
          </p>
          <p>
            Between rounds it can do chores like sending hearts, buying boxes and raising level caps. It also saves the score and coins from every round to a file.
          </p>
        </div>
      </Patch>

      <section id="play" style={section}>
        <Heading tone="rose" kicker="Watch it play" title="Clips of the script playing" />
        <div className="felt-grid" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))'}}>
          {landing.playClips.map((c, i) => (
            <Patch key={c.id} tone={cardTones[(i + 1) % cardTones.length]} radius="30px" inset={7} tilt={[-1.4, 1, -0.6, 1.2][i]} hover style={{padding: 14}}>
              <Media id={c.id} alt={c.alt} hint={c.capture} aspect="9 / 16" />
            </Patch>
          ))}
        </div>
      </section>

      <section id="start" style={section}>
        <Heading tone="marigold" kicker="How to get started" title="Start with the starter tool" />
        <p style={{fontSize: 18, lineHeight: 1.6, maxWidth: '40em', marginTop: -12}}>
          You'll need a computer to set things up. The starter tool is a small download that opens a page in your browser. From there you can start GAP's service on your phone or emulator and install the app if you don't have it yet.
        </p>
        <BestSetup />
        <div style={{display: 'flex', gap: 16, flexWrap: 'wrap'}}>
          <Patch as="a" href={`${repo}/releases/latest`} tone="marigold" className="fbtn">Download the starter tool</Patch>
          <Patch as={Link} to="/starter" tone="surface" className="fbtn">How the starter works</Patch>
        </div>
        <ol className="felt-grid" style={{listStyle: 'none', margin: 0, padding: 0, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 26}}>
          {steps.map((s, i) => (
            <Patch as="li" key={s.title} tone={s.tone} radius="32px" inset={9} tilt={[-1.6, 1.2, -0.8, 1.8][i]} style={{padding: '30px 26px', display: 'flex', flexDirection: 'column', gap: 14}}>
              <span style={{width: 52, height: 52, borderRadius: '50%', background: 'var(--surface)', color: 'var(--ground-ink)', boxShadow: '0 3px 0 var(--edge)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: 24}}>
                {i + 1}
              </span>
              <h3 style={{fontSize: 23}}>{s.title}</h3>
              <p style={{fontSize: 16, lineHeight: 1.6}}>{s.body}</p>
            </Patch>
          ))}
        </ol>
      </section>

      <section id="features" style={section}>
        <Heading tone="rose" kicker="Features" title="What the script can do" />
        <div className="felt-grid" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))'}}>
          {cards.map((f, i) => (
            <Patch key={f.key} as={Link} to={`/features/${f.key}`} tone={cardTones[i]} radius="34px" inset={9} hover className={tilts[i]} style={{padding: '18px 18px 28px', display: 'flex', flexDirection: 'column', gap: 18, textDecoration: 'none'}}>
              {f.hero && <Media id={f.hero.id} alt={f.hero.alt} hint={f.hero.capture} aspect="16 / 10" zoom={false} />}
              <div style={{padding: '0 10px', display: 'flex', flexDirection: 'column', gap: 8}}>
                <h3 style={{fontSize: 23}}>{f.title}</h3>
                <p style={{fontSize: 16, lineHeight: 1.6}}>{f.card}</p>
              </div>
            </Patch>
          ))}
        </div>
        <div>
          <Patch as={Link} to="/features" tone="surface" className="fbtn">All {features.length} features</Patch>
        </div>
      </section>

      <section id="companion" style={section}>
        <Heading tone="jade" kicker="GAP Companion · New" title="Control your devices from your phone" />
        <p style={{fontSize: 18, lineHeight: 1.6, maxWidth: '40em', marginTop: -12}}>
          GAP Companion is an Android app, iPhone app and web dashboard for the devices running the script. You can check their stats, change their settings and set up workflows for them. It also includes add-ons that give the script new things to do in the game.
        </p>
        <ul className="felt-grid" style={{listStyle: 'none', margin: 0, padding: 0, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 26}}>
          {companionAddons.map((a, i) => (
            <Patch as="li" key={a.title} tone={a.tone} radius="32px" inset={9} tilt={[-1.2, 0.9, -0.6, 0.7][i]} style={{padding: '26px 26px', display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start'}}>
              <span className="kicker addon-kicker">Add-on</span>
              <h3 style={{fontSize: 23}}>{a.title}</h3>
              <p style={{fontSize: 16, lineHeight: 1.6}}>{a.body}</p>
            </Patch>
          ))}
        </ul>
        <div style={{display: 'flex', gap: 16, flexWrap: 'wrap'}}>
          <Patch as={Link} to="/companion" tone="jade" className="fbtn">About GAP Companion</Patch>
          <Patch as={Link} to="/companion/tsum-select" tone="surface" className="fbtn">About Tsum Select</Patch>
        </div>
        <HolidayCard />
      </section>

      <Patch
        as="section"
        tone="marigold"
        radius="120px 56px 140px 48px"
        inset={11}
        tilt={-1}
        style={{maxWidth: 880, padding: 'clamp(36px, 5vw, 64px)', display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'flex-start'}}>
        <FeltAccent kind="coin" width={96} top={-30} right={40} rotate={14} />
        <FeltAccent kind="medal" width={58} bottom={30} right={24} rotate={-12} />
        <h2 style={{fontSize: 38}}>Ask questions on Discord</h2>
        <p style={{fontSize: 18, lineHeight: 1.6, maxWidth: '34em'}}>
          The GAP Discord is the place to get help, ask which settings to use or report a problem. People also share their presets there.
        </p>
        <div style={{display: 'flex', gap: 16, flexWrap: 'wrap'}}>
          <Patch as="a" href={discord} tone="grape" className="fbtn"><DiscordMark />Join the Discord</Patch>
          <Patch as={Link} to="/features" tone="jade" className="fbtn">See all features</Patch>
          <Patch as={Link} to="/whats-new" tone="surface" className="fbtn">What's new in 6.0</Patch>
        </div>
      </Patch>
    </FeltPage>
  );
}
