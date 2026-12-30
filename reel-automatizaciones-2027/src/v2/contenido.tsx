import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, SERIF} from '../theme';
import {Check, mix, useRamp, useSpring} from '../kit';
import {Em, Tagline} from './ui';

type Props = {duration: number};
const abs: React.CSSProperties = {position: 'absolute'};

/* ---------- 01 Atención al cliente ---------- */
const CATS = [
  ['Precios', 'Lista actualizada enviada'],
  ['Horarios', 'Respondidos al instante'],
  ['Disponibilidad', 'Turnos libres a la vista'],
  ['Servicios', 'Catálogo compartido'],
];
// texto, categoría, x, y, rotación, color
const Q: [string, number, number, number, number, string][] = [
  ['¿Cuánto sale?', 0, 50, 1180, -5, C.white],
  ['¿Abren hoy?', 1, 560, 1190, 4, C.butter],
  ['¿Hay lugar?', 2, 320, 1080, 6, C.ink],
  ['¿Qué incluye?', 3, 570, 1030, -8, C.white],
  ['¿Precio?', 0, 60, 1020, 7, C.red],
  ['¿Hasta qué hora?', 1, 250, 930, -4, C.white],
  ['¿Tienen turno?', 2, 500, 850, -9, C.butter],
  ['¿Hacen envíos?', 3, 50, 820, 8, C.ink],
  ['¿Me pasás precios?', 0, 330, 730, 3, C.white],
  ['¿Abren sábados?', 1, 80, 660, -7, C.red],
  ['¿Queda stock?', 2, 540, 620, 9, C.ink],
];

const Pill: React.FC<{i: number; sortAt: number}> = ({i, sortAt}) => {
  const [text, cat, x, y, rot, bg] = Q[i];
  const frame = useCurrentFrame();
  const at = 2 + i * 4;
  const drop = useSpring(at, 13, 150);
  const start = sortAt + cat * 5 + (i % 3) * 2;
  const fly = useRamp(start, start + 13);
  if (frame < at || fly >= 0.65) return null;
  const jitter = Math.sin(frame / 3 + i) * 3;
  return (
    <div style={{...abs, left: mix(x, 90, fly), top: mix(mix(y - 700, y, drop), 615 + cat * 136, fly) + jitter, transform: `rotate(${rot * (1 - fly)}deg) scale(${1 - 0.5 * fly})`, transformOrigin: 'left center', opacity: Math.min(1, drop * 2) * (1 - fly / 0.65), background: bg, color: bg === C.ink || bg === C.red ? C.white : C.ink, fontSize: 60, fontWeight: 800, padding: '24px 40px', borderRadius: 70, whiteSpace: 'nowrap', boxShadow: '0 16px 34px rgba(23,18,26,.25)'}}>
      {text}
    </div>
  );
};

/** Pequeño rebote que recorre los elementos ya resueltos. */
const bump = (frame: number, start: number) => {
  const t = (frame - start) / 14;
  return t > 0 && t < 1 ? Math.sin(t * Math.PI) : 0;
};

const Row: React.FC<{i: number; at: number}> = ({i, at}) => {
  const b = bump(useCurrentFrame(), at + 52 - i * 2);
  const p = useSpring(at, 15, 150);
  const ok = useSpring(at + 9, 11, 180);
  if (p <= 0.001) return null;
  return (
    <div style={{...abs, left: 60, top: 596 + i * 136, width: 940, height: 122, borderRadius: 32, background: C.ink, color: C.white, display: 'flex', alignItems: 'center', gap: 28, padding: '0 30px', boxSizing: 'border-box', opacity: Math.min(1, p * 1.6), transform: `translateX(${(1 - p) * (i % 2 ? 900 : -900)}px) scale(${1 + b * 0.035})`, outline: `${b * 8}px solid ${C.red}`}}>
      <Check size={74} bg={C.red} p={ok} />
      <div>
        <div style={{fontSize: 52, fontWeight: 800, lineHeight: 1.05}}>{CATS[i][0]}</div>
        <div style={{fontSize: 36, fontWeight: 500, color: C.lilac}}>{CATS[i][1]}</div>
      </div>
    </div>
  );
};

