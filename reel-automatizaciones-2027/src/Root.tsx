import React from 'react';
import {Composition, getStaticFiles} from 'remotion';
import {Reel} from './Reel';
import {FPS, TOTAL} from './timing';

// Si existe public/voz.(mp3|m4a|wav) se mezcla automáticamente.
const voice = getStaticFiles().find((f) => /^voz\.(mp3|m4a|wav)$/.test(f.name));

export const Root: React.FC = () => (
  <Composition
    id="Reel"
    component={Reel}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={TOTAL}
    defaultProps={{voiceFile: voice?.name ?? null, showSafeZones: false}}
  />
);
