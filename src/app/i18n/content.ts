export type Lang = 'es' | 'en';

export type IconName =
  | 'arrow-right'
  | 'arrow-up-right'
  | 'arrow-up'
  | 'send'
  | 'lock'
  | 'globe'
  | 'calendar'
  | 'grid'
  | 'mail'
  | 'linkedin'
  | 'code'
  | 'whatsapp'
  | 'pin'
  | 'download';

export interface StackGroup {
  label: string;
  items: { name: string; secondary?: boolean }[];
}

export interface JourneyItem {
  period: string;
  title: string;
  org: string;
  description: string;
}

export interface ServiceItem {
  icon: IconName;
  title: string;
  text: string;
}

export interface Content {
  lang: Lang;
  meta: { title: string; description: string };
  nav: {
    label: string;
    about: string;
    stack: string;
    journey: string;
    projects: string;
    services: string;
    contact: string;
    otherLangLabel: string;
  };
  hero: {
    badge: string;
    hello: string;
    titleLine1: string;
    titleLine2: string;
    pitch: string;
    ctaProjects: string;
    ctaTalk: string;
    nowPrefix: string;
    nowSuffix: string;
    explorer: string;
    projectsFolder: string;
    profileFile: string;
    codeType: string;
    fields: {
      role: string;
      studies: string;
      backend: string;
      frontend: string;
      data: string;
      available: string;
    };
    studiesValue: string;
    readme: { tagline: string; motto: string; nowTitle: string; now: string[] };
  };
  about: {
    index: string;
    title: string;
    subtitle: string;
    lead: string;
    leadAccent: string;
    paragraphs: string[];
    chipsLabel: string;
    chips: string[];
  };
  stack: { index: string; title: string; subtitle: string; groups: StackGroup[] };
  journey: { index: string; title: string; subtitle: string; items: JourneyItem[] };
  projects: {
    index: string;
    title: string;
    subtitle: string;
    tag: string;
    status: string;
    description: string;
    bullets: string[];
    techLabel: string;
    tech: string[];
    cta: string;
    privateNote: string;
    diagram: {
      label: string;
      caption: string;
      frontend: { kicker: string; title: string; detail: string };
      api: string;
      backend: { kicker: string; title: string; modules: string[] };
      orm: string;
      database: { kicker: string; title: string; detail: string };
    };
  };
  services: {
    index: string;
    title: string;
    subtitle: string;
    items: ServiceItem[];
    howLabel: string;
    steps: { title: string; text: string }[];
    cta: string;
  };
  contact: {
    index: string;
    title: string;
    titleAccent: string;
    text: string;
    labels: {
      email: string;
      linkedin: string;
      github: string;
      whatsapp: string;
      location: string;
      cv: string;
    };
    location: string;
    cvAction: string;
    footer: string;
    backToTop: string;
  };
}

