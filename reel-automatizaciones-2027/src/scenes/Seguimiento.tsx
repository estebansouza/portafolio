import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, SANS, SERIF} from '../theme';
import {Camera, Check, mix, Tagline, Title, useRamp, useSpring} from '../kit';

const STEPS = [
  {t: 'Oportunidad pendiente detectada', s: '5 días sin respuesta'},
  {t: 'Seguimiento programado', s: 'Hoy, 10:00 h'},
  {t: 'Contacto retomado', s: '«Hola Laura, ¿seguís interesada?»'},
];

export const Seguimiento: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const detectAt = Math.round(duration * 0.43);
  const card = useSpring(12, 15, 120);
  const aging = useRamp(30, detectAt - 6);
  const rescue = useSpring(detectAt, 13, 130);
  const day = Math.min(5, 1 + Math.floor(aging * 4.99));
  const lost = aging * (1 - Math.min(1, rescue));
  const stepAt = (i: number) => detectAt + 10 + i * Math.round(duration * 0.1);
  const line = useRamp(stepAt(0), stepAt(2) + 4);
  return (
    <AbsoluteFill style={{background: C.ink, fontFamily: SANS}}>
      <Camera duration={duration} from={1.05} to={1}>
        <Title num="02" lines={['Seguimiento', 'comercial']} color={C.cream} accent={C.red} />

        {/* Tira de días */}
        <div style={{position: 'absolute', left: 80, top: 580, display: 'flex', gap: 20}}>
          {[1, 2, 3, 4, 5].map((d) => {
            const on = d <= day && frame > 30;
            const fixed = d === 5 && rescue > 0.5;
            return (
              <div key={d} style={{width: 168, height: 100, borderRadius: 22, background: fixed ? C.butter : on ? C.red : '#2C2530', color: fixed ? C.ink : on ? C.white : C.grey, textAlign: 'center', transform: `translateY(${d === day && frame > 30 ? -12 : 0}px)`}}>
                <div style={{fontSize: 26, fontWeight: 700, marginTop: 8}}>DÍA</div>
                <div style={{fontSize: 52, fontWeight: 800, lineHeight: 1}}>{d}</div>
              </div>
            );
          })}
        </div>

        {/* La consulta */}
        <div style={{position: 'absolute', left: 80, top: 705, width: 920, transform: `translateY(${(1 - card) * 900}px) rotate(${lost * -3}deg) scale(${1 - lost * 0.05})`}}>
          <div style={{background: C.cream, borderRadius: 34, padding: '22px 36px', color: C.ink, filter: `grayscale(${lost}) brightness(${1 - lost * 0.38})`, border: `8px solid ${rescue > 0.3 ? C.butter : 'transparent'}`}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
              <div style={{width: 72, height: 72, borderRadius: 72, background: C.lilac, display: 'grid', placeItems: 'center', fontSize: 36, fontWeight: 800}}>L</div>
              <div style={{fontSize: 38, fontWeight: 800}}>Laura <span style={{color: C.grey, fontWeight: 500}}>· nueva consulta</span></div>
            </div>
            <div style={{fontFamily: SERIF, fontSize: 58, lineHeight: 1.1, marginTop: 8}}>«¿Me pasás un presupuesto?»</div>
          </div>
          {lost > 0.55 && rescue < 0.05 && (
            <div style={{position: 'absolute', right: 20, top: -34, background: C.red, color: C.white, fontSize: 40, fontWeight: 800, padding: '12px 28px', borderRadius: 16, transform: 'rotate(6deg)'}}>
              SIN RESPUESTA
            </div>
          )}
        </div>

        {/* Sistema automatizado: tres pasos */}
        {frame >= detectAt && (
          <>
            <div style={{position: 'absolute', left: 109, top: 975, width: 8, height: 92 * 2 * line, background: C.butter}} />
            {STEPS.map((st, i) => (
              <Step key={i} i={i} at={stepAt(i)} {...st} />
            ))}
          </>
        )}
        {frame < detectAt && (
          <Ghosts from={Math.round(duration * 0.24)} />
        )}
        <Tagline delay={Math.round(duration * 0.76)} bg={C.red} color={C.white}>
          No dejes pasar oportunidades de venta.
        </Tagline>
      </Camera>
    </AbsoluteFill>
  );
};

/** Otras consultas que también quedan abandonadas. */
const Ghosts: React.FC<{from: number}> = ({from}) => (
  <>
    {['«¿Tenés disponibilidad?»', '«Quiero más información»'].map((t, i) => (
      <Ghost key={t} text={t} at={from + i * 14} i={i} />
    ))}
  </>
);

const Ghost: React.FC<{text: string; at: number; i: number}> = ({text, at, i}) => {
  const p = useSpring(at, 16, 120);
  return (
    <div style={{position: 'absolute', left: 80 + i * 50, top: 965 + i * 105, width: 800, opacity: p * (0.55 - i * 0.18), transform: `translateX(${(1 - p) * 600}px) rotate(${i ? 2 : -2}deg)`, background: '#2C2530', color: C.cream, fontFamily: SERIF, fontSize: 44, padding: '18px 32px', borderRadius: 22}}>
      {text}
    </div>
  );
};

const Step: React.FC<{i: number; at: number; t: string; s: string}> = ({i, at, t, s}) => {
  const p = useSpring(at, 14, 140);
  return (
    <div style={{position: 'absolute', left: 80, top: 940 + i * 92, opacity: Math.min(1, p * 1.4), transform: `translateX(${mix(300, 0, p)}px)`, display: 'flex', alignItems: 'center', gap: 30, color: C.cream}}>
      <Check size={66} bg={C.butter} color={C.ink} p={p} />
      <div>
        <div style={{fontSize: 42, fontWeight: 800}}>{t}</div>
        <div style={{fontSize: 32, color: C.lilac, fontWeight: 500}}>{s}</div>
      </div>
    </div>
  );
};
