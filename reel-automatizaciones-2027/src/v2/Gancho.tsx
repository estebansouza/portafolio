import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {C, SANS} from '../theme';
import {mix, useRamp, useSpring} from '../kit';
import {Em, Punch} from './ui';

const H = 270;
const Digit: React.FC<{target: number; at: number}> = ({target, at}) => {
  const p = useRamp(at, at + 16, Easing.bezier(0.15, 0.9, 0.25, 1.05));
  return (
    <div style={{height: H, width: 208, overflow: 'hidden', textAlign: 'center'}}>
      <div style={{transform: `translateY(${-p * target * H}px)`}}>
        {Array.from({length: target + 2}, (_, n) => (
          <div key={n} style={{height: H, lineHeight: `${H}px`, fontSize: 320}}>{n % 10}</div>
        ))}
      </div>
    </div>
  );
};

const Teaser: React.FC<{i: number; color: string; duration: number}> = ({i, color, duration}) => {
  const frame = useCurrentFrame();
  const at = 58 + i * 5;
  const p = useSpring(at, 11, 170);
  // Cada una se "destapa" un instante, para anticipar sin revelar.
  const nudgeAt = Math.round(duration * 0.56) + i * 16;
  const n = useSpring(nudgeAt, 9, 190) - useSpring(nudgeAt + 10, 12, 190);
  return (
    <div style={{width: 273, height: 132, borderRadius: 30, background: color, color: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, fontWeight: 800, transform: `translateY(${(1 - p) * 260 - n * 34}px) rotate(${(i - 1) * 2.5 + n * 5}deg) scale(${1 + n * 0.1})`, opacity: frame < at ? 0 : 1}}>
      <span style={{fontSize: 70}}>0{i + 1}</span>
      <Em color={C.ink} size="96px">?</Em>
    </div>
  );
};

export const Gancho: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const burst = useRamp(5, 17, Easing.out(Easing.cubic));
  const slam = useSpring(-3, 11, 220, 0.6);
  const move = useRamp(9, 19);
  const shake = frame >= 5 && frame < 20 ? Math.sin(frame * 2.8) * (20 - frame) * 1.4 : 0;
  const year = useSpring(34, 12, 170);
  const zoom = useRamp(duration - 10, duration, Easing.in(Easing.cubic));
  const drift = 1 + (frame / duration) * 0.04;
  return (
    <AbsoluteFill style={{background: C.ink, fontFamily: SANS, color: C.ink, fontWeight: 800}}>
      <AbsoluteFill style={{background: C.red, clipPath: `circle(${burst * 130}% at 50% 43%)`}} />
      <AbsoluteFill style={{transform: `translate(${shake}px, ${shake * 0.5}px) scale(${drift + zoom * 0.35})`, transformOrigin: '50% 52%'}}>
        {[0, 1, 2].map((i) => {
          const r = Math.min(1, Math.max(0, (frame - 5 - i * 4) / 22));
          return <div key={i} style={{position: 'absolute', left: 540, top: 830, width: r * (900 + i * 480), height: r * (900 + i * 480), transform: 'translate(-50%, -50%)', borderRadius: '50%', border: `${26 - i * 6}px solid ${C.butter}`, boxSizing: 'border-box', opacity: (1 - r) * 0.8}} />;
        })}
        <div style={{position: 'absolute', left: mix(540, 235, move), top: mix(830, 385, move), transform: `translate(-50%, -50%) scale(${mix(1, 0.44, move) * mix(1.9, 1, slam)}) rotate(${mix(-12, 0, slam)}deg)`, fontSize: 1100, lineHeight: 1, color: C.cream, textShadow: `18px 18px 0 ${C.ink}`}}>
          3
        </div>
        <div style={{position: 'absolute', left: 440, top: 232, fontSize: 148, lineHeight: 0.98, letterSpacing: -5}}>
          <Punch at={18}>cosas</Punch>
          <Punch at={21}>que tu</Punch>
        </div>
        <div style={{position: 'absolute', left: 64, top: 570, fontSize: 122, lineHeight: 1, letterSpacing: -5}}>
          <Punch at={23}>negocio debería</Punch>
        </div>
        <Punch at={28} style={{position: 'absolute', left: 60, top: 676}}>
          <Em color={C.cream} size="212px">automatizar</Em>
        </Punch>
        <div style={{position: 'absolute', left: 64, top: 900, width: 952, height: 300, borderRadius: 40, background: C.ink, color: C.butter, display: 'flex', alignItems: 'center', justifyContent: 'center', letterSpacing: -8, opacity: frame < 34 ? 0 : 1, transform: `scale(${mix(1.1, 1, year)}) rotate(${mix(2, -2, year)}deg)`}}>
          <div style={{fontSize: 70, letterSpacing: -2, color: C.cream, marginRight: 24}}>en</div>
          {['2', '0', '2'].map((n, i) => (
            <div key={i} style={{width: 208, textAlign: 'center', fontSize: 320, lineHeight: `${H}px`}}>{n}</div>
          ))}
          <Digit target={7} at={38} />
        </div>
        <div style={{position: 'absolute', left: 64, top: 1208, display: 'flex', gap: 24}}>
          {[C.lilac, C.cream, C.butter].map((c, i) => (
            <Teaser key={i} i={i} color={c} duration={duration} />
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
