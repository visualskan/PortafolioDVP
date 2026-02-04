import type { Experience, Project, Skill, Education, Certification, Stat } from '../types';

export const personalInfo = {
  name: 'Danes Henry Vilela Perez',
  title: 'Arquitecto de Software',
  subtitle: 'Full Stack Senior',
  description: 'Especializado en microservicios, arquitectura de software y soluciones cloud. Con más de 10 años de experiencia transformando sistemas legacy en arquitecturas modernas y escalables.',
  location: 'Lima, Perú'
};

export const experiences: Experience[] = [
  {
    company: 'CIBERGESTIÓN',
    position: 'Arquitecto de Software | Full Stack Senior',
    period: '2025 - Actualidad',
    description: 'Liderazgo técnico en proyectos de transformación digital, diseño de arquitecturas de microservicios y modernización de sistemas legacy.',
    technologies: ['.NET 8', 'React 18', 'Azure', 'Microservicios', 'CI/CD']
  },
  {
    company: 'RODA / HOLCIM',
    position: 'Arquitecto de Software | Full Stack Senior',
    period: '2024 - 2025',
    description: 'Migración de ERP cementera, arquitectura de sistemas de producción industrial y optimización de procesos de negocio.',
    technologies: ['.NET 6', 'Angular 14', 'SQL Server', 'Docker', 'Azure DevOps']
  },
  {
    company: 'YOBEL SCM',
    position: 'Desarrollador Full Stack Senior',
    period: '2023 - 2024',
    description: 'Integración de sistemas SCM multi-país, desarrollo de módulos de logística y gestión de inventarios.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'Docker']
  },
  {
    company: 'ENOTRIA / RENIEC',
    position: 'Desarrollador Full Stack Senior',
    period: '2022 - 2023',
    description: 'Sistema de Identificación Nacional, integración con sistemas gubernamentales y optimización de servicios de identidad digital.',
    technologies: ['.NET Core', 'Angular', 'Oracle', 'Redis', 'Azure']
  },
  {
    company: 'SHARF / FedEx',
    position: 'Desarrollador Full Stack',
    period: '2019 - 2022',
    description: 'Sistema de Gestión Aduanera, integración con APIs de FedEx y desarrollo de módulos de tracking.',
    technologies: ['ASP.NET', 'React', 'SQL Server', 'MongoDB', 'Azure Functions']
  },
  {
    company: 'SQM',
    position: 'Desarrollador Full Stack',
    period: '2017 - 2019',
    description: 'Desarrollo de sistemas de gestión minera, dashboards analíticos y optimización de procesos de producción.',
    technologies: ['.NET', 'Angular', 'SQL Server', 'Power BI', 'Azure']
  },
  {
    company: 'ONPE',
    position: 'Desarrollador de Software',
    period: '2014 - 2016',
    description: 'Sistemas electorales, gestión de datos electorales y desarrollo de interfaces ciudadanas.',
    technologies: ['ASP.NET MVC', 'jQuery', 'SQL Server', 'Bootstrap', 'C#']
  }
];

export const projects: Project[] = [
  {
    title: 'Sistema de Identificación Nacional',
    description: 'Plataforma de servicios de identidad digital para RENIEC con integración de biometría y validación de documentos en tiempo real.',
    image: '/projects/reniec.jpg',
    technologies: ['.NET Core', 'Angular', 'Azure', 'Redis', 'Oracle']
  },
  {
    title: 'Automatización Reporting Hipotecario',
    description: 'Sistema de generación automatizada de reportes hipotecarios con procesamiento masivo de datos y visualización interactiva.',
    image: '/projects/mortgage.jpg',
    technologies: ['.NET 6', 'React', 'SQL Server', 'Power BI', 'Azure']
  },
  {
    title: 'Migración ERP Cementera',
    description: 'Transformación de ERP legacy a arquitectura de microservicios para HOLCIM con integración de sistemas de producción industrial.',
    image: '/projects/erp.jpg',
    technologies: ['.NET 6', 'Angular', 'Docker', 'Kubernetes', 'Azure DevOps']
  },
  {
    title: 'Integración SCM Multi-país',
    description: 'Sistema de Supply Chain Management con integración multi-país para YOBEL SCM con gestión de inventarios y logística.',
    image: '/projects/scm.jpg',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'Docker']
  },
  {
    title: 'Sistema Gestión Aduanera',
    description: 'Plataforma de gestión aduanera para FedEx con integración de APIs de tracking y gestión documental.',
    image: '/projects/customs.jpg',
    technologies: ['ASP.NET', 'React', 'SQL Server', 'MongoDB', 'Azure Functions']
  },
  {
    title: 'Dashboard Analítico Minero',
    description: 'Dashboard en tiempo real para monitoreo de producción minera con KPIs y alertas automatizadas.',
    image: '/projects/mining.jpg',
    technologies: ['.NET', 'Angular', 'SQL Server', 'Power BI', 'Azure']
  }
];

