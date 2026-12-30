import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {frames, SECONDS} from './timing';
import {C, SANS} from './theme';
import {Gancho} from './scenes/Gancho';
import {Atencion} from './scenes/Atencion';
import {Seguimiento} from './scenes/Seguimiento';
import {Administracion} from './scenes/Administracion';
import {Reflexion} from './scenes/Reflexion';
import {Cierre} from './scenes/Cierre';

export type ReelProps = {voiceFile: string | null; showSafeZones: boolean};

const LEAD = 8; // la transición empieza un poco antes del corte
const WIPE = 16;

const SCENES = [
  {key: 'gancho', C: Gancho, from: 'none'},
  {key: 'atencion', C: Atencion, from: 'bottom'},
  {key: 'seguimiento', C: Seguimiento, from: 'right'},
  {key: 'administracion', C: Administracion, from: 'circle'},
  {key: 'reflexion', C: Reflexion, from: 'bottom'},
  {key: 'cierre', C: Cierre, from: 'circle'},
] as const;

/** La escena nueva se revela sobre la anterior. */
const Wipe: React.FC<{kind: string; children: React.ReactNode}> = ({kind, children}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, WIPE], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.76, 0, 0.24, 1)});
  if (kind === 'none' || p >= 1) return <AbsoluteFill>{children}</AbsoluteFill>;
  const r = (1 - p) * 120;
  const clip =
    kind === 'circle' ? `circle(${p * 125}% at 50% 70%)`
    : kind === 'right' ? `inset(0 0 0 ${(1 - p) * 100}% round ${r}px)`
    : `inset(${(1 - p) * 100}% 0 0 0 round ${r}px)`;
  const shift = kind === 'right' ? `translateX(${(1 - p) * 180}px)` : kind === 'bottom' ? `translateY(${(1 - p) * 260}px)` : `scale(${1 + (1 - p) * 0.12})`;
  return (
    <AbsoluteFill style={{clipPath: clip}}>
      <AbsoluteFill style={{transform: shift}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

const SafeZones: React.FC = () => (
  <AbsoluteFill style={{fontFamily: SANS, fontSize: 30, color: C.ink}}>
    {[
      {top: 0, height: 210, left: 0, width: 1080, t: 'UI superior'},
      {top: 1540, height: 380, left: 0, width: 1080, t: 'UI inferior (descripción y audio)'},
      {top: 1040, height: 500, left: 940, width: 140, t: 'Botones'},
      {top: 1400, height: 140, left: 80, width: 860, t: 'SUBTÍTULOS'},
    ].map(({t, ...box}) => (
      <div key={t} style={{position: 'absolute', ...box, background: 'rgba(0,255,255,.25)', border: '2px dashed #000'}}>{t}</div>
    ))}
  </AbsoluteFill>
);

export const Reel: React.FC<ReelProps> = ({voiceFile, showSafeZones}) => {
  let start = 0;
  return (
    <AbsoluteFill style={{background: C.ink}}>
      {SCENES.map(({key, C: Scene, from}, i) => {
        const dur = frames(SECONDS[key]);
        const begin = i === 0 ? 0 : start - LEAD;
        start += dur;
        // Sigue visible debajo mientras entra la siguiente.
        const length = start - begin + (i === SCENES.length - 1 ? 0 : LEAD);
        return (
          <Sequence key={key} name={key} from={begin} durationInFrames={length}>
            <Wipe kind={from}>
              <Scene duration={length} />
            </Wipe>
          </Sequence>
        );
      })}
      {voiceFile ? <Audio src={staticFile(voiceFile)} /> : null}
      {showSafeZones ? <SafeZones /> : null}
    </AbsoluteFill>
  );
};
