'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { UI_COPY, type Locale } from '@/data/site';

interface NavbarProps {
  locale: Locale;
  activePath?: 'home' | 'portfolio' | 'blog' | 'cv';
}

export function Navbar({ locale, activePath = 'home' }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const copy = UI_COPY[locale];
  const prefix = `/${locale}`;
  const altLocale: Locale = locale === 'es' ? 'en' : 'es';

  // Root layout hardcodes lang="es"; correct it on /en pages.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const links = [
    { href: `${prefix}/#trayectoria`, label: copy.nav.trajectory, key: 'trajectory' },
    { href: `${prefix}/#ingenieria`, label: copy.nav.engineering, key: 'engineering' },
    { href: `${prefix}/portafolio`, label: copy.nav.portfolio, key: 'portfolio' },
    { href: `${prefix}/blog`, label: copy.nav.blog, key: 'blog' },
    { href: `${prefix}/cv`, label: copy.nav.cv, key: 'cv' },
  ];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-stone bg-cream/95 backdrop-blur-[2px]">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-6">
        <Link
          href={prefix}
          className="flex items-center gap-2.5 font-mono text-sm font-medium tracking-tight text-carbon"
        >
          <span className="h-2 w-2 rounded-full bg-pulse" aria-hidden="true" />
          <span>@ingporto</span>
          <span className="hidden text-xs font-normal text-graphite sm:inline">
            / David Portocarrero
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Navegación principal">
          {links.map((item) => {
            const isActive = item.key === activePath;
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`text-sm transition-colors ${
                  isActive
                    ? 'font-medium text-carbon underline decoration-pulse underline-offset-8'
                    : 'text-graphite hover:text-carbon'
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="h-4 w-px bg-stone" aria-hidden="true" />

          <Link
            href={`/${altLocale}${activePath === 'home' ? '' : activePath === 'portfolio' ? '/portafolio' : `/${activePath}`}`}
            className="rounded-[4px] border border-stone px-2.5 py-1.5 font-mono text-xs uppercase tracking-[0.08em] text-carbon transition-colors hover:bg-sand"
            aria-label={locale === 'es' ? 'Switch to English' : 'Cambiar a Español'}
          >
            {altLocale.toUpperCase()}
          </Link>

          <Link
            href={`${prefix}/#contacto`}
            className="inline-flex min-h-[40px] items-center rounded-[4px] bg-carbon px-4 text-sm font-medium text-cream transition-colors hover:bg-carbon-elevated"
          >
            {copy.nav.contact}
          </Link>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <Link
            href={`/${altLocale}${activePath === 'home' ? '' : activePath === 'portfolio' ? '/portafolio' : `/${activePath}`}`}
            className="rounded-[4px] border border-stone px-2.5 py-1.5 font-mono text-xs uppercase tracking-[0.08em] text-carbon"
          >
            {altLocale.toUpperCase()}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-stone text-carbon"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-stone bg-cream px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {links.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-[4px] px-3 py-2.5 text-base font-medium text-carbon hover:bg-sand"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={`${prefix}/#contacto`}
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex min-h-[48px] items-center justify-center rounded-[4px] bg-carbon px-4 text-sm font-medium text-cream"
            >
              {copy.nav.contact}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
