import type { Locale } from './site';

export type EvidenceKind = 'PAPER' | 'REPO' | 'PRODUCTO' | 'PRENSA' | 'SOCIAL' | 'PENDIENTE';

export interface TimelineLink {
  label: string;
  url?: string;
  kind: EvidenceKind;
  note?: string;
}

export interface TimelineItem {
  id: string;
  yearRange: string;
  company: string;
  role: string;
  sector: string;
  location: string;
  summary: string;
  achievements: string[];
  stack: string[];
  shortName: string;
  visualKind: 'architecture' | 'product' | 'photo' | 'paper';
  visualCaption: string;
  visualImage?: string;
  visualNodes?: { label: string; detail: string }[];
  links: TimelineLink[];
}

export const TIMELINE_DATA: Record<Locale, TimelineItem[]> = {
  es: [
    {
      id: 'mercado-libre',
      shortName: 'Mercado Libre',
      yearRange: 'feb 2025 — ago 2026',
      company: 'Mercado Libre',
      role: 'Sr. Software Engineer in Platform Security',
      sector: 'FINTECH & E-COMMERCE · SEGURIDAD DE PLATAFORMA',
      location: 'Bogotá / Santiago de Cali, Colombia',
      summary:
        'Trabajé en los servicios de autenticación y en la capa de tráfico, sobre infraestructura híbrida en AWS y GCP.',
      achievements: [
        'Implementé algoritmos de optimización para la generación de tokens de acceso sobre el estándar OAuth 2.0 en ecosistema híbrido de alta disponibilidad (AWS y GCP).',
        'Desarrollé componentes en Java para clasificar criticidad de aplicaciones internas y optimizar el ruteo según SLAs junto al equipo de Traffic (Istio + Envoy).',
        'Construí un servicio de validación de seguridad en la Traffic Layer (Nginx) automatizando cumplimiento con GitHub Actions y controlando exposición de servicios internos (Java, Go, JavaScript).',
        'Operé la infraestructura de los servicios de autenticación en GCP/GCE y Kubernetes, con monitoreo 24/7 y alertas.',
        'Incorporé Claude y Codex a mi trabajo diario: desarrollo asistido, hardening, ciclos con agentes y Graph RAG.',
      ],
      stack: ['Java', 'Golang', 'TypeScript', 'Istio + Envoy', 'Nginx', 'OAuth 2.0', 'Kubernetes', 'AWS', 'GCP', 'Claude / Codex', 'Graph RAG'],
      visualKind: 'architecture',
      visualCaption: 'Topología simplificada de autenticación OAuth 2.0 y validación en capa de tráfico.',
      visualNodes: [
        { label: 'OAuth 2.0 Token Engine', detail: 'Emisión optimizada sobre AWS + GCP' },
        { label: 'Istio + Envoy SLA Router', detail: 'Clasificación de criticidad por servicio' },
        { label: 'Nginx Compliance Gate', detail: 'Validación automática vía GitHub Actions' },
      ],
      links: [
        {
          label: 'Artículo o charla sobre Platform Security / AI Loops',
          kind: 'PENDIENTE',
          note: 'Pendiente: agregar enlace si publicas nota o hilo público al respecto',
        },
      ],
    },
    {
      id: 'constructora-bolivar',
      shortName: 'Bolívar',
      yearRange: 'oct 2022 — ene 2025',
      company: 'Constructora Bolívar',
      role: 'Desarrollador Full-Stack Senior',
      sector: 'PROPTECH & CONSTRUCCIÓN',
      location: 'Bogotá D.C., Colombia',
      summary:
        'Lideré equipos pequeños que mantenían el software de posventa para compradores de vivienda, automatizaciones internas y una integración con Autodesk para las obras.',
      achievements: [
        'Lideré un equipo de 3 desarrolladores en planeación, evolución y mantenimiento de productos internos de software.',
        'Evolucioné la aplicación web Bolívar Contigo (enfoque PWA) incorporando pagos a plazos, mesa de servicio, carga/descarga de documentos y seguimiento de obra.',
        'Lideré junto a un equipo de 5 personas la solución de Órdenes de Compra y onboarding/offboarding en Microsoft Power Platform con Custom Workflow Activities en C#.',
        'Desarrollé un backend puente para exponer servicios de API de Autodesk Platform Services (antes Forge) para gestión de incidentes en obras de construcción.',
      ],
      stack: ['TypeScript', 'React / PWA', 'C#', 'Power Platform', 'Autodesk Platform Services', 'SQL'],
      visualKind: 'architecture',
      visualCaption: 'Ecosistema digital de posventa (Bolívar Contigo) e integración con obra.',
      visualNodes: [
        { label: 'Bolívar Contigo (PWA)', detail: 'Pagos a plazos, documentos y mesa de servicio' },
        { label: 'Power Platform + C#', detail: 'Órdenes de compra y workflows de personal' },
        { label: 'Autodesk APS Bridge', detail: 'Exposición segura de incidentes de obra' },
      ],
      links: [
        {
          label: 'Portal Bolívar Contigo',
          url: 'https://bolivarcontigo.com/',
          kind: 'PRODUCTO',
        },
        {
          label: 'Constructora Bolívar — Soy Cliente',
          url: 'https://www.constructorabolivar.com/',
          kind: 'PRODUCTO',
        },
        {
          label: 'Noticia o caso público de Bolívar Contigo / Autodesk',
          kind: 'PENDIENTE',
          note: 'Pendiente: agregar nota de prensa o post si existe enlace específico',
        },
      ],
    },
    {
      id: 'telentum-idi',
      shortName: 'Talentum',
      yearRange: 'ene 2021 — oct 2022',
      company: 'Corporación Talentum (Telentum)',
      role: 'Coordinador del Centro de Desarrollo Tecnológico (I+D+i) · Cloud Ops Engineer',
      sector: 'EDTECH · I+D+i & INFRAESTRUCTURA MULTI-CLOUD',
      location: 'Santiago de Cali, Colombia',
      summary:
        'Entré en 2021 a cargo de operaciones cloud y en 2022 pasé a coordinar la unidad de investigación aplicada y desarrollo tecnológico, con 11 personas.',
      achievements: [
        '2022 · Como coordinador de I+D+i dirigí un equipo de 11 profesionales: definí la arquitectura empresarial y los proyectos de investigación aplicada con desarrollo propio.',
        '2022 · Llevé la estrategia tecnológica, la vigilancia competitiva y la negociación técnica con proveedores internacionales.',
        '2021 · Como Cloud Ops Engineer lideré la unidad de infraestructura en la nube (2 personas): operación multi-cloud y despliegues continuos.',
        '2021 · Diseñé y apliqué políticas de seguridad sobre superficie de ataque en ambientes cloud.',
        'Tumlab, uno de los desarrollos del centro: un microservidor con batería que crea una red local sin internet para que escuelas rurales usen aplicaciones y contenido educativo, y que se actualiza y respalda en la nube cuando encuentra conexión.',
      ],
      stack: ['AWS', 'GCP', 'Linux', 'Docker', 'Arquitectura Empresarial', 'I+D+i', 'Cloud Security'],
      visualKind: 'architecture',
      visualCaption: 'Evolución de operaciones multi-cloud (2021) a dirección de I+D+i (2022).',
      visualNodes: [
        { label: 'Centro de Desarrollo Tecnológico', detail: '11 profesionales · Arquitectura e I+D+i' },
        { label: 'Unidad Cloud & Seguridad', detail: 'Operación multi-cloud y control de superficie' },
      ],
      links: [
        {
          label: 'Corporación Talentum — Sitio oficial',
          url: 'https://talentum.edu.co/',
          kind: 'PRODUCTO',
        },
        {
          label: 'Tumlab Sync — ficha del producto',
          url: 'https://talentum.edu.co/es/solutions/software/tumlab-sync/',
          kind: 'PRODUCTO',
        },
        {
          label: 'Lenovo sobre Tumlab en escuelas rurales',
          url: 'https://es.linkedin.com/posts/lenovo_nos-sentimos-orgullosos-de-hacer-parte-de-activity-7107048211801931776-aXUh',
          kind: 'PRENSA',
        },
        {
          label: 'Video de Tumlab',
          url: 'https://www.facebook.com/17841441934792242/videos/174322105614131/',
          kind: 'SOCIAL',
        },
      ],
    },
    {
      id: 'coomunity-tabica',
      shortName: 'Coomunity / Tabica',
      yearRange: 'ene 2019 — dic 2020',
      company: 'Coomunity S.A.S. & Tabica.co',
      role: 'Socio · Ingeniero Desarrollador Full-Stack / CTO en Tabica',
      sector: 'EMPRENDIMIENTO · FOODTECH & SOFTWARE A MEDIDA',
      location: 'Santiago de Cali, Colombia',
      summary:
        'Socio de Coomunity S.A.S., donde hacíamos software a la medida, y cofundador técnico de Tabica, un marketplace de comida saludable con puntos de fidelización.',
      achievements: [
        'Diseñé y construí aplicaciones web y móviles para clientes con React.js, NativeScript, PHP, Node.js, MySQL y MongoDB sobre Linux.',
        'Me encargué del levantamiento de requerimientos y de administrar las bases de datos, relacionales y NoSQL.',
        'Cofundé Tabica.co y como CTO desarrollé el marketplace, con una billetera de puntos para fidelizar clientes.',
      ],
      stack: ['React.js', 'NativeScript', 'Node.js', 'PHP', 'MongoDB', 'MySQL', 'Linux'],
      visualKind: 'product',
      visualCaption: 'Captura histórica de Coomunity y Tabica Marketplace (2019–2020).',
      visualImage: '/images/tabica-preview.png',
      links: [
        {
          label: 'Demo de Tabica reconstruida con datos de ejemplo',
          url: 'https://tabica-demo.web.app',
          kind: 'PRODUCTO',
        },
        {
          label: 'Código de la demo en GitHub',
          url: 'https://github.com/IngPorto/tabica-sample-data',
          kind: 'REPO',
        },
      ],
    },
    {
      id: 'alcaldia-cali',
      shortName: 'Alcaldía de Cali',
      yearRange: 'oct 2016 — dic 2018',
      company: 'Alcaldía de Santiago de Cali — DATIC',
      role: 'Analista de Sistemas Digitales & Desarrollador Web',
      sector: 'GOVTECH · SECTOR PÚBLICO',
      location: 'Santiago de Cali, Colombia',
      summary:
        'Desarrollo del portal oficial de la ciudad, plataforma de participación ciudadana y formalización del procedimiento municipal de prototipado centrado en personas.',
      achievements: [
        'Elaboré el procedimiento de "Prototipado" integrado al subproceso de Gestión Estratégica TIC para investigar necesidades ciudadanas antes de construir software.',
        'Desarrollé módulos del portal de participación ciudadana (PQRS) y un formulario de caracterización ciudadana en entorno no-SAP con Java y Oracle.',
        'Mantenimiento y desarrollo de aplicaciones del portal oficial www.cali.gov.co en PHP y MySQL bajo estándares nacionales de seguridad.',
      ],
      stack: ['PHP', 'MySQL', 'Java', 'Oracle', 'Design Thinking', 'Prototipado'],
      visualKind: 'photo',
      visualCaption: 'Presentación de metodología de Participación Ciudadana en Cali (2018).',
      visualImage: '/images/cali-participacion.png',
      links: [
        {
          label: 'Portal Oficial Alcaldía de Cali',
          url: 'https://www.cali.gov.co/',
          kind: 'PRODUCTO',
        },
        {
          label: 'Mi Cali Participa',
          url: 'https://micaliparticipa.cali.gov.co/',
          kind: 'PRODUCTO',
        },
      ],
    },
    {
      id: 'urban-eyes-acofi',
      shortName: 'Urban Eyes',
      yearRange: '2015 — 2016',
      company: 'Universidad Autónoma de Occidente — Urban Eyes',
      role: 'Investigador y Desarrollador · Ingeniería de Multimedia',
      sector: 'SMART CITIES · INVESTIGACIÓN APLICADA',
      location: 'Santiago de Cali, Colombia',
      summary:
        'Publicación científica sobre plataforma de captura de variables ambientales y datos ciudadanos (movilidad, seguridad, bienestar) en Santiago de Cali.',
      achievements: [
        'Fui coautor del artículo "Plataforma para la gestión de información colectiva de ciudad Urban Eyes", presentado en ACOFI 2015.',
        'Más adelante hice Nuque, mi proyecto de grado: un editor visual de microservicios basado en Google Blockly.',
      ],
      stack: ['JavaScript', 'Google Blockly', 'Sensores Ambientales', 'APIs REST'],
      visualKind: 'paper',
      visualCaption: 'Encuentro Internacional de Educación en Ingeniería ACOFI 2015.',
      links: [
        {
          label: 'Paper oficial en ACOFI Papers',
          url: 'https://acofipapers.org/index.php/eiei/article/view/1170/1174',
          kind: 'PAPER',
        },
        {
          label: 'Indexación en Semantic Scholar',
          url: 'https://www.semanticscholar.org/paper/PLATAFORMA-PARA-LA-GESTI%C3%93N-DE-INFORMACI%C3%93N-COLECTIVA-Solarte-Pe%C3%B1a/30aea796aee4ca62aac373e2a4d5658844a9f9ac',
          kind: 'PAPER',
        },
        {
          label: 'Repositorio Nuque Dashboard',
          url: 'https://github.com/IngPorto/nuque-dashboard',
          kind: 'REPO',
        },
      ],
    },
  ],
  en: [
    {
      id: 'mercado-libre',
      shortName: 'Mercado Libre',
      yearRange: 'Feb 2025 — Aug 2026',
      company: 'Mercado Libre',
      role: 'Sr. Software Engineer in Platform Security',
      sector: 'FINTECH & E-COMMERCE · PLATFORM SECURITY',
      location: 'Bogotá / Santiago de Cali, Colombia',
      summary:
        'Worked on the authentication services and the traffic layer, on hybrid AWS and GCP infrastructure.',
      achievements: [
        'Implemented access-token creation optimization algorithms based on OAuth 2.0 across Mercado Libre’s hybrid high-availability ecosystem (AWS and GCP).',
        'Built Java components to classify internal application criticality and optimize SLA-aware routing alongside the Traffic team (Istio + Envoy).',
        'Developed a security validation service for integrations in the Traffic Layer (Nginx), automating compliance with GitHub Actions and governing internal service exposure (Java, Golang, JavaScript).',
        'Managed high-availability cloud infrastructure (GCP/GCE and Kubernetes) for core auth services with 24/7 monitoring and proactive alerting.',
        'Brought Claude and Codex into my daily work: assisted coding, hardening passes, agent loops, and Graph RAG.',
      ],
      stack: ['Java', 'Golang', 'TypeScript', 'Istio + Envoy', 'Nginx', 'OAuth 2.0', 'Kubernetes', 'AWS', 'GCP', 'Claude / Codex', 'Graph RAG'],
      visualKind: 'architecture',
      visualCaption: 'Simplified OAuth 2.0 token engine and traffic-layer compliance flow.',
      visualNodes: [
        { label: 'OAuth 2.0 Token Engine', detail: 'Optimized issuance across AWS + GCP' },
        { label: 'Istio + Envoy SLA Router', detail: 'Criticality-based service routing' },
        { label: 'Nginx Compliance Gate', detail: 'Automated checks via GitHub Actions' },
      ],
      links: [
        {
          label: 'Public talk or post on Platform Security / AI Loops',
          kind: 'PENDIENTE',
          note: 'Pending: add direct link if published publicly',
        },
      ],
    },
    {
      id: 'constructora-bolivar',
      shortName: 'Bolívar',
      yearRange: 'Oct 2022 — Jan 2025',
      company: 'Constructora Bolívar',
      role: 'Senior Full-Stack Developer',
      sector: 'PROPTECH & CONSTRUCTION',
      location: 'Bogotá D.C., Colombia',
      summary:
        'Led small teams maintaining post-sales software for homebuyers, internal automations, and an Autodesk integration for construction sites.',
      achievements: [
        'Led a team of 3 developers in implementing, maintaining, and planning internal software products.',
        'Evolved the "Bolívar Contigo" post-sales web application (PWA), shipping installment payments, document management, and a service desk.',
        'Led a 5-person team building Microsoft Power Platform cloud solutions for purchase orders and employee onboarding/offboarding with custom C# workflow activities.',
        'Built a backend bridge exposing the Autodesk Platform Services (formerly Forge) API for construction site incident management.',
      ],
      stack: ['TypeScript', 'React / PWA', 'C#', 'Power Platform', 'Autodesk Platform Services', 'SQL'],
      visualKind: 'architecture',
      visualCaption: 'Post-sales customer portal (Bolívar Contigo) and construction API bridge.',
      visualNodes: [
        { label: 'Bolívar Contigo (PWA)', detail: 'Installment payments, docs & service desk' },
        { label: 'Power Platform + C#', detail: 'Purchase orders & HR workflow activities' },
        { label: 'Autodesk APS Bridge', detail: 'Site incident tracking API gateway' },
      ],
      links: [
        {
          label: 'Bolívar Contigo Portal',
          url: 'https://bolivarcontigo.com/',
          kind: 'PRODUCTO',
        },
        {
          label: 'Constructora Bolívar',
          url: 'https://www.constructorabolivar.com/',
          kind: 'PRODUCTO',
        },
        {
          label: 'Press / Case Study link',
          kind: 'PENDIENTE',
          note: 'Pending: add article or press mention if available',
        },
      ],
    },
    {
      id: 'telentum-idi',
      shortName: 'Talentum',
      yearRange: 'Jan 2021 — Oct 2022',
      company: 'Corporación Talentum (Telentum)',
      role: 'Coordinator, Technology Development Center (R&D) · Cloud Ops Engineer',
      sector: 'EDTECH · R&D & MULTI-CLOUD OPERATIONS',
      location: 'Santiago de Cali, Colombia',
      summary:
        'Started running cloud operations in 2021 and in 2022 took over the 11-person applied R&D unit inside the IT department.',
      achievements: [
        '2022 · As R&D coordinator, led a team of 11 engineers and researchers: set enterprise architecture standards and ran applied research projects built in-house.',
        '2022 · Aligned corporate strategy with R&D execution, competitive intelligence, and international vendor negotiations.',
        '2021 · Cloud Ops Engineer: Led the cloud infrastructure unit (2 engineers), safeguarding multi-cloud reliability and continuous deployments.',
        '2021 · Designed and enforced cloud security policies across the organization’s attack surface.',
        'Tumlab, one of the center’s products: a battery-powered micro-server that creates a local network without internet so rural schools can use educational apps and content, updating and backing up to the cloud whenever it finds a connection.',
      ],
      stack: ['AWS', 'GCP', 'Linux', 'Docker', 'Enterprise Architecture', 'R&D', 'Cloud Security'],
      visualKind: 'architecture',
      visualCaption: 'Progression from multi-cloud operations (2021) to 11-person R&D leadership (2022).',
      visualNodes: [
        { label: 'Technology Development Center', detail: '11 professionals · Enterprise Architecture & R&D' },
        { label: 'Cloud & Security Unit', detail: 'Multi-cloud operations and attack-surface policy' },
      ],
      links: [
        {
          label: 'Corporación Talentum — Official Site',
          url: 'https://talentum.edu.co/',
          kind: 'PRODUCTO',
        },
        {
          label: 'Tumlab Sync — product page',
          url: 'https://talentum.edu.co/es/solutions/software/tumlab-sync/',
          kind: 'PRODUCTO',
        },
        {
          label: 'Lenovo on Tumlab in rural schools',
          url: 'https://es.linkedin.com/posts/lenovo_nos-sentimos-orgullosos-de-hacer-parte-de-activity-7107048211801931776-aXUh',
          kind: 'PRENSA',
        },
        {
          label: 'Tumlab video',
          url: 'https://www.facebook.com/17841441934792242/videos/174322105614131/',
          kind: 'SOCIAL',
        },
      ],
    },
    {
      id: 'coomunity-tabica',
      shortName: 'Coomunity / Tabica',
      yearRange: 'Jan 2019 — Dec 2020',
      company: 'Coomunity S.A.S. & Tabica.co',
      role: 'Partner · Full-Stack Software Engineer / CTO at Tabica',
      sector: 'STARTUP · FOODTECH & CUSTOM SOFTWARE',
      location: 'Santiago de Cali, Colombia',
      summary:
        'Full-stack web and mobile architecture at Coomunity S.A.S. and technical co-founder of Tabica, a healthy food marketplace with loyalty rewards.',
      achievements: [
        'Designed and built web and mobile applications using React.js, NativeScript, PHP, Node.js, MySQL, and MongoDB on Linux.',
        'Managed software requirements elicitation and database administration across SQL and NoSQL clusters.',
        'As Tabica.co CTO, shipped the marketplace and virtual loyalty currency engine.',
      ],
      stack: ['React.js', 'NativeScript', 'Node.js', 'PHP', 'MongoDB', 'MySQL', 'Linux'],
      visualKind: 'product',
      visualCaption: 'Product snapshot from Tabica Marketplace and Coomunity (2019–2020).',
      visualImage: '/images/tabica-preview.png',
      links: [
        {
          label: 'Tabica demo rebuilt with sample data',
          url: 'https://tabica-demo.web.app',
          kind: 'PRODUCTO',
        },
        {
          label: 'Demo source code on GitHub',
          url: 'https://github.com/IngPorto/tabica-sample-data',
          kind: 'REPO',
        },
      ],
    },
    {
      id: 'alcaldia-cali',
      shortName: 'Cali City Hall',
      yearRange: 'Oct 2016 — Dec 2018',
      company: 'Santiago de Cali City Hall — DATIC',
      role: 'Digital Information Systems Analyst & Web Developer',
      sector: 'GOVTECH · PUBLIC SECTOR',
      location: 'Santiago de Cali, Colombia',
      summary:
        'Built municipal web services, citizen participation portals, and formalized a human-centered prototyping procedure for city digital initiatives.',
      achievements: [
        'Created the "Prototyping" procedure integrated into Strategic ICT Management to validate citizen problems before full implementation.',
        'Developed the citizen participation portal (PQRS) and a non-SAP citizen characterization system in Java and Oracle.',
        'Maintained and shipped applications for www.cali.gov.co in PHP and MySQL under national security guidelines.',
      ],
      stack: ['PHP', 'MySQL', 'Java', 'Oracle', 'Design Thinking', 'Prototyping'],
      visualKind: 'photo',
      visualCaption: 'Presenting the Citizen Participation methodology in Cali (2018).',
      visualImage: '/images/cali-participacion.png',
      links: [
        {
          label: 'City Hall Official Portal',
          url: 'https://www.cali.gov.co/',
          kind: 'PRODUCTO',
        },
        {
          label: 'Mi Cali Participa Portal',
          url: 'https://micaliparticipa.cali.gov.co/',
          kind: 'PRODUCTO',
        },
      ],
    },
    {
      id: 'urban-eyes-acofi',
      shortName: 'Urban Eyes',
      yearRange: '2015 — 2016',
      company: 'Universidad Autónoma de Occidente — Urban Eyes',
      role: 'Researcher & Software Developer · Multimedia Engineering',
      sector: 'SMART CITIES · APPLIED RESEARCH',
      location: 'Santiago de Cali, Colombia',
      summary:
        'Published research on an urban collective information platform capturing environmental sensors and citizen reports in Cali.',
      achievements: [
        'Co-authored "Plataforma para la gestión de información colectiva de ciudad Urban Eyes" at ACOFI 2015.',
        'Later built Nuque, my degree project: a visual microservice builder on top of Google Blockly.',
      ],
      stack: ['JavaScript', 'Google Blockly', 'Environmental Sensors', 'REST APIs'],
      visualKind: 'paper',
      visualCaption: 'International Engineering Education Conference ACOFI 2015.',
      links: [
        {
          label: 'ACOFI Paper',
          url: 'https://acofipapers.org/index.php/eiei/article/view/1170/1174',
          kind: 'PAPER',
        },
        {
          label: 'Semantic Scholar Record',
          url: 'https://www.semanticscholar.org/paper/PLATAFORMA-PARA-LA-GESTI%C3%93N-DE-INFORMACI%C3%93N-COLECTIVA-Solarte-Pe%C3%B1a/30aea796aee4ca62aac373e2a4d5658844a9f9ac',
          kind: 'PAPER',
        },
        {
          label: 'Nuque Dashboard Repository',
          url: 'https://github.com/IngPorto/nuque-dashboard',
          kind: 'REPO',
        },
      ],
    },
  ],
};
