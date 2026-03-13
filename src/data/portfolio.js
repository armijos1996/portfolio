/**
 * portfolio.js
 * ─────────────────────────────────────────────────────────
 * ARCHIVO CENTRAL DE DATOS DEL PORTAFOLIO
 * Edita este archivo para actualizar todo el sitio.
 * ─────────────────────────────────────────────────────────
 */

export const profile = {
  firstName:   'Wilson Choquehuanca',           // aparece en el logo (estilo script)
  fullName:    'Wilson Heriberto Choquehuanca Armijos',
  role:        'Ingeniero de datos',
  company:     'Agrovision Corp',
  email:       'armijos_14_16@hotmail.com',
  yearsExp:    4,
  avatarEmoji: '/avatar3.jpg',              // reemplaza por <img> si tienes foto
  bio: `Ingeniero de Datos con más de 4 años de experiencia desarrollando pipelines ETL, sistemas web y soluciones de analítica para la toma de decisiones.
He construido más de 200 procesos ETL, sistemas de analítica empresarial y dashboards que han reducido hasta 40% el tiempo de procesamiento de datos en entornos agroindustriales.
Actualmente trabajo en Agrovisión desarrollando plataformas de datos y cursando una Maestría en Data Analytics e Inteligencia Artificial en ESAN.`,
  phrase: 'Porque un buen sistema no solo procesa datos, también impulsa resultados',
}

