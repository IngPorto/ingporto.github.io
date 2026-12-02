import Link from 'next/link';
import { ArrowDownRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { SITE_META, UI_COPY, type Locale } from '@/data/site';

interface HeroSectionProps {
  locale: Locale;
}

export function HeroSection({ locale }: HeroSectionProps) {
  const copy = UI_COPY[locale].hero;

  return (
    <section id="perfil" className="border-b border-stone bg-cream">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:py-20 lg:pr-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left editorial block */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-graphite">
              {copy.eyebrow}
            </p>

            <h1 className="mt-5 text-[32px] leading-[1.12] font-medium tracking-[-0.035em] text-carbon sm:text-[48px] lg:text-[56px] lg:leading-[1.08]">
              {copy.headline}
            </h1>

            <p className="mt-5 font-mono text-sm text-graphite">{copy.roleLine}</p>

            <p className="mt-4 max-w-2xl text-base leading-[1.6] text-carbon/90 sm:text-[18px] sm:leading-[1.56]">
              {copy.summary}
            </p>

            <p className="mt-4 max-w-2xl border-l-2 border-carbon pl-4 text-base leading-[1.6] text-carbon/90">
              {copy.aiLine}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={SITE_META.cvPdf[locale]}
                download
                className="inline-flex min-h-[48px] items-center gap-2 rounded-[4px] bg-carbon px-5 text-sm font-medium text-cream transition-colors hover:bg-carbon-elevated"
              >
                <Download className="h-4 w-4" />
                <span>{copy.ctaCv}</span>
              </a>

              <Link
                href={`/${locale}/#contacto`}
                className="inline-flex min-h-[48px] items-center gap-1.5 rounded-[4px] border border-carbon px-5 text-sm font-medium text-carbon transition-colors hover:bg-sand"
              >
                <span>{copy.ctaContact}</span>
                <ArrowDownRight className="h-4 w-4" />
              </Link>
            </div>

            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-graphite">
              <Link
                href={`/${locale}/cv`}
                className="underline decoration-stone underline-offset-4 hover:text-carbon hover:decoration-carbon"
              >
                {copy.ctaViewCv}
              </Link>
              <a
                href={SITE_META.cvPdf[locale === 'es' ? 'en' : 'es']}
                download
                className="underline decoration-stone underline-offset-4 hover:text-carbon hover:decoration-carbon"
              >
                {copy.ctaCvAlt} (PDF)
              </a>
            </p>

            {/* Social links */}
            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-stone pt-6 font-mono text-xs uppercase tracking-[0.08em] text-graphite">
              <a
                href={SITE_META.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-carbon"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={SITE_META.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-carbon"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={SITE_META.x}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-carbon"
              >
                <span>X / @ingporto</span>
              </a>
              <a
                href={`mailto:${SITE_META.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-carbon"
              >
                <Mail className="h-4 w-4" />
                <span>{SITE_META.email}</span>
              </a>
            </div>
          </div>

          {/* Right portrait frame */}
          <div className="lg:col-span-5">
            <figure className="border border-stone bg-sand p-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-stone bg-cream">
                <img
                  src="/images/david-portrait.png"
                  alt={copy.portraitAlt}
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.08em] text-graphite">
                <span>DAVID PORTOCARRERO CAICEDO</span>
                <span>CALI · CO</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 border border-stone bg-cream sm:grid-cols-3">
          {copy.metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`p-5 ${idx > 0 ? 'border-t border-stone sm:border-l sm:border-t-0' : ''}`}
            >
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-graphite">
                {metric.label}
              </p>
              <p className="mt-2 text-2xl font-medium tracking-[-0.02em] text-carbon sm:text-[26px]">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm leading-[1.45] text-graphite">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
