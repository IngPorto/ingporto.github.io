import type { Locale } from './site';

export interface ResumeData {
  name: string;
  headline: string;
  location: string;
  availability: string;
  summary: string;
  education: { period: string; degree: string; institution: string; location: string }[];
  certifications: { title: string; issuer: string; period: string }[];
  skills: { group: string; items: string[] }[];
  languages: { name: string; level: string }[];
  publication: { title: string; venue: string; year: string; url: string };
}

export const RESUME_DATA: Record<Locale, ResumeData> = {
  es: {
    name: 'David Portocarrero Caicedo',
    headline: 'Senior Software Engineer · Platform Security & AI Engineering | Magíster en Ingeniería de Software | MBA Ejecutivo',
    location: 'Santiago de Cali, Colombia',
    availability: 'Disponible para trabajo remoto, viajes y cambio de residencia',
    summary:
      'Ingeniero de Multimedia y Magíster en Ingeniería de Software con MBA Ejecutivo y 10 años de experiencia diseñando y operando aplicaciones web, infraestructura cloud de alta disponibilidad (AWS y GCP), seguridad en capa de tráfico y flujos de ingeniería asistidos por IA.',
    education: [
      {
        period: 'Dic 2025',
        degree: 'Maestría en Administración de Negocios Ejecutiva (EMBA)',
        institution: 'Westfield Business School',
        location: 'Miami, FL (remoto)',
      },
      {
        period: 'Nov 2019',
        degree: 'Magíster en Ingeniería de Software',
        institution: 'Pontificia Universidad Javeriana Cali',
        location: 'Santiago de Cali, Colombia',
      },
      {
        period: 'Abr 2018',
        degree: 'Especialista en Ingeniería de Software',
        institution: 'Pontificia Universidad Javeriana Cali',
        location: 'Santiago de Cali, Colombia',
      },
      {
        period: 'Jul 2016',
        degree: 'Ingeniero de Multimedia',
        institution: 'Universidad Autónoma de Occidente',
        location: 'Santiago de Cali, Colombia',
      },
    ],
    certifications: [
      {
        title: 'SCRUM Certified Practitioner (CM-SPC)',
        issuer: 'Certmind',
        period: 'Jul 2023 – Jul 2028',
      },
      {
        title: 'Human-Centered Design 201: Prototyping',
        issuer: 'Acumen Academy / IDEO.org (NovoEd)',
        period: 'Jul 2018',
      },
    ],
    skills: [
      { group: 'Lenguajes y Web', items: ['TypeScript', 'JavaScript (React, Next.js, Node.js)', 'Java', 'Golang', 'PHP', 'C#', 'SQL'] },
      { group: 'Plataforma & Cloud', items: ['AWS', 'GCP / GCE', 'Kubernetes', 'Docker', 'Istio + Envoy', 'Nginx', 'GitHub Actions', 'Linux / UNIX'] },
      { group: 'Bases de Datos', items: ['MySQL', 'Oracle', 'MongoDB', 'SQL Server'] },
      { group: 'IA Aplicada & Seguridad', items: ['OAuth 2.0', 'Anthropic Claude', 'OpenAI Codex', 'Graph RAG', 'Agentic Loop Development', 'Hardening', 'PyTorch'] },
    ],
    languages: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'B2' },
    ],
    publication: {
      title: 'Plataforma para la gestión de información colectiva de ciudad “Urban Eyes”',
      venue: 'Encuentro Internacional de Educación en Ingeniería (ACOFI)',
      year: '2015',
      url: 'https://acofipapers.org/index.php/eiei/article/view/1170/1174',
    },
  },
  en: {
    name: 'David Portocarrero Caicedo',
    headline: 'Senior Software Engineer · Platform Security & AI Engineering | M.S. in Software Engineering | Executive MBA',
    location: 'Santiago de Cali, Colombia',
    availability: 'Open to remote work, travel, or relocation',
    summary:
      'Software and Multimedia Engineer with an Executive MBA and 10 years of experience building web platforms, operating high-availability hybrid cloud infrastructure (AWS & GCP), enforcing traffic-layer security, and integrating hardened AI-augmented engineering workflows.',
    education: [
      {
        period: 'Dec 2025',
        degree: 'Executive Master of Business Administration (EMBA)',
        institution: 'Westfield Business School',
        location: 'Miami, FL (remote)',
      },
      {
        period: 'Nov 2019',
        degree: 'M.S. in Software Engineering',
        institution: 'Pontificia Universidad Javeriana Cali',
        location: 'Santiago de Cali, Colombia',
      },
      {
        period: 'Apr 2018',
        degree: 'Specialist in Software Engineering',
        institution: 'Pontificia Universidad Javeriana Cali',
        location: 'Santiago de Cali, Colombia',
      },
      {
        period: 'Jul 2016',
        degree: 'B.S. in Multimedia Engineering',
        institution: 'Universidad Autónoma de Occidente',
        location: 'Santiago de Cali, Colombia',
      },
    ],
    certifications: [
      {
        title: 'SCRUM Certified Practitioner (CM-SPC)',
        issuer: 'Certmind',
        period: 'Jul 2023 – Jul 2028',
      },
      {
        title: 'Human-Centered Design 201: Prototyping',
        issuer: 'Acumen Academy / IDEO.org (NovoEd)',
        period: 'Jul 2018',
      },
    ],
    skills: [
      { group: 'Languages & Web', items: ['TypeScript', 'JavaScript (React, Next.js, Node.js)', 'Java', 'Golang', 'PHP', 'C#', 'SQL'] },
      { group: 'Platform & Cloud', items: ['AWS', 'GCP / GCE', 'Kubernetes', 'Docker', 'Istio + Envoy', 'Nginx', 'GitHub Actions', 'Linux / UNIX'] },
      { group: 'Databases', items: ['MySQL', 'Oracle', 'MongoDB', 'SQL Server'] },
      { group: 'Applied AI & Security', items: ['OAuth 2.0', 'Anthropic Claude', 'OpenAI Codex', 'Graph RAG', 'Agentic Loop Development', 'Hardening', 'PyTorch'] },
    ],
    languages: [
      { name: 'Spanish', level: 'Native' },
      { name: 'English', level: 'B2' },
    ],
    publication: {
      title: 'Plataforma para la gestión de información colectiva de ciudad “Urban Eyes”',
      venue: 'Encuentro Internacional de Educación en Ingeniería (ACOFI)',
      year: '2015',
      url: 'https://acofipapers.org/index.php/eiei/article/view/1170/1174',
    },
  },
};
