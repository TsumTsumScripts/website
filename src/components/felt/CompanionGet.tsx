import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Patch from './Patch';

/** Where to get GAP Companion: the Android APK, the iPhone app (a "pending App Store review" note until its link is set) and the web dashboard. */
export function useCompanionLinks(): {web: string; apk: string; testflight: string} {
  const f = useDocusaurusContext().siteConfig.customFields!;
  return {
    web: f.companionUrl as string,
    apk: f.companionApkUrl as string,
    testflight: (f.companionTestFlightUrl as string) || '',
  };
}

/** A row of buttons: Android, iPhone (when its link is set) and the web dashboard. */
export default function CompanionGet({style}: {style?: React.CSSProperties}): React.JSX.Element {
  const links = useCompanionLinks();
  return (
    <div style={{display: 'flex', gap: 16, flexWrap: 'wrap', ...style}}>
      <Patch as="a" href={links.apk} tone="jade" className="fbtn">Get the Android app</Patch>
      {links.testflight && <Patch as="a" href={links.testflight} tone="periwinkle" className="fbtn">Get the iPhone app</Patch>}
      <Patch as="a" href={links.web} tone="surface" className="fbtn">Open the web dashboard</Patch>
      {!links.testflight && <span className="kicker kicker--surface" style={{alignSelf: 'center'}}>iPhone app: pending App Store review</span>}
    </div>
  );
}
