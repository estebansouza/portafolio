import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, SERIF} from '../theme';
import {useRamp, useSpring} from '../kit';

/** Única voz secundaria: serif itálica, solo para la palabra destacada. */
export const Em: React.FC<{children: React.ReactNode; color?: string; size?: string}> = ({children, color = C.red, size = '1.2em'}) => (
  <span style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 400, fontSize: size, color, letterSpacing: 0, lineHeight: 0.9}}>{children}</span>
);

/** Entrada con golpe: escala + desenfoque breve. */
export const Punch: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, children, style}) => {
  const frame = useCurrentFrame();
  const p = useSpring(at, 13, 200, 0.6);
  return (
    <div style={{...style, opacity: frame < at ? 0 : 1, transform: `scale(${1 + (1 - p) * 0.5})`, transformOrigin: 'left center', filter: p < 0.9 ? `blur(${(1 - p) * 14}px)` : undefined}}>
      {children}
    </div>
  );
};

export const Tagline: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => {
  const p = useRamp(at, at + 14);
  return (
    <div style={{position: 'absolute', left: 60, width: 880, top: 1166, clipPath: `inset(-20px ${(1 - p) * 104}% -30px -20px)`, opacity: p > 0 ? 1 : 0}}>
      <div style={{background: C.white, color: C.ink, fontWeight: 800, fontSize: 52, lineHeight: 1.12, padding: '22px 34px 26px', borderRadius: 28, boxShadow: '0 18px 40px rgba(23,18,26,.22)', transform: `translateX(${(1 - p) * -50}px)`}}>
        {children}
      </div>
    </div>
  );
};
