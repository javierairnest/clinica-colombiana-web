'use client';

import { useState } from 'react';
import { JsonLd } from '@/lib/schema-markup';

const faqs = [
  { q: '¿Cuánto dura un implante dental?', a: 'Con los cuidados adecuados, un implante dental puede durar toda la vida. La tasa de éxito a 10 años supera el 95%. El factor más importante es mantener una buena higiene oral y realizar controles periódicos.', cat: 'implantologia' },
  { q: '¿El tratamiento de conductos duele?', a: 'No. Con la anestesia adecuada, el tratamiento de conductos es completamente indoloro. De hecho, el objetivo del tratamiento es eliminar el dolor causado por la infección. Muchos pacientes se sorprenden de lo cómodo que es el procedimiento.', cat: 'endodoncia' },
  { q: '¿Cuánto tiempo dura el tratamiento de ortodoncia?', a: 'Depende de la complejidad del caso. En promedio, los tratamientos duran entre 12 y 24 meses. Casos simples pueden resolverse en menos tiempo; discrepancias esqueléticas complejas pueden requerir más.', cat: 'ortodoncia' },
  { q: '¿Cuál es la diferencia entre brackets cerámicos y alineadores invisibles?', a: 'Los brackets cerámicos son fijos y se adhieren al diente; son más discretos que los metálicos pero menos que los alineadores. Los alineadores son removibles y prácticamente invisibles, pero requieren mayor disciplina del paciente para usarlos las 22 horas recomendadas al día.', cat: 'ortodoncia' },
  { q: '¿Qué es la rehabilitación oral?', a: 'La rehabilitación oral es la rama de la odontología que restaura la función y la estética de la boca mediante múltiples tratamientos coordinados: coronas, puentes, prótesis, implantes y diseño de sonrisa. El objetivo es devolver la capacidad de masticar, hablar y sonreír con naturalidad.', cat: 'general' },
  { q: '¿La primera consulta tiene costo?', a: 'Ofrecemos evaluaciones iniciales sin costo. En esa cita el especialista revisa tu caso, te explica las opciones de tratamiento disponibles y te presenta un plan personalizado con tiempos y costos orientativos.', cat: 'precios' },
  { q: '¿Aceptan pagos a plazos?', a: 'Sí. Manejamos planes de pago flexibles adaptados a las necesidades de cada paciente. Consulta directamente con nuestra recepción o escríbenos por WhatsApp para conocer las opciones disponibles para tu tratamiento específico.', cat: 'precios' },
  { q: '¿Qué es la enfermedad periodontal?', a: 'La enfermedad periodontal es una infección bacteriana que afecta encías, hueso y ligamentos que sostienen los dientes. Comienza con gingivitis (encías inflamadas) y puede progresar a periodontitis, que destruye el hueso y provoca movilidad o pérdida dental. Es tratable y prevenible con controles regulares.', cat: 'periodoncia' },
  { q: '¿Con qué frecuencia debo venir a controles?', a: 'Recomendamos controles cada 6 meses para pacientes con salud oral estable. Pacientes en tratamiento activo o con condiciones como periodontitis pueden necesitar citas más frecuentes, según criterio del especialista.', cat: 'general' },
  { q: '¿Atienden niños?', a: 'Sí. La Dra. Nicholl Monroy atiende pacientes desde temprana edad en odontología general y preventiva. Para tratamientos de ortodoncia en crecimiento, las especialistas del área evalúan la edad y el momento óptimo de intervención.', cat: 'general' },
];

const categories = [
  { key: 'all', label: 'Todas' },
  { key: 'general', label: 'General' },
  { key: 'implantologia', label: 'Implantes' },
  { key: 'ortodoncia', label: 'Ortodoncia' },
  { key: 'endodoncia', label: 'Endodoncia' },
  { key: 'periodoncia', label: 'Encías' },
  { key: 'precios', label: 'Precios' },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function FaqPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filtered = activeCategory === 'all' ? faqs : faqs.filter((f) => f.cat === activeCategory);

  return (
    <>
      <JsonLd data={faqSchema} />

      {/* Hero */}
      <section className="bg-[#1B2A4A] pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <span className="text-[#C8974A] text-xs font-semibold uppercase tracking-widest block mb-4">Preguntas frecuentes</span>
          <h1 className="text-display text-white text-5xl lg:text-6xl font-light leading-tight">
            Resolvemos tus dudas
          </h1>
        </div>
      </section>

      <section className="bg-[#F7F3EE] py-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((c) => (
              <button
                key={c.key}
                onClick={() => { setActiveCategory(c.key); setOpenIndex(null); }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === c.key
                    ? 'bg-[#1B2A4A] text-white'
                    : 'bg-white text-[#6B7280] border border-[#E5E0D8] hover:border-[#C8974A]'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Accordion */}
          <div className="space-y-3">
            {filtered.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-[#E5E0D8] overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                >
                  <span className="text-[#1B2A4A] font-medium pr-4">{faq.q}</span>
                  <svg
                    width="20" height="20" viewBox="0 0 20 20" fill="none"
                    className={`text-[#C8974A] shrink-0 transition-transform ${openIndex === i ? 'rotate-180' : ''}`}
                  >
                    <path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                {openIndex === i && (
                  <div className="px-6 pb-5">
                    <div className="w-full h-px bg-[#E5E0D8] mb-4" />
                    <p className="text-[#6B7280] leading-relaxed text-sm">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-14 bg-[#1B2A4A] rounded-2xl p-8 text-center">
            <h2 className="text-display text-white text-2xl font-light mb-3">¿No encontraste tu respuesta?</h2>
            <p className="text-white/60 text-sm mb-6">Escríbenos y te respondemos en minutos.</p>
            <a
              href="https://wa.me/573005515669"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#1DB954] transition-colors"
            >
              Preguntar por WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
