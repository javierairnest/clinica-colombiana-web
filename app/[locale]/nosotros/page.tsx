import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Nosotros — 20 Años de Experiencia Dental',
  description: 'Fundada en 2006 por la Dra. Francy Figueroa, Clínica Colombiana de Prótesis Dentales es referencia en rehabilitación oral e implantología en Bogotá.',
};

const values = [
  { title: 'Calidad', desc: 'Personal, materiales e infraestructura de primer nivel, sin excepciones.' },
  { title: 'Pasión', desc: 'Atención al detalle y compromiso total con cada resultado.' },
  { title: 'Trabajo en equipo', desc: 'Coordinación multidisciplinaria enfocada en tu tratamiento.' },
  { title: 'Honestidad', desc: 'Diagnósticos y planes de tratamiento 100% transparentes.' },
  { title: 'Puntualidad', desc: 'Respetamos tu tiempo — en cada cita, siempre.' },
  { title: 'Satisfacción', desc: 'Tu bienestar es la única medida de nuestro éxito.' },
];

export default function NosotrosPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1B2A4A] pt-40 pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <span className="text-[#C8974A] text-sm font-semibold uppercase tracking-widest block mb-4">
            Nuestra historia
          </span>
          <h1 className="text-display text-white text-5xl lg:text-7xl font-light leading-tight mb-8 max-w-3xl">
            20 años cuidando sonrisas en Bogotá
          </h1>
          <p className="text-white/60 text-xl leading-relaxed max-w-2xl">
            Fundada en 2006 por la Dra. Francy Figueroa. Registrada ante la Secretaría de Salud de Bogotá. 8 especialistas certificados, 5 especialidades bajo un mismo techo.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-[#F7F3EE] rounded-2xl p-10 border border-[#E5E0D8]">
            <span className="text-[#C8974A] text-sm font-semibold uppercase tracking-widest block mb-4">
              Misión
            </span>
            <p className="text-display text-[#1B2A4A] text-2xl font-light leading-relaxed">
              "Servicios odontológicos especializados, tecnología moderna y talento humano de primer nivel — a precios accesibles."
            </p>
          </div>
          <div className="bg-[#1B2A4A] rounded-2xl p-10">
            <span className="text-[#C8974A] text-sm font-semibold uppercase tracking-widest block mb-4">
              Visión
            </span>
            <p className="text-display text-white text-2xl font-light leading-relaxed">
              "Ser la clínica dental de referencia en Bogotá — reconocida por la calidad de sus tratamientos y el trato humano cercano."
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#F7F3EE] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-xl mb-14">
            <span className="text-[#C8974A] text-xs font-semibold uppercase tracking-widest block mb-3">
              Nuestros valores
            </span>
            <h2 className="text-display text-[#1B2A4A] text-4xl font-light">
              Los principios que guían cada tratamiento
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-xl p-6 border border-[#E5E0D8]">
                <div className="w-8 h-0.5 bg-[#C8974A] mb-4" />
                <h3 className="text-[#1B2A4A] font-semibold mb-2">{v.title}</h3>
                <p className="text-[#6B7280] text-base leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-[#C8974A] text-sm font-semibold uppercase tracking-widest block mb-4">
                Respaldo institucional
              </span>
              <h2 className="text-display text-[#1B2A4A] text-4xl font-light mb-6">
                Clínica registrada y certificada
              </h2>
              <ul className="space-y-4">
                {[
                  'Registrada ante la Secretaría de Salud de Bogotá desde el 16 de julio de 2007',
                  'Cumplimiento con la Ley 1581 de 2012 de protección de datos personales',
                  'Alineada con el Decreto 1074 de 2015',
                  '8 especialistas con títulos universitarios y registros profesionales vigentes',
                  'Equipos de última generación en instalaciones modernas',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#C8974A] mt-0.5 shrink-0">
                      <path d="M3 8l4 4 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="text-[#6B7280] text-base leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl overflow-hidden relative aspect-[4/3]">
              <Image
                src="/images/equipo.jpeg"
                alt="Equipo completo de Clínica Colombiana de Prótesis Dentales"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1B2A4A]/80 to-transparent p-6">
                <div className="flex gap-8">
                  <div className="text-center">
                    <div className="text-display text-white text-3xl font-light">20</div>
                    <div className="text-[#C8974A] text-xs uppercase tracking-widest mt-1">años</div>
                  </div>
                  <div className="text-center">
                    <div className="text-display text-white text-3xl font-light">8</div>
                    <div className="text-[#C8974A] text-xs uppercase tracking-widest mt-1">especialistas</div>
                  </div>
                  <div className="text-center">
                    <div className="text-display text-white text-3xl font-light">5</div>
                    <div className="text-[#C8974A] text-xs uppercase tracking-widest mt-1">especialidades</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#F7F3EE] py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-display text-[#1B2A4A] text-3xl font-light mb-2">
              ¿Listo para conocernos?
            </h2>
            <p className="text-[#6B7280]">Reserva tu primera evaluación sin compromiso.</p>
          </div>
          <div className="flex gap-4">
            <Link href="/reservar" className="inline-flex items-center gap-2 bg-[#C8974A] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#B8843A] transition-colors">
              Reservar Cita
            </Link>
            <Link href="/doctores" className="inline-flex items-center gap-2 border border-[#1B2A4A] text-[#1B2A4A] px-6 py-3 rounded-lg font-medium hover:bg-[#1B2A4A] hover:text-white transition-colors">
              Ver Equipo
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
