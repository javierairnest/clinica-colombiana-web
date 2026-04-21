import { useTranslations } from 'next-intl';

export function TrustBar() {
  const t = useTranslations('trustbar');
  const items = [t('item1'), t('item2'), t('item3'), t('item4')];

  return (
    <section className="bg-[#1B2A4A] py-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
          {items.map((label, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-[#C8974A] text-sm">✦</span>
              <span className="text-white/70 text-base">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
