import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, SANS, SERIF} from '../theme';
import {Camera, mix, Rise, useRamp, useSpring} from '../kit';

export const Cierre: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const t = (p: number) => Math.round(duration * p);
  const btn = useSpring(t(0.34), 11, 150);
  const sign = useRamp(t(0.48), t(0.48) + 18);
  const pulse = frame > t(0.6) ? 1 + Math.sin((frame - t(0.6)) / 6) * 0.025 : 1;
  return (
    <AbsoluteFill style={{background: C.red, color: C.ink, fontFamily: SANS}}>
      <Camera duration={duration} to={1.035}>
        <div style={{position: 'absolute', left: 80, top: 225, fontWeight: 800, fontSize: 124, lineHeight: 1.02, letterSpacing: -5}}>
          <Rise delay={5}>Empezá el</Rise>
          <Rise delay={9} style={{fontSize: 290, color: C.cream, letterSpacing: -12, lineHeight: 0.98}}>2027</Rise>
          <Rise delay={14}>optimizando</Rise>
          <Rise delay={18} style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 400, fontSize: 156, letterSpacing: -3}}>tu negocio.</Rise>
        </div>
        <div style={{position: 'absolute', left: 80, top: 990, width: 860, background: C.ink, borderRadius: 40, padding: '34px 40px', boxSizing: 'border-box', transform: `scale(${btn * pulse})`, color: C.white}}>
          <div style={{fontSize: 41, fontWeight: 500, lineHeight: 1.18, whiteSpace: 'nowrap'}}>¿Querés automatizar tus procesos?</div>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8}}>
            <div style={{fontSize: 108, fontWeight: 800, color: C.butter, letterSpacing: -3}}>Escribime</div>
            <svg width="104" height="104" viewBox="0 0 24 24" fill="none" stroke={C.butter} strokeWidth="2" strokeLinejoin="round" style={{transform: `translateX(${mix(-60, 0, btn)}px)`}}>
              <path d="M21.5 2.5L2.5 10l7 3.5 3.5 7z M21.5 2.5l-12 11" />
            </svg>
          </div>
        </div>
        <div style={{position: 'absolute', left: 80, top: 1280, opacity: sign, transform: `translateY(${(1 - sign) * 30}px)`}}>
          <div style={{fontSize: 56, fontWeight: 800, lineHeight: 1.1}}>Esteban Souza IA</div>
          <div style={{fontSize: 40, fontWeight: 700, color: C.cream}}>@estebansouza.ia</div>
        </div>
      </Camera>
    </AbsoluteFill>
  );
};
