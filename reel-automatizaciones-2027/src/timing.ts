// Duración de cada escena en segundos. Ajustalas a tu grabación:
// las animaciones internas se reacomodan solas.
export const FPS = 30;

export const SECONDS = {
  gancho: 5.5,
  atencion: 7.5,
  seguimiento: 8,
  administracion: 7.5,
  reflexion: 5,
  cierre: 6.5,
};

export const frames = (s: number) => Math.round(s * FPS);
export const TOTAL = Object.values(SECONDS).reduce((a, s) => a + frames(s), 0);