const ES: Content = {
  lang: 'es',
  meta: {
    title: 'Bautista Chamorro · Desarrollador Full Stack',
    description:
      'Desarrollador full stack con foco en backend. Convierto procesos de negocio en sistemas web con Java, Spring Boot, C#, .NET y Angular.',
  },
  nav: {
    label: 'Principal',
    about: 'Sobre mí',
    stack: 'Stack',
    journey: 'Trayectoria',
    projects: 'Proyectos',
    services: 'Servicios',
    contact: 'Contactar',
    otherLangLabel: 'English version',
  },
  hero: {
    badge: 'Abierto a oportunidades y proyectos',
    hello: 'Hola, soy Bautista',
    titleLine1: 'Desarrollador',
    titleLine2: 'full stack',
    pitch:
      'Convierto procesos de negocio en sistemas web: entiendo el problema, lo documento y lo construyo, de la base de datos a la interfaz.',
    ctaProjects: 'Ver proyectos',
    ctaTalk: 'Hablemos',
    nowPrefix: 'Ahora: construyendo',
    nowSuffix: ', un SaaS de gestión de personal',
    explorer: 'EXPLORADOR',
    projectsFolder: 'proyectos',
    profileFile: 'Perfil.cs',
    codeType: 'Desarrollador',
    fields: {
      role: 'Rol',
      studies: 'Estudia',
      backend: 'Backend',
      frontend: 'Frontend',
      data: 'Datos',
      available: 'Disponible',
    },
    studiesValue: 'Programación · UTN FRC',
    readme: {
      tagline: 'Desarrollador full stack.',
      motto: 'Del relevamiento al código.',
      nowTitle: 'Ahora',
      now: ['Construyendo Staffly', 'Estudiando en la UTN FRC', 'Abierto a oportunidades'],
    },
  },
  about: {
    index: '01 / sobre-mí',
    title: 'Sobre mí',
    subtitle: 'Tecnicatura Universitaria en Programación · UTN Facultad Regional Córdoba',
    lead: 'Del relevamiento al código: primero entiendo el problema, ',
    leadAccent: 'después lo construyo.',
    paragraphs: [
      'Soy estudiante de la Tecnicatura Universitaria en Programación en la UTN FRC y desarrollador full stack con foco en backend. Trabajo con Java y Spring Boot, C# y .NET, Angular, y bases de datos como SQL Server, PostgreSQL y MongoDB.',
      'Antes de escribir código, relevo y documento: requerimientos, modelo de datos y decisiones. Me siento cómodo trabajando en equipo con Scrum (en la facultad tomé el rol de Scrum Master de mi grupo) y uso agentes de IA como Claude Code y Codex para revisar, auditar y construir más rápido, sin dejar de entender cada línea de código.',
      'Busco mi primer rol como desarrollador Trainee o Junior, y también tomo proyectos a medida para negocios.',
    ],
    chipsLabel: 'Fortalezas',
    chips: [
      'Full stack',
      'Requerimientos',
      'Scrum',
      'IA aplicada al desarrollo',
      'Inglés B2 · EF SET',
    ],
  },
  stack: {
    index: '02 / stack',
    title: 'Stack técnico',
    subtitle: 'Las herramientas con las que paso de una idea a un sistema que funciona.',
    groups: [
      {
        label: '// lenguajes',
        items: [
          { name: 'C#' },
          { name: 'Java' },
          { name: 'TypeScript' },
          { name: 'JavaScript' },
          { name: 'SQL' },
          { name: 'HTML y CSS', secondary: true },
        ],
      },
      {
        label: '// backend',
        items: [
          { name: '.NET Web API' },
          { name: 'Spring Boot' },
          { name: 'Spring Data JPA' },
          { name: 'Microservicios' },
          { name: 'APIs REST', secondary: true },
          { name: 'JWT', secondary: true },
        ],
      },
      {
        label: '// frontend',
        items: [{ name: 'Angular' }, { name: 'Tailwind CSS' }, { name: 'RxJS', secondary: true }],
      },
      {
        label: '// datos',
        items: [
          { name: 'SQL Server' },
          { name: 'PostgreSQL' },
          { name: 'MongoDB' },
          { name: 'Redis', secondary: true },
        ],
      },
      {
        label: '// forma de trabajo',
        items: [
          { name: 'Git y GitHub' },
          { name: 'Maven' },
          { name: 'Scrum' },
          { name: 'JUnit y Mockito' },
          { name: 'Claude Code', secondary: true },
          { name: 'Codex', secondary: true },
        ],
      },
    ],
  },
  journey: {
    index: '03 / trayectoria',
    title: 'Trayectoria',
    subtitle: 'Dónde aprendo y dónde lo pongo en práctica.',
    items: [
      {
        period: '2026 — actualidad',
        title: 'Desarrollador full stack',
        org: 'Staffly · proyecto propio',
        description:
          'Diseño y desarrollo de punta a punta un SaaS de gestión de personal: requerimientos, arquitectura multiempresa, backend en Spring Boot y frontend en Angular.',
      },
      {
        period: '2024 — en curso',
        title: 'Tecnicatura Universitaria en Programación',
        org: 'UTN · Facultad Regional Córdoba',
        description:
          'Programación, bases de datos, metodologías ágiles, gestión de proyectos y testing. Egreso estimado: 2027/28.',
      },
      {
        period: '2026',
        title: 'Scrum Master del equipo',
        org: 'Proyecto grupal “Sandbox” · UTN',
        description:
          'Coordiné el trabajo del equipo con Scrum en el proyecto de Metodología de Sistemas II.',
      },
    ],
  },
  projects: {
    index: '04 / proyectos',
    title: 'Proyecto destacado',
    subtitle:
      'Un producto real, pensado para venderse: requerimientos, arquitectura, backend y frontend.',
    tag: 'SaaS · Gestión de personal',
    status: 'En desarrollo',
    description:
      'Un sistema para que pymes y empresas gestionen a su personal desde un mismo lugar: horarios, disponibilidad, adelantos y liquidaciones.',
    bullets: [
      'Multiempresa: cada empresa ve solo sus datos.',
      'Cuatro roles con su propio alcance: dueño, RR. HH., supervisor y empleado.',
      'Inicio de sesión con JWT y renovación de sesión.',
      'Requerimientos, modelo de datos y decisiones documentados antes de programar.',
      'Auditoría de seguridad con IA y requisitos de privacidad pensados para la Ley 25.326.',
    ],
    techLabel: 'Tecnologías',
    tech: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Angular', 'Tailwind', 'JWT', 'JUnit'],
    cta: 'Consultar por Staffly',
    privateNote: 'Código privado · producto comercial',
    diagram: {
      label: 'Arquitectura de Staffly',
      caption: 'Las capturas de la app llegan cuando esté terminada.',
      frontend: {
        kicker: 'Frontend',
        title: 'Angular + Tailwind',
        detail: 'Una vista por rol: dueño, RR. HH., supervisor y empleado.',
      },
      api: 'API REST · JWT',
      backend: {
        kicker: 'Backend',
        title: 'Spring Boot',
        modules: [
          'Autenticación y roles',
          'Filtro por empresa',
          'Horarios y disponibilidad',
          'Adelantos y liquidaciones',
        ],
      },
      orm: 'Spring Data JPA',
      database: {
        kicker: 'Base de datos',
        title: 'PostgreSQL',
        detail: 'Datos aislados por empresa.',
      },
    },
  },
  services: {
    index: '05 / servicios',
    title: 'Software a medida para tu negocio',
    subtitle:
      'Cada negocio trabaja distinto. Por eso no uso plantillas: primero entiendo cómo trabajás y después construyo exactamente lo que necesitás.',
    items: [
      {
        icon: 'globe',
        title: 'Webs a medida',
        text: 'Una web hecha para tu negocio, no una plantilla: rápida, que se vea bien en el celular y que lleve a tus clientes a escribirte por WhatsApp.',
      },
      {
        icon: 'calendar',
        title: 'Turnos y reservas online',
        text: 'Que tus clientes reserven solos, a cualquier hora, y vos tengas la agenda ordenada en un solo lugar.',
      },
      {
        icon: 'grid',
        title: 'Sistemas de gestión',
        text: 'Personal, stock, socios o pagos: paso tus planillas de Excel a un sistema con usuarios, permisos y reportes.',
      },
    ],
    howLabel: '// cómo trabajo',
    steps: [
      { title: 'Charlamos', text: 'Me contás cómo trabajás y qué te complica hoy.' },
      {
        title: 'Te muestro una propuesta',
        text: 'Antes de programar, para que veas cómo va a quedar.',
      },
      { title: 'Lo construyo', text: 'Te lo entrego funcionando y te enseño a usarlo.' },
    ],
    cta: 'Contame qué necesitás',
  },
  contact: {
    index: '06 / contacto',
    title: '¿Charlamos',
    titleAccent: '?',
    text: 'Busco mi primer rol como desarrollador y también tomo proyectos a medida. Escribime y te respondo rápido.',
    labels: {
      email: 'Email',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      whatsapp: 'WhatsApp',
      location: 'Ubicación',
      cv: 'CV',
    },
    location: 'Pilar, Córdoba, Argentina',
    cvAction: 'Descargar PDF',
    footer: 'Diseñado y construido por mí.',
    backToTop: 'Volver arriba',
  },
};

