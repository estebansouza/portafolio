import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, SANS} from '../theme';
import {Rise, useRamp, useSpring} from '../kit';
import {Em} from './ui';

const Big: React.FC<{at: number; color: string; line: string; children: string}> = ({at, color, line, children}) => {
  const p = useSpring(at, 12, 130);
  const u = useRamp(at + 6, at + 22);
  const frame = useCurrentFrame();
  return (
    <div style={{height: 262, opacity: frame < at ? 0 : 1}}>
      <div style={{position: 'relative', display: 'inline-block', transform: `scale(${1.14 - p * 0.14})`, transformOrigin: 'left center'}}>
        <Em color={color} size="252px">{children}</Em>
        <span style={{position: 'absolute', left: 0, bottom: -12, height: 16, borderRadius: 16, width: `${u * 100}%`, background: line}} />
      </div>
    </div>
  );
};

export const Reflexion: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const t = (p: number) => Math.round(duration * p);
  return (
    <AbsoluteFill style={{background: C.ink, color: C.cream, fontFamily: SANS, fontWeight: 800}}>
      {[0, 1].map((i) => (
        <div key={i} style={{position: 'absolute', left: 700 - i * 560, top: 1250 - i * 1050, width: 700, height: 700, borderRadius: 700, border: `3px solid ${C.lilac}`, opacity: 0.18, transform: `scale(${1 + (frame / duration) * (0.5 + i * 0.2)})`}} />
      ))}
      <AbsoluteFill style={{transform: `scale(${1 + (frame / duration) * 0.05})`, transformOrigin: '30% 50%'}}>
        <div style={{position: 'absolute', left: 64, top: 300, fontSize: 100, lineHeight: 1.1, letterSpacing: -4, width: 960}}>
          <Rise delay={2}>Automatizar no</Rise>
          <Rise delay={t(0.09)}>significa reemplazar</Rise>
          <Big at={t(0.22)} color={C.butter} line={C.red}>personas,</Big>
          <Rise delay={t(0.42)}>sino aprovechar</Rise>
          <Rise delay={t(0.5)}>mejor su</Rise>
          <Big at={t(0.62)} color={C.red} line={C.butter}>tiempo.</Big>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
