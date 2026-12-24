import React, {useEffect, useState} from 'react';
import Link from '@docusaurus/Link';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import Patch from './Patch';
import {useCompanionLinks} from './CompanionGet';

/** The holiday promotion code (a Stripe promotion code): 20% off the yearly Companion plan. */
export const HOLIDAY_CODE = 'HOLIDAY2026';
/** It runs to the end of January 31, 2027, Pacific time. Delete this file and its uses after that. */
const HOLIDAY_ENDS = Date.parse('2027-02-01T00:00:00-08:00');

/** True until the offer ends. Pages built before the end keep the offer in their HTML; it hides in the browser after. */
function useHolidayLive(): boolean {
  const [live, setLive] = useState(true);
  useEffect(() => setLive(Date.now() < HOLIDAY_ENDS), []);
  return live;
}

/** The code in a chip with a Copy button. */
function CodeChip(): React.JSX.Element {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(HOLIDAY_CODE).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <span className="holiday-code">
      <code>{HOLIDAY_CODE}</code>
      <button type="button" onClick={copy} aria-label={`Copy the code ${HOLIDAY_CODE}`}>
        {copied ? 'Copied' : 'Copy'}
      </button>
    </span>
  );
}

/** A strip above the felt header on every page, linking to the offer on /companion. */
export function HolidayStrip(): React.JSX.Element | null {
  if (!useHolidayLive()) return null;
  return (
    <Link to="/companion#holiday" className="holiday-strip">
      <span>
        Holiday offer for GAP Companion: get an extra 20% off the yearly plan with the code <b>{HOLIDAY_CODE}</b> until January 31.
      </span>
      <span className="holiday-strip__more">See the offer</span>
    </Link>
  );
}

/** The full offer: what it is, the code to copy and where to enter it. */
export function HolidayCard({style}: {style?: React.CSSProperties}): React.JSX.Element | null {
  const live = useHolidayLive();
  const {web} = useCompanionLinks();
  useBrokenLinks().collectAnchor('holiday');
  if (!live) return null;
  return (
    <Patch id="holiday" as="aside" tone="marigold" radius="40px 28px 44px 26px" inset={10} tilt={-0.6} className="holiday-card" style={style}>
      <span className="kicker holiday-card__kicker">Holiday offer · ends January 31, 2027</span>
      <h2>An extra 20% off the yearly Companion plan</h2>
      <p>
        The yearly plan already gives you two months free compared with paying monthly. Enter this code on the payment page when you
        subscribe to the yearly plan and you get another 20% off.
      </p>
      <CodeChip />
      <p className="holiday-card__small">
        To subscribe, open <b>Account</b> on the web dashboard or in the Android app. The iPhone app doesn't take payments, so iPhone
        users can subscribe on the web dashboard. The code works until the end of January 31, 2027.
      </p>
      <div>
        <Patch as="a" href={`${web.replace(/\/$/, '')}/account`} tone="grape" className="fbtn fbtn--sm">
          Subscribe on the web dashboard
        </Patch>
      </div>
    </Patch>
  );
}

/** One line for the end of a page's pricing text, pointing back to the card. */
export function HolidayNote(): React.JSX.Element | null {
  if (!useHolidayLive()) return null;
  return (
    <p className="holiday-note">
      Until January 31, the code <b>{HOLIDAY_CODE}</b> gives you an extra 20% off the yearly plan.{' '}
      <a href="#holiday">How to use the code</a>
    </p>
  );
}
