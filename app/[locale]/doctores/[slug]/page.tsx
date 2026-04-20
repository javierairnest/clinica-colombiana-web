import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/lib/schema-markup';

export const dynamic = 'force-dynamic';

const doctorsData: Record<string, {
  name: string; specialty: string; initials: string;
  bio_es: string; education: string[]; specialties_link: string[];
}> = {
  'francy-figueroa': {
    name: 'Dra. Francy Figueroa', specialty: 'Especialista en Implantología Oral', initials: 'FF',
    bio_es: 'Fundadora de Clínica Colombiana de Prótesis Dentales, la Dra. Figueroa es especialista en el diagnóstico, planificación y rehabilitación funcional y estética de pacientes con pérdida dental. Con más de 20 años dedicados a la implantología oral, ha liderado la visión clínica y el crecimiento de la clínica desde su fundación en 2006.',
    education: ['Odontóloga General', 'Especialización en Implantología Oral', 'Registrada ante la Secretaría de Salud de Bogotá desde 2007'],
    specialties_link: ['implantologia', 'rehabilitacion-oral'],
  },
  'fausto-alarcon': {
    name: 'Dr. Fausto Alarcón Figueroa', specialty: 'Especialista en Rehabilitación Oral', initials: 'FA',
    bio_es: 'El Dr. Alarcón es especialista en rehabilitación oral y estética dental. Su enfoque integral abarca desde la planificación de casos complejos hasta la ejecución de tratamientos protésicos de alta precisión, siempre priorizando la función y la armonía estética.',
    education: ['Odontólogo General', 'Especialización en Rehabilitación Oral'],
    specialties_link: ['rehabilitacion-oral'],
  },
  'maria-camila-velasquez': {
    name: 'Dra. María Camila Velásquez', specialty: 'Especialista en Rehabilitación Oral', initials: 'MV',
    bio_es: 'La Dra. Velásquez aporta una visión contemporánea y detallista a la rehabilitación oral. Su especialización en restauraciones estéticas y funcionales le permite ofrecer resultados predecibles y de alta calidad a pacientes con diversas necesidades clínicas.',
    education: ['Odontóloga General', 'Especialización en Rehabilitación Oral'],
    specialties_link: ['rehabilitacion-oral'],
  },
  'maria-camila-del-castillo': {
    name: 'Dra. María Camila del Castillo', specialty: 'Especialista en Ortodoncia y Ortopedia Maxilar', initials: 'MC',
    bio_es: 'La Dra. del Castillo se especializa en la corrección de las maloclusiones y discrepancias esqueléticas. Con dominio en técnicas tanto de brackets como de alineadores invisibles, acompaña a sus pacientes desde el diagnóstico hasta la retención, asegurando resultados estables y estéticos.',
    education: ['Odontóloga General', 'Especialización en Ortodoncia y Ortopedia Maxilar'],
    specialties_link: ['ortodoncia'],
  },
  'soraya-serna': {
    name: 'Dra. Soraya Serna', specialty: 'Especialista en Ortodoncia y Ortopedia Maxilar', initials: 'SS',
    bio_es: 'La Dra. Serna combina experiencia clínica con una visión estética depurada. Su especialidad en ortopedia maxilar le permite tratar no solo la alineación dental sino también el desarrollo correcto de los maxilares, con especial atención a pacientes en crecimiento.',
    education: ['Odontóloga General', 'Especialización en Ortodoncia y Ortopedia Maxilar'],
    specialties_link: ['ortodoncia'],
  },
  'sebastian-bernal': {
    name: 'Dr. Sebastián Bernal', specialty: 'Especialista en Periodoncia', initials: 'SB',
    bio_es: 'El Dr. Bernal se dedica a la prevención, diagnóstico y tratamiento de las enfermedades que afectan los tejidos de soporte dental: encías, hueso y ligamentos. Su enfoque preventivo y quirúrgico garantiza la base saludable que todo tratamiento rehabilitador requiere.',
    education: ['Odontólogo General', 'Especialización en Periodoncia'],
    specialties_link: ['periodoncia'],
  },
  'laura-sofia-osorio': {
    name: 'Dra. Laura Sofía Osorio', specialty: 'Especialista en Endodoncia', initials: 'LO',
    bio_es: 'La Dra. Osorio es especialista en el tratamiento de conductos y cirugía endodóntica. Su precisión técnica y enfoque conservador le permiten salvar dientes que en otros entornos serían extraídos, preservando la salud oral y la calidad de vida de sus pacientes.',
    education: ['Odontóloga General', 'Especialización en Endodoncia'],
    specialties_link: ['endodoncia'],
  },
  'nicholl-monroy': {
    name: 'Dra. Nicholl Monroy', specialty: 'Odontóloga General', initials: 'NM',
    bio_es: 'La Dra. Monroy lidera los tratamientos preventivos y de atención primaria de la clínica. Su labor abarca revisiones periódicas, detartraje, obturaciones y educación en higiene oral, siendo la primera línea de cuidado dental para los pacientes de la clínica.',
    education: ['Odontóloga General', 'Enfoque en Odontología Preventiva'],
    specialties_link: [],
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = doctorsData[slug];
  if (!doc) return {};
  return {
    title: `${doc.name} — ${doc.specialty}`,
    description: doc.bio_es.slice(0, 155),
  };
}

const serviceNames: Record<string, string> = {
  'rehabilitacion-oral': 'Rehabilitación Oral',
  'implantologia': 'Implantología',
  'endodoncia': 'Endodoncia',
  'periodoncia': 'Periodoncia',
  'ortodoncia': 'Ortodoncia',
};

export default async function DoctorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = doctorsData[slug];
  if (!doc) notFound();

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: doc.name,
    jobTitle: doc.specialty,
    description: doc.bio_es,
    worksFor: {
      '@type': 'MedicalClinic',
      name: 'Clínica Colombiana de Prótesis Dentales',
      url: 'https://clinicacolombiana.com',
    },
  };

  return (
    <>
      <JsonLd data={schema} />

      <section className="bg-[#1B2A4A] pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Link href="/doctores" className="inline-flex items-center gap-2 text-white/50 hover:text-[#C8974A] text-sm mb-8 transition-colors">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Equipo médico
          </Link>
          <div className="flex flex-col sm:flex-row items-start gap-8">
            <div className="w-24 h-24 rounded-full bg-[#C8974A]/20 flex items-center justify-center shrink-0">
              <span className="text-display text-white text-3xl font-light">{doc.initials}</span>
            </div>
            <div>
              <h1 className="text-display text-white text-4xl lg:text-5xl font-light mb-2">{doc.name}</h1>
              <p className="text-[#C8974A]">{doc.specialty}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F3EE] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h2 className="text-display text-[#1B2A4A] text-3xl font-light mb-4">Perfil profesional</h2>
              <p className="text-[#6B7280] leading-relaxed text-lg">{doc.bio_es}</p>
            </div>

            <div>
              <h2 className="text-display text-[#1B2A4A] text-3xl font-light mb-4">Formación</h2>
              <ul className="space-y-3">
                {doc.education.map((e) => (
                  <li key={e} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8974A] mt-2.5 shrink-0" />
                    <span className="text-[#6B7280]">{e}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            {doc.specialties_link.length > 0 && (
              <div className="bg-white rounded-2xl p-6 border border-[#E5E0D8]">
                <h3 className="text-[#1B2A4A] font-semibold text-sm uppercase tracking-widest mb-4">
                  Especialidades
                </h3>
                {doc.specialties_link.map((s) => (
                  <Link
                    key={s}
                    href={`/servicios/${s}`}
                    className="flex items-center justify-between py-3 border-b border-[#E5E0D8] last:border-0 text-[#1A1A1A] hover:text-[#C8974A] transition-colors text-sm"
                  >
                    {serviceNames[s]}
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </Link>
                ))}
              </div>
            )}

            <div className="bg-[#1B2A4A] rounded-2xl p-6 text-white">
              <h3 className="text-display text-xl font-light mb-3">Agendar con {doc.name.split(' ')[0]}</h3>
              <Link
                href="/reservar"
                className="block text-center bg-[#C8974A] text-white py-3 px-5 rounded-lg text-sm font-medium hover:bg-[#B8843A] transition-colors"
              >
                Reservar Cita
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
