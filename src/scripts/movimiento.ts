/** true si la persona pidió menos movimiento en su sistema */
export const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Avisa a una sección que se llegó a ella desde un enlace y debe repetir su animación */
export const REPETIR = 'repetir';
