# Reel: 3 cosas que tu negocio debería automatizar en 2027

1080×1920 · 30 fps · H.264 · 40 s

```bash
npm install
npm run studio   # vista previa
npm run render   # exporta a out/
```

## Agregar tu voz
Copiá la grabación a `public/voz.mp3` (o `.m4a` / `.wav`) y volvé a renderizar.
Los tiempos de cada escena se ajustan en `src/timing.ts`.

## Guion por escena
| Tiempo | Escena | Narración |
|---|---|---|
| 0:00 – 0:05.5 | Gancho | Si tenés un negocio, estas son tres cosas que deberías empezar a automatizar en 2027. |
| 0:05.5 – 0:13 | Atención al cliente | Primero, la atención al cliente. No deberías pasar horas respondiendo siempre las mismas preguntas. |
| 0:13 – 0:21 | Seguimiento comercial | Segundo, el seguimiento comercial. Una consulta sin seguimiento puede convertirse en una oportunidad perdida. |
| 0:21 – 0:28.5 | Gestión administrativa | Tercero, las tareas administrativas. Los vencimientos, avisos y recordatorios pueden gestionarse automáticamente. |
| 0:28.5 – 0:33.5 | Reflexión | Automatizar no significa reemplazar personas, sino aprovechar mejor su tiempo. |
| 0:33.5 – 0:40 | Cierre | Si querés empezar el 2027 optimizando tu negocio, escribime. |

## Subtítulos y zonas seguras
La franja y = 1400–1540 queda reservada para subtítulos.
La prop `showSafeZones` dibuja las zonas en el Studio.

---

# Versión 2 (35,5 s)

```bash
npm run render:v2   # out/reel-automatizaciones-2027-v2.mp4
```
Código en `src/v2/`. La versión 1 queda sin cambios.

- **Voz:** `public/voz.mp3`; los tiempos se ajustan en `src/v2/timing.ts`.
- **Foto de perfil:** `public/foto.jpg` (o `.png` / `.webp`), aparece en el cierre.
- **Subtítulos:** franja libre entre y = 1345 y 1530.

| Tiempo | Narración |
|---|---|
| 0:00 – 0:05.5 | Si tenés un negocio, hay tres cosas que deberías empezar a automatizar en 2027. |
| 0:05.5 – 0:11.3 | Primero, la atención al cliente. Dejá de perder tiempo respondiendo siempre las mismas preguntas. |
| 0:11.3 – 0:17.5 | Segundo, el seguimiento comercial. No dejes que una consulta se convierta en una oportunidad perdida. |
| 0:17.5 – 0:23 | Tercero, las tareas administrativas. Automatizá tus vencimientos, avisos y recordatorios. |
| 0:23 – 0:27.5 | Automatizar no significa reemplazar personas, sino aprovechar mejor su tiempo. |
| 0:27.5 – 0:31.3 | Este 2027, hacé que tu negocio trabaje de forma más inteligente. |
| 0:31.3 – 0:35.5 | Si querés saber cómo, escribime. |

---

# Versión 3: con voz y sonido (39 s)

```bash
# 1) copiá tus grabaciones a audio/voz-1.mp3 (gancho) y audio/voz-2.mp3 (resto)
npm run audio       # arma public/mezcla.wav (requiere python3, numpy y ffmpeg)
npm run render:v3   # out/reel-automatizaciones-2027-v3.mp4
```
Las grabaciones y la mezcla **no se suben al repositorio** (`.gitignore`).
La música y los efectos se sintetizan en `audio/mezclar.py`.
Los cortes entre escenas están en `src/v3/timing.ts` y los momentos de cada animación en `src/v3/*.tsx`.
