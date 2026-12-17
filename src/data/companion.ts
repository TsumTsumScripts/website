import type {Tone} from '@site/src/components/felt/Patch';

/**
 * What GAP Companion does, for the Companion page (src/pages/companion.tsx): the overview near the
 * top and the order of the sections below it. Both sort by `released`, newest first, so a new
 * entry can go anywhere in the list; on the same day, the one listed first wins.
 *
 * Each entry needs a section of the same id in companion.tsx (`addonCards` or `appSections`);
 * the typecheck fails without one. An add-on's id is the last part of its add-on id.
 */
const entries = [
  // Add-ons
  {id: 'resume', kind: 'addon', released: '2026-12-11', tone: 'periwinkle', title: 'Resume', short: 'Skips chores that just ran when you restart the script.'},
  {id: 'maintenance', kind: 'addon', released: '2026-12-09', tone: 'jade', title: 'Maintenance', short: 'Updates and restarts your devices for you.'},
  {id: 'logs', kind: 'addon', released: '2026-12-04', tone: 'marigold', title: 'Logs', short: "Downloads a device's logs to your phone."},
  {id: 'events', kind: 'addon', released: '2026-12-04', tone: 'rose', title: 'Monthly events', short: "Taps through the extra screens some events add."},
  {id: 'user-direction', kind: 'addon', released: '2026-10-16', tone: 'grape', title: 'Get unstuck', short: "Lets you show the script what to tap when it's stuck."},
  {id: 'currency-stats', kind: 'addon', released: '2026-10-15', tone: 'marigold', title: 'Currency', short: 'Shows how many medals, coins, rubies and hearts you have.'},
  {id: 'select', kind: 'addon', released: '2026-10-12', tone: 'rose', title: 'Tsum Select', short: 'Changes My Tsum from your phone and sets the skill to match.'},
  // In the app and the web dashboard
  {id: 'alerts', kind: 'app', released: '2026-10-06', tone: 'periwinkle', title: 'Alerts', short: 'Notifies you when a run stops or a device goes offline.'},
  {id: 'workflows', kind: 'app', released: '2026-10-04', tone: 'grape', title: 'Workflows', short: 'Runs a list of steps on each device.'},
  {id: 'presets', kind: 'app', released: '2026-10-04', tone: 'marigold', title: 'Presets', short: 'Applies saved settings to as many devices as you like.'},
  {id: 'settings', kind: 'app', released: '2026-10-02', tone: 'rose', title: 'Settings', short: 'Changes any script setting from your phone or browser.'},
  {id: 'stats', kind: 'app', released: '2026-10-02', tone: 'periwinkle', title: 'Live stats', short: 'Shows your coins and recent rounds as you play.'},
  {id: 'fleet', kind: 'app', released: '2026-10-02', tone: 'jade', title: 'All your devices', short: 'Lists every device and lets you control them together.'},
] as const satisfies readonly {
  id: string;
  kind: 'addon' | 'app';
  /** The day users could first get it, YYYY-MM-DD. Later improvements don't change it. */
  released: string;
  tone: Tone;
  title: string;
  /** One line for the overview. */
  short: string;
}[];

type Entry = (typeof entries)[number];
export type AddonId = Extract<Entry, {kind: 'addon'}>['id'];
export type AppId = Extract<Entry, {kind: 'app'}>['id'];

const newestFirst = <T extends {released: string}>(list: T[]): T[] =>
  [...list].sort((a, b) => b.released.localeCompare(a.released));

export const addons = newestFirst(entries.filter((e) => e.kind === 'addon'));
export const appFeatures = newestFirst(entries.filter((e) => e.kind === 'app'));
