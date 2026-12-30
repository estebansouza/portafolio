import React from 'react';
import {Composition, getStaticFiles} from 'remotion';
import {Reel} from './Reel';
import {FPS, TOTAL} from './timing';
import {ReelV2} from './v2/Reel';
import {TOTAL as TOTAL_V2} from './v2/timing';

// Si existe public/voz.(mp3|m4a|wav) se mezcla automáticamente.
const voice = getStaticFiles().find((f) => /^voz\.(mp3|m4a|wav)$/.test(f.name));

// Foto de perfil opcional: public/foto.(jpg|png|webp)
const photo = getStaticFiles().find((f) => /^foto\.(jpe?g|png|webp)$/i.test(f.name));

export const Root: React.FC = () => (
  <>
  <Composition
    id="Reel"
    component={Reel}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={TOTAL}
    defaultProps={{voiceFile: voice?.name ?? null, showSafeZones: false}}
  />
  <Composition
    id="ReelV2"
    component={ReelV2}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={TOTAL_V2}
    defaultProps={{voiceFile: voice?.name ?? null, photoFile: photo?.name ?? null, showSafeZones: false}}
  />
  </>
);
