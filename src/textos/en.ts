import type { Textos } from './es';

const en: Textos = {
  titulo: 'Jonathan Manobanda · Full Stack Developer',
  descripcion:
    "I build applications, and I also set up the servers they run on.",
  saltar: 'Skip to content',

  menu: {
    nombre: 'Main',
    proyectos: 'Projects',
    habilidades: 'Skills',
    formacion: 'Education',
    certificados: 'Certificates',
    contacto: 'Contact',
  },

  cv: {
    boton: 'My CV',
    descargar: 'Download my CV',
    avisos: {
      pronto: 'Coming soon',
      preparando: 'Getting your download ready…',
      verifica: "Please confirm you're human",
      listo: 'CV downloaded',
      limite: 'Too many attempts. Try again in a minute.',
      error: "The download didn't work. Write to me and I'll send it:",
    },
  },

  inicio: {
    rotulo: 'Full Stack · Linux · Cloud',
    frases: [
      'Full Stack Developer',
      'Linux, cloud and networking',
      'AI applied to development',
      'Heading into cybersecurity',
    ],
    pausar: 'Pause the animated phrase',
    resumen:
      "I build applications, and I also set up the servers they run on. Based in Ambato, Ecuador.",
    verProyectos: 'See projects',
    escribeme: 'Write to me',
    correo: 'Email',
    foto: 'Jonathan Manobanda, wearing a dark suit with crossed arms',
    cifras: [
      ['7', 'projects in 2025 and 2026'],
      ['129 → 7', 'failed checks in the final audit'],
      ['9', 'certificates from Udemy, IBM and Google'],
      ['B1', 'English · native Spanish'],
    ],
  },

  terminal: {
    elegir: 'Choose terminal',
    bash: 'Linux Bash terminal',
    git: 'Git terminal',
    ps: 'PowerShell terminal',
    activo: '● centinela.service — active (running)',
    modulos: 'modules: nginx ssh docker postgres',
    aviso: '⚠ Failed login attempts (ssh)',
    bloqueo: '→ Fail2ban: IP blocked',
    sugerencia: 'AI suggests: disable password login',
    auditoria: '✔ 129 failed → 7 failed',
    rama: '→ new branch: api-entregas',
    commit: '$ git commit -m "App, data and API"',
    fusion: '✔ merge complete, no conflicts',
    compilacion: 'Build succeeded.',
  },

  perfil: {
    etiqueta: 'Profile',
    titulo: 'Building ideas, deploying solutions.',
    parrafos: [
      "I build applications, and I also set up the servers they run on. I'm in my final semesters of Information Technology Engineering.",
      'I define and plan agile projects, combining management, tracking, and AI tools to deliver solid results fast.',
    ],
    siguiente: 'My next step',
    seguridad: 'Specialize in security',
    puesto: 'Internship or junior role',
    lugar: 'On-site in Ambato or remote',
    carrera: 'Final semesters of my degree',
  },

  proyectos: {
    etiqueta: 'Projects',
    titulo: "What I've built",
    ayuda: 'Hover over a card or tap it to see the full description.',
    filtrar: 'Filter projects',
    filtros: {
      todos: 'All',
      ia: 'AI',
      web: 'Web and apps',
      infra: 'Linux and infra',
      cloud: 'Cloud',
      seg: 'Security',
    },
    problematica: 'Problem',
    solucion: 'Solution',
    detalles: 'Details',
  },

  habilidades: {
    etiqueta: 'Skills',
    titulo: 'My stack',
    ayuda: 'Choose a category.',
    categorias: {
      desarrollo: 'Development',
      infraestructura: 'Infrastructure',
      cloud: 'Cloud and networking',
      ia: 'AI for development',
      blandas: 'Soft skills',
    },
  },

  formacion: {
    etiqueta: 'Education and languages',
    titulo: 'Education',
    estudios: 'Education',
    carrera: 'Information Technology Engineering',
    estado: 'In progress · final semesters',
    idiomas: 'Languages',
    espanol: 'Spanish',
    ingles: 'English',
    nativo: 'Native',
  },

  certificados: {
    etiqueta: 'Certificates',
    titulo: 'Always learning',
  },

  contacto: {
    etiqueta: 'Contact',
    titulo: "Let's talk",
    ayuda: 'Scan a code, or tap a detail to copy it.',
    qrGithub: 'QR code for my GitHub',
    qrLinkedin: 'QR code for my LinkedIn',
    datos: 'Contact details',
    copiar: 'Copy',
    copiado: 'Copied!',
    enviar: 'Send email',
  },

  pie: {
    nombre: "I'm Jonathan M.",
    rol: 'Full Stack & IT Developer',
    frase: '“Duck Debugging > Confabulating”',
    informacion: 'Information',
    introduccion: 'Introduction',
  },
};

export default en;
