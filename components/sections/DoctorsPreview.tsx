import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

const doctors = [
  { name: 'Dra. Francy Figueroa', specialty_key: 'specialty_implantologia', slug: 'francy-figueroa', photo: '/images/doctors/francy-figueroa.jpg' },
  { name: 'Dr. Fausto Alarcón', specialty_key: 'specialty_rehabilitacion', slug: 'fausto-alarcon', photo: '/images/doctors/fausto-alarcon.jpg' },
  { name: 'Dra. María Camila Velásquez', specialty_key: 'specialty_rehabilitacion', slug: 'maria-camila-velasquez', photo: '/images/doctors/camila-velasquez.jpg' },
  { name: 'Dra. Laura Sofía Osorio', specialty_key: 'specialty_endodoncia', slug: 'laura-sofia-osorio', photo: '/images/doctors/sofia.jpg' },
];

export function DoctorsPreview() {
  const t = useTranslations('doctors_section');

  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <span className="text-[#C8974A] text-sm font-semibold uppercase tracking-widest block mb-3">
              {t('label')}
            </span>
            <h2 className="text-display text-[#1B2A4A] text-4xl lg:text-5xl font-light">
              {t('title')}
            </h2>
          </div>
          <Link
            href="/doctores"
            className="text-[#1B2A4A] text-base font-medium inline-flex items-center gap-2 hover:text-[#C8974A] transition-colors shrink-0"
          >
            {t('view_all')}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((doc) => (
            <Link
              key={doc.slug}
              href={`/doctores/${doc.slug}`}
              className="group"
            >
              <div className="aspect-[3/4] bg-[#F7F3EE] rounded-xl mb-4 overflow-hidden relative">
                <Image
                  src={doc.photo}
                  alt={doc.name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-[#1B2A4A]/0 group-hover:bg-[#1B2A4A]/10 transition-colors duration-300" />
              </div>
              <h3 className="text-[#1A1A1A] font-medium text-base mb-1 group-hover:text-[#C8974A] transition-colors">
                {doc.name}
              </h3>
              <p className="text-[#6B7280] text-sm">{t(doc.specialty_key)}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
