import { notFound } from 'next/navigation';
import type { Locale } from '@/data/site';
import { HomeView } from '@/components/HomeView';

export function generateStaticParams() {
  return [{ locale: 'es' }, { locale: 'en' }];
}

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== 'es' && locale !== 'en') notFound();

  return <HomeView locale={locale as Locale} />;
}
