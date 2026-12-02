import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { UI_COPY, type Locale } from '@/data/site';
import type { PortfolioProject } from '@/data/portfolio';

interface PortfolioSectionProps {
  locale: Locale;
  projects: PortfolioProject[];
  showViewAll?: boolean;
}

export function PortfolioSection({
  locale,
  projects,
  showViewAll = true,
}: PortfolioSectionProps) {
  const copy = UI_COPY[locale].portfolio;

  return (
    <section id="portafolio" className="border-b border-stone bg-cream">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:py-24 lg:pr-28">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-graphite">
              {copy.eyebrow}
            </p>
            <h2 className="mt-3 text-[24px] leading-[1.2] font-medium tracking-[-0.02em] text-carbon sm:text-[40px] sm:leading-[1.15]">
              {copy.title}
            </h2>
            <p className="mt-3 text-base leading-[1.6] text-graphite sm:text-[18px]">
              {copy.subtitle}
            </p>
          </div>

          {showViewAll && (
            <Link
              href={`/${locale}/portafolio`}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-[4px] border border-carbon px-4 text-sm font-medium text-carbon transition-colors hover:bg-sand"
            >
              <span>{copy.viewAll}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col justify-between border border-stone bg-cream p-6 transition-colors hover:border-carbon"
            >
              <div>
                <div className="flex items-center justify-between border-b border-stone pb-3 font-mono text-xs text-graphite">
                  <span>{project.sector}</span>
                  <span className="tabular-nums">{project.year}</span>
                </div>

                <h3 className="mt-4 text-[20px] leading-[1.25] font-medium tracking-[-0.015em] text-carbon sm:text-[24px]">
                  {project.title}
                </h3>

                {project.image && (
                  <div className="mt-4 aspect-[16/9] w-full overflow-hidden border border-stone bg-sand">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                )}

                <div className="mt-4 space-y-3 text-sm leading-[1.6] text-carbon/90">
                  <p>
                    <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.08em] text-graphite">
                      {copy.problemLabel}:
                    </span>
                    {project.context}
                  </p>
                  <p>
                    <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.08em] text-graphite">
                      {copy.solutionLabel}:
                    </span>
                    {project.architecture}
                  </p>
                  <p>
                    <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.08em] text-graphite">
                      {copy.outcomeLabel}:
                    </span>
                    {project.outcome}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-stone pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[4px] border border-stone bg-sand/60 px-2 py-0.5 font-mono text-[11px] text-carbon"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.links.some((link) => link.url) && (
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                    {project.links
                      .filter((link) => link.url)
                      .map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-carbon underline decoration-stone underline-offset-4 hover:decoration-pulse"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
