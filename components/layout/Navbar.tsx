'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { Link as IntlLink, usePathname } from '@/i18n/navigation';
import { Button } from '@/components/ui/Button';

const navLinks = [
  { key: 'about', href: '/nosotros' },
  { key: 'services', href: '/servicios' },
  { key: 'doctors', href: '/doctores' },
  { key: 'contact', href: '/contacto' },
];

export function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const altLocale = locale === 'es' ? 'en' : 'es';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-[0_1px_20px_rgba(27,42,74,0.08)]'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-24">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-round.svg"
            alt="Clínica Colombiana"
            className={`h-20 w-20 transition-all duration-300 ${scrolled ? 'brightness-50' : 'brightness-[2]'}`}
          />
          <span
            className={`text-display font-medium text-2xl tracking-wide transition-colors ${
              scrolled ? 'text-[#1B2A4A]' : 'text-white'
            }`}
          >
            Clínica Colombiana
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              className={`text-base font-medium tracking-wide transition-colors hover:text-[#C8974A] ${
                scrolled ? 'text-[#1A1A1A]' : 'text-white/90'
              }`}
            >
              {t(key)}
            </Link>
          ))}
        </div>

        {/* Right actions */}
        <div className="hidden lg:flex items-center gap-4">
          <IntlLink
            href={pathname}
            locale={altLocale}
            className={`text-sm font-medium uppercase tracking-widest transition-colors ${
              scrolled ? 'text-[#6B7280]' : 'text-white/70'
            } hover:text-[#C8974A]`}
          >
            {altLocale.toUpperCase()}
          </IntlLink>
          <Button href="/reservar" size="sm" variant="accent">
            {t('book')}
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          className={`lg:hidden p-2 rounded-md transition-colors ${
            scrolled ? 'text-[#1B2A4A]' : 'text-white'
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span className={`h-0.5 bg-current transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`h-0.5 bg-current transition-all ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 bg-current transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-[#E5E0D8] px-6 py-6 flex flex-col gap-5 animate-fade-in">
          {navLinks.map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              className="text-[#1A1A1A] font-medium"
              onClick={() => setMenuOpen(false)}
            >
              {t(key)}
            </Link>
          ))}
          <Button href="/reservar" size="md" variant="accent" className="w-full mt-2">
            {t('book')}
          </Button>
          <div className="flex items-center gap-3 pt-2 border-t border-[#E5E0D8]">
            <span className="text-[#6B7280] text-sm">Language:</span>
            <IntlLink
              href={pathname}
              locale="es"
              className={`text-sm font-medium uppercase tracking-widest transition-colors ${locale === 'es' ? 'text-[#1B2A4A]' : 'text-[#9CA3AF] hover:text-[#C8974A]'}`}
              onClick={() => setMenuOpen(false)}
            >
              ES
            </IntlLink>
            <span className="text-[#D1D5DB]">|</span>
            <IntlLink
              href={pathname}
              locale="en"
              className={`text-sm font-medium uppercase tracking-widest transition-colors ${locale === 'en' ? 'text-[#1B2A4A]' : 'text-[#9CA3AF] hover:text-[#C8974A]'}`}
              onClick={() => setMenuOpen(false)}
            >
              EN
            </IntlLink>
          </div>
        </div>
      )}
    </header>
  );
}
