import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { Locale } from '@/data/site';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { Navbar } from '@/components/Navbar';
import { PortfolioSection } from '@/components/PortfolioSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';

export function generateStaticParams() {
  return [{ locale: 'es' }, { locale: 'en' }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === 'en' ? 'Portfolio' : 'Portafolio',
  };
}

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== 'es' && locale !== 'en') notFound();
  const typedLocale = locale as Locale;

  return (
    <div className="min-h-screen bg-cream text-carbon">
      <Navbar locale={typedLocale} activePath="portfolio" />
      <main>
        <PortfolioSection
          locale={typedLocale}
          projects={PORTFOLIO_DATA[typedLocale]}
          showViewAll={false}
        />
        <ContactSection locale={typedLocale} />
      </main>
      <Footer locale={typedLocale} />
    </div>
  );
}
