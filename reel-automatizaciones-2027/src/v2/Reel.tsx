import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {C, SANS} from '../theme';
import {frames, SECONDS} from './timing';
import {Gancho} from './Gancho';
import {Claves} from './Claves';
import {Reflexion} from './Reflexion';
import {Cierre} from './Cierre';

export type Props = {voiceFile: string | null; photoFile: string | null; showSafeZones: boolean};

/** La escena nueva se abre como un círculo sobre la anterior. */
const Reveal: React.FC<{x: string; y: string; children: React.ReactNode}> = ({x, y, children}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.7, 0, 0.25, 1)});
  return <AbsoluteFill style={p < 1 ? {clipPath: `circle(${p * 135}% at ${x} ${y})`} : undefined}>{children}</AbsoluteFill>;
};

const SafeZones: React.FC = () => (
  <AbsoluteFill style={{fontFamily: SANS, fontSize: 30, color: C.ink}}>
    {[
      {top: 0, height: 210, left: 0, width: 1080, t: 'UI superior'},
      {top: 1540, height: 380, left: 0, width: 1080, t: 'UI inferior'},
      {top: 1040, height: 500, left: 950, width: 130, t: 'Botones'},
      {top: 1345, height: 185, left: 80, width: 860, t: 'SUBTÍTULOS'},
    ].map(({t, ...box}) => (
      <div key={t} style={{position: 'absolute', ...box, background: 'rgba(0,255,255,.25)', border: '2px dashed #000'}}>{t}</div>
    ))}
  </AbsoluteFill>
);

export const ReelV2: React.FC<Props> = ({voiceFile, photoFile, showSafeZones}) => {
  const hook = frames(SECONDS.gancho);
  const points = frames(SECONDS.atencion) + frames(SECONDS.seguimiento) + frames(SECONDS.administracion);
  const refl = frames(SECONDS.reflexion);
  const close = frames(SECONDS.cierre);
  const lead = 7;
  return (
    <AbsoluteFill style={{background: C.ink}}>
      <Sequence durationInFrames={hook + lead} name="gancho">
        <Gancho duration={hook + lead} />
      </Sequence>
      <Sequence from={hook - lead} durationInFrames={points + lead * 2} name="claves">
        <Reveal x="50%" y="55%">
          {/* Las claves arrancan su reloj en el corte */}
          <Sequence from={lead} layout="none">
            <Claves />
          </Sequence>
          <Sequence durationInFrames={lead} layout="none">
            <AbsoluteFill style={{background: C.cream}} />
          </Sequence>
        </Reveal>
      </Sequence>
      <Sequence from={hook + points - lead} durationInFrames={refl + lead * 2} name="reflexion">
        <Reveal x="50%" y="80%">
          <Reflexion duration={refl + lead} />
        </Reveal>
      </Sequence>
      <Sequence from={hook + points + refl - lead} durationInFrames={close + lead} name="cierre">
        <Reveal x="35%" y="68%">
          <Cierre duration={close + lead} photo={photoFile} />
        </Reveal>
      </Sequence>
      {voiceFile ? <Audio src={staticFile(voiceFile)} /> : null}
      {showSafeZones ? <SafeZones /> : null}
    </AbsoluteFill>
  );
};
