'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  FileText,
  FolderGit2,
  Globe,
  Newspaper,
} from 'lucide-react';
import { UI_COPY, type Locale } from '@/data/site';
import type { EvidenceKind, TimelineItem } from '@/data/timeline';

interface ScrollytellingTimelineProps {
  locale: Locale;
  items: TimelineItem[];
}

function EvidenceIcon({ kind }: { kind: EvidenceKind }) {
  switch (kind) {
    case 'PAPER':
      return <FileText className="h-3.5 w-3.5" />;
    case 'REPO':
      return <FolderGit2 className="h-3.5 w-3.5" />;
    case 'PRENSA':
      return <Newspaper className="h-3.5 w-3.5" />;
    default:
      return <Globe className="h-3.5 w-3.5" />;
  }
}

export function ScrollytellingTimeline({ locale, items }: ScrollytellingTimelineProps) {
  const copy = UI_COPY[locale].timeline;
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-index'));
            if (!Number.isNaN(idx)) setActiveIndex(idx);
          }
        }
      },
      {
        rootMargin: '-32% 0px -48% 0px',
        threshold: 0.05,
      }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items.length]);

  const active = items[activeIndex] ?? items[0];

  return (
    <section id="trayectoria" className="border-b border-stone bg-sand/45">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:py-24 lg:pr-28">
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

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Sticky left panel: follows the chapter in view */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="border border-stone bg-cream p-6">
              <div className="flex items-center justify-between border-b border-stone pb-4">
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-graphite">
                  {copy.stageLabel} {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(items.length).padStart(2, '0')}
                </span>
              </div>

              <div className="mt-5">
                <p className="font-mono text-sm font-medium tabular-nums text-pulse">
                  {active.yearRange}
                </p>
                <h3 className="mt-1.5 text-[24px] leading-[1.2] font-medium tracking-[-0.02em] text-carbon">
                  {active.company}
                </h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-graphite">
                  {active.sector}
                </p>
              </div>

              {/* Contextual visual stage */}
              <div className="mt-6 border border-stone bg-sand/50 p-4">
                {active.visualImage ? (
                  <div>
                    <div className="aspect-[16/10] w-full overflow-hidden border border-stone bg-cream">
                      <img
                        src={active.visualImage}
                        alt={active.visualCaption}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <p className="mt-2.5 font-mono text-[11px] leading-[1.4] text-graphite">
                      {active.visualCaption}
                    </p>
                  </div>
                ) : active.visualNodes ? (
                  <div className="space-y-2.5">
                    {active.visualNodes.map((node, nIdx) => (
                      <div
                        key={node.label}
                        className="border border-stone bg-cream px-3.5 py-2.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-medium text-carbon">
                            {node.label}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-graphite">
                            0{nIdx + 1}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-graphite">{node.detail}</p>
                      </div>
                    ))}
                    <p className="pt-1 font-mono text-[11px] leading-[1.4] text-graphite">
                      {active.visualCaption}
                    </p>
                  </div>
                ) : (
                  <div className="border border-stone bg-cream p-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-graphite">
                      ACOFI 2015 · SMART CITIES
                    </p>
                    <p className="mt-2 text-sm font-medium text-carbon">
                      Plataforma para la gestión de información colectiva de ciudad “Urban Eyes”
                    </p>
                    <p className="mt-1.5 font-mono text-[11px] text-graphite">
                      {active.visualCaption}
                    </p>
                  </div>
                )}
              </div>

              {/* Quick step selector */}
              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-stone pt-4">
                {items.map((item, idx) => (
                  <a
                    key={item.id}
                    href={`#hito-${item.id}`}
                    className={`rounded-[4px] px-2.5 py-1 font-mono text-[11px] transition-colors ${
                      idx === activeIndex
                        ? 'bg-carbon text-cream'
                        : 'border border-stone bg-cream text-graphite hover:text-carbon'
                    }`}
                  >
                    {item.shortName}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right scrollable chapters */}
          <div className="space-y-8 lg:col-span-7">
            {items.map((item, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <article
                  key={item.id}
                  id={`hito-${item.id}`}
                  data-index={idx}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  className={`scroll-mt-24 border bg-cream p-6 transition-colors sm:p-8 ${
                    isCurrent ? 'border-carbon' : 'border-stone'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone pb-4">
                    <span className="font-mono text-xs font-medium tabular-nums text-carbon">
                      {item.yearRange}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-graphite">
                      {item.location}
                    </span>
                  </div>

                  <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-graphite">
                    {copy.sectorLabel} · {item.sector}
                  </p>
                  <h3 className="mt-1.5 text-[22px] leading-[1.25] font-medium tracking-[-0.02em] text-carbon sm:text-[26px]">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-graphite">{item.company}</p>

                  <p className="mt-4 text-base leading-[1.6] text-carbon/90">{item.summary}</p>

                  <div className="mt-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-graphite">
                      {copy.achievementsLabel}
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {item.achievements.map((ach) => (
                        <li key={ach} className="flex items-start gap-2.5 text-[15px] leading-[1.55] text-carbon">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-carbon"
                            aria-hidden="true"
                          />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-stone pt-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-graphite">
                      {copy.stackLabel}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-[4px] border border-stone bg-sand/60 px-2.5 py-1 font-mono text-xs text-carbon"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {item.links.some((link) => link.url) && (
                  <div className="mt-6 border-t border-stone pt-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-graphite">
                      {copy.evidenceLabel}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {/* Links without a URL are TODOs for the author, not content. */}
                      {item.links
                        .filter((link) => link.url)
                        .map((link) => (
                          <a
                            key={link.label}
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-[38px] items-center gap-2 rounded-[4px] border border-carbon bg-cream px-3 py-1.5 text-xs font-medium text-carbon transition-colors hover:bg-carbon hover:text-cream"
                          >
                            <EvidenceIcon kind={link.kind} />
                            <span>{link.label}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ))}
                    </div>
                  </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
