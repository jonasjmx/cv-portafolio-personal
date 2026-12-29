# cv-portafolio-personal

Mi portafolio y CV web: una página estática en [jonasjm.dev](https://jonasjm.dev).

**Stack:** Astro, TypeScript, CSS propio y Cloudflare Workers.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm install` | Instala las dependencias |
| `npm run dev` | Abre la página en `http://localhost:4321` mientras trabajo |
| `npm run check` | Busca errores en los archivos de Astro y TypeScript |
| `npm run build` | Genera la página final en `dist/` |
| `npm run preview` | Muestra localmente la página final |

## Publicación

Cada cambio que llega a `main` se compila y se publica solo en Cloudflare.