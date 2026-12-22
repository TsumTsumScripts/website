import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Patch from './Patch';

/** Where to get GAP Companion: the Android APK, the iPhone app (App Store) and the web dashboard. */
export function useCompanionLinks(): {web: string; apk: string; appStore: string} {
  const f = useDocusaurusContext().siteConfig.customFields!;
  return {
    web: f.companionUrl as string,
    apk: f.companionApkUrl as string,
    appStore: f.companionAppStoreUrl as string,
  };
}

/** A row of buttons: Android, iPhone and the web dashboard. */
export default function CompanionGet({style}: {style?: React.CSSProperties}): React.JSX.Element {
  const links = useCompanionLinks();
  return (
    <div style={{display: 'flex', gap: 16, flexWrap: 'wrap', ...style}}>
      <Patch as="a" href={links.apk} tone="jade" className="fbtn">Get the Android app</Patch>
      <Patch as="a" href={links.appStore} tone="periwinkle" className="fbtn">Get the iPhone app</Patch>
      <Patch as="a" href={links.web} tone="surface" className="fbtn">Open the web dashboard</Patch>
    </div>
  );
}