const EN: Content = {
  lang: 'en',
  meta: {
    title: 'Bautista Chamorro · Full Stack Developer',
    description:
      'Full stack developer with a backend focus. I turn business processes into web systems with Java, Spring Boot, C#, .NET and Angular.',
  },
  nav: {
    label: 'Main',
    about: 'About',
    stack: 'Stack',
    journey: 'Journey',
    projects: 'Projects',
    services: 'Services',
    contact: 'Contact',
    otherLangLabel: 'Versión en español',
  },
  hero: {
    badge: 'Open to opportunities and projects',
    hello: "Hi, I'm Bautista",
    titleLine1: 'Full stack',
    titleLine2: 'developer',
    pitch:
      'I turn business processes into web systems: I understand the problem, document it and build it, from the database to the interface.',
    ctaProjects: 'See projects',
    ctaTalk: "Let's talk",
    nowPrefix: 'Now: building',
    nowSuffix: ', a workforce management SaaS',
    explorer: 'EXPLORER',
    projectsFolder: 'projects',
    profileFile: 'Profile.cs',
    codeType: 'Developer',
    fields: {
      role: 'Role',
      studies: 'Studies',
      backend: 'Backend',
      frontend: 'Frontend',
      data: 'Data',
      available: 'Available',
    },
    studiesValue: 'Programming · UTN FRC',
    readme: {
      tagline: 'Full stack developer.',
      motto: 'From requirements to code.',
      nowTitle: 'Now',
      now: ['Building Staffly', 'Studying at UTN FRC', 'Open to opportunities'],
    },
  },
  about: {
    index: '01 / about-me',
    title: 'About me',
    subtitle: 'University Technical Degree in Programming · UTN Córdoba',
    lead: 'From requirements to code: first I understand the problem, ',
    leadAccent: 'then I build it.',
    paragraphs: [
      "I'm a student in the University Technical Degree in Programming at UTN FRC and a full stack developer with a backend focus. I work with Java and Spring Boot, C# and .NET, Angular, and databases like SQL Server, PostgreSQL and MongoDB.",
      "Before writing code, I gather and document the requirements, the data model and the key decisions. I'm comfortable working in Scrum teams (at university I took the Scrum Master role in my group), and I use AI agents like Claude Code and Codex to review, audit and build faster, while still understanding every line of code.",
      "I'm looking for my first role as a Trainee or Junior developer, and I also take on custom projects for businesses.",
    ],
    chipsLabel: 'Strengths',
    chips: [
      'Full stack',
      'Requirements',
      'Scrum',
      'AI-assisted development',
      'English B2 · EF SET',
    ],
  },
  stack: {
    index: '02 / stack',
    title: 'Tech stack',
    subtitle: 'The tools I use to go from an idea to a working system.',
    groups: [
      {
        label: '// languages',
        items: [
          { name: 'C#' },
          { name: 'Java' },
          { name: 'TypeScript' },
          { name: 'JavaScript' },
          { name: 'SQL' },
          { name: 'HTML & CSS', secondary: true },
        ],
      },
      {
        label: '// backend',
        items: [
          { name: '.NET Web API' },
          { name: 'Spring Boot' },
          { name: 'Spring Data JPA' },
          { name: 'Microservices' },
          { name: 'REST APIs', secondary: true },
          { name: 'JWT', secondary: true },
        ],
      },
      {
        label: '// frontend',
        items: [{ name: 'Angular' }, { name: 'Tailwind CSS' }, { name: 'RxJS', secondary: true }],
      },
      {
        label: '// data',
        items: [
          { name: 'SQL Server' },
          { name: 'PostgreSQL' },
          { name: 'MongoDB' },
          { name: 'Redis', secondary: true },
        ],
      },
      {
        label: '// workflow',
        items: [
          { name: 'Git & GitHub' },
          { name: 'Maven' },
          { name: 'Scrum' },
          { name: 'JUnit & Mockito' },
          { name: 'Claude Code', secondary: true },
          { name: 'Codex', secondary: true },
        ],
      },
    ],
  },
  journey: {
    index: '03 / journey',
    title: 'Journey',
    subtitle: 'Where I learn and where I put it into practice.',
    items: [
      {
        period: '2026 — present',
        title: 'Full stack developer',
        org: 'Staffly · personal project',
        description:
          "I'm designing and building a workforce management SaaS end to end: requirements, multi-tenant architecture, a Spring Boot backend and an Angular frontend.",
      },
      {
        period: '2024 — present',
        title: 'University Technical Degree in Programming',
        org: 'UTN · Córdoba Regional Faculty',
        description:
          'Programming, databases, agile methodologies, project management and testing. Expected graduation: 2027/28.',
      },
      {
        period: '2026',
        title: 'Team Scrum Master',
        org: '“Sandbox” group project · UTN',
        description:
          "I coordinated the team's work with Scrum in the Systems Methodology II project.",
      },
    ],
  },
  projects: {
    index: '04 / projects',
    title: 'Featured project',
    subtitle: 'A real product, built to be sold: requirements, architecture, backend and frontend.',
    tag: 'SaaS · Workforce management',
    status: 'In development',
    description:
      'A system for small businesses and larger companies to manage their staff in one place: schedules, availability, salary advances and payroll.',
    bullets: [
      'Multi-tenant: each company only sees its own data.',
      'Four roles, each with its own scope: owner, HR, supervisor and employee.',
      'JWT authentication with session refresh.',
      'Requirements, data model and decisions documented before writing code.',
      "AI-assisted security audit and privacy requirements designed around Argentina's data protection law (Ley 25.326).",
    ],
    techLabel: 'Technologies',
    tech: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Angular', 'Tailwind', 'JWT', 'JUnit'],
    cta: 'Ask about Staffly',
    privateNote: 'Private code · commercial product',
    diagram: {
      label: 'Staffly architecture',
      caption: 'App screenshots coming once it is finished.',
      frontend: {
        kicker: 'Frontend',
        title: 'Angular + Tailwind',
        detail: 'One view per role: owner, HR, supervisor and employee.',
      },
      api: 'REST API · JWT',
      backend: {
        kicker: 'Backend',
        title: 'Spring Boot',
        modules: [
          'Authentication and roles',
          'Per-company filter',
          'Schedules and availability',
          'Advances and payroll',
        ],
      },
      orm: 'Spring Data JPA',
      database: { kicker: 'Database', title: 'PostgreSQL', detail: 'Data isolated per company.' },
    },
  },
  services: {
    index: '05 / services',
    title: 'Custom software for your business',
    subtitle:
      "Every business works differently. That's why I don't use templates: first I understand how you work, then I build exactly what you need.",
    items: [
      {
        icon: 'globe',
        title: 'Custom websites',
        text: 'A website made for your business, not a template: fast, mobile-friendly and designed to get your customers messaging you on WhatsApp.',
      },
      {
        icon: 'calendar',
        title: 'Online bookings',
        text: 'Let your customers book on their own, at any time, while you keep your schedule organized in one place.',
      },
      {
        icon: 'grid',
        title: 'Management systems',
        text: 'Staff, stock, members or payments: I turn your Excel spreadsheets into a system with users, permissions and reports.',
      },
    ],
    howLabel: '// how I work',
    steps: [
      { title: 'We talk', text: "You tell me how you work and what's slowing you down today." },
      {
        title: 'I show you a proposal',
        text: 'Before writing any code, so you can see how it will look.',
      },
      { title: 'I build it', text: 'I deliver it up and running and teach you how to use it.' },
    ],
    cta: 'Tell me what you need',
  },
  contact: {
    index: '06 / contact',
    title: "Let's talk",
    titleAccent: '.',
    text: "I'm looking for my first role as a developer and I also take on custom projects. Drop me a line and I'll get back to you quickly.",
    labels: {
      email: 'Email',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      whatsapp: 'WhatsApp',
      location: 'Location',
      cv: 'Résumé',
    },
    location: 'Pilar, Córdoba, Argentina',
    cvAction: 'Download PDF',
    footer: 'Designed and built by me.',
    backToTop: 'Back to top',
  },
};

export const CONTENT: Record<Lang, Content> = { es: ES, en: EN };

export const PROFILE = {
  name: 'Bautista Chamorro',
  displayName: 'Bautista',
  email: 'bautistachamorro07@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/bautista-chamorro-crettino-078bb3404',
  linkedinLabel: '/in/bautista-chamorro-crettino',
  githubUrl: 'https://github.com/BautistaChamorroD',
  githubLabel: '/BautistaChamorroD',
  whatsappUrl: 'https://wa.me/5493572619519',
  whatsappLabel: '+54 9 3572 61-9519',
  cvUrl: '/cv/CV-Bautista-Chamorro.pdf',
} as const;