export const socialLinks = [
/*   { label: 'GitHub',   icon: 'github',   url: 'https://github.com/tu-usuario' },
 */  
  { label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/wilsonchoquehuanca/' },
  { label: 'email', icon: 'email', url: 'mailto:armijos_14_16@hotmail.com' },
  { label: 'whatsapp', icon: 'whatsapp', url: 'https://wa.me/51952582842'},
]

export const typewriterRoles = [
  'Data Analyst / BI',
  'Desarrollador Web',
  'Data Engineer',
]

export const experiences = [
  {
    id: 1,
    icon: '🗄️',
    title: 'Ingenierío de Datos',
    company: 'Agrovisión Perú S.A.',
    period: 'Agosto 2024 – Presente',
    bullets: [
      'Diseño y desarrollo procesos ETL integrando datos desde SAP, SQL Server y PostgreSQL mediante Python',
      'Desarrollo de sistemas web para analítica y automatización de procesos usando Django y Vue',
      'Optimización de bases de datos con más de 250 funciones y vistas en PostgreSQL para análisis de alto rendimiento.',
      'Implementación de soluciones de datos que redujeron hasta 40 % el tiempo de análisis en áreas clave del negocio.'
    ],
    url: '#',
  },
  {
    id: 2,
    icon: '📊',
    title: 'Analista BI',
    company: 'Agrovisión Perú S.A',
    period: 'Agosto 2021 – Julio 2024',
    bullets: [
      'Desarrollo de dashboards estratégicos en Power BI para áreas de cosecha, packing, finanzas y planificación.',
      'Implementación de KPIs operativos y estratégicos que optimizaron el acceso a la información y la toma de decisiones.',
      'Desarrollo de 21 reportes web en tiempo real para el monitoreo del proceso productivo.'
    ],
    url: '#',
  },
  {
    id: 3,
    icon: '💻',
    title: 'Auxiliar de Cosecha',
    company: 'Agrovisión Perú S.A.',
    period: 'Setiembre 2020 – Febrero 2021',
    bullets: [
      'Monitoreo de datos de más de 1,000 hectáreas de cultivo y hasta 14,000 colaboradores en temporada',
      'Desarrollo de indicadores de productividad y rendimiento en Power BI',
      'Participación en el desarrollo del sistema Harvest para planificación de precosecha mediante análisis geoespacial.s'
    ],
    url: '#',
  }
]

export const techStack = {
  row1: [
    { name: 'Python',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
    { name: 'SQL',         icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg' },
    { name: 'Vue 3',       icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg' },
    { name: 'Django',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg' },
    { name: 'JavaScript',  icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
    { name: 'HTML5',       icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
  ],
  row2: [
    { name: 'PostgreSQL',  icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
    { name: 'SQL Server',  icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original.svg' },
    { name: 'Power BI',    icon: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg' },
    { name: 'Azure',       icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg' },
    { name: 'Git',         icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
    { name: 'Docker',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
  ],
  row3: [
    { name: 'Apache',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apache/apache-original.svg' },
    { name: 'Bitbucket',   icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bitbucket/bitbucket-original.svg' },
    { name: 'CSS3',        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
    { name: 'Linux',       icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg' },
    { name: 'Jira',        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jira/jira-original.svg' },
  ],
}


export const projects = [
  {
    id: 1,
    label: 'Sistema Web de Reportes Operativos (Packing Monitoring)',
    title: 'Sistema web para monitorear el proceso productivo en tiempo real',
    desc: `Aplicación web que permite visualizar los costo kilogramos del proceso de producción desde acopio hasta despacho, facilitando la supervisión operativa y la toma de decisiones en tiempo real.`,
    tags: ['Python', 'Django', 'Vue.js', 'PostgreSQL', 'REST API'],
    images: ['/sistemaweb2.jpeg','/sistemaweb3.jpeg','/sistemaweb4.jpeg','sistemaweb5.jpeg','/sistemaweb1.jpeg'],
    emoji: '🤖',
    demoUrl: '#',
    repoUrl: '#',
  },
  {
    id: 2,
    label: 'Plataforma de Procesamiento de Datos (ETL)',
    title: 'Arquitectura de integración y procesamiento de datos empresariales',
    desc: `Sistema de ingeniería de datos encargado de integrar información desde múltiples fuentes como SAP, SQL Server y PostgreSQL. Incluye procesos de extracción, limpieza, transformación y distribución de datos mediante APIs para diferentes áreas del negocio.`,
    tags: ['Python', 'Django', 'Vue.js', 'PostgreSQL', 'SQL Server','Data Processing','APIs'],
    images: ['/sistemaetl1.jpeg','/sistemaetl2.jpeg'],
    emoji: '📊',
    demoUrl: '#',
    repoUrl: '#',
  },
  {
    id: 3,
    label: 'Sistema BI para Monitoreo Operativo',
    title: 'Plataforma de Business Intelligence para monitoreo informacion',
    desc: `Sistema de visualización de datos que centraliza indicadores clave del negocio mediante dashboards interactivos para áreas de packing, cosecha, finanzas y planificación.`,
    tags: ['Power BI', 'Dax', 'Flujo Datos'],
    images: ['/powerbi1.PNG','/powerbi2.PNG','/powerbi3.PNG','/powerbi4.PNG'],
    emoji: '🛒',
    demoUrl: '#',
    repoUrl: '#',
  },
  {
    id: 4,
    label: 'Sistema de Analítica de Ausentismo Laboral',
    title: 'Sistema web para automatizar el análisis de ausencias del personal',
    desc: `Plataforma que integra múltiples fuentes de datos de sistemas empresariales para analizar el ausentismo laboral en Agrovisión, incluyendo faltas, vacaciones y otros indicadores relacionados con la gestión del personal. Automatiza el cruce y procesamiento de información de colaboradores, generando reportes estratégicos que facilitan el monitoreo y la toma de decisiones en el área de Recursos Humanos.`,
    tags: ['Python','Django','PostgreSQL','SAP Integration' ,'REST API' ,'Vue.js'],
    images: ['/ausentismo1.jpeg','/ausentismo3.jpeg','/ausentismo4.png'],
    emoji: '🎯',
    demoUrl: '#',
    repoUrl: '#',
  },
]


export const reviews = [
  {
    id: 1,
    name: 'Luis Hilario Contreras',
    role: 'Superintendente de analítica de datos',
    company: 'Agrovisión Perú S.A.',
    avatar: '/Hilario.jpeg',
    rating: 4,
    text: 'Wilson es un profesional en constante crecimiento, que demuestra un excelente desempeño en las responsabilidades que se le asignan. Destaca por su compromiso, responsabilidad y dedicación para cumplir con éxito cada actividad encomendada',
  },
  {
    id: 2,
    name: 'Ronal Edgar Neciosup Olivares',
    role: 'Coordinador BI',
    company: 'Agrovisión Perú S.A.',
    avatar: '/Ronal.jpeg',
    rating: 5,
    text: 'Profesional orientado a resultados, con una actitud colaborativa y proactiva. Destaca por su alto nivel técnico como desarrollador y su enfoque detallista como analista de datos, aportando soluciones y valor constante al equipo.',
  },
  {
    id: 3,
    name: 'Hernan Machaca Chuquimamani',
    role: 'Jefe de control presupuestal',
    company: 'Agrovisión Perú S.A.',
    avatar: '/Hernan.jpeg',
    rating: 5,
    text: 'Es un profesional con gran capacidad técnica y enfoque en la mejora continua. Destaca por su habilidad para resolver problemas, comunicar ideas con claridad y aportar soluciones efectivas en entornos tecnológicos en constante evolución.',
  },
  {
    id: 4,
    name: 'Cynthia Marin Quiroz ',
    role: 'Analista de datos',
    company: 'Grupo Rocio',
    avatar: 'Cynthia.jpg',
    rating: 5,
    text: 'Es muy dedicado y siempre da el 100% de sí mismo. Es un gran profesional y siempre dispuesto a ayudar ',
  },
  {
    id: 5,
    name: 'Julissa Nayely Balcazar Coba',
    role: 'Asistente BI',
    company: 'Agrovisión Perú S.A.',
    avatar: '/Julissa.jpeg',
    rating: 5,
    text: 'Es un profesional comprometido y responsable, destaca por su capacidad para comunicar temas técnicos de forma clara, facilitando la colaboración entre equipos técnicos (Desarrolladores BI) y de negocio (Jefaturas).',
  }
]
