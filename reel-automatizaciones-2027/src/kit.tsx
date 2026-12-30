import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, SANS} from './theme';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** 0→1 entre dos frames, con curva suave. */
export const useRamp = (from: number, to: number, easing = Easing.bezier(0.7, 0, 0.2, 1)) =>
  interpolate(useCurrentFrame(), [from, to], [0, 1], {...clamp, easing});

export const useSpring = (delay: number, damping = 14, stiffness = 140, mass = 0.8) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config: {damping, stiffness, mass}});
};

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Texto que sube desde una máscara. */
export const Rise: React.FC<{delay: number; children: React.ReactNode; style?: React.CSSProperties}> = ({delay, children, style}) => {
  const p = useSpring(delay, 18, 150);
  return (
    <div style={{overflow: 'hidden', paddingBottom: '0.12em', marginBottom: '-0.12em', ...style}}>
      <div style={{transform: `translateY(${(1 - p) * 115}%) rotate(${(1 - p) * 4}deg)`, transformOrigin: 'left bottom'}}>{children}</div>
    </div>
  );
};

export const Title: React.FC<{num: string; lines: string[]; color: string; accent: string; delay?: number}> = ({num, lines, color, accent, delay = 6}) => {
  const p = useSpring(delay, 11, 160);
  return (
    <div style={{position: 'absolute', left: 80, top: 230, color, fontFamily: SANS}}>
      <div style={{fontSize: 76, fontWeight: 800, color: accent, transform: `scale(${p})`, transformOrigin: 'left center', display: 'flex', alignItems: 'center', gap: 22}}>
        {num}.<div style={{height: 10, width: 190 * p, background: accent}} />
      </div>
      {lines.map((l, i) => (
        <Rise key={l} delay={delay + 3 + i * 3} style={{fontSize: 112, fontWeight: 800, lineHeight: 1.02, letterSpacing: -4}}>
          {l}
        </Rise>
      ))}
    </div>
  );
};

/** Frase complementaria, encima de la franja reservada para subtítulos. */
export const Tagline: React.FC<{delay: number; bg: string; color: string; children: React.ReactNode}> = ({delay, bg, color, children}) => {
  const p = useRamp(delay, delay + 16);
  return (
    <div style={{position: 'absolute', left: 80, width: 860, top: 1220, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`}}>
      <div style={{background: bg, color, fontFamily: SANS, fontWeight: 700, fontSize: 52, lineHeight: 1.14, padding: '24px 32px', borderRadius: 24}}>
        <div style={{transform: `translateX(${(1 - p) * -60}px)`}}>{children}</div>
      </div>
    </div>
  );
};

/** Movimiento de cámara lento sobre toda la escena. */
export const Camera: React.FC<{duration: number; from?: number; to?: number; origin?: string; children: React.ReactNode}> = ({duration, from = 1, to = 1.045, origin = '50% 40%', children}) => {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [0, duration], [from, to], clamp);
  return <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: origin}}>{children}</AbsoluteFill>;
};

export const Check: React.FC<{size: number; color?: string; bg?: string; p?: number}> = ({size, color = C.white, bg = C.ink, p = 1}) => (
  <div style={{width: size, height: size, borderRadius: size, background: bg, flexShrink: 0, transform: `scale(${p})`, display: 'grid', placeItems: 'center'}}>
    <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="none">
      <path d="M4 12.5l5 5L20 6.5" stroke={color} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="26" strokeDashoffset={26 * (1 - Math.min(1, p))} />
    </svg>
  </div>
);
