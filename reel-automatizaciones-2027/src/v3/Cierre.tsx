import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, SANS} from '../theme';
import {mix, Rise, useRamp, useSpring} from '../kit';
import {Em} from './ui';

export const Cierre: React.FC<{duration: number; photo: string | null}> = ({duration, photo}) => {
  const frame = useCurrentFrame();
  const ctaAt = 128; // «si querés saber cómo»
  const shrink = useRamp(ctaAt - 14, ctaAt + 2); // el titular sube y deja lugar
  const cta = useSpring(ctaAt + 2, 22, 140);
  const me = useSpring(ctaAt + 14, 22, 130);
  const pulse = frame > ctaAt + 30 ? 1 + Math.sin((frame - ctaAt) / 6) * 0.018 : 1;
  const grow = useRamp(30, ctaAt - 14); // acercamiento al año mientras se narra
  const underline = useRamp(48, 70);
  const arrow = Math.sin(frame / 5) * 10;
  return (
    <AbsoluteFill style={{background: C.red, color: C.ink, fontFamily: SANS, fontWeight: 800}}>
      <AbsoluteFill style={{transform: `scale(${1 + (frame / duration) * 0.02})`, transformOrigin: '50% 45%'}}>
        <div style={{position: 'absolute', left: 64, top: 240, fontSize: 158, lineHeight: 1.04, letterSpacing: -7, transform: `scale(${mix(1, 0.55, shrink)})`, transformOrigin: 'left top'}}>
          <Rise delay={3}>Empezá el</Rise>
          <Rise delay={8} style={{fontSize: 400, color: C.cream, letterSpacing: -18, lineHeight: 0.96}}>
            <div style={{transform: `scale(${1 + grow * 0.06 * (1 - shrink)})`, transformOrigin: 'left center'}}>2027</div>
          </Rise>
          <Rise delay={16}>optimizando</Rise>
          <Rise delay={22}><Em color={C.ink} size="232px">tu negocio.</Em></Rise>
          <div style={{height: 20, borderRadius: 20, width: 860 * underline, background: C.butter, marginTop: 24}} />
        </div>

        {frame >= ctaAt + 2 && (
          <>
            <div style={{position: 'absolute', left: 64, top: 842, width: 952, height: 260, borderRadius: 46, background: C.ink, color: C.white, padding: '30px 46px', boxSizing: 'border-box', transform: `translateY(${(1 - cta) * 900}px) scale(${pulse})`}}>
              <div style={{fontSize: 62, lineHeight: 1.1}}>¿Querés saber cómo?</div>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <div style={{fontSize: 134, color: C.butter, letterSpacing: -5, lineHeight: 1.1}}>Escribime</div>
                <svg width="124" height="124" viewBox="0 0 24 24" fill="none" stroke={C.butter} strokeWidth="2" strokeLinejoin="round" style={{transform: `translate(${arrow}px, ${-arrow}px)`, marginRight: 20}}>
                  <path d="M21.5 2.5L2.5 10l7 3.5 3.5 7z M21.5 2.5l-12 11" />
                </svg>
              </div>
            </div>
            <div style={{position: 'absolute', left: 64, top: 1124, width: 876, height: 214, borderRadius: 46, background: C.cream, display: 'flex', alignItems: 'center', gap: 32, padding: '0 36px', boxSizing: 'border-box', transform: `translateY(${(1 - me) * 900}px)`}}>
              {photo ? (
                <div style={{width: 156, height: 156, borderRadius: 156, padding: 6, background: C.red, flexShrink: 0}}>
                  <Img src={staticFile(photo)} style={{width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover'}} />
                </div>
              ) : null}
              <div>
                <div style={{fontSize: photo ? 62 : 88, lineHeight: 1.08, letterSpacing: -2, whiteSpace: 'nowrap'}}>Esteban Souza IA</div>
                <div style={{fontSize: photo ? 48 : 66, color: C.red, letterSpacing: -1}}>@estebansouza.ia</div>
              </div>
            </div>
          </>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
