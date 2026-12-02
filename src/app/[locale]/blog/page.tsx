import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { Locale } from '@/data/site';
import { getAllPostMeta } from '@/lib/blog';
import { Navbar } from '@/components/Navbar';
import { BlogPreviewSection } from '@/components/BlogPreviewSection';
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
    title: 'Blog',
    description:
      locale === 'en'
        ? 'Technical essays on Software Engineering, ADLC, and AI Security.'
        : 'Artículos técnicos sobre Ingeniería de Software, ADLC y seguridad en IA.',
  };
}

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== 'es' && locale !== 'en') notFound();
  const typedLocale = locale as Locale;
  const posts = getAllPostMeta(typedLocale);

  return (
    <div className="min-h-screen bg-cream text-carbon">
      <Navbar locale={typedLocale} activePath="blog" />
      <main>
        <BlogPreviewSection locale={typedLocale} posts={posts} showViewAll={false} />
        <ContactSection locale={typedLocale} />
      </main>
      <Footer locale={typedLocale} />
    </div>
  );
}
