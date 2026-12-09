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
  | 'download'
  | 'pause'
  | 'play'
  | 'close';

export interface ShowcaseScreen {
  id: string;
  title: string;
  description: string;
  alt: string;
  /** 'desktop': captura de escritorio (1280w + 2560w). 'mobile': captura de celular sola. */
  kind: 'desktop' | 'mobile';
  src: string;
  srcLarge: string | null;
  width: number;
  height: number;
}

export interface ProjectShowcase {
  label: string;
  pauseLabel: string;
  playLabel: string;
  openLabel: string;
  closeLabel: string;
  /** Solo si las capturas están en otro idioma que la página. */
  uiNote: string | null;
  screens: ShowcaseScreen[];
}

export interface CaseStudy {
  problemTitle: string;
  problem: string;
  roleTitle: string;
  role: string;
  decisionsTitle: string;
  decisions: string[];
  learningsTitle: string;
  learnings: string[];
}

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
    showcase: ProjectShowcase;
    caseStudy: CaseStudy;
    techLabel: string;
    tech: string[];
    cta: string;
    demo: { url: string | null; label: string };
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
    showcase: {
      label: 'Recorrido por Staffly',
      pauseLabel: 'Pausar',
      playLabel: 'Reproducir',
      openLabel: 'Ver captura en grande',
      closeLabel: 'Cerrar',
      uiNote: null,
      screens: [
        {
          id: 'horarios',
          title: 'Grilla de turnos',
          description:
            'Armá la semana por sucursal con turnos tipo y mirá al instante qué días tienen la cobertura completa y dónde falta gente.',
          alt: 'Grilla semanal de turnos de la sucursal Depósito Central, del 7 al 13 de diciembre: columnas por día con cuatro empleados en el turno mañana y tres en el de tarde, un aviso de que faltan 2 personas (martes y jueves a la tarde), el feriado del 8 marcado, el miércoles 9 resaltado como hoy y el domingo cerrado.',
          kind: 'desktop',
          src: '/projects/staffly/horarios-1280.webp',
          srcLarge: '/projects/staffly/horarios-2560.webp',
          width: 1280,
          height: 750,
        },
        {
          id: 'empleados',
          title: 'Legajo de empleados',
          description:
            'Buscá por nombre, documento o CUIL y filtrá por estado y sucursal para ver quién está activo, de licencia, suspendido o dado de baja, y a quién le queda algo por liquidar.',
          alt: 'Tabla de empleados filtrada por la sucursal Centro de Distribución Norte, con 11 resultados: cada fila muestra nombre, sucursal, puesto, estado laboral (activo, en licencia, suspendido o baja) y estado de liquidación (al día o pendiente), con acciones de disponibilidad, edición y cambio de estado, y la paginación al pie.',
          kind: 'desktop',
          src: '/projects/staffly/empleados-1280.webp',
          srcLarge: '/projects/staffly/empleados-2560.webp',
          width: 1280,
          height: 750,
        },
        {
          id: 'licencias',
          title: 'Licencias y vacaciones',
          description:
            'RRHH define los tipos de licencia (pagas o no, con cupo anual o marcadas como sensibles) y revisa las solicitudes: cada una muestra su estado y, si se rechazó, el motivo.',
          alt: 'Pantalla de licencias: arriba, el catálogo de tipos de licencia (Enfermedad, Examen, Trámite personal y Vacaciones, con su condición de paga, cupo anual o sensible); abajo, el listado de solicitudes con una licencia por enfermedad aprobada y un pedido de vacaciones rechazado por cobertura insuficiente.',
          kind: 'desktop',
          src: '/projects/staffly/licencias-1280.webp',
          srcLarge: '/projects/staffly/licencias-2560.webp',
          width: 1280,
          height: 750,
        },
        {
          id: 'liquidacion',
          title: 'Resumen de liquidación',
          description:
            'Un período en curso por grupo de liquidación (mensual y quincenal), cada uno con su bruto estimado y los avisos de lo que falta resolver antes de liquidar, junto a las últimas liquidaciones cerradas.',
          alt: 'Panel de liquidación con dos tarjetas de período en curso: el grupo General (mensual, 1 al 31 de diciembre, 11 empleados) y el grupo Quincenal (1 al 15 de diciembre, 10 empleados), cada una con el bruto estimado y sus avisos (turnos sin marcar, licencias sin aprobar y adelantos a descontar); debajo, una tabla con las últimas liquidaciones cerradas de noviembre de cada grupo.',
          kind: 'desktop',
          src: '/projects/staffly/liquidacion-1280.webp',
          srcLarge: '/projects/staffly/liquidacion-2560.webp',
          width: 1280,
          height: 750,
        },
        {
          id: 'indicadores',
          title: 'Tablero de indicadores',
          description:
            'Cuánto costó el personal en el último mes cerrado, cómo viene contra el anterior, en qué se va la plata y qué sucursal sale más cara por hora.',
          alt: 'Tablero de indicadores de noviembre: tarjetas de costo de sueldos (con la variación contra octubre), costo por hora trabajada, horas extra y adelantos sin descontar; un gráfico de barras de septiembre a noviembre con la estimación de diciembre, un gráfico de anillo con sueldo base, adicionales y horas extra, el costo por sucursal de las tres sucursales y las ausencias del mes (vacaciones y enfermedad).',
          kind: 'desktop',
          src: '/projects/staffly/indicadores-1280.webp',
          srcLarge: '/projects/staffly/indicadores-2560.webp',
          width: 1280,
          height: 750,
        },
        {
          id: 'mis-turnos',
          title: 'Mis turnos',
          description:
            'Desde el celular, cada empleado ve sus próximos turnos y recibe un aviso cuando se publica una semana nueva.',
          alt: 'Vista mobile de un empleado: aviso de horarios publicados para la semana del 14 de diciembre y la lista de sus siete próximos turnos, del 9 al 19 de diciembre, con fecha, horario, sucursal y estado (confirmado o planificado).',
          kind: 'mobile',
          src: '/projects/staffly/mis-turnos-mobile.webp',
          srcLarge: null,
          width: 780,
          height: 1688,
        },
      ],
    },
    caseStudy: {
      problemTitle: 'El problema',
      problem:
        'La idea nació viendo cómo algunas sucursales asignaban a mano los turnos de su personal, y cada cambio se volvía un lío. Lo mismo pasaba con las licencias y los sueldos, cada cosa por su lado, y así es fácil que queden días sin cobertura, licencias que nadie aprobó o adelantos que no se descuentan. Staffly junta todo en un solo flujo: lo que se planifica en la grilla es lo que después se liquida.',
      roleTitle: 'Mi rol',
      role: 'Lo diseñé y desarrollé solo, de punta a punta: requerimientos, modelo de datos, API REST, seguridad, interfaz y pruebas automatizadas.',
      decisionsTitle: 'Decisiones técnicas',
      decisions: [
        'Autenticación con JWT de vida corta más refresh token. En el frontend el token vive solo en memoria, no en localStorage, para reducir el riesgo de XSS. Las sesiones se pueden revocar por versión de credencial, el login tiene límite de intentos y el administrador de la plataforma usa MFA con TOTP.',
        'Multiempresa con doble barrera: cada consulta filtra por empresa y además un filtro de Hibernate se activa en cada request. Así un error en una consulta no expone datos de otra empresa.',
        'Código organizado por módulo de dominio (empleados, horarios, licencias, nómina, recibos) tanto en el backend como en el frontend. El cálculo de horas usa el patrón Strategy para tratar aparte las horas comunes, las extra y los feriados.',
        'Esquema versionado con Flyway, validación de entrada con Bean Validation, errores centralizados en un único manejador y listados paginados en la API.',
        'Privacidad pensada para la Ley 25.326: aceptación de términos, pedidos de acceso o supresión de datos y baja de empresa, más una auditoría de seguridad hecha con IA.',
      ],
      learningsTitle: 'Aprendizajes',
      learnings: [
        'Planificar y estructurar el proyecto antes de arrancar (requerimientos, modelo de datos, módulos) hace que cada parte nueva encaje sin rehacer lo anterior.',
        'Lo que ve el cliente es lo que importa: mostrar avances temprano y escuchar su feedback es lo que marca el rumbo del producto.',
        'El objetivo no es sumar funciones, sino hacerle la vida más fácil al cliente: menos pasos, menos errores y menos tiempo perdido en planillas.',
      ],
    },
    techLabel: 'Tecnologías',
    tech: [
      'Java 21',
      'Spring Boot 3.5',
      'PostgreSQL 16',
      'Angular 21',
      'Tailwind CSS 4',
      'JWT',
      'Flyway',
      'JUnit',
      'Docker',
    ],
    cta: 'Consultar por Staffly',
    demo: { url: null, label: 'Probar demo' },
    privateNote: 'Código privado · producto comercial',
    diagram: {
      label: 'Arquitectura de Staffly',
      caption: 'Cómo está hecho',
      frontend: {
        kicker: 'Frontend',
        title: 'Angular 21 + Tailwind 4',
        detail: 'Una vista por rol: administración, RR. HH., supervisión y empleado.',
      },
      api: 'API REST · JWT',
      backend: {
        kicker: 'Backend',
        title: 'Spring Boot 3.5',
        modules: [
          'Seguridad: JWT, refresh y MFA',
          'Multiempresa y roles',
          'Sucursales y empleados',
          'Turnos, disponibilidad y licencias',
          'Nómina, recibos y adelantos',
          'Reportes y auditoría',
        ],
      },
      orm: 'Spring Data JPA',
      database: {
        kicker: 'Base de datos',
        title: 'PostgreSQL 16',
        detail: 'Datos aislados por empresa, con migraciones en Flyway.',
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
    showcase: {
      label: 'Staffly tour',
      pauseLabel: 'Pause',
      playLabel: 'Play',
      openLabel: 'View larger screenshot',
      closeLabel: 'Close',
      uiNote: "The app's interface is in Spanish.",
      screens: [
        {
          id: 'horarios',
          title: 'Weekly schedule',
          description:
            "Build each location's week from shift templates and see right away which days are fully covered and where you're short.",
          alt: 'Weekly shift grid for the Depósito Central location, December 7–13: one column per day with four employees on the morning shift and three in the afternoon, a warning that 2 people are missing (Tuesday and Thursday afternoon), the holiday on the 8th flagged, Wednesday the 9th highlighted as today and Sunday closed.',
          kind: 'desktop',
          src: '/projects/staffly/horarios-1280.webp',
          srcLarge: '/projects/staffly/horarios-2560.webp',
          width: 1280,
          height: 750,
        },
        {
          id: 'empleados',
          title: 'Employee directory',
          description:
            "Search by name or ID number and filter by status and location to see who's active, on leave, suspended or gone, and who still has something pending on payroll.",
          alt: 'Employee table filtered by the Centro de Distribución Norte location, with 11 results: each row shows name, location, job title, employment status (active, on leave, suspended or terminated) and payroll status (up to date or pending), with availability, edit and status actions, and pagination at the bottom.',
          kind: 'desktop',
          src: '/projects/staffly/empleados-1280.webp',
          srcLarge: '/projects/staffly/empleados-2560.webp',
          width: 1280,
          height: 750,
        },
        {
          id: 'licencias',
          title: 'Leave requests',
          description:
            'HR sets up leave types (paid or unpaid, with a yearly allowance or flagged as sensitive) and reviews requests: each one shows its status and, if it was rejected, why.',
          alt: "Leave screen: at the top, the catalog of leave types (Sick leave, Exam, Personal errand and Vacation, showing whether each is paid, its yearly allowance or that it's sensitive); below, the list of requests with an approved sick leave and a vacation request rejected for insufficient coverage.",
          kind: 'desktop',
          src: '/projects/staffly/licencias-1280.webp',
          srcLarge: '/projects/staffly/licencias-2560.webp',
          width: 1280,
          height: 750,
        },
        {
          id: 'liquidacion',
          title: 'Payroll overview',
          description:
            'One open pay period per pay group (monthly and biweekly), each with its estimated gross and a list of what still needs fixing before payroll, next to the latest closed runs.',
          alt: "Payroll panel with two open-period cards: the General group (monthly, December 1–31, 11 employees) and the Quincenal group (biweekly, December 1–15, 10 employees), each with its estimated gross and warnings (unmarked shifts, unapproved leave and advances to deduct); below, a table with each group's latest closed November payroll.",
          kind: 'desktop',
          src: '/projects/staffly/liquidacion-1280.webp',
          srcLarge: '/projects/staffly/liquidacion-2560.webp',
          width: 1280,
          height: 750,
        },
        {
          id: 'indicadores',
          title: 'Cost dashboard',
          description:
            'What your staff cost in the last closed month, how it compares with the month before, where the money goes and which location costs the most per hour.',
          alt: "November dashboard: cards for payroll cost (with the change versus October), cost per hour worked, overtime and outstanding advances; a bar chart from September to November plus the December estimate, a donut chart split into base pay, extras and overtime, cost for each of the three locations and the month's absences (vacation and sick leave).",
          kind: 'desktop',
          src: '/projects/staffly/indicadores-1280.webp',
          srcLarge: '/projects/staffly/indicadores-2560.webp',
          width: 1280,
          height: 750,
        },
        {
          id: 'mis-turnos',
          title: 'My shifts',
          description:
            'From their phone, each employee sees their upcoming shifts and gets notified when a new week is published.',
          alt: 'Employee mobile view: a notice that the schedule for the week of December 14 is out, and a list of their next seven shifts, December 9–19, with date, hours, location and status (confirmed or planned).',
          kind: 'mobile',
          src: '/projects/staffly/mis-turnos-mobile.webp',
          srcLarge: null,
          width: 780,
          height: 1688,
        },
      ],
    },
    caseStudy: {
      problemTitle: 'The problem',
      problem:
        "The idea came from watching some locations assign their staff's shifts by hand, where every change turned into a mess. Leave and payroll were handled separately too, which makes it easy to end up with uncovered days, leave nobody approved or advances that never get deducted. Staffly puts it all in one flow: what's planned on the schedule is what ends up on the payslip.",
      roleTitle: 'My role',
      role: 'I designed and built it on my own, end to end: requirements, data model, REST API, security, UI and automated tests.',
      decisionsTitle: 'Technical decisions',
      decisions: [
        'Short-lived JWTs plus refresh tokens. On the frontend the token lives only in memory (never in localStorage) to limit XSS exposure. Sessions can be revoked through a credential version, login attempts are rate-limited, and platform admins use TOTP-based MFA.',
        "Multi-tenancy with two layers of protection: every query filters by company, and a Hibernate filter is switched on for every request, so a single buggy query can't leak another tenant's data.",
        'Code organized by domain module (employees, scheduling, leave, payroll, payslips) on both backend and frontend. Hour calculation uses the Strategy pattern so regular, overtime and holiday hours are handled separately.',
        'Schema versioned with Flyway, input validated with Bean Validation, errors handled in one central place and paginated list endpoints.',
        "Privacy designed around Argentina's data protection law (Ley 25.326): terms acceptance, data access and deletion requests and tenant offboarding, plus an AI-assisted security audit.",
      ],
      learningsTitle: 'What I learned',
      learnings: [
        "Planning and structuring the project before writing code (requirements, data model, modules) lets each new piece fit in without redoing what's already there.",
        'What the client sees is what matters: showing progress early and listening to their feedback is what steers the product.',
        "The goal isn't to add features but to make the client's life easier: fewer steps, fewer mistakes and less time lost on spreadsheets.",
      ],
    },
    techLabel: 'Technologies',
    tech: [
      'Java 21',
      'Spring Boot 3.5',
      'PostgreSQL 16',
      'Angular 21',
      'Tailwind CSS 4',
      'JWT',
      'Flyway',
      'JUnit',
      'Docker',
    ],
    cta: 'Ask about Staffly',
    demo: { url: null, label: 'Try the demo' },
    privateNote: 'Private code · commercial product',
    diagram: {
      label: 'Staffly architecture',
      caption: "How it's built",
      frontend: {
        kicker: 'Frontend',
        title: 'Angular 21 + Tailwind 4',
        detail: 'One view per role: admin, HR, supervisor and employee.',
      },
      api: 'REST API · JWT',
      backend: {
        kicker: 'Backend',
        title: 'Spring Boot 3.5',
        modules: [
          'Security: JWT, refresh and MFA',
          'Multi-tenancy and roles',
          'Locations and employees',
          'Shifts, availability and leave',
          'Payroll, payslips and advances',
          'Reports and audit log',
        ],
      },
      orm: 'Spring Data JPA',
      database: {
        kicker: 'Database',
        title: 'PostgreSQL 16',
        detail: 'Data isolated per company, with Flyway migrations.',
      },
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
