export type Locale = 'es' | 'en';

export const SITE_META = {
  author: 'David Portocarrero Caicedo',
  handle: '@ingporto',
  email: 'ing.portocarrero@gmail.com',
  phone: '(+57) 315 770 5456',
  location: 'Santiago de Cali, Colombia',
  github: 'https://github.com/IngPorto',
  linkedin: 'https://www.linkedin.com/in/davidportocarrero/',
  x: 'https://x.com/ingporto',
  formspreeId: 'mrgookzq',
  cvPdf: {
    es: '/cv/david-portocarrero-cv-es-2026.pdf',
    en: '/cv/david-portocarrero-cv-en-2026.pdf',
  },
} as const;

export const UI_COPY: Record<
  Locale,
  {
    nav: {
      trajectory: string;
      engineering: string;
      portfolio: string;
      blog: string;
      cv: string;
      contact: string;
    };
    sections: {
      id: string;
      code: string;
      label: string;
    }[];
    hero: {
      eyebrow: string;
      headline: string;
      roleLine: string;
      summary: string;
      /** How I work with AI and what it brings to a team */
      aiLine: string;
      /** CV in the page's own language */
      ctaCv: string;
      /** CV in the other language */
      ctaCvAlt: string;
      ctaViewCv: string;
      ctaContact: string;
      portraitAlt: string;
      metrics: {
        label: string;
        value: string;
        detail: string;
      }[];
    };
    timeline: {
      eyebrow: string;
      title: string;
      subtitle: string;
      sectorLabel: string;
      stackLabel: string;
      achievementsLabel: string;
      evidenceLabel: string;
      stageLabel: string;
    };
    engineering: {
      eyebrow: string;
      title: string;
      subtitle: string;
      playLabel: string;
      pauseLabel: string;
      worksWithLabel: string;
    };
    portfolio: {
      eyebrow: string;
      title: string;
      subtitle: string;
      viewAll: string;
      problemLabel: string;
      solutionLabel: string;
      outcomeLabel: string;
      stackLabel: string;
    };
    blog: {
      eyebrow: string;
      title: string;
      subtitle: string;
      readArticle: string;
      viewAll: string;
      backToBlog: string;
      minRead: string;
      /** Sticky index rail and the floating button (articles with an index). */
      onThisPage: string;
      backToIndex: string;
      readingProgress: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      subtitle: string;
      cvBlockTitle: string;
      cvBlockDesc: string;
      directChannels: string;
    };
    footer: {
      note: string;
      source: string;
    };
  }
