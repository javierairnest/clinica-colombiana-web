'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';

const stats = [
  { value: '20+', key: 'years' },
  { value: '8', key: 'specialists' },
  { value: '5', key: 'services' },
  { value: '98%', key: 'satisfaction' },
];

export function Hero() {
  const t = useTranslations('hero');
  const st = useTranslations('stats');

  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-[#1B2A4A]">
      {/* Video background */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          src="/videos/hero.webm"
        />
        {/* Dark overlay so text is readable */}
        <div className="absolute inset-0 bg-[#1B2A4A]/65" />
        {/* Bottom gradient for smooth transition */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#1B2A4A] to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-40 pb-20 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-16">
        <div className="max-w-2xl">
          {/* Tagline chip */}
          <div
            className="inline-flex items-center gap-2 border border-[#C8974A]/40 rounded-full px-4 py-1.5 mb-8 animate-fade-in"
            style={{ animationDelay: '100ms' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8974A]" />
            <span className="text-[#C8974A] text-sm font-medium uppercase tracking-widest">
              {t('tagline')}
            </span>
          </div>

          {/* Main headline */}
          <h1
            className="text-display text-white text-5xl lg:text-7xl leading-[1.05] font-light mb-6 animate-fade-up"
            style={{ animationDelay: '200ms' }}
          >
            {t('headline')}
          </h1>

          <p
            className="text-white/60 text-xl leading-relaxed max-w-lg mb-10 animate-fade-up"
            style={{ animationDelay: '350ms' }}
          >
            {t('subheadline')}
          </p>

          <div
            className="flex flex-wrap gap-4 animate-fade-up"
            style={{ animationDelay: '450ms' }}
          >
            <Button href="/reservar" variant="accent" size="lg">
              {t('cta_primary')}
            </Button>
            <Button href="/servicios" variant="ghost" size="lg"
              className="text-white hover:bg-white/10 border border-white/20">
              {t('cta_secondary')}
            </Button>
          </div>
        </div>

        {/* Stats row */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-xl overflow-hidden lg:w-auto animate-fade-up"
          style={{ animationDelay: '550ms' }}
        >
          {stats.map(({ value, key }) => (
            <div
              key={key}
              className="bg-[#1B2A4A]/80 backdrop-blur-sm px-6 py-5 flex flex-col items-center gap-1"
            >
              <span className="text-display text-white text-3xl font-light">{value}</span>
              <span className="text-white/50 text-sm uppercase tracking-wider text-center">
                {st(key)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom wave divider */}
      <div className="relative z-10 w-full">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60L1440 60L1440 20C1200 60 960 0 720 20C480 40 240 0 0 20L0 60Z" fill="#F7F3EE"/>
        </svg>
      </div>
    </section>
  );
}
