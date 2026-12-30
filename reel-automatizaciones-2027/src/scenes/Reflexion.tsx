import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, SERIF} from '../theme';
import {Camera, Rise, useRamp} from '../kit';

const Line: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => <Rise delay={at}>{children}</Rise>;

const Big: React.FC<{at: number; draw: number; children: string}> = ({at, draw, children}) => {
  const p = useRamp(draw, draw + 20);
  return (
    <Rise delay={at} style={{paddingBottom: 46, marginBottom: -10}}>
      <span style={{position: 'relative', fontStyle: 'italic', fontSize: 224, color: C.red, lineHeight: 1.05}}>
        {children}
        <span style={{position: 'absolute', left: 0, bottom: -6, height: 12, borderRadius: 12, width: `${p * 100}%`, background: C.ink}} />
      </span>
    </Rise>
  );
};

export const Reflexion: React.FC<{duration: number}> = ({duration}) => {
  const t = (p: number) => Math.round(duration * p);
  return (
    <AbsoluteFill style={{background: C.cream, color: C.ink, fontFamily: SERIF}}>
      <Camera duration={duration} to={1.08}>
        <div style={{position: 'absolute', left: 80, top: 270, width: 920, fontSize: 104, lineHeight: 1.12, letterSpacing: -1}}>
          <Line at={6}>Automatizar no</Line>
          <Line at={t(0.1)}>significa reemplazar</Line>
          <Big at={t(0.2)} draw={t(0.32)}>personas,</Big>
          <Line at={t(0.42)}>sino aprovechar</Line>
          <Line at={t(0.5)}>mejor su</Line>
          <Big at={t(0.58)} draw={t(0.68)}>tiempo.</Big>
        </div>
      </Camera>
    </AbsoluteFill>
  );
};
