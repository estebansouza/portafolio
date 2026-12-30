import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame} from 'remotion';
import {C, SANS, SERIF} from '../theme';
import {Camera, mix, Rise, useRamp, useSpring} from '../kit';

const Digit: React.FC<{target: number; delay: number}> = ({target, delay}) => {
  const p = useRamp(delay, delay + 26, Easing.bezier(0.15, 0.9, 0.25, 1.08));
  const H = 280;
  const strip = Array.from({length: 11 + target}, (_, i) => i % 10);
  return (
    <div style={{height: H, width: 198, overflow: 'hidden', textAlign: 'center'}}>
      <div style={{transform: `translateY(${-p * (strip.length - 1) * H}px)`}}>
        {strip.map((n, i) => (
          <div key={i} style={{height: H, lineHeight: `${H}px`, fontSize: 316}}>{n}</div>
        ))}
      </div>
    </div>
  );
};

export const Gancho: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  // El 3 entra enorme (visible desde el primer frame) y después sube a su lugar.
  const slam = useSpring(-4, 12, 190, 0.7);
  const move = useRamp(22, 40);
  const shake = frame < 18 ? Math.sin(frame * 2.6) * (18 - frame) * 0.9 : 0;
  const yearIn = useSpring(52, 13, 130);
  const bar = useRamp(78, 96);
  return (
    <AbsoluteFill style={{background: C.red, fontFamily: SANS, color: C.ink}}>
      <Camera duration={duration} to={1.06}>
        {[0, 1, 2].map((i) => {
          const r = useRampStatic(frame, i * 4, 26 + i * 4);
          return <div key={i} style={{position: 'absolute', left: 540, top: 700, width: 0, height: 0, boxShadow: `0 0 0 ${r * (420 + i * 260)}px rgba(23,18,26,${0.09 * (1 - r)})`, borderRadius: '50%'}} />;
        })}
        <div
          style={{
            position: 'absolute',
            left: mix(540, 225, move) + shake,
            top: mix(830, 455, move),
            transform: `translate(-50%, -50%) scale(${mix(1, 0.43, move) * mix(1.7, 1, slam)}) rotate(${mix(-9, 0, slam)}deg)`,
            fontSize: 1150,
            fontWeight: 800,
            lineHeight: 1,
            color: C.cream,
            textShadow: `18px 18px 0 ${C.ink}`,
          }}
        >
          3
        </div>
        <div style={{position: 'absolute', left: 430, top: 320, fontSize: 134, fontWeight: 800, lineHeight: 0.98, letterSpacing: -5}}>
          <Rise delay={30}>cosas</Rise>
          <Rise delay={33}>que tu</Rise>
        </div>
        <div style={{position: 'absolute', left: 80, top: 660, fontSize: 116, fontWeight: 800, lineHeight: 1, letterSpacing: -5}}>
          <Rise delay={37}>negocio debería</Rise>
          <Rise delay={42} style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 400, fontSize: 184, color: C.cream, letterSpacing: -3}}>
            automatizar
          </Rise>
          <Rise delay={47}>en</Rise>
        </div>
        <div
          style={{
            position: 'absolute', left: 80, top: 1080, width: 860, height: 290, background: C.ink, borderRadius: 36, color: C.butter,
            display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 800, letterSpacing: -10,
            transform: `scale(${yearIn}) rotate(${mix(6, -2, yearIn)}deg)`,
          }}
        >
          {[2, 0, 2, 7].map((n, i) => (
            <Digit key={i} target={n} delay={54 + i * 5} />
          ))}
        </div>
        <div style={{position: 'absolute', left: 80, top: 1392, height: 12, width: 860 * bar, background: C.cream}} />
      </Camera>
    </AbsoluteFill>
  );
};

const useRampStatic = (frame: number, a: number, b: number) => Math.min(1, Math.max(0, (frame - a) / (b - a)));