export const Atencion: React.FC<Props> = ({duration}) => {
  const frame = useCurrentFrame();
  const sortAt = Math.round(duration * 0.45);
  const sorted = useRamp(sortAt, sortAt + 30);
  const up = Math.min(47, Math.max(0, Math.round(((frame - 4) / (sortAt - 10)) * 47)));
  const done = sorted > 0.97;
  const badge = useSpring(sortAt + 29, 8, 200);
  return (
    <>
      {CATS.map((_, i) => (
        <Row key={i} i={i} at={sortAt + 3 + i * 5} />
      ))}
      {Q.map((_, i) => (
        <Pill key={i} i={i} sortAt={sortAt} />
      ))}
      <div style={{...abs, right: 60, top: 292, width: 250, padding: '18px 0', borderRadius: 34, textAlign: 'center', background: done ? C.ink : C.red, color: C.white, transform: `scale(${done ? 0.85 + badge * 0.15 : 1 + Math.sin(frame / 3) * 0.02}) rotate(3deg)`}}>
        <div style={{fontSize: 92, fontWeight: 800, lineHeight: 1}}>{done ? '24/7' : frame < sortAt ? up : Math.round(47 * (1 - sorted))}</div>
        <div style={{fontSize: 32, fontWeight: 800}}>{done ? 'respondiendo' : 'sin responder'}</div>
      </div>
      <Tagline at={Math.round(duration * 0.63)}>
        Dejá de responder siempre las mismas <Em>preguntas.</Em>
      </Tagline>
    </>
  );
};

/* ---------- 02 Seguimiento comercial ---------- */
const STEPS = [
  ['Oportunidad detectada', '5 días sin respuesta'],
  ['Seguimiento programado', 'Hoy, 10:00 h'],
  ['Contacto retomado', '«Hola Laura, ¿seguís interesada?»'],
];

