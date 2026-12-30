import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, SANS} from '../theme';
import {Camera, Check, mix, Tagline, Title, useRamp, useSpring} from '../kit';

const CATS = [
  {name: 'Precios', answer: 'Lista actualizada enviada'},
  {name: 'Horarios', answer: 'Lun a sáb, 9 a 19 h'},
  {name: 'Disponibilidad', answer: 'Turnos libres al instante'},
  {name: 'Servicios', answer: 'Catálogo compartido'},
];

// [texto, categoría, x, y en la pila, rotación, color]
const Q: [string, number, number, number, number, string][] = [
  ['¿Cuánto sale?', 0, 80, 1040, -5, C.white],
  ['¿Abren hoy?', 1, 560, 1045, 4, C.butter],
  ['¿Hay lugar?', 2, 310, 955, 7, C.ink],
  ['¿Qué incluye?', 3, 640, 935, -8, C.white],
  ['¿Precio?', 0, 85, 915, 6, C.red],
  ['¿Hasta qué hora?', 1, 420, 850, -4, C.white],
  ['¿Tienen turno?', 2, 80, 790, -9, C.butter],
  ['¿Hacen envíos?', 3, 565, 750, 8, C.ink],
  ['¿Me pasás precios?', 0, 215, 685, 3, C.white],
  ['¿Abren sábados?', 1, 520, 620, -6, C.red],
  ['¿Queda stock?', 2, 100, 570, 9, C.ink],
];

const Pill: React.FC<{i: number; sortAt: number; gap: number}> = ({i, sortAt, gap}) => {
  const [text, cat, x, y, rot, bg] = Q[i];
  const frame = useCurrentFrame();
  const drop = useSpring(10 + i * gap, 13, 120);
  const fly = useRamp(sortAt + cat * 7 + (i % 3) * 2, sortAt + cat * 7 + (i % 3) * 3 + 18);
  const jitter = frame < sortAt ? Math.sin(frame / 3 + i) * 2.5 * drop : 0;
  if (fly >= 1) return null;
  return (
    <div
      style={{
        position: 'absolute', left: mix(x, 110, fly), top: mix(mix(-200, y, drop), 590 + cat * 137, fly) + jitter,
        transform: `rotate(${rot * (1 - fly)}deg) scale(${1 - 0.55 * fly})`, transformOrigin: 'left center',
        opacity: (frame < 10 + i * gap ? 0 : 1) * Math.max(0, 1 - fly / 0.6),
        background: bg, color: bg === C.ink || bg === C.red ? C.white : C.ink, fontSize: 50, fontWeight: 700,
        padding: '22px 36px', borderRadius: 60, whiteSpace: 'nowrap', boxShadow: '0 14px 30px rgba(23,18,26,.22)',
      }}
    >
      {text}
    </div>
  );
};

const Row: React.FC<{i: number; at: number}> = ({i, at}) => {
  const p = useSpring(at, 15, 130);
  const ok = useSpring(at + 16, 11, 170);
  return (
    <div
      style={{
        position: 'absolute', left: 80, top: 580 + i * 137, width: 860, height: 120, borderRadius: 28, background: C.ink, color: C.white,
        display: 'flex', alignItems: 'center', gap: 26, padding: '0 30px', opacity: Math.min(1, p * 1.5),
        transform: `translateX(${(1 - p) * (i % 2 ? 1000 : -1000)}px)`,
      }}
    >
      <Check size={64} bg={C.red} p={ok} />
      <div>
        <div style={{fontSize: 46, fontWeight: 800, lineHeight: 1.1}}>{CATS[i].name}</div>
        <div style={{fontSize: 32, fontWeight: 500, color: C.lilac}}>{CATS[i].answer}</div>
      </div>
    </div>
  );
};

export const Atencion: React.FC<{duration: number}> = ({duration}) => {
  const frame = useCurrentFrame();
  const sortAt = Math.round(duration * 0.46);
  const gap = Math.max(3, Math.floor((sortAt - 30) / Q.length));
  const sorted = useRamp(sortAt, sortAt + 34);
  const sweep = useRamp(sortAt - 6, sortAt + 22);
  const count = frame < sortAt ? Math.min(47, Math.round(((frame - 10) / (sortAt - 20)) * 47)) : Math.round(47 * (1 - sorted));
  const done = sorted > 0.98;
  return (
    <AbsoluteFill style={{background: C.lilac, fontFamily: SANS}}>
      <Camera duration={duration}>
        <Title num="01" lines={['Atención', 'al cliente']} color={C.ink} accent={C.ink} />
        <div style={{position: 'absolute', right: 80, top: 236, textAlign: 'center', width: 230, padding: '16px 0', borderRadius: 30, background: done ? C.ink : C.red, color: C.white}}>
          <div style={{fontSize: 84, fontWeight: 800, lineHeight: 1}}>{done ? '24/7' : Math.max(0, count)}</div>
          <div style={{fontSize: 28, fontWeight: 700}}>{done ? 'respondiendo' : 'sin responder'}</div>
        </div>
        {CATS.map((_, i) => (
          <Row key={i} i={i} at={sortAt + 4 + i * 7} />
        ))}
        {Q.map((_, i) => (
          <Pill key={i} i={i} sortAt={sortAt} gap={gap} />
        ))}
        {sweep > 0 && sweep < 1 && <div style={{position: 'absolute', left: 0, right: 0, top: mix(540, 1150, sweep), height: 12, background: C.ink}} />}
        <Tagline delay={Math.round(duration * 0.66)} bg={C.white} color={C.ink}>
          Dejá de responder siempre las mismas preguntas.
        </Tagline>
      </Camera>
    </AbsoluteFill>
  );
};
