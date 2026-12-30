import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, SANS} from '../theme';
import {Camera, Check, mix, Tagline, Title, useRamp, useSpring} from '../kit';

type Task = {tag: string; name: string; done: string; color: string; x: number; y: number; r: number};

const TASKS: Task[] = [
  {tag: 'VENCE HOY', name: 'Factura de proveedor', done: 'Aviso enviado', color: C.red, x: 70, y: 610, r: -9},
  {tag: 'PENDIENTE', name: 'Cobro de cuota', done: 'Recordatorio programado', color: C.lilac, x: 520, y: 650, r: 8},
  {tag: 'JUEVES 14', name: 'Confirmar reuniones', done: 'Confirmación automática', color: C.butter, x: 250, y: 790, r: 4},
  {tag: 'ATRASADO', name: 'Pago de alquiler', done: 'Alerta antes de vencer', color: C.red, x: 560, y: 880, r: -7},
  {tag: 'CADA MES', name: 'Enviar comprobantes', done: 'Envío automático', color: C.lilac, x: 60, y: 940, r: 6},
];

const Card: React.FC<{i: number; orderAt: number; step: number}> = ({i, orderAt, step}) => {
  const t = TASKS[i];
  const frame = useCurrentFrame();
  const drop = useSpring(8 + i * 8, 12, 140);
  const order = useSpring(orderAt + i * 5, 16, 110);
  const ok = useSpring(orderAt + 24 + i * step, 11, 180);
  const chaos = 1 - order;
  const shake = Math.sin(frame / 2.4 + i * 2) * 3 * chaos;
  const done = ok > 0.4;
  return (
    <div
      style={{
        position: 'absolute', left: mix(80, t.x, chaos), top: mix(600 + i * 120, t.y, chaos), width: mix(860, 440, chaos), height: mix(104, 210, chaos),
        transform: `rotate(${t.r * chaos + shake * 0.4}deg) translateX(${shake}px) scale(${mix(1.6, 1, drop)})`,
        opacity: Math.min(1, Math.max(0, drop * 1.6)), background: C.white, borderRadius: 26, color: C.ink,
        boxShadow: `0 ${mix(6, 22, chaos)}px ${mix(14, 40, chaos)}px rgba(23,18,26,.2)`, overflow: 'hidden',
      }}
    >
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 18, background: done ? C.ink : t.color}} />
      <div style={{position: 'absolute', left: 46, top: mix(14, 28, chaos), right: 20}}>
        <div style={{fontSize: 25, fontWeight: 800, letterSpacing: 2, color: done ? C.grey : C.red}}>{done ? t.done.toUpperCase() : t.tag}</div>
        <div style={{fontSize: 40, fontWeight: 800, lineHeight: 1.1, marginTop: mix(2, 12, chaos), maxWidth: mix(700, 340, chaos)}}>{t.name}</div>
      </div>
      {order > 0.6 && (
        <div style={{position: 'absolute', right: 24, top: 22}}>
          {done ? <Check size={60} p={ok} /> : <div style={{width: 60, height: 60, borderRadius: 60, border: `5px solid ${C.grey}`, boxSizing: 'border-box'}} />}
        </div>
      )}
    </div>
  );
};

export const Administracion: React.FC<{duration: number}> = ({duration}) => {
  const orderAt = Math.round(duration * 0.4);
  const step = Math.round(duration * 0.055);
  const calm = useRamp(orderAt, orderAt + 30);
  return (
    <AbsoluteFill style={{background: C.butter, fontFamily: SANS}}>
      <Camera duration={duration}>
        <AbsoluteFill style={{background: C.cream, clipPath: `circle(${calm * 150}% at 50% 62%)`}} />
        <Title num="03" lines={['Gestión', 'administrativa']} color={C.ink} accent={C.red} />
        {TASKS.map((_, i) => (
          <Card key={i} i={i} orderAt={orderAt} step={step} />
        ))}
        <Tagline delay={Math.round(duration * 0.72)} bg={C.ink} color={C.white}>
          Menos tareas manuales.<br />
          <span style={{color: C.butter}}>Más tiempo.</span>
        </Tagline>
      </Camera>
    </AbsoluteFill>
  );
};
