import { useTranslations } from 'next-intl';

const pillars = [
  {
    key: 'p1',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 3L17.5 10.5L26 11.5L20 17.5L21.5 26L14 22L6.5 26L8 17.5L2 11.5L10.5 10.5L14 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    key: 'p2',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 3L17 8H23L18.5 11.5L20.5 17L14 13.5L7.5 17L9.5 11.5L5 8H11L14 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M9 20L7 25M19 20L21 25M4 25H24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    key: 'p3',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="10" cy="9" r="3.5" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="18" cy="9" r="3.5" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M3 23C3 19.134 6.134 16 10 16H18C21.866 16 25 19.134 25 23" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export function WhyUsSection() {
  const t = useTranslations('why_us');

  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#C8974A] text-sm font-semibold uppercase tracking-widest block mb-3">
            {t('label')}
          </span>
          <h2 className="text-display text-[#1B2A4A] text-4xl lg:text-5xl font-light">
            {t('title')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map(({ key, icon }) => (
            <div
              key={key}
              className="group bg-[#F7F3EE] rounded-2xl p-8 border border-[#E5E0D8] hover:border-[#C8974A]/40 hover:shadow-[0_8px_40px_rgba(27,42,74,0.08)] transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center text-[#C8974A] mb-6 border border-[#E5E0D8] group-hover:bg-[#C8974A] group-hover:text-white group-hover:border-[#C8974A] transition-all duration-300">
                {icon}
              </div>
              <h3 className="text-display text-[#1B2A4A] text-xl font-medium mb-3">
                {t(`${key}_title`)}
              </h3>
              <p className="text-[#6B7280] text-base leading-relaxed">
                {t(`${key}_desc`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
