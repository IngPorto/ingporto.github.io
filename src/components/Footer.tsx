import { SITE_META, UI_COPY, type Locale } from '@/data/site';

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const copy = UI_COPY[locale].footer;
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-carbon-border bg-carbon text-stone">
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:pr-28">
        <div className="font-mono text-xs">
          <span className="text-cream">{SITE_META.handle}</span> · {SITE_META.author} · {year}
        </div>
        <p className="flex gap-4 text-xs text-stone/70">
          <span>{copy.note}</span>
          <a
            href={`${SITE_META.github}/ingporto.github.io`}
            target="_blank"
            rel="noreferrer"
            className="underline decoration-carbon-border underline-offset-4 hover:text-stone"
          >
            {copy.source}
          </a>
        </p>
      </div>
    </footer>
  );
}
