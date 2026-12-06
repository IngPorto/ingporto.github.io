import type { Locale } from './site';

export interface PortfolioProject {
  slug: string;
  code: string;
  title: string;
  sector: string;
  year: string;
  context: string;
  architecture: string;
  outcome: string;
  stack: string[];
  image?: string;
  links: { label: string; url?: string; pending?: boolean }[];
}

export const PORTFOLIO_DATA: Record<Locale, PortfolioProject[]> = {
  es: [
    {
      slug: 'platform-security-traffic',
      code: 'PRJ-01',
      title: 'Optimización OAuth 2.0 y Validación en Traffic Layer',
      sector: 'PLATFORM SECURITY · MERCADO LIBRE',
      year: '2025–2026',
      context:
        'En plataformas de alto volumen distribuidas entre AWS y GCP, la emisión de tokens y el ruteo sin clasificación por criticidad penalizan la latencia y aumentan la superficie de exposición.',
      architecture:
        'Algoritmos de optimización para generación de tokens OAuth 2.0, clasificación de criticidad de servicios en Java sobre Istio + Envoy y servicio de validación de cumplimiento en Nginx automatizado con GitHub Actions.',
      outcome:
        'Ruteo alineado a SLAs por criticidad, control automatizado de exposición de integraciones internas y operación 24/7 sobre Kubernetes y GCE.',
      stack: ['Java', 'Golang', 'OAuth 2.0', 'Istio + Envoy', 'Nginx', 'Kubernetes', 'AWS', 'GCP'],
      links: [
        { label: 'Nota técnica pública (pendiente)', pending: true },
      ],
    },
    {
      slug: 'tabica-marketplace',
      code: 'PRJ-02',
      title: 'Tabica · Marketplace de Alimentación Saludable',
      sector: 'FOODTECH · CO-FOUNDER & CTO',
      year: '2020',
      context:
        'Comercios locales de comida saludable necesitaban un canal propio de pedidos y fidelización sin depender únicamente de agregadores con comisiones altas.',
      architecture:
        'Marketplace web full-stack con catálogo, gestión de pedidos y sistema de moneda virtual para campañas de lealtad.',
      outcome:
        'Salió a producción. Lo construí como cofundador y CTO, desde Coomunity S.A.S.',
      stack: ['React.js', 'Node.js', 'MongoDB', 'Linux'],
      image: '/images/tabica-preview.png',
      links: [
        { label: 'Demo con datos de ejemplo', url: 'https://tabica-demo.web.app' },
        { label: 'Código de la demo', url: 'https://github.com/IngPorto/tabica-sample-data' },
      ],
    },
    {
      slug: 'zero-law-lab',
      code: 'PRJ-03',
      title: 'Zero Law Lab · Software con IA para negocios pequeños',
      sector: 'PRODUCTO PROPIO · IA',
      year: '2026',
      context:
        'Muchos negocios pequeños llevan las ventas por WhatsApp y en un cuaderno. Las herramientas empresariales les quedan grandes, y las que usan IA no explican por qué recomiendan lo que recomiendan.',
      architecture:
        'Una app pensada para el celular, dividida en módulos (Vendo, Orden, Pulso, Brújula). Cada sugerencia de la IA muestra de qué datos sale, para que el dueño decida si le hace caso.',
      outcome:
        'Brandbook v3.0 y sistema de diseño terminados. Este sitio está hecho con ese mismo sistema.',
      stack: ['Next.js', 'TypeScript', 'IBM Plex', 'Graph RAG', 'AI Agents'],
      links: [
        { label: 'Dominio comercial (pendiente)', pending: true },
      ],
    },
    {
      slug: 'nuque-visual-microservices',
      code: 'PRJ-04',
      title: 'Nuque · Servicios web con bloques',
      sector: 'INVESTIGACIÓN · MAESTRÍA EN INGENIERÍA DE SOFTWARE',
      year: '2019 · 2026',
      context:
        'Crear un servicio web exige aprender servidores, HTTP y despliegue, una curva que no se justifica para quien ya sabe lógica y tiene un proyecto pequeño.',
      architecture:
        'Editor de bloques sobre Google Blockly que genera el manejador de un servicio estilo Express. En 2026 lo reconstruí sobre Firebase en plan gratuito: los servicios corren aislados en el navegador, con una ruta de 8 retos y un modo docente.',
      outcome:
        'Proyecto de grado de la maestría, evaluado con 5 participantes (todos completaron la tarea, ~17 min). La nueva versión responde a cada hallazgo de esa prueba.',
      stack: ['TypeScript', 'Google Blockly', 'React', 'Firebase', 'Web Workers'],
      image: '/images/nuque-preview.png',
      links: [
        { label: 'Demo en vivo', url: 'https://nuque-demo.web.app' },
        { label: 'Código de la demo', url: 'https://github.com/IngPorto/nuque-sample-data' },
        { label: 'Prototipo original (2019)', url: 'https://github.com/IngPorto/nuque-dashboard' },
      ],
    },
    {
      slug: 'bolivar-contigo-aps',
      code: 'PRJ-05',
      title: 'Bolívar Contigo (PWA) & Puente Autodesk Platform Services',
      sector: 'PROPTECH · CONSTRUCTORA BOLÍVAR',
      year: '2022–2025',
      context:
        'Los compradores de vivienda necesitaban autogestión posventa en móvil y los equipos de obra requerían reportar incidentes conectados a modelos de Autodesk sin exponer credenciales.',
      architecture:
        'Evolución de Bolívar Contigo como Progressive Web App (pagos a plazos, documentos, mesa de servicio), flujos en Power Platform con Custom Workflow Activities en C# y backend puente hacia Autodesk Platform Services.',
      outcome:
        'Unificación de experiencia posventa en cliente final y trazabilidad de incidentes de obra entre campo y sistemas internos.',
      stack: ['TypeScript', 'PWA', 'C#', 'Power Platform', 'Autodesk APS', 'SQL'],
      links: [
        { label: 'Bolívar Contigo', url: 'https://bolivarcontigo.com/' },
        { label: 'Constructora Bolívar', url: 'https://www.constructorabolivar.com/' },
      ],
    },
    {
      slug: 'urban-eyes-smart-cities',
      code: 'PRJ-06',
      title: 'Urban Eyes · Plataforma Colectiva de Ciudad (ACOFI)',
      sector: 'SMART CITIES · PAPER CIENTÍFICO',
      year: '2015',
      context:
        'Santiago de Cali carecía de un repositorio unificado que cruzara variables ambientales medidas por hardware con reportes ciudadanos de movilidad y seguridad.',
      architecture:
        'Plataforma de ingestión de datos ambientales y participación social diseñada en la Universidad Autónoma de Occidente para habilitar aplicaciones cívicas de terceros.',
      outcome:
        'Artículo publicado y presentado en el Encuentro Internacional de Educación en Ingeniería (ACOFI 2015).',
      stack: ['Sensores IoT', 'REST API', 'Bases de Datos', 'Datos Cívicos'],
      links: [
        { label: 'Paper ACOFI', url: 'https://acofipapers.org/index.php/eiei/article/view/1170/1174' },
        { label: 'Semantic Scholar', url: 'https://www.semanticscholar.org/paper/PLATAFORMA-PARA-LA-GESTI%C3%93N-DE-INFORMACI%C3%93N-COLECTIVA-Solarte-Pe%C3%B1a/30aea796aee4ca62aac373e2a4d5658844a9f9ac' },
      ],
    },
    {
      slug: 'personal-brand-studio',
      code: 'PRJ-07',
      title: 'Personal Brand Studio · Marca personal con IA',
      sector: 'PRODUCTO PROPIO · IA',
      year: '2026',
      context:
        'Escribir con IA suele dar textos que suenan a cualquiera: sin hechos propios, sin criterio editorial y, a veces, con datos inventados. Construir marca personal termina siendo una tarea más que no cabe en la semana de un ingeniero.',
      architecture:
        'Una sola app en React y TypeScript con dos modos: en línea sobre Firebase en plan gratuito (cuenta de Google, datos aislados por persona y la IA de cada usuario con su propia API key, sin servidor) y en local con Claude Code por MCP. Cada artículo avanza en 11 pasos con criterios verificables, y la IA solo propone: la persona aprueba cada cambio.',
      outcome:
        'En producción desde diciembre de 2026, con artículos en español e inglés, posts para LinkedIn y X y un contexto personal en Markdown. Este blog es su sitio destino: PBS publica aquí y previsualiza los borradores con los estilos reales. 31 pruebas automáticas, incluido el aislamiento entre cuentas.',
      stack: ['TypeScript', 'React', 'Firebase', 'Claude (MCP)', 'Vite'],
      image: '/images/pbs-preview.png',
      links: [{ label: 'Abrir la app', url: 'https://personal-brand-studio.web.app' }],
    },
  ],
  en: [
    {
      slug: 'platform-security-traffic',
      code: 'PRJ-01',
      title: 'OAuth 2.0 Optimization & Traffic Layer Compliance',
      sector: 'PLATFORM SECURITY · MERCADO LIBRE',
      year: '2025–2026',
      context:
        'Across high-throughput hybrid clouds (AWS + GCP), unoptimized token issuance and uniform traffic routing hurt tail latency and widen internal exposure.',
      architecture:
        'Access-token optimization algorithms for OAuth 2.0, Java criticality classification integrated with Istio + Envoy SLA routing, and an Nginx compliance gate automated via GitHub Actions.',
      outcome:
        'Criticality-aware routing, automated exposure checks before production traffic, and 24/7 Kubernetes/GCE observability.',
      stack: ['Java', 'Golang', 'OAuth 2.0', 'Istio + Envoy', 'Nginx', 'Kubernetes', 'AWS', 'GCP'],
      links: [
        { label: 'Public technical post (pending)', pending: true },
      ],
    },
    {
      slug: 'tabica-marketplace',
      code: 'PRJ-02',
      title: 'Tabica · Healthy Food Marketplace & Loyalty Engine',
      sector: 'FOODTECH · CO-FOUNDER & CTO',
      year: '2020',
      context:
        'Local healthy-food kitchens needed direct ordering and repeat-purchase incentives without prohibitive aggregator fees.',
      architecture:
        'Full-stack web marketplace with catalog management, ordering flow, and virtual loyalty currency.',
      outcome:
        'Went to production. I built it as co-founder and CTO, out of Coomunity S.A.S.',
      stack: ['React.js', 'Node.js', 'MongoDB', 'Linux'],
      image: '/images/tabica-preview.png',
      links: [
        { label: 'Demo with sample data', url: 'https://tabica-demo.web.app' },
        { label: 'Demo source code', url: 'https://github.com/IngPorto/tabica-sample-data' },
      ],
    },
    {
      slug: 'zero-law-lab',
      code: 'PRJ-03',
      title: 'Zero Law Lab · AI software for small businesses',
      sector: 'MY OWN PRODUCT · AI',
      year: '2026',
      context:
        'Many small businesses run sales over WhatsApp and a paper notebook. Enterprise tools are too much for them, and the ones with AI don’t explain why they recommend what they do.',
      architecture:
        'A phone-first app split into modules (Vendo, Orden, Pulso, Brújula). Every AI suggestion shows which data it comes from, so the owner can decide whether to follow it.',
      outcome:
        'Brandbook v3.0 and design system done. This site is built with the same system.',
      stack: ['Next.js', 'TypeScript', 'IBM Plex', 'Graph RAG', 'AI Agents'],
      links: [
        { label: 'Commercial domain (pending)', pending: true },
      ],
    },
    {
      slug: 'nuque-visual-microservices',
      code: 'PRJ-04',
      title: 'Nuque · Web Services with Blocks',
      sector: 'RESEARCH · MASTER IN SOFTWARE ENGINEERING',
      year: '2019 · 2026',
      context:
        'Building a web service means learning servers, HTTP and deployment, a learning curve that is hard to justify for someone who knows logic and has a small project.',
      architecture:
        'Block editor on Google Blockly that generates an Express-style service handler. In 2026 I rebuilt it on Firebase’s free plan: services run isolated in the browser, with an 8-challenge path and a teacher mode.',
      outcome:
        'Master’s degree project, evaluated with 5 participants (all completed the task, ~17 min). The new version responds to each finding from that test.',
      stack: ['TypeScript', 'Google Blockly', 'React', 'Firebase', 'Web Workers'],
      image: '/images/nuque-preview.png',
      links: [
        { label: 'Live demo', url: 'https://nuque-demo.web.app' },
        { label: 'Demo source code', url: 'https://github.com/IngPorto/nuque-sample-data' },
        { label: 'Original prototype (2019)', url: 'https://github.com/IngPorto/nuque-dashboard' },
      ],
    },
    {
      slug: 'bolivar-contigo-aps',
      code: 'PRJ-05',
      title: 'Bolívar Contigo (PWA) & Autodesk APS Bridge',
      sector: 'PROPTECH · CONSTRUCTORA BOLÍVAR',
      year: '2022–2025',
      context:
        'Homebuyers needed mobile-first post-sales self-service while construction teams required incident reporting tied to Autodesk models without exposing API credentials.',
      architecture:
        'Progressive Web App upgrades for Bolívar Contigo (installments, docs, service desk), Microsoft Power Platform workflows with custom C# activities, and a secure Autodesk Platform Services bridge.',
      outcome:
        'Unified customer self-service and traceable field incident management integrated with corporate systems.',
      stack: ['TypeScript', 'PWA', 'C#', 'Power Platform', 'Autodesk APS', 'SQL'],
      links: [
        { label: 'Bolívar Contigo', url: 'https://bolivarcontigo.com/' },
        { label: 'Constructora Bolívar', url: 'https://www.constructorabolivar.com/' },
      ],
    },
    {
      slug: 'urban-eyes-smart-cities',
      code: 'PRJ-06',
      title: 'Urban Eyes · Collective City Information Platform (ACOFI)',
      sector: 'SMART CITIES · ACADEMIC PAPER',
      year: '2015',
      context:
        'Santiago de Cali lacked a shared platform correlating environmental sensor telemetry with citizen reports on mobility and safety.',
      architecture:
        'Data ingestion and management platform designed at Universidad Autónoma de Occidente to supply civic apps with city telemetry.',
      outcome:
        'Published and presented at the International Engineering Education Conference (ACOFI 2015).',
      stack: ['IoT Sensors', 'REST API', 'Databases', 'Civic Data'],
      links: [
        { label: 'ACOFI Paper', url: 'https://acofipapers.org/index.php/eiei/article/view/1170/1174' },
        { label: 'Semantic Scholar', url: 'https://www.semanticscholar.org/paper/PLATAFORMA-PARA-LA-GESTI%C3%93N-DE-INFORMACI%C3%93N-COLECTIVA-Solarte-Pe%C3%B1a/30aea796aee4ca62aac373e2a4d5658844a9f9ac' },
      ],
    },
    {
      slug: 'personal-brand-studio',
      code: 'PRJ-07',
      title: 'Personal Brand Studio · Personal Branding with AI',
      sector: 'OWN PRODUCT · AI',
      year: '2026',
      context:
        'Writing with AI tends to produce text that sounds like anyone: no first-hand facts, no editorial judgment and, sometimes, made-up data. Building a personal brand ends up as one more task that does not fit in an engineer’s week.',
      architecture:
        'One React and TypeScript app with two modes: online on Firebase’s free plan (Google sign-in, data isolated per person and each user’s own AI with their own API key, no server) and local with Claude Code over MCP. Each article moves through 11 steps with verifiable criteria, and the AI only proposes: the person approves every change.',
      outcome:
        'In production since December 2026, with articles in Spanish and English, LinkedIn and X posts and a personal context in Markdown. This blog is its target site: PBS publishes here and previews drafts with the real styles. 31 automated tests, including isolation between accounts.',
      stack: ['TypeScript', 'React', 'Firebase', 'Claude (MCP)', 'Vite'],
      image: '/images/pbs-preview.png',
      links: [{ label: 'Open the app', url: 'https://personal-brand-studio.web.app' }],
    },
  ],
};
