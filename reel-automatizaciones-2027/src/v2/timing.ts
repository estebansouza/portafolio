// Segundos por bloque, estimados para el guion de la voz en off.
// Ajustalos a la grabación real: las animaciones se reacomodan solas.
export const FPS = 30;

export const SECONDS = {
  gancho: 5.5,
  atencion: 5.8,
  seguimiento: 6.2,
  administracion: 5.5,
  reflexion: 4.5,
  cierre: 8, // "Este 2027..." + "Si querés saber cómo, escribime"
};

export const frames = (s: number) => Math.round(s * FPS);
export const TOTAL = Object.values(SECONDS).reduce((a, s) => a + frames(s), 0);
