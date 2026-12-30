/**
 * Entrega el CV solo a quien pasa la verificación de Turnstile.
 * El resto de la página sigue siendo estática: Cloudflare la sirve sin pasar por aquí.
 *
 * GET  /api/cv  dice si la descarga está lista y qué clave pública usar
 * POST /api/cv  verifica a la persona y devuelve el PDF
 */

interface Entorno {
  /** Archivos de dist/ */
  ASSETS: { fetch(peticion: Request): Promise<Response> };
  /** Almacén privado (Workers KV) con las claves cv-es y cv-en */
  CV?: { get(clave: string, tipo: 'stream'): Promise<ReadableStream | null> };
  /** Clave pública de Turnstile */
  TURNSTILE_SITIO?: string;
  /** Clave secreta de Turnstile. Se guarda en Cloudflare, nunca en el código */
  TURNSTILE_SECRETO?: string;
  /** Límite de descargas por visitante */
  LIMITE_CV?: { limit(opciones: { key: string }): Promise<{ success: boolean }> };
}

const VERIFICADOR = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

const archivos: Record<string, { clave: string; nombre: string }> = {
  es: { clave: 'cv-es', nombre: 'CV_Jonathan_Manobanda.pdf' },
  en: { clave: 'cv-en', nombre: 'CV_Jonathan_Manobanda_EN.pdf' },
};

const responder = (datos: object, status = 200) =>
  Response.json(datos, { status, headers: { 'Cache-Control': 'no-store' } });

async function esPersona(token: string, secreto: string, ip: string): Promise<boolean> {
  const respuesta = await fetch(VERIFICADOR, {
    method: 'POST',
    body: new URLSearchParams({ secret: secreto, response: token, remoteip: ip }),
    signal: AbortSignal.timeout(8000),
  });
  const resultado: { success: boolean; action?: string; 'error-codes'?: string[] } =
    await respuesta.json();
  if (!resultado.success) console.warn('Turnstile:', resultado['error-codes']?.join(', '));
  return resultado.success && resultado.action === 'cv';
}

async function descargar(peticion: Request, entorno: Entorno): Promise<Response> {
  const { CV, TURNSTILE_SITIO, TURNSTILE_SECRETO, LIMITE_CV } = entorno;
  if (!CV || !TURNSTILE_SITIO || !TURNSTILE_SECRETO) {
    return responder({ error: 'sin-configurar' }, 503);
  }

  const ip = peticion.headers.get('CF-Connecting-IP') ?? '';
  if (LIMITE_CV && !(await LIMITE_CV.limit({ key: ip })).success) {
    return responder({ error: 'limite' }, 429);
  }

  const datos = await peticion.formData().catch(() => null);
  const token = datos?.get('token');
  const idioma = String(datos?.get('idioma'));
  const archivo = Object.hasOwn(archivos, idioma) ? archivos[idioma] : undefined;
  if (typeof token !== 'string' || !token || token.length > 2048 || !archivo) {
    return responder({ error: 'peticion' }, 400);
  }

  if (!(await esPersona(token, TURNSTILE_SECRETO, ip))) {
    return responder({ error: 'verificacion' }, 403);
  }

  const pdf = await CV.get(archivo.clave, 'stream');
  if (!pdf) return responder({ error: 'sin-configurar' }, 503);

  return new Response(pdf, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${archivo.nombre}"`,
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Robots-Tag': 'noindex',
    },
  });
}

export default {
  async fetch(peticion: Request, entorno: Entorno): Promise<Response> {
    if (new URL(peticion.url).pathname !== '/api/cv') return entorno.ASSETS.fetch(peticion);

    if (peticion.method === 'GET') {
      const listo = entorno.CV && entorno.TURNSTILE_SITIO && entorno.TURNSTILE_SECRETO;
      return responder({ sitio: listo ? entorno.TURNSTILE_SITIO : null });
    }

    if (peticion.method === 'POST') {
      try {
        return await descargar(peticion, entorno);
      } catch (error) {
        console.error('Descarga del CV:', error);
        return responder({ error: 'servidor' }, 502);
      }
    }

    return responder({ error: 'metodo' }, 405);
  },
};
