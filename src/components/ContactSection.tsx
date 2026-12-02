import Link from 'next/link';
import { Download, FileText, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { SITE_META, UI_COPY, type Locale } from '@/data/site';
import { ContactForm } from './ContactForm';

interface ContactSectionProps {
  locale: Locale;
}

export function ContactSection({ locale }: ContactSectionProps) {
  const copy = UI_COPY[locale].contact;

  return (
    <section id="contacto" className="bg-carbon text-cream">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:py-24 lg:pr-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left column: CV downloads & direct channels */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-stone">
              {copy.eyebrow}
            </p>
            <h2 className="mt-3 text-[24px] leading-[1.2] font-medium tracking-[-0.02em] text-cream sm:text-[36px] sm:leading-[1.15]">
              {copy.title}
            </h2>
            <p className="mt-4 text-base leading-[1.6] text-stone/80">{copy.subtitle}</p>

            {/* CV block */}
            <div className="mt-8 border border-carbon-border bg-carbon-elevated p-6">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-stone">
                {copy.cvBlockTitle}
              </p>
              <p className="mt-2 text-sm leading-[1.6] text-stone/80">{copy.cvBlockDesc}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={SITE_META.cvPdf.es}
                  download
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] bg-cream px-4 text-xs font-medium text-carbon transition-colors hover:bg-sand"
                >
                  <Download className="h-4 w-4" />
                  <span>CV Español (PDF)</span>
                </a>
                <a
                  href={SITE_META.cvPdf.en}
                  download
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-stone/50 px-4 text-xs font-medium text-cream transition-colors hover:bg-carbon"
                >
                  <Download className="h-4 w-4" />
                  <span>Resume English (PDF)</span>
                </a>
                <Link
                  href={`/${locale}/cv`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-carbon-border px-4 text-xs font-medium text-stone transition-colors hover:border-stone hover:text-cream"
                >
                  <FileText className="h-4 w-4" />
                  <span>{locale === 'es' ? 'Vista web' : 'Web view'}</span>
                </Link>
              </div>
            </div>

            {/* Direct channels */}
            <div className="mt-8 border-t border-carbon-border pt-6">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-graphite">
                {copy.directChannels}
              </p>
              <ul className="mt-3 space-y-2.5 font-mono text-xs text-stone">
                <li>
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="inline-flex items-center gap-2 hover:text-cream"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{SITE_META.email}</span>
                  </a>
                </li>
                <li>
                  <span className="inline-flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <span>{SITE_META.phone}</span>
                  </span>
                </li>
                <li className="flex flex-wrap gap-4 pt-2">
                  <a
                    href={SITE_META.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-cream"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={SITE_META.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-cream"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={SITE_META.x}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-cream"
                  >
                    X / @ingporto
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Right column: Formspree form */}
          <div className="lg:col-span-7">
            <div className="border border-carbon-border bg-carbon-elevated p-6 sm:p-8">
              <ContactForm locale={locale} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
