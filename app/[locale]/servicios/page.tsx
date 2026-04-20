import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/lib/schema-markup';

export const metadata: Metadata = {
  title: 'Servicios Dentales Especializados',
  description:
    'Rehabilitación oral, implantología, endodoncia, periodoncia y ortodoncia en Bogotá. Especialistas certificados con 20 años de experiencia.',
};

const services = [
  {
    slug: 'rehabilitacion-oral',
    name_es: 'Rehabilitación Oral',
    name_en: 'Oral Rehabilitation',
    icon: '◈',
    desc_es:
      'Restauramos la función y estética de tu sonrisa combinando coronas de zirconio, prótesis, carillas y diseño de sonrisa personalizado.',
    treatments_es: ['Coronas de zirconio', 'Prótesis removibles e híbridas', 'Diseño de sonrisa', 'Carillas dentales', 'Blanqueamiento dental'],
    specialists: ['Dra. Francy Figueroa', 'Dr. Fausto Alarcón Figueroa', 'Dra. María Camila Velásquez'],
  },
  {
    slug: 'implantologia',
    name_es: 'Implantología',
    name_en: 'Implantology',
    icon: '◎',
    desc_es:
      'Solución permanente para dientes perdidos. Implantes de titanio que se integran al hueso para soportar prótesis fijas o removibles.',
    treatments_es: ['Colocación de implantes', 'Elevación de seno maxilar', 'Regeneración ósea', 'Extracciones preparatorias'],
    specialists: ['Dra. Francy Figueroa'],
  },
  {
    slug: 'endodoncia',
    name_es: 'Endodoncia',
    name_en: 'Endodontics',
    icon: '⬡',
    desc_es:
      'Salvamos tus dientes naturales eliminando infecciones profundas. Tratamiento de conductos con alta tasa de éxito y mínimas molestias.',
    treatments_es: ['Tratamiento de conductos', 'Cirugía apical', 'Blanqueamiento intracameral'],
    specialists: ['Dra. Laura Sofía Osorio'],
  },
  {
    slug: 'periodoncia',
    name_es: 'Periodoncia',
    name_en: 'Periodontics',
    icon: '◇',
    desc_es:
      'Prevenimos y tratamos enfermedades de encías y hueso que sostienen tus dientes. La base de una sonrisa saludable.',
    treatments_es: ['Raspado y alisado radicular', 'Cirugía periodontal', 'Alargamiento de corona', 'Injertos de tejido conectivo'],
    specialists: ['Dr. Sebastián Bernal'],
  },
  {
    slug: 'ortodoncia',
    name_es: 'Ortodoncia',
    name_en: 'Orthodontics',
    icon: '△',
    desc_es:
      'Alineamos dientes y mandíbula para mejorar función, higiene y estética. Brackets metálicos, cerámicos y alineadores invisibles.',
    treatments_es: ['Brackets metálicos', 'Brackets cerámicos', 'Alineadores invisibles'],
    specialists: ['Dra. María Camila del Castillo', 'Dra. Soraya Serna'],
  },
];

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://clinicacolombiana.com' },
    { '@type': 'ListItem', position: 2, name: 'Servicios', item: 'https://clinicacolombiana.com/servicios' },
  ],
};

export default function ServiciosPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      {/* Hero */}
      <section className="bg-[#1B2A4A] pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <span className="text-[#C8974A] text-sm font-semibold uppercase tracking-widest block mb-4">
            Especialidades
          </span>
          <h1 className="text-display text-white text-5xl lg:text-6xl font-light leading-tight mb-6">
            Cinco especialidades,<br />un solo equipo
          </h1>
          <p className="text-white/60 text-xl max-w-xl leading-relaxed">
            Todos nuestros tratamientos son planificados y ejecutados de forma coordinada por especialistas certificados.
          </p>
        </div>
      </section>

      {/* Services list */}
      <section className="bg-[#F7F3EE] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-6">
          {services.map((service, i) => (
            <Link
              key={service.slug}
              href={`/servicios/${service.slug}`}
              className="group block bg-white rounded-2xl p-8 lg:p-10 border border-[#E5E0D8] hover:border-[#C8974A]/40 hover:shadow-[0_8px_40px_rgba(27,42,74,0.08)] transition-all duration-300"
            >
              <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                <div className="shrink-0">
                  <div className="w-14 h-14 rounded-xl bg-[#F7F3EE] flex items-center justify-center">
                    <span className="text-[#C8974A] text-2xl">{service.icon}</span>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h2 className="text-display text-[#1B2A4A] text-3xl font-light group-hover:text-[#C8974A] transition-colors">
                      {service.name_es}
                    </h2>
                    <span className="text-[#C8974A] text-sm font-medium uppercase tracking-widest shrink-0 mt-2">
                      0{i + 1}
                    </span>
                  </div>

                  <p className="text-[#6B7280] text-base leading-relaxed mb-6 max-w-2xl">{service.desc_es}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {service.treatments_es.map((t) => (
                      <span
                        key={t}
                        className="text-sm bg-[#F7F3EE] text-[#1B2A4A] px-3 py-1.5 rounded-full border border-[#E5E0D8]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {service.specialists.slice(0, 3).map((s) => (
                        <div
                          key={s}
                          className="w-7 h-7 rounded-full bg-[#1B2A4A] border-2 border-white flex items-center justify-center"
                          title={s}
                        >
                          <span className="text-white text-[9px] font-medium">
                            {s.split(' ').slice(-1)[0][0]}
                          </span>
                        </div>
                      ))}
                    </div>
                    <span className="text-[#6B7280] text-base">
                      {service.specialists.join(' · ')}
                    </span>
                  </div>
                </div>

                <div className="shrink-0 flex items-center">
                  <svg
                    width="24" height="24" viewBox="0 0 24 24" fill="none"
                    className="text-[#C8974A] opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-display text-[#1B2A4A] text-4xl font-light mb-4">
            ¿No sabes qué tratamiento necesitas?
          </h2>
          <p className="text-[#6B7280] text-xl mb-8 max-w-lg mx-auto">
            Agenda una evaluación gratuita y nuestro equipo te orientará.
          </p>
          <Link
            href="/reservar"
            className="inline-flex items-center gap-2 bg-[#C8974A] text-white px-8 py-4 rounded-lg font-medium hover:bg-[#B8843A] transition-colors"
          >
            Reservar Evaluación Gratuita
          </Link>
        </div>
      </section>
    </>
  );
}
