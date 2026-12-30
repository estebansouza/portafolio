// Versión 3: tiempos medidos sobre la grabación de voz (en frames a 30 fps).
export const FPS = 30;

export const CUTS = {atencion: 172, seguimiento: 344, administracion: 543, reflexion: 746, cierre: 920, fin: 1170};

export const SECONDS = {
  gancho: CUTS.atencion / FPS,
  atencion: (CUTS.seguimiento - CUTS.atencion) / FPS,
  seguimiento: (CUTS.administracion - CUTS.seguimiento) / FPS,
  administracion: (CUTS.reflexion - CUTS.administracion) / FPS,
  reflexion: (CUTS.cierre - CUTS.reflexion) / FPS,
  cierre: (CUTS.fin - CUTS.cierre) / FPS,
};

export const frames = (s: number) => Math.round(s * FPS);
export const TOTAL = CUTS.fin;
