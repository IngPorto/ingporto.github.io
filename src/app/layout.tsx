import type { Metadata } from 'next';
import '@fontsource/ibm-plex-sans/300.css';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/500.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://ingporto.github.io'),
  title: {
    default: 'David Portocarrero (@ingporto) · Senior Software, Platform Security & AI Engineer',
    template: '%s · @ingporto',
  },
  description:
    'Portafolio profesional, trayectoria (2015–2026) y blog técnico de David Portocarrero Caicedo: Platform Security, OAuth 2.0, AWS/GCP, Kubernetes e ingeniería asistida por IA.',
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: 'David Portocarrero (@ingporto)',
    description:
      'Senior Software / Platform Security & AI Engineer. Magíster en Ingeniería de Software y MBA Ejecutivo.',
    url: 'https://ingporto.github.io',
    siteName: 'David Portocarrero · @ingporto',
    locale: 'es_CO',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-cream text-carbon antialiased">{children}</body>
    </html>
  );
}