export const skills: { category: string; items: Skill[] }[] = [
  {
    category: 'Backend',
    items: [
      { name: '.NET Core 6/8', level: 95, icon: 'Code' },
      { name: 'ASP.NET', level: 90, icon: 'Server' },
      { name: 'C#', level: 95, icon: 'Code2' },
      { name: 'APIs RESTful', level: 90, icon: 'Globe' },
      { name: 'Entity Framework', level: 85, icon: 'Database' }
    ]
  },
  {
    category: 'Frontend',
    items: [
      { name: 'Angular 14+', level: 90, icon: 'Layout' },
      { name: 'React 18+', level: 85, icon: 'Atom' },
      { name: 'TypeScript', level: 90, icon: 'FileCode' },
      { name: 'Tailwind CSS', level: 85, icon: 'Palette' }
    ]
  },
  {
    category: 'Bases de Datos',
    items: [
      { name: 'SQL Server', level: 90, icon: 'Database' },
      { name: 'PostgreSQL', level: 85, icon: 'Database' },
      { name: 'Oracle', level: 80, icon: 'Database' },
      { name: 'MongoDB', level: 75, icon: 'Database' }
    ]
  },
  {
    category: 'Cloud/DevOps',
    items: [
      { name: 'Azure', level: 90, icon: 'Cloud' },
      { name: 'AWS', level: 75, icon: 'Cloud' },
      { name: 'Docker', level: 85, icon: 'Container' },
      { name: 'CI/CD', level: 85, icon: 'GitBranch' },
      { name: 'Azure DevOps', level: 90, icon: 'GitMerge' }
    ]
  },
  {
    category: 'Arquitectura',
    items: [
      { name: 'Microservicios', level: 90, icon: 'Layers' },
      { name: 'Clean Architecture', level: 90, icon: 'Box' },
      { name: 'SOLID', level: 95, icon: 'Shield' },
      { name: 'DDD', level: 85, icon: 'Hexagon' }
    ]
  }
];

export const education: Education[] = [
  {
    degree: 'Ingeniería de Sistemas',
    institution: 'Universidad Nacional del Callao (UNAC)',
    year: '2014'
  },
  {
    degree: 'Diplomado en Finanzas Aplicadas',
    institution: 'Universidad del Pacífico (UP)',
    year: '2018'
  }
];

export const certifications: Certification[] = [
  {
    name: 'Microsoft Certified: Azure DevOps Engineer Expert',
    issuer: 'Microsoft',
    year: '2023'
  },
  {
    name: 'Microsoft Certified: Angular Developer',
    issuer: 'Microsoft',
    year: '2022'
  },
  {
    name: 'Professional Scrum Master (PSM I)',
    issuer: 'Scrum.org',
    year: '2021'
  },
  {
    name: 'Microsoft Certified: ASP.NET Core Developer',
    issuer: 'Microsoft',
    year: '2020'
  }
];

export const contactInfo = {
  email: 'danesv@gmail.com',
  phone: '(+51) 936-933-411',
  linkedin: 'https://linkedin.com/in/danesv',
  location: 'Lima, Perú'
};

export const stats: Stat[] = [
  { value: '10+', label: 'Años de Experiencia' },
  { value: '50+', label: 'Proyectos Completados' },
  { value: '20+', label: 'Certificaciones' },
  { value: '100%', label: 'Satisfacción Cliente' }
];
