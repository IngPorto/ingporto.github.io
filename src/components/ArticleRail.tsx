'use client';

/**
 * Companion of the in-article index (src/lib/rehype-article-hub.ts):
 *   - xl and up: a sticky "on this page" rail with the section being read and
 *     the reading progress;
 *   - below xl: a floating "Index" button that appears once the in-article
 *     index has scrolled out of view, and jumps back to it.
 * Renders nothing when the article has no index.
 */
import { useEffect, useState } from 'react';
import { List } from 'lucide-react';
import type { ArticleTocItem } from '@/lib/rehype-article-hub';

type Props = {
  toc: ArticleTocItem[];
  labels: { onThisPage: string; backToIndex: string; progress: string };
};

export function ArticleRail({ toc, labels }: Props) {
  const [active, setActive] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    if (toc.length === 0) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      // The section being read: the last heading above 30 % of the viewport.
      const line = window.innerHeight * 0.3;
      let current: string | null = null;
      for (const item of toc) {
        const h = document.getElementById(item.id);
        if (h && h.getBoundingClientRect().top <= line) current = item.id;
      }
      setActive(current);

      const article = document.querySelector('article.zll-prose');
      if (article) {
        const r = article.getBoundingClientRect();
        const total = r.height - window.innerHeight;
        setProgress(total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1);
      }
      const index = document.getElementById('indice');
      setShowButton(!!index && index.getBoundingClientRect().bottom < 0 && (!article || article.getBoundingClientRect().bottom > window.innerHeight * 0.5));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [toc]);

  if (toc.length === 0) return null;
  const pct = Math.round(progress * 100);

  return (
    <>
      <nav aria-label={labels.onThisPage} className="no-print article-rail hidden xl:block">
        <div className="sticky top-24">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-graphite">{labels.onThisPage}</p>
          <div
            className="mt-3 h-[2px] w-full bg-stone"
            role="progressbar"
            aria-label={labels.progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
          >
            <div className="h-full bg-pulse transition-[width] duration-150" style={{ width: `${pct}%` }} />
          </div>
          <ol className="mt-4 space-y-1">
            {toc.map((item) => {
              const isActive = item.id === active;
              return (
                <li key={item.id}>
                  <a
                    href={`#${encodeURIComponent(item.id)}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex gap-2 border-l-2 py-1.5 pl-3 text-[13px] leading-[1.35] transition-colors ${
                      isActive ? 'border-pulse text-carbon' : 'border-transparent text-graphite hover:border-stone hover:text-carbon'
                    }`}
                  >
                    <span className="font-mono text-[11px] tabular-nums text-graphite">{String(item.n).padStart(2, '0')}</span>
                    <span>{item.title}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </div>
      </nav>

      <a
        href="#indice"
        className={`no-print fixed right-4 bottom-4 z-30 inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-carbon bg-cream px-3.5 font-mono text-xs uppercase tracking-[0.08em] text-carbon shadow-sm transition-opacity xl:hidden ${
          showButton ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!showButton}
        tabIndex={showButton ? 0 : -1}
      >
        <List className="h-4 w-4" aria-hidden="true" />
        {labels.backToIndex}
        <span className="tabular-nums text-graphite">{pct}%</span>
      </a>
    </>
  );
}
