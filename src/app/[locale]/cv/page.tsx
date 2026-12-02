import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowUpRight, Download } from 'lucide-react';
import { SITE_META, type Locale } from '@/data/site';
import { RESUME_DATA } from '@/data/resume';
import { TIMELINE_DATA } from '@/data/timeline';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PrintButton } from '@/components/PrintButton';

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
    title: locale === 'en' ? 'Resume (CV)' : 'Hoja de Vida (CV)',
  };
}

export default async function ResumePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== 'es' && locale !== 'en') notFound();
  const typedLocale = locale as Locale;
  const cv = RESUME_DATA[typedLocale];
  const experience = TIMELINE_DATA[typedLocale];
  const isEs = typedLocale === 'es';

  return (
    <div className="min-h-screen bg-cream text-carbon">
      <Navbar locale={typedLocale} activePath="cv" />

      <main className="mx-auto max-w-[1000px] px-4 py-12 sm:px-6 lg:py-16">
        {/* Action strip */}
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4 border border-stone bg-sand/50 p-4">
          <div className="font-mono text-xs uppercase tracking-[0.08em] text-graphite">
            {isEs ? 'Actualizada en 2026' : 'Updated 2026'}
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={SITE_META.cvPdf.es}
              download
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] bg-carbon px-4 text-xs font-medium text-cream transition-colors hover:bg-carbon-elevated"
            >
              <Download className="h-4 w-4" />
              <span>PDF Español</span>
            </a>
            <a
              href={SITE_META.cvPdf.en}
              download
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-carbon bg-cream px-4 text-xs font-medium text-carbon transition-colors hover:bg-sand"
            >
              <Download className="h-4 w-4" />
              <span>PDF English</span>
            </a>
            <PrintButton label={isEs ? 'Imprimir' : 'Print'} />
          </div>
        </div>

        {/* Printable CV Sheet */}
        <div className="border border-stone bg-cream p-6 sm:p-10">
          <header className="border-b border-stone pb-6">
            <h1 className="text-[30px] leading-[1.15] font-medium tracking-[-0.03em] text-carbon sm:text-[38px]">
              {cv.name}
            </h1>
            <p className="mt-2 font-mono text-sm text-graphite">{cv.headline}</p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1.5 font-mono text-xs text-graphite">
              <span>{cv.location}</span>
              <span>{SITE_META.phone}</span>
              <a href={`mailto:${SITE_META.email}`} className="underline">
                {SITE_META.email}
              </a>
              <a href={SITE_META.linkedin} target="_blank" rel="noreferrer" className="underline">
                linkedin.com/in/davidportocarrero
              </a>
              <a href={SITE_META.github} target="_blank" rel="noreferrer" className="underline">
                github.com/IngPorto
              </a>
            </div>
            <p className="mt-4 text-sm leading-[1.65] text-carbon/90 sm:text-base">{cv.summary}</p>
          </header>

          {/* Experience */}
          <section className="mt-8">
            <h2 className="border-b border-stone pb-2 font-mono text-xs uppercase tracking-[0.08em] text-graphite">
              {isEs ? 'EXPERIENCIA PROFESIONAL' : 'PROFESSIONAL EXPERIENCE'}
            </h2>
            <div className="mt-5 space-y-6">
              {experience.map((item) => (
                <div key={item.id} className="border-b border-stone/60 pb-5 last:border-b-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-medium text-carbon">
                      {item.role} — <span className="text-graphite">{item.company}</span>
                    </h3>
                    <span className="font-mono text-xs tabular-nums text-graphite">
                      {item.yearRange}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-graphite">
                    {item.location}
                  </p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-[1.55] text-carbon/90">
                    {item.achievements.map((ach) => (
                      <li key={ach}>{ach}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education & Certifications */}
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            <section>
              <h2 className="border-b border-stone pb-2 font-mono text-xs uppercase tracking-[0.08em] text-graphite">
                {isEs ? 'EDUCACIÓN' : 'EDUCATION'}
              </h2>
              <div className="mt-4 space-y-4">
                {cv.education.map((edu) => (
                  <div key={edu.degree}>
                    <p className="font-mono text-xs tabular-nums text-graphite">{edu.period}</p>
                    <p className="text-sm font-medium text-carbon">{edu.degree}</p>
                    <p className="text-xs text-graphite">
                      {edu.institution} · {edu.location}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="border-b border-stone pb-2 font-mono text-xs uppercase tracking-[0.08em] text-graphite">
                {isEs ? 'CERTIFICACIONES E IDIOMAS' : 'CERTIFICATIONS & LANGUAGES'}
              </h2>
              <div className="mt-4 space-y-4">
                {cv.certifications.map((cert) => (
                  <div key={cert.title}>
                    <p className="font-mono text-xs tabular-nums text-graphite">{cert.period}</p>
                    <p className="text-sm font-medium text-carbon">{cert.title}</p>
                    <p className="text-xs text-graphite">{cert.issuer}</p>
                  </div>
                ))}
                <div className="border-t border-stone pt-3">
                  {cv.languages.map((lang) => (
                    <p key={lang.name} className="text-sm text-carbon">
                      <span className="font-medium">{lang.name}:</span> {lang.level}
                    </p>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* Technical Skills & Publication */}
          <section className="mt-8 border-t border-stone pt-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.08em] text-graphite">
              {isEs ? 'COMPETENCIAS TÉCNICAS' : 'TECHNICAL SKILLS'}
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {cv.skills.map((group) => (
                <div key={group.group} className="border border-stone bg-sand/40 p-3.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-graphite">
                    {group.group}
                  </p>
                  <p className="mt-1.5 text-sm text-carbon">{group.items.join(' · ')}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-8 border-t border-stone pt-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.08em] text-graphite">
              {isEs ? 'PUBLICACIONES' : 'PUBLICATIONS'}
            </h2>
            <p className="mt-2 text-sm font-medium text-carbon">{cv.publication.title}</p>
            <p className="text-xs text-graphite">
              {cv.publication.venue} ({cv.publication.year})
            </p>
            <a
              href={cv.publication.url}
              target="_blank"
              rel="noreferrer"
              className="mt-1.5 inline-flex items-center gap-1 font-mono text-xs underline"
            >
              <span>{cv.publication.url}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </section>
        </div>
      </main>

      <Footer locale={typedLocale} />
    </div>
  );
}
