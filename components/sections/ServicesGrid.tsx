import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { ServiceIcon } from '@/components/icons/ServiceIcon';

const services = [
  {
    key: 'rehabilitacion',
    slug: 'rehabilitacion-oral',
    desc_es: 'Restauramos tu sonrisa combinando múltiples tratamientos para devolverte función y estética.',
    desc_en: 'We restore your smile combining multiple treatments to return function and aesthetics.',
  },
  {
    key: 'implantologia',
    slug: 'implantologia',
    desc_es: 'Solución permanente para dientes perdidos. Implantes de titanio con resultados naturales.',
    desc_en: 'Permanent solution for missing teeth. Titanium implants with natural results.',
  },
  {
    key: 'endodoncia',
    slug: 'endodoncia',
    desc_es: 'Salvamos tus dientes naturales tratando infecciones profundas sin extracciones.',
    desc_en: 'We save your natural teeth by treating deep infections without extractions.',
  },
  {
    key: 'periodoncia',
    slug: 'periodoncia',
    desc_es: 'Cuidamos las encías y el hueso que sostienen tus dientes. La base de una sonrisa saludable.',
    desc_en: 'We care for the gums and bone that support your teeth. The foundation of a healthy smile.',
  },
  {
    key: 'ortodoncia',
    slug: 'ortodoncia',
    desc_es: 'Alineamos dientes y mandíbula para mejorar función, higiene y estética.',
    desc_en: 'We align teeth and jaw to improve function, hygiene and aesthetics.',
  },
];

export function ServicesGrid({ locale = 'es' }: { locale?: string }) {
  const t = useTranslations('services');

  return (
    <section className="bg-[#F7F3EE] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-[#C8974A] text-sm font-semibold uppercase tracking-widest block mb-3">
            Especialidades
          </span>
          <h2 className="text-display text-[#1B2A4A] text-4xl lg:text-5xl font-light mb-4">
            {t('title')}
          </h2>
          <p className="text-[#6B7280] text-xl leading-relaxed">
            {t('subtitle')}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <Link
              key={service.slug}
              href={`/servicios/${service.slug}`}
              className="group relative bg-white rounded-xl p-8 border border-[#E5E0D8] hover:border-[#C8974A]/40 hover:shadow-[0_8px_32px_rgba(27,42,74,0.10)] transition-all duration-300 overflow-hidden"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {/* Hover accent */}
              <div className="absolute top-0 left-0 w-full h-0.5 bg-[#C8974A] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              <div className="mb-6">
                <div className="w-11 h-11 rounded-xl bg-[#F7F3EE] flex items-center justify-center text-[#C8974A]">
                  <ServiceIcon slug={service.slug} size={22} />
                </div>
              </div>

              <h3 className="text-display text-[#1B2A4A] text-2xl font-light mb-3">
                {t(service.key)}
              </h3>

              <p className="text-[#6B7280] text-base leading-relaxed mb-6">
                {locale === 'en' ? service.desc_en : service.desc_es}
              </p>

              <span className="text-[#C8974A] text-base font-medium inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                {t('cta')}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </Link>
          ))}

          {/* CTA card */}
          <div className="bg-[#1B2A4A] rounded-xl p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-display text-white text-2xl font-light mb-3">
                ¿No sabes qué necesitas?
              </h3>
              <p className="text-white/60 text-base leading-relaxed mb-6">
                Te orientamos al especialista indicado en minutos, sin compromiso.
              </p>
            </div>
            <Link
              href="/reservar"
              className="inline-flex items-center gap-2 bg-[#C8974A] text-white text-base font-medium px-5 py-3 rounded-lg hover:bg-[#B8843A] transition-colors"
            >
              Reservar consulta
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
