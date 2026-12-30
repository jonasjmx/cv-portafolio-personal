// Aparición de los bloques (.aparece) y títulos que se escriben (.escribe).
// Se repiten al volver a entrar en la sección. Sin este archivo, todo se ve completo.
import { quieto, REPETIR } from './movimiento';

const POR_LETRA = 55;
const ENTRE_TITULOS = 160;
const TRAS_ENLACE = 350;

/** Prepara un título: las letras que faltan ya ocupan su lugar, así nada salta */
function prepararTitulo(titulo: HTMLElement) {
  const texto = titulo.textContent!.trim();
  const escrito = document.createElement('span');
  const cursor = document.createElement('span');
  const falta = document.createElement('span');
  cursor.className = 'cursor-titulo';
  falta.className = 'falta';
  titulo.replaceChildren(escrito, cursor, falta);

  return {
    largo: texto.length,
    mostrar(letras: number) {
      escrito.textContent = texto.slice(0, letras);
      falta.textContent = texto.slice(letras);
    },
    activar: (activo: boolean) => titulo.classList.toggle('escribiendo', activo),
  };
}

function animarSeccion(seccion: HTMLElement) {
  const bloques = [...seccion.querySelectorAll<HTMLElement>('.aparece')];
  const titulos = [...seccion.querySelectorAll<HTMLElement>('.escribe')].map(prepararTitulo);
  const visibles = new Set<Element>();
  let espera = 0;
  let escrito = false;
  let tituloVisible = false;

  function ocultar() {
    bloques.forEach((bloque) => {
      bloque.style.transition = 'none';
      bloque.classList.add('oculto');
      void bloque.offsetWidth;
      bloque.style.transition = '';
    });
  }

  function borrarTitulos() {
    clearTimeout(espera);
    escrito = false;
    titulos.forEach((titulo) => {
      titulo.activar(false);
      titulo.mostrar(0);
    });
  }

  function escribirTitulos() {
    if (escrito) return;
    escrito = true;
    let actual = 0;
    let letras = 0;
    (function paso() {
      const titulo = titulos[actual];
      titulos.forEach((otro) => otro.activar(otro === titulo));
      titulo.mostrar(++letras);
      if (letras < titulo.largo) {
        espera = window.setTimeout(paso, POR_LETRA);
      } else if (actual < titulos.length - 1) {
        actual++;
        letras = 0;
        espera = window.setTimeout(paso, ENTRE_TITULOS);
      }
    })();
  }

  ocultar();
  borrarTitulos();

  const alAparecer = new IntersectionObserver((entradas) =>
    entradas.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) {
        visibles.add(target);
        target.classList.remove('oculto');
      } else visibles.delete(target);
    }),
  );
  bloques.forEach((bloque) => alAparecer.observe(bloque));

  new IntersectionObserver(
    (entradas) => {
      tituloVisible = entradas.at(-1)!.isIntersecting;
      if (tituloVisible && !escrito) {
        clearTimeout(espera);
        escribirTitulos();
      }
    },
    { threshold: 0.6 },
  ).observe(seccion.querySelector('h2')!);

  // Al salir por completo de la pantalla, la sección queda lista para repetirse
  new IntersectionObserver((entradas) => {
    if (entradas.at(-1)!.isIntersecting) return;
    ocultar();
    borrarTitulos();
  }).observe(seccion);

  // Al llegar desde un enlace, la sección se oculta y vuelve a aparecer
  seccion.addEventListener(REPETIR, () => {
    ocultar();
    borrarTitulos();
    if (tituloVisible) espera = window.setTimeout(escribirTitulos, TRAS_ENLACE + 100);
    setTimeout(() => visibles.forEach((bloque) => bloque.classList.remove('oculto')), TRAS_ENLACE);
  });
}

if (!quieto) {
  document.querySelectorAll<HTMLElement>('.seccion[id]').forEach(animarSeccion);

  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((enlace) =>
    enlace.addEventListener('click', () => {
      document.getElementById(enlace.hash.slice(1))?.dispatchEvent(new Event(REPETIR));
    }),
  );
}
