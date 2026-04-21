'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';

function AnimatedNumber({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [current, setCurrent] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const start = performance.now();
          const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCurrent(Math.floor(eased * value));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      +{current.toLocaleString('es-CO')}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  const t = useTranslations('stats_section');

  const stats = [
    { value: null, display: t('stat1_value'), label: t('stat1_label'), animate: false },
    { value: 3000, display: null, label: t('stat2_label'), animate: true },
    { value: 800, display: null, label: t('stat3_label'), animate: true },
    { value: 400, display: null, label: t('stat4_label'), animate: true },
  ];

  return (
    <section className="bg-[#1B2A4A] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#C8974A] text-sm font-semibold uppercase tracking-widest">
            {t('label')}
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-[#1B2A4A] px-8 py-10 flex flex-col items-center gap-2 text-center"
            >
              <span className="text-display text-white text-4xl lg:text-5xl font-light tracking-tight">
                {stat.animate && stat.value !== null ? (
                  <AnimatedNumber value={stat.value} />
                ) : (
                  stat.display
                )}
              </span>
              <span className="text-white/50 text-sm uppercase tracking-widest leading-tight">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
