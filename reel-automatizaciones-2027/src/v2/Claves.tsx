import React from 'react';
import {AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame} from 'remotion';
import {C, SANS} from '../theme';
import {mix, Rise, useRamp, useSpring} from '../kit';
import {frames, SECONDS} from './timing';
import {Administracion, Atencion, Seguimiento} from './contenido';

const ITEMS = [
  {title: ['Atención', 'al cliente'], panel: C.lilac, ghost: C.ink, Body: Atencion, d: frames(SECONDS.atencion)},
  {title: ['Seguimiento', 'comercial'], panel: C.ink, ghost: C.cream, Body: Seguimiento, d: frames(SECONDS.seguimiento)},
  {title: ['Gestión', 'administrativa'], panel: C.butter, ghost: C.ink, Body: Administracion, d: frames(SECONDS.administracion)},
];
const starts = ITEMS.map((_, i) => ITEMS.slice(0, i).reduce((a, x) => a + x.d, 0));
const ease = Easing.bezier(0.7, 0, 0.2, 1);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Desliza el contenido de cada clave: sale por la izquierda, entra por la derecha. */
const Slide: React.FC<{first: boolean; last: boolean; d: number; children: React.ReactNode}> = ({first, last, d, children}) => {
  const frame = useCurrentFrame(); // arranca 7 frames antes del cambio
  const inP = first ? 1 : interpolate(frame, [0, 14], [0, 1], {...clamp, easing: ease});
  const outP = last ? 0 : interpolate(frame, [d, d + 14], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill style={{transform: `translateX(${(1 - inP) * 1150 - outP * 1150}px) scale(${1 - ((1 - inP) + outP) * 0.08})`}}>
      {children}
    </AbsoluteFill>
  );
};

const Header: React.FC<{i: number}> = ({i}) => {
  const p = useSpring(3, 11, 170);
  return (
    <div style={{position: 'absolute', left: 60, top: 246, color: C.ink}}>
      <div style={{fontSize: 88, fontWeight: 800, color: C.red, lineHeight: 1, transform: `scale(${p})`, transformOrigin: 'left center', marginBottom: 6}}>0{i + 1}.</div>
      {ITEMS[i].title.map((l, k) => (
        <Rise key={l} delay={4 + k * 3} style={{fontSize: 108, fontWeight: 800, lineHeight: 1.01, letterSpacing: -5}}>
          {l}
        </Rise>
      ))}
    </div>
  );
};

export const Claves: React.FC = () => {
  const frame = useCurrentFrame();
  const rise = useSpring(0, 16, 140);
  const idx = starts.filter((s) => frame >= s).length - 1;
  const local = frame - starts[idx];
  const cam = 1 + (local / ITEMS[idx].d) * 0.03;
  return (
    <AbsoluteFill style={{background: C.cream, fontFamily: SANS}}>
      {/* Indicador de avance: da continuidad entre las tres claves */}
      <div style={{position: 'absolute', left: 60, top: 222, display: 'flex', gap: 14}}>
        {ITEMS.map((it, i) => (
          <div key={i} style={{width: 310, height: 14, borderRadius: 14, background: 'rgba(23,18,26,.14)', overflow: 'hidden'}}>
            <div style={{height: '100%', background: C.ink, width: `${Math.min(1, Math.max(0, (frame - starts[i]) / it.d)) * 100}%`}} />
          </div>
        ))}
      </div>
      <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '50% 45%'}}>
        {ITEMS.map((_, i) => (
          <Sequence key={i} from={starts[i]} durationInFrames={ITEMS[i].d} layout="none">
            <Header i={i} />
          </Sequence>
        ))}
        {/* Panel de color: el siguiente entra junto con su contenido */}
        {ITEMS.map((it, i) => {
          const q = i === 0 ? 1 : interpolate(frame, [starts[i] - 7, starts[i] + 7], [0, 1], {...clamp, easing: ease});
          if (q <= 0) return null;
          return <div key={i} style={{position: 'absolute', left: -40 + (1 - q) * 1160, width: 1160, top: mix(1920, 580, rise), bottom: -80, borderRadius: 60, background: it.panel}} />;
        })}
        <div style={{position: 'absolute', right: -30, top: 1430, fontSize: 620, lineHeight: 1, fontWeight: 800, letterSpacing: -30, color: ITEMS[idx].ghost, opacity: 0.08 * rise, transform: `translateX(${-local * 0.6}px)`}}>
          0{idx + 1}
        </div>
        {ITEMS.map(({Body, d}, i) => {
          const first = i === 0;
          const last = i === ITEMS.length - 1;
          return (
            <Sequence key={i} from={starts[i] - (first ? 0 : 7)} durationInFrames={d + (first ? 7 : last ? 7 : 14)}>
              <Slide first={first} last={last} d={first ? d - 7 : d}>
                <Body duration={d} />
              </Slide>
            </Sequence>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
