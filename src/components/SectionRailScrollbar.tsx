'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

export interface RailSection {
  id: string;
  code: string;
  label: string;
}

interface SectionMetrics {
  id: string;
  code: string;
  label: string;
  top: number;
  height: number;
  fraction: number;
  dark: boolean;
}

interface SectionRailScrollbarProps {
  sections: RailSection[];
  darkSectionIds?: string[];
}

// Module-level constant: a default array literal in the signature would be a new
// reference on every render and retrigger the measuring effect forever.
const DEFAULT_DARK_SECTIONS: string[] = ['ingenieria', 'contacto'];

function sameMetrics(a: SectionMetrics[], b: SectionMetrics[]): boolean {
  if (a.length !== b.length) return false;
  return a.every(
    (item, i) =>
      item.id === b[i].id &&
      Math.abs(item.top - b[i].top) < 1 &&
      Math.abs(item.height - b[i].height) < 1
  );
}

export function SectionRailScrollbar({
  sections,
  darkSectionIds = DEFAULT_DARK_SECTIONS,
}: SectionRailScrollbarProps) {
  const [metrics, setMetrics] = useState<SectionMetrics[]>([]);
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? '');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isOverDark, setIsOverDark] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const measure = useCallback(() => {
    const docHeight = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1
    );

    const measured = sections
      .map((sec) => {
        const el = document.getElementById(sec.id);
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        const top = rect.top + window.scrollY;
        const height = Math.max(rect.height, 200);
        return {
          ...sec,
          top,
          height,
          fraction: height,
          dark: darkSectionIds.includes(sec.id),
        };
      })
      .filter((item): item is SectionMetrics => item !== null);

    const totalH = measured.reduce((acc, item) => acc + item.height, 0) || docHeight;
    const next = measured.map((item) => ({
      ...item,
      fraction: Math.max(0.08, item.height / totalH),
    }));
    setMetrics((prev) => (sameMetrics(prev, next) ? prev : next));
  }, [sections, darkSectionIds]);

  useEffect(() => {
    document.documentElement.classList.add('rail-scrollbar-enabled');
    measure();

    const resizeObserver = new ResizeObserver(() => measure());
    resizeObserver.observe(document.body);
    window.addEventListener('resize', measure);

    const onScroll = () => {
      const y = window.scrollY;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      setScrollProgress(Math.min(1, Math.max(0, y / maxScroll)));

      const focusPoint = y + window.innerHeight * 0.38;
      let current = sections[0]?.id ?? '';
      let darkFlag = false;

      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (focusPoint >= top && focusPoint < bottom) {
          current = sec.id;
          darkFlag = darkSectionIds.includes(sec.id);
          break;
        }
        if (focusPoint >= top) {
          current = sec.id;
          darkFlag = darkSectionIds.includes(sec.id);
        }
      }

      setActiveId(current);
      setIsOverDark(darkFlag);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      document.documentElement.classList.remove('rail-scrollbar-enabled');
      resizeObserver.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', onScroll);
    };
  }, [sections, darkSectionIds, measure]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrubToClientY = (clientY: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    const maxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      0
    );
    window.scrollTo({ top: ratio * maxScroll, behavior: 'auto' });
  };

  const activeMetric = metrics.find((m) => m.id === activeId) ?? metrics[0];

  return (
    <>
      {/* Mobile / Tablet compact sticky chapter bar */}
      <div className="no-print sticky top-16 z-30 border-b border-stone bg-cream/95 px-4 py-2 backdrop-blur-[2px] lg:hidden">
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.08em] text-carbon">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-pulse" aria-hidden="true" />
            {activeMetric ? `${activeMetric.code} · ${activeMetric.label}` : '01 · Perfil'}
          </span>
          <span className="tabular-nums text-graphite">
            {Math.round(scrollProgress * 100)}%
          </span>
        </div>
        <div className="mt-1.5 h-[2px] w-full bg-stone">
          <div
            className="h-full bg-carbon transition-[width] duration-75"
            style={{ width: `${scrollProgress * 100}%` }}
          />
        </div>
      </div>

      {/* Desktop SpaceXSI-style section-indexed vertical rail */}
      <aside
        aria-label="Índice de secciones de la página"
        className="no-print fixed right-4 top-20 bottom-6 z-30 hidden select-none items-stretch gap-3 lg:flex"
      >
        <div className="flex h-full flex-col justify-between py-1 text-right">
          {metrics.map((sec) => {
            const isActive = sec.id === activeId;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                style={{ flexGrow: sec.fraction }}
                className="group flex items-start justify-end pt-0.5 text-right focus:outline-none"
              >
                <span
                  className={`rounded-[3px] px-1.5 py-0.5 font-mono text-[11px] tracking-[0.04em] transition-colors ${
                    isOverDark
                      ? isActive
                        ? 'bg-carbon-elevated/90 font-medium text-cream'
                        : 'text-graphite hover:text-cream'
                      : isActive
                        ? 'bg-cream/90 font-medium text-carbon'
                        : 'text-graphite/75 hover:text-carbon'
                  }`}
                >
                  {sec.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Segmented vertical track */}
        <div
          ref={trackRef}
          onPointerDown={(e) => {
            draggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            scrubToClientY(e.clientY);
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current) return;
            scrubToClientY(e.clientY);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          className="relative flex h-full w-3 cursor-pointer flex-col gap-1.5 py-1"
          title="Desliza o haz clic para navegar"
        >
          {metrics.map((sec) => {
            const isActive = sec.id === activeId;
            return (
              <div
                key={sec.id}
                style={{ flexGrow: sec.fraction }}
                className="flex justify-center"
              >
                <div
                  className={`h-full w-[3px] rounded-full transition-colors duration-200 ${
                    isOverDark
                      ? isActive
                        ? 'bg-cream'
                        : 'bg-carbon-border'
                      : isActive
                        ? 'bg-carbon'
                        : 'bg-stone'
                  }`}
                />
              </div>
            );
          })}

          {/* Continuous Pulse position dot */}
          <div
            className="pointer-events-none absolute left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pulse"
            style={{ top: `${Math.min(98, Math.max(2, scrollProgress * 100))}%` }}
            aria-hidden="true"
          />
        </div>
      </aside>
    </>
  );
}