> = {
  es: {
    nav: {
      trajectory: 'Trayectoria',
      engineering: 'Sistemas',
      portfolio: 'Portafolio',
      blog: 'Blog',
      cv: 'CV',
      contact: 'Contacto',
    },
    sections: [
      { id: 'perfil', code: '01', label: 'Inicio' },
      { id: 'trayectoria', code: '02', label: 'Trayectoria' },
      { id: 'ingenieria', code: '03', label: 'Sistemas' },
      { id: 'portafolio', code: '04', label: 'Portafolio' },
      { id: 'blog', code: '05', label: 'Blog' },
      { id: 'contacto', code: '06', label: 'Contacto' },
    ],
    hero: {
      eyebrow: 'SENIOR SOFTWARE ENGINEER · MBA',
      headline: 'Diseño y opero servicios de autenticación, control de tráfico y flujos de desarrollo con IA.',
      roleLine: 'Ingeniero de Multimedia, magíster en Ingeniería de Software y MBA Ejecutivo. Vivo en Cali.',
      summary:
        'En el equipo de Platform Security de Mercado Libre construí la validación que comprueba que la autenticación de un servicio esté bien configurada antes de abrirlo al tráfico público, y reforcé el servicio que emite API keys firmadas: validación de emisores, permisos por entorno sobre las claves y métricas por operación. Antes lideré equipos en Constructora Bolívar y en el centro de I+D+i de Talentum.',
      aiLine:
        'Trabajo a diario con Claude Code y Codex, pero con reglas: cada repositorio tiene instrucciones escritas para el agente, nada está terminado hasta que pasan el linter y las pruebas, y yo reviso cada diff. Así un equipo avanza más rápido sin integrar código que nadie entiende.',
      ctaCv: 'Descargar CV (PDF)',
      ctaCvAlt: 'English version',
      ctaViewCv: 'Ver CV en la web',
      ctaContact: 'Escríbeme',
      portraitAlt: 'David Portocarrero en una calle arbolada',
      metrics: [
        {
          label: 'ÚLTIMO ROL',
          value: 'Mercado Libre',
          detail: 'Sr. Software Engineer, Platform Security · 2025–2026',
        },
        {
          label: 'EXPERIENCIA',
          value: '10 años',
          detail: 'Desde 2016: sector público, I+D+i, construcción y e-commerce',
        },
        {
          label: 'FORMACIÓN',
          value: 'M.Sc. · EMBA',
          detail: 'Ingeniería de Software (Javeriana Cali) · EMBA (Westfield)',
        },
      ],
    },
    timeline: {
      eyebrow: 'TRAYECTORIA',
      title: 'De la Alcaldía de Cali a Mercado Libre.',
      subtitle:
        'Qué hice en cada lugar, con qué herramientas, y enlaces donde se puede comprobar.',
      sectorLabel: 'SECTOR',
      stackLabel: 'TECNOLOGÍAS',
      achievementsLabel: 'QUÉ HICE',
      evidenceLabel: 'ENLACES',
      stageLabel: 'ETAPA',
    },
    engineering: {
      eyebrow: 'SISTEMAS',
      title: 'Lo que construí, paso a paso.',
      subtitle:
        'Versiones simplificadas de proyectos reales en Mercado Libre y Constructora Bolívar, y de cómo trabajo con agentes de código. El código es ilustrativo: no es el de producción ni usa nombres internos.',
      playLabel: 'Reproducir',
      pauseLabel: 'Pausar',
      worksWithLabel: 'Tecnologías',
    },
    portfolio: {
      eyebrow: 'PORTAFOLIO',
      title: 'Proyectos.',
      subtitle:
        'En empresas, en emprendimientos propios y en la universidad. Para cada uno: el problema, cómo lo resolví y qué quedó.',
      viewAll: 'Ver todos los proyectos',
      problemLabel: 'PROBLEMA',
      solutionLabel: 'CÓMO',
      outcomeLabel: 'RESULTADO',
      stackLabel: 'STACK',
    },
    blog: {
      eyebrow: 'BLOG',
      title: 'Notas de trabajo.',
      subtitle:
        'Sobre seguridad, procesos de desarrollo y lo que cambia cuando metes agentes de código en un equipo.',
      readArticle: 'Leer',
      viewAll: 'Ver todas',
      backToBlog: 'Volver al blog',
      minRead: 'min',
      onThisPage: 'En este artículo',
      backToIndex: 'Índice',
      readingProgress: 'Progreso de lectura',
    },
    contact: {
      eyebrow: 'CONTACTO',
      title: 'Escríbeme.',
      subtitle:
        'Busco roles senior o staff en la capa de seguridad o en ingeniería con IA, y tomo consultorías puntuales. Los mensajes me llegan a mí directamente.',
      cvBlockTitle: 'Hoja de vida',
      cvBlockDesc: 'En PDF, en español o inglés. También hay una versión web que se puede imprimir.',
      directChannels: 'También por aquí',
    },
    footer: {
      note: 'Hecho en Cali, Colombia.',
      source: 'Código fuente',
    },
  },
  en: {
    nav: {
      trajectory: 'Experience',
      engineering: 'Systems',
      portfolio: 'Projects',
      blog: 'Blog',
      cv: 'Resume',
      contact: 'Contact',
    },
    sections: [
      { id: 'perfil', code: '01', label: 'Home' },
      { id: 'trayectoria', code: '02', label: 'Experience' },
      { id: 'ingenieria', code: '03', label: 'Systems' },
      { id: 'portafolio', code: '04', label: 'Projects' },
      { id: 'blog', code: '05', label: 'Blog' },
      { id: 'contacto', code: '06', label: 'Contact' },
    ],
    hero: {
      eyebrow: 'SENIOR SOFTWARE ENGINEER · MBA',
      headline: 'I design and run authentication services, traffic controls, and AI-assisted development workflows.',
      roleLine: 'Multimedia engineer, M.S. in Software Engineering, Executive MBA. Based in Cali, Colombia.',
      summary:
        'On Mercado Libre’s Platform Security team I built the check that confirms a service’s authentication is configured correctly before it is opened to public traffic, and hardened the service that issues signed API keys: issuer validation, per-environment permissions on signing keys, and per-operation metrics. Before that I led teams at Constructora Bolívar and at Talentum’s R&D center.',
      aiLine:
        'I use Claude Code and Codex every day, with rules: each repository has written instructions for the agent, nothing is done until lint and tests pass, and I review every diff. That lets a team move faster without merging code nobody understands.',
      ctaCv: 'Download resume (PDF)',
      ctaCvAlt: 'Versión en español',
      ctaViewCv: 'Web resume',
      ctaContact: 'Get in touch',
      portraitAlt: 'David Portocarrero on a tree-lined street',
      metrics: [
        {
          label: 'LAST ROLE',
          value: 'Mercado Libre',
          detail: 'Sr. Software Engineer, Platform Security · 2025–2026',
        },
        {
          label: 'EXPERIENCE',
          value: '10 years',
          detail: 'Since 2016: public sector, R&D, construction, e-commerce',
        },
        {
          label: 'EDUCATION',
          value: 'M.S. · EMBA',
          detail: 'Software Engineering (Javeriana Cali) · EMBA (Westfield)',
        },
      ],
    },
    timeline: {
      eyebrow: 'EXPERIENCE',
      title: 'From Cali City Hall to Mercado Libre.',
      subtitle: 'What I did at each place, with which tools, and links you can check.',
      sectorLabel: 'SECTOR',
      stackLabel: 'TECH',
      achievementsLabel: 'WHAT I DID',
      evidenceLabel: 'LINKS',
      stageLabel: 'STAGE',
    },
    engineering: {
      eyebrow: 'SYSTEMS',
      title: 'What I built, step by step.',
      subtitle:
        'Simplified versions of real projects at Mercado Libre and Constructora Bolívar, plus how I work with coding agents. The code is illustrative: not production code, no internal names.',
      playLabel: 'Play',
      pauseLabel: 'Pause',
      worksWithLabel: 'Tech',
    },
    portfolio: {
      eyebrow: 'PROJECTS',
      title: 'Projects.',
      subtitle:
        'At companies, at my own startups, and at university. For each one: the problem, how I solved it, and what came out of it.',
      viewAll: 'See all projects',
      problemLabel: 'PROBLEM',
      solutionLabel: 'HOW',
      outcomeLabel: 'RESULT',
      stackLabel: 'STACK',
    },
    blog: {
      eyebrow: 'BLOG',
      title: 'Working notes.',
      subtitle:
        'On security, development process, and what changes when a team starts using coding agents.',
      readArticle: 'Read',
      viewAll: 'All posts',
      backToBlog: 'Back to blog',
      minRead: 'min',
      onThisPage: 'On this page',
      backToIndex: 'Contents',
      readingProgress: 'Reading progress',
    },
    contact: {
      eyebrow: 'CONTACT',
      title: 'Write to me.',
      subtitle:
        'I’m looking for senior or staff roles in platform security or AI engineering, and I take on short consulting work. Messages come straight to me.',
      cvBlockTitle: 'Resume',
      cvBlockDesc: 'PDF in English or Spanish. There is also a printable web version.',
      directChannels: 'Also here',
    },
    footer: {
      note: 'Made in Cali, Colombia.',
      source: 'Source code',
    },
  },
};
