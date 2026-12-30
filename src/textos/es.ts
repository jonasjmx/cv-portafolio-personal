const es = {
  titulo: 'Jonathan Manobanda · Desarrollador Full Stack',
  descripcion:
    'Construyo aplicaciones y también preparo los servidores donde funcionan.',
  saltar: 'Saltar al contenido',

  menu: {
    nombre: 'Principal',
    proyectos: 'Proyectos',
    habilidades: 'Habilidades',
    formacion: 'Formación',
    certificados: 'Certificaciones',
    contacto: 'Contacto',
  },

  cv: {
    boton: 'Mi CV',
    descargar: 'Descargar mi CV',
    avisos: {
      pronto: 'Muy pronto',
      preparando: 'Preparando la descarga…',
      verifica: 'Confirma que eres una persona',
      listo: 'CV descargado',
      limite: 'Demasiados intentos. Prueba en un minuto.',
      error: 'No se pudo descargar. Escríbeme y te lo envío:',
    },
  },

  inicio: {
    rotulo: 'Full Stack · Linux · Cloud',
    frases: [
      'Desarrollador Full Stack',
      'Linux, cloud y redes',
      'IA aplicada al desarrollo',
      'Rumbo a la ciberseguridad',
    ],
    pausar: 'Pausar la frase animada',
    resumen:
      'Construyo aplicaciones, preparo servidores y servicios para Cloud y Local. Ambato, Ecuador.',
    verProyectos: 'Ver proyectos',
    escribeme: 'Escríbeme',
    correo: 'Correo',
    foto: 'Jonathan Manobanda, de traje oscuro y con los brazos cruzados',
    cifras: [
      ['7', 'proyectos en 2025 y 2026'],
      ['129 → 7', 'controles fallidos en la auditoría final'],
      ['9', 'certificados de Udemy, IBM y Google'],
      ['B1', 'inglés · español nativo'],
    ],
  },

  terminal: {
    elegir: 'Elegir terminal',
    bash: 'Terminal Bash de Linux',
    git: 'Terminal Git',
    ps: 'Terminal PowerShell',
    activo: '● centinela.service — activo (running)',
    modulos: 'módulos: nginx ssh docker postgres',
    aviso: '⚠ Intentos de acceso fallidos (ssh)',
    bloqueo: '→ Fail2ban: IP bloqueada',
    sugerencia: 'IA sugiere: desactivar login con clave',
    auditoria: '✔ 129 fallidos → 7 fallidos',
    rama: '→ rama nueva: api-entregas',
    commit: '$ git commit -m "App, datos y API"',
    fusion: '✔ fusión completa, sin conflictos',
    compilacion: 'Compilación correcta.',
  },

  perfil: {
    etiqueta: 'Perfil',
    titulo: 'Construyendo ideas, desplegando soluciones.',
    parrafos: [
      'Construyo aplicaciones y también preparo los servidores donde funcionan. Estoy en los últimos semestres de Ingeniería en Tecnologías de la Información.',
      'Defino y planifico proyectos con metodologías ágiles, integro herramientas de control, gestión e IA para trabajar de forma sólida y rápida.',
    ],
    siguiente: 'Mi siguiente paso',
    seguridad: 'Especializarme en seguridad',
    puesto: 'Prácticas o puesto junior',
    lugar: 'Presencial en Ambato o remoto',
    carrera: 'Últimos semestres de la carrera',
  },

  proyectos: {
    etiqueta: 'Proyectos',
    titulo: 'Lo que he construido',
    ayuda: 'Pasa el mouse sobre una tarjeta o tócala para ver la descripción completa.',
    filtrar: 'Filtrar proyectos',
    filtros: {
      todos: 'Todos',
      ia: 'IA',
      web: 'Web y apps',
      infra: 'Linux e infra',
      cloud: 'Cloud',
      seg: 'Seguridad',
    },
    problematica: 'Problemática',
    solucion: 'Solución',
    detalles: 'Detalles',
  },

  habilidades: {
    etiqueta: 'Habilidades',
    titulo: 'Mi stack',
    ayuda: 'Elige una categoría.',
    categorias: {
      desarrollo: 'Desarrollo',
      infraestructura: 'Infraestructura',
      cloud: 'Cloud y redes',
      ia: 'IA para desarrollar',
      blandas: 'Habilidades blandas',
    },
  },

  formacion: {
    etiqueta: 'Formación e idiomas',
    titulo: 'Estudios',
    estudios: 'Formación',
    carrera: 'Ingeniería en Tecnologías de la Información',
    estado: 'En curso · últimos semestres',
    idiomas: 'Idiomas',
    espanol: 'Español',
    ingles: 'Inglés',
    nativo: 'Nativo',
  },

  certificados: {
    etiqueta: 'Certificaciones',
    titulo: 'Aprendizaje continuo',
  },

  contacto: {
    etiqueta: 'Contacto',
    titulo: 'Hablemos',
    ayuda: 'Escanea un código o toca un dato para copiarlo.',
    qrGithub: 'Código QR de mi GitHub',
    qrLinkedin: 'Código QR de mi LinkedIn',
    datos: 'Datos',
    copiar: 'Copiar',
    copiado: '¡Copiado!',
    enviar: 'Enviar correo',
  },

  pie: {
    nombre: 'Soy Jonathan M.',
    rol: 'Desarrollador Full Stack & TI',
    frase: '“Duck Debugging > Confabular”',
    informacion: 'Información',
    introduccion: 'Introducción',
  },
};

export type Textos = typeof es;
export default es;
