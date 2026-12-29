import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const textos = z.strictObject({
  titulo: z.string(),
  contexto: z.string(),
  problematica: z.string(),
  solucion: z.string(),
  descripcionImagen: z.string().optional(),
  dato: z.string().optional(),
});

// Cada archivo de src/content/proyectos es una tarjeta. Su nombre es también su enlace: #centinela
const proyectos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/proyectos' }),
  schema: ({ image }) =>
    z
      .strictObject({
        orden: z.number(),
        icono: z.string(),
        filtros: z.array(z.enum(['ia', 'web', 'infra', 'cloud', 'seg'])).min(1),
        imagen: image().optional(),
        credito: z.strictObject({ es: z.string(), en: z.string(), enlace: z.url() }).optional(),
        cifra: z.string().optional(),
        stack: z.array(z.union([z.string(), z.strictObject({ es: z.string(), en: z.string() })])),
        es: textos,
        en: textos,
      })
      .refine((p) => !p.imagen || (p.es.descripcionImagen && p.en.descripcionImagen), {
        message: 'Falta descripcionImagen en español o en inglés',
      }),
});

export const collections = { proyectos };