export const Seguimiento: React.FC<Props> = ({duration}) => {
  const frame = useCurrentFrame();
  const detectAt = Math.round(duration * 0.42);
  const card = useSpring(4, 14, 140);
  const aging = useRamp(14, detectAt - 8);
  const rescue = useSpring(detectAt, 12, 160);
  const collapse = useRamp(detectAt, detectAt + 10);
  const scan = useRamp(detectAt - 8, detectAt + 8);
  const day = Math.min(5, 1 + Math.floor(aging * 4.99));
  const lost = aging * (1 - Math.min(1, rescue));
  return (
    <>
      <div style={{...abs, left: 60, top: 600, width: 940, transform: `translateY(${(1 - card) * 700}px) rotate(${lost * -2.5}deg) scale(${1 - lost * 0.03 + rescue * 0.0})`}}>
        <div style={{height: 250, boxSizing: 'border-box', background: C.cream, borderRadius: 38, padding: '30px 40px', color: C.ink, filter: `grayscale(${lost}) brightness(${1 - lost * 0.3})`, border: `10px solid ${rescue > 0.3 ? C.butter : C.cream}`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
            <div style={{width: 84, height: 84, borderRadius: 84, background: C.lilac, display: 'grid', placeItems: 'center', fontSize: 44, fontWeight: 800}}>L</div>
            <div style={{fontSize: 46, fontWeight: 800}}>Laura <span style={{color: C.grey, fontWeight: 500}}>· nueva consulta</span></div>
          </div>
          <div style={{fontWeight: 800, fontSize: 56, marginTop: 24, letterSpacing: -1}}>«¿Me pasás un presupuesto?»</div>
        </div>
        {lost > 0.5 && rescue < 0.05 && (
          <div style={{...abs, right: 14, top: -40, background: C.red, color: C.white, fontSize: 48, fontWeight: 800, padding: '12px 30px', borderRadius: 18, transform: `rotate(6deg) scale(${1 + Math.sin(frame / 3) * 0.04})`}}>SIN RESPUESTA</div>
        )}
      </div>

      {/* Días que pasan: se pliegan cuando el sistema detecta la consulta */}
      {collapse < 1 && (
        <div style={{...abs, left: 60, top: 890, display: 'flex', gap: 20, opacity: 1 - collapse, transform: `scaleY(${1 - collapse})`}}>
          {[1, 2, 3, 4, 5].map((d) => {
            const on = d <= day && frame > 14;
            return (
              <div key={d} style={{width: 172, height: 190, borderRadius: 30, background: on ? C.red : '#2E2733', color: on ? C.white : C.grey, textAlign: 'center', transform: `translateY(${d === day && on ? -18 : 0}px)`}}>
                <div style={{fontSize: 34, fontWeight: 800, marginTop: 26}}>DÍA</div>
                <div style={{fontSize: 100, fontWeight: 800, lineHeight: 1.05}}>{d}</div>
              </div>
            );
          })}
        </div>
      )}
      {scan > 0 && scan < 1 && <div style={{...abs, left: 0, right: 0, top: mix(580, 1120, scan), height: 14, background: C.butter}} />}
      {STEPS.map(([t, s], i) => (
        <Step key={t} i={i} at={detectAt + 8 + i * Math.round(duration * 0.09)} t={t} s={s} />
      ))}
      <Tagline at={Math.round(duration * 0.72)}>
        No dejes pasar <Em>oportunidades</Em> de venta.
      </Tagline>
    </>
  );
};

const Step: React.FC<{i: number; at: number; t: string; s: string}> = ({i, at, t, s}) => {
  const frame = useCurrentFrame();
  const b = bump(frame, at + 34) + bump(frame, at + 56);
  const p = useSpring(at, 14, 160);
  if (p <= 0.001) return null;
  return (
    <div style={{...abs, left: 60, top: 868 + i * 98, width: 940, height: 90, borderRadius: 28, background: i === 2 ? C.butter : '#2E2733', color: i === 2 ? C.ink : C.cream, display: 'flex', alignItems: 'center', gap: 24, padding: '0 24px', boxSizing: 'border-box', opacity: Math.min(1, p * 1.5), transform: `translateX(${mix(500, 0, p)}px) scale(${1 + (i === 2 ? b * 0.035 : 0)})`}}>
      <Check size={60} bg={i === 2 ? C.ink : C.butter} color={i === 2 ? C.butter : C.ink} p={p} />
      <div style={{lineHeight: 1.08}}>
        <div style={{fontSize: 43, fontWeight: 800}}>{t}</div>
        <div style={{fontSize: 33, fontWeight: 500, color: i === 2 ? C.ink : C.lilac}}>{s}</div>
      </div>
    </div>
  );
};

/* ---------- 03 Gestión administrativa ---------- */
const TASKS = [
  {tag: 'VENCE HOY', name: 'Factura de proveedor', done: 'Aviso enviado', color: C.red, x: 40, y: 610, r: -8},
  {tag: 'PENDIENTE', name: 'Cobro de cuota', done: 'Recordatorio programado', color: C.lilac, x: 540, y: 680, r: 8},
  {tag: 'ESTA SEMANA', name: 'Confirmar reuniones', done: 'Confirmación automática', color: C.ink, x: 180, y: 870, r: 4},
  {tag: 'ATRASADO', name: 'Pago de alquiler', done: 'Alerta antes de vencer', color: C.red, x: 530, y: 1030, r: -7},
  {tag: 'CADA MES', name: 'Enviar comprobantes', done: 'Envío automático', color: C.lilac, x: 40, y: 1100, r: 6},
];

const Task: React.FC<{i: number; orderAt: number; step: number}> = ({i, orderAt, step}) => {
  const t = TASKS[i];
  const frame = useCurrentFrame();
  const at = 3 + i * 5;
  const drop = useSpring(at, 12, 170);
  const order = useSpring(orderAt + i * 3, 16, 130);
  const ok = useSpring(orderAt + 17 + i * step, 11, 190);
  if (frame < at) return null;
  const chaos = 1 - order;
  const shake = Math.sin(frame / 2.4 + i * 2) * 4 * chaos;
  const done = ok > 0.4;
  const b = bump(frame, orderAt + 58 + i * 7);
  return (
    <div style={{...abs, left: mix(60, t.x, chaos), top: mix(596 + i * 111, t.y, chaos), width: mix(940, 490, chaos), height: mix(100, 240, chaos), transform: `rotate(${t.r * chaos + shake * 0.3}deg) translateX(${shake}px) scale(${mix(1.5, 1, drop) * (1 + b * 0.04)})`, opacity: Math.min(1, drop * 1.8), background: C.white, borderRadius: 28, color: C.ink, boxShadow: `0 ${mix(6, 22, chaos)}px ${mix(14, 40, chaos)}px rgba(23,18,26,.22)`, overflow: 'hidden'}}>
      <div style={{...abs, left: 0, top: 0, bottom: 0, width: 20, background: done ? C.ink : t.color}} />
      <div style={{...abs, left: 46, top: mix(10, 32, chaos), right: 16}}>
        <div style={{fontSize: mix(28, 34, chaos), fontWeight: 800, letterSpacing: 1, color: done ? C.grey : C.red, whiteSpace: 'nowrap'}}>{done ? t.done.toUpperCase() : t.tag}</div>
        <div style={{fontSize: mix(43, 52, chaos), fontWeight: 800, lineHeight: 1.08, marginTop: mix(2, 14, chaos), maxWidth: mix(760, 400, chaos)}}>{t.name}</div>
      </div>
      {order > 0.6 && (
        <div style={{...abs, right: 24, top: 18}}>
          {done ? <Check size={64} p={ok} /> : <div style={{width: 64, height: 64, borderRadius: 64, border: `6px solid ${C.grey}`, boxSizing: 'border-box'}} />}
        </div>
      )}
    </div>
  );
};

export const Administracion: React.FC<Props> = ({duration}) => {
  const orderAt = Math.round(duration * 0.37);
  const step = Math.round(duration * 0.05);
  return (
    <>
      {TASKS.map((_, i) => (
        <Task key={i} i={i} orderAt={orderAt} step={step} />
      ))}
      <Tagline at={Math.round(duration * 0.66)}>
        Menos tareas manuales.
        <br />
        Más <Em>tiempo.</Em>
      </Tagline>
    </>
  );
};
