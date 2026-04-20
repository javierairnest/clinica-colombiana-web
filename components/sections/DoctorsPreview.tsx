import Link from 'next/link';

const doctors = [
  { name: 'Dra. Francy Figueroa', specialty: 'Implantología Oral', slug: 'francy-figueroa', initials: 'FF' },
  { name: 'Dr. Fausto Alarcón', specialty: 'Rehabilitación Oral', slug: 'fausto-alarcon', initials: 'FA' },
  { name: 'Dra. María Camila Velásquez', specialty: 'Rehabilitación Oral', slug: 'maria-camila-velasquez', initials: 'MV' },
  { name: 'Dra. Laura Sofía Osorio', specialty: 'Endodoncia', slug: 'laura-sofia-osorio', initials: 'LO' },
];

export function DoctorsPreview() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <span className="text-[#C8974A] text-xs font-semibold uppercase tracking-widest block mb-3">
              El equipo
            </span>
            <h2 className="text-display text-[#1B2A4A] text-4xl lg:text-5xl font-light">
              Especialistas con experiencia comprobada
            </h2>
          </div>
          <Link
            href="/doctores"
            className="text-[#1B2A4A] text-sm font-medium inline-flex items-center gap-2 hover:text-[#C8974A] transition-colors shrink-0"
          >
            Ver todo el equipo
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
              <div className="aspect-[3/4] bg-[#F7F3EE] rounded-xl mb-4 overflow-hidden relative flex items-center justify-center">
                {/* Placeholder until real photos are added */}
                <div className="w-20 h-20 rounded-full bg-[#1B2A4A]/10 flex items-center justify-center">
                  <span className="text-display text-[#1B2A4A] text-2xl font-light">{doc.initials}</span>
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#1B2A4A]/0 group-hover:bg-[#1B2A4A]/5 transition-colors duration-300" />
              </div>
              <h3 className="text-[#1A1A1A] font-medium text-sm mb-1 group-hover:text-[#C8974A] transition-colors">
                {doc.name}
              </h3>
              <p className="text-[#6B7280] text-xs">{doc.specialty}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
