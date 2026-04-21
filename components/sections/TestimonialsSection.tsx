import { useTranslations } from 'next-intl';

const testimonials = [
  {
    name: 'Luis Urrego',
    service: 'Implantología',
    text: 'El implante quedó impecable. La Dra. Figueroa fue muy detallada en el diagnóstico y el resultado es completamente natural. La recuperación fue más rápida de lo que esperaba.',
    rating: 5,
  },
  {
    name: 'Sergio Puentes',
    service: 'Rehabilitación Oral',
    text: 'Rehabilitación oral completa en varias etapas. El equipo coordina muy bien entre especialistas. Mi sonrisa y mi capacidad para masticar cambiaron por completo.',
    rating: 5,
  },
  {
    name: 'Viviana Ortiz',
    service: 'Diseño de Sonrisa',
    text: 'El diseño de sonrisa superó todas mis expectativas. El Dr. Alarcón explicó cada paso con paciencia y el resultado es exactamente lo que soñaba.',
    rating: 5,
  },
  {
    name: 'Cristian Cárdenas',
    service: 'Endodoncia',
    text: 'Tenía mucho miedo al tratamiento de conductos pero fue completamente indoloro. La Dra. Osorio salvó mi muela y me explicó todo el proceso con claridad.',
    rating: 5,
  },
  {
    name: 'Katerina Puentes',
    service: 'Ortodoncia',
    text: 'Brackets cerámicos con la Dra. del Castillo. En 20 meses mis dientes están perfectos. Puntualidad impecable en cada cita y atención muy personalizada.',
    rating: 5,
  },
  {
    name: 'Andrés Pérez',
    service: 'Periodoncia',
    text: 'El Dr. Bernal trató mi periodontitis con un enfoque muy profesional y preventivo. La diferencia en mis encías es notable y el seguimiento post-tratamiento es excelente.',
    rating: 5,
  },
  {
    name: 'María Álvarez',
    service: 'Ortodoncia',
    text: 'Llevé a mis hijos para ortodoncia y la atención fue excelente. Las doctoras son muy profesionales y los niños se sintieron cómodos desde la primera visita.',
    rating: 5,
  },
  {
    name: 'Fernando Soto',
    service: 'Implantología',
    text: 'Me colocaron un implante de titanio hace 3 años y funciona perfectamente. La inversión más importante que he hecho por mi salud. Recomiendo ampliamente la clínica.',
    rating: 5,
  },
  {
    name: 'Aric Johnson',
    service: 'Endodontics',
    text: 'Came in for a root canal and left completely pain-free. Dr. Osorio was precise and reassuring throughout. Would recommend this clinic without hesitation.',
    rating: 5,
  },
  {
    name: 'Javier Navarro',
    service: 'Implantología',
    text: 'La atención personalizada y el nivel técnico de los especialistas es notable. Una clínica de referencia en Bogotá con un equipo humano excepcional.',
    rating: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="currentColor" className="text-[#C8974A]">
          <path d="M7 1L8.75 5.25L13.5 5.75L10.25 8.75L11.25 13L7 10.75L2.75 13L3.75 8.75L0.5 5.75L5.25 5.25L7 1Z"/>
        </svg>
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const t = useTranslations('testimonials');

  return (
    <section className="bg-[#F7F3EE] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-xl mb-16">
          <span className="text-[#C8974A] text-sm font-semibold uppercase tracking-widest block mb-3">
            {t('label')}
          </span>
          <h2 className="text-display text-[#1B2A4A] text-4xl lg:text-5xl font-light mb-4">
            {t('title')}
          </h2>
          <p className="text-[#6B7280] text-lg leading-relaxed">
            {t('subtitle')}
          </p>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="break-inside-avoid bg-white rounded-2xl p-6 border border-[#E5E0D8] hover:border-[#C8974A]/30 hover:shadow-[0_4px_24px_rgba(27,42,74,0.07)] transition-all duration-300"
            >
              <Stars count={item.rating} />
              <p className="text-[#1B2A4A]/80 text-base leading-relaxed mt-4 mb-5">
                "{item.text}"
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-[#E5E0D8]">
                <div className="w-9 h-9 rounded-full bg-[#1B2A4A] flex items-center justify-center shrink-0">
                  <span className="text-white text-xs font-medium">
                    {item.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                  </span>
                </div>
                <div>
                  <p className="text-[#1B2A4A] font-medium text-sm">{item.name}</p>
                  <p className="text-[#C8974A] text-xs">{item.service}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
