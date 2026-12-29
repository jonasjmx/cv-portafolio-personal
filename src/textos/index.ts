import es, { type Textos } from './es';
import en from './en';

export type { Textos };
export type Idioma = 'es' | 'en';

export const textos: Record<Idioma, Textos> = { es, en };

/** Dirección de la página en cada idioma */
export const rutas: Record<Idioma, string> = { es: '/', en: '/en/' };

/** Datos de contacto públicos, iguales en los dos idiomas */
export const contacto = {
  correo: 'jonasjm.dev@gmail.com',
  github: 'https://github.com/jonasjmx',
  linkedin: 'https://linkedin.com/in/jonathan-manobanda-575630158',
};
