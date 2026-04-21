import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Seguridad del Paciente — Clínica Colombiana de Prótesis Dentales',
  description: 'Política de seguridad del paciente de Clínica Colombiana de Prótesis Dentales. Comprometidos con la identificación y prevención de riesgos en la atención odontológica.',
};

export default function SeguridadPacientePage() {
  return (
    <>
      <section className="bg-[#1B2A4A] pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <span className="text-[#C8974A] text-sm font-semibold uppercase tracking-widest block mb-4">
            Políticas institucionales
          </span>
          <h1 className="text-display text-white text-5xl lg:text-6xl font-light leading-tight">
            Seguridad del Paciente
          </h1>
        </div>
      </section>

      <section className="bg-[#F7F3EE] py-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 space-y-8">
          <div className="bg-white rounded-2xl p-8 lg:p-10 border border-[#E5E0D8]">
            <h2 className="text-display text-[#1B2A4A] text-2xl font-light mb-6">Compromiso con la seguridad</h2>
            <p className="text-[#6B7280] leading-relaxed text-base mb-4">
              Clínica Colombiana de Prótesis Dentales se compromete a garantizar e implementar una cultura de seguridad del paciente que identifique, mitigue y prevenga los riesgos inherentes a la prestación de servicios odontológicos especializados.
            </p>
            <p className="text-[#6B7280] leading-relaxed text-base">
              Nuestro equipo clínico trabaja bajo protocolos estrictos de bioseguridad y atención segura, orientados a minimizar cualquier riesgo durante el diagnóstico, planificación y ejecución de tratamientos.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 lg:p-10 border border-[#E5E0D8]">
            <h2 className="text-display text-[#1B2A4A] text-2xl font-light mb-6">Pilares de seguridad</h2>
            <ul className="space-y-5">
              {[
                { title: 'Identificación del paciente', desc: 'Verificación de la identidad del paciente en cada etapa del proceso de atención para garantizar la correcta aplicación de los procedimientos.' },
                { title: 'Comunicación efectiva', desc: 'Información clara y completa al paciente sobre su diagnóstico, opciones de tratamiento, riesgos y cuidados post-procedimiento.' },
                { title: 'Bioseguridad', desc: 'Esterilización certificada de instrumental, uso de barreras de protección y gestión adecuada de residuos biosanitarios conforme a la normativa vigente.' },
                { title: 'Medicamentos seguros', desc: 'Protocolos de prescripción y administración de fármacos que minimizan riesgos de reacciones adversas o errores de medicación.' },
                { title: 'Prevención de infecciones', desc: 'Aplicación de medidas de control de infecciones en todas las áreas de la clínica, incluyendo desinfección y limpieza de superficies y equipos.' },
                { title: 'Reporte de eventos adversos', desc: 'Sistema interno de reporte y análisis de incidentes para aprender de la experiencia y mejorar continuamente los protocolos de seguridad.' },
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

          <div className="bg-[#1B2A4A] rounded-2xl p-8 lg:p-10">
            <h2 className="text-display text-white text-2xl font-light mb-4">Canales de atención</h2>
            <p className="text-white/60 leading-relaxed text-base mb-6">
              Si tienes alguna inquietud sobre la seguridad de tu atención, o deseas reportar un evento adverso, puedes comunicarte directamente con nosotros:
            </p>
            <div className="space-y-3 text-white/70 text-base">
              <p>📞 302-255-5911 / 300-551-5669</p>
              <p>✉️ clinica.colombianadeprotesisdentales@hotmail.com</p>
              <p>📍 Carrera 58 No. 137-34, Pisos 1 y 2, Bogotá</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
