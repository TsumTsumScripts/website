import React from 'react';
import Patch, {Kicker} from '@site/src/components/felt/Patch';

/** The setup the script is tuned for. One wording, shown on the landing page and the starter page. */
export default function BestSetup({style}: {style?: React.CSSProperties}): React.JSX.Element {
  return (
    <Patch tone="periwinkle" radius="30px" inset={7} tilt={-0.8} style={{padding: '22px 26px', maxWidth: 820, display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start', ...style}}>
      <Kicker tone="surface">Recommended setup</Kicker>
      <p style={{fontSize: 22, fontWeight: 800, lineHeight: 1.3, margin: 0}}>An emulator running Android 12 at 540 × 960</p>
      <p style={{fontSize: 16, lineHeight: 1.6, margin: 0}}>
        The script was built and tested on this setup, so it's the most reliable one. Set the emulator's resolution to 540 × 960 portrait at 240 DPI. Phones and other screen sizes can also run it, but less reliably.
      </p>
    </Patch>
  );
}
