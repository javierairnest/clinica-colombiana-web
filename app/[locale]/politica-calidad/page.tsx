import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de Calidad — Clínica Colombiana de Prótesis Dentales',
  description: 'Política de calidad de Clínica Colombiana de Prótesis Dentales. Compromiso con la excelencia en servicios odontológicos especializados en Bogotá.',
};

export default function PoliticaCalidadPage() {
  return (
    <>
      <section className="bg-[#1B2A4A] pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <span className="text-[#C8974A] text-sm font-semibold uppercase tracking-widest block mb-4">
            Políticas institucionales
          </span>
          <h1 className="text-display text-white text-5xl lg:text-6xl font-light leading-tight">
            Política de Calidad
          </h1>
        </div>
      </section>

      <section className="bg-[#F7F3EE] py-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 space-y-10">
          <div className="bg-white rounded-2xl p-8 lg:p-10 border border-[#E5E0D8]">
            <h2 className="text-display text-[#1B2A4A] text-2xl font-light mb-6">Compromiso de calidad</h2>
            <p className="text-[#6B7280] leading-relaxed text-base mb-4">
              La Clínica Colombiana de Prótesis Dentales se compromete a brindar un servicio especializado en la salud oral, enfocado en la funcionalidad, la armonía y la estética dental, con criterios tecnológicos y talento humano altamente calificado.
            </p>
            <p className="text-[#6B7280] leading-relaxed text-base mb-4">
              Nuestro equipo de especialistas trabaja bajo los más altos estándares clínicos, garantizando tratamientos adecuados a las necesidades de cada paciente, con equipamiento de vanguardia e infraestructura de primer nivel.
            </p>
            <p className="text-[#6B7280] leading-relaxed text-base">
              Nos comprometemos a mantener una mejora continua en nuestros procesos, protocolos y atención al paciente, siempre orientados hacia la excelencia clínica y la satisfacción total de quienes confían en nosotros.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 lg:p-10 border border-[#E5E0D8]">
            <h2 className="text-display text-[#1B2A4A] text-2xl font-light mb-6">Principios de calidad</h2>
            <ul className="space-y-4">
              {[
                { title: 'Excelencia clínica', desc: 'Personal especializado con títulos universitarios y registros profesionales vigentes ante los entes reguladores.' },
                { title: 'Tecnología de vanguardia', desc: 'Equipos e instrumental de última generación para diagnóstico y tratamiento con los mejores resultados posibles.' },
                { title: 'Materiales certificados', desc: 'Uso exclusivo de materiales dentales certificados de proveedores reconocidos a nivel internacional.' },
                { title: 'Protocolos de bioseguridad', desc: 'Cumplimiento estricto de normas de esterilización e higiene en todos los procedimientos clínicos.' },
                { title: 'Atención personalizada', desc: 'Cada caso es evaluado de forma individual, con un plan de tratamiento diseñado a las necesidades específicas del paciente.' },
                { title: 'Mejora continua', desc: 'Actualización constante del equipo profesional en técnicas y avances de la odontología especializada.' },
              ].map((item) => (
                <li key={item.title} className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-[#C8974A] mt-2 shrink-0" />
                  <div>
                    <p className="text-[#1B2A4A] font-medium mb-1">{item.title}</p>
                    <p className="text-[#6B7280] text-base leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-8 lg:p-10 border border-[#E5E0D8]">
            <h2 className="text-display text-[#1B2A4A] text-2xl font-light mb-4">Acreditación</h2>
            <p className="text-[#6B7280] leading-relaxed text-base">
              Clínica Colombiana de Prótesis Dentales está registrada ante la Secretaría de Salud de Bogotá desde el 16 de julio de 2007, cumpliendo con todos los requisitos legales y sanitarios establecidos por las autoridades de salud colombianas para la prestación de servicios odontológicos especializados.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
