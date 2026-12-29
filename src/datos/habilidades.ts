type Nombre = string | { es: string; en: string };

interface Categoria {
  id: 'desarrollo' | 'infraestructura' | 'cloud' | 'ia' | 'blandas';
  icono: string;
  habilidades: { nombre: Nombre; icono: string }[];
}

// Cada categoría es una pestaña. Los iconos están en src/iconos
export const habilidades: Categoria[] = [
  {
    id: 'desarrollo',
    icono: 'code',
    habilidades: [
      { nombre: 'Python', icono: 'python' },
      { nombre: 'C# / .NET', icono: 'hashtag' },
      { nombre: 'React', icono: 'react' },
      { nombre: 'Flutter', icono: 'mobile-screen' },
      { nombre: 'SQL', icono: 'database' },
    ],
  },
  {
    id: 'infraestructura',
    icono: 'server',
    habilidades: [
      { nombre: 'Linux', icono: 'linux' },
      { nombre: 'Docker', icono: 'docker' },
      { nombre: 'KVM', icono: 'cubes' },
      { nombre: 'Prometheus', icono: 'fire' },
      { nombre: 'Grafana', icono: 'chart-line' },
    ],
  },
  {
    id: 'cloud',
    icono: 'cloud',
    habilidades: [
      { nombre: 'Azure', icono: 'microsoft' },
      { nombre: 'Cloudflare', icono: 'cloudflare' },
      { nombre: 'Cisco', icono: 'network-wired' },
      { nombre: 'Google Cloud', icono: 'google' },
      { nombre: 'AWS', icono: 'aws' },
    ],
  },
  {
    id: 'ia',
    icono: 'brain',
    habilidades: [
      { nombre: 'Claude Code', icono: 'terminal' },
      { nombre: 'Codex', icono: 'code' },
      { nombre: 'Antigravity', icono: 'rocket' },
      { nombre: { es: 'Agentes', en: 'Agents' }, icono: 'robot' },
      { nombre: { es: 'Orquestación', en: 'Orchestration' }, icono: 'diagram-project' },
      { nombre: 'MCP', icono: 'plug' },
    ],
  },
  {
    id: 'blandas',
    icono: 'people-group',
    habilidades: [
      { nombre: { es: 'Planificación', en: 'Planning' }, icono: 'list-check' },
      { nombre: { es: 'Trabajo en equipo', en: 'Teamwork' }, icono: 'users' },
      { nombre: { es: 'Documentación', en: 'Documentation' }, icono: 'file-lines' },
      {
        nombre: { es: 'Aprendizaje autónomo', en: 'Self-directed learning' },
        icono: 'book-open-reader',
      },
    ],
  },
];
