import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/lib/schema-markup';

export const metadata: Metadata = {
  title: 'Nuestro Equipo de Especialistas',
  description: '8 especialistas en odontología con años de experiencia en rehabilitación oral, implantología, endodoncia, periodoncia y ortodoncia en Bogotá.',
};

const doctors = [
  { name: 'Dra. Francy Figueroa', specialty: 'Odontóloga Especialista en Implantología Oral', slug: 'francy-figueroa', initials: 'FF', note: 'Fundadora de la clínica' },
  { name: 'Dr. Fausto Alarcón Figueroa', specialty: 'Odontólogo Especialista en Rehabilitación Oral', slug: 'fausto-alarcon', initials: 'FA', note: null },
  { name: 'Dra. María Camila Velásquez', specialty: 'Odontóloga Especialista en Rehabilitación Oral', slug: 'maria-camila-velasquez', initials: 'MV', note: null },
  { name: 'Dra. María Camila del Castillo', specialty: 'Especialista en Ortodoncia y Ortopedia Maxilar', slug: 'maria-camila-del-castillo', initials: 'MC', note: null },
  { name: 'Dra. Soraya Serna', specialty: 'Especialista en Ortodoncia y Ortopedia Maxilar', slug: 'soraya-serna', initials: 'SS', note: null },
  { name: 'Dr. Sebastián Bernal', specialty: 'Odontólogo Especialista en Periodoncia', slug: 'sebastian-bernal', initials: 'SB', note: null },
  { name: 'Dra. Laura Sofía Osorio', specialty: 'Odontóloga Especialista en Endodoncia', slug: 'laura-sofia-osorio', initials: 'LO', note: null },
  { name: 'Dra. Nicholl Monroy', specialty: 'Odontóloga General', slug: 'nicholl-monroy', initials: 'NM', note: null },
];

const teamSchema = {
  '@context': 'https://schema.org',
  '@type': 'MedicalOrganization',
  name: 'Clínica Colombiana de Prótesis Dentales',
  employee: doctors.map((d) => ({
    '@type': 'Physician',
    name: d.name,
    jobTitle: d.specialty,
    worksFor: { '@type': 'MedicalClinic', name: 'Clínica Colombiana de Prótesis Dentales' },
  })),
};

export default function DoctoresPage() {
  return (
    <>
      <JsonLd data={teamSchema} />

      {/* Hero */}
      <section className="bg-[#1B2A4A] pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <span className="text-[#C8974A] text-xs font-semibold uppercase tracking-widest block mb-4">
            El equipo
          </span>
          <h1 className="text-display text-white text-5xl lg:text-6xl font-light leading-tight mb-6">
            Especialistas comprometidos<br />con tu salud
          </h1>
          <p className="text-white/60 text-lg max-w-xl leading-relaxed">
            Cada caso es evaluado y acompañado por un equipo especializado que trabaja de forma coordinada con experiencia y atención cercana.
          </p>
        </div>
      </section>

      {/* Doctors grid */}
      <section className="bg-[#F7F3EE] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {doctors.map((doc) => (
              <Link
                key={doc.slug}
                href={`/doctores/${doc.slug}`}
                className="group bg-white rounded-2xl overflow-hidden border border-[#E5E0D8] hover:border-[#C8974A]/40 hover:shadow-[0_8px_32px_rgba(27,42,74,0.08)] transition-all duration-300"
              >
                {/* Photo placeholder */}
                <div className="aspect-[4/5] bg-[#F7F3EE] relative flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-[#1B2A4A]/10 flex items-center justify-center">
                    <span className="text-display text-[#1B2A4A] text-3xl font-light">{doc.initials}</span>
                  </div>
                  {doc.note && (
                    <div className="absolute top-4 left-4 bg-[#C8974A] text-white text-[10px] font-medium uppercase tracking-wide px-2.5 py-1 rounded-full">
                      {doc.note}
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <h2 className="text-[#1A1A1A] font-medium text-sm mb-1 group-hover:text-[#C8974A] transition-colors">
                    {doc.name}
                  </h2>
                  <p className="text-[#6B7280] text-xs leading-relaxed">{doc.specialty}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
