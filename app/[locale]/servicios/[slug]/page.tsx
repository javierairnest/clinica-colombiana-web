import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/lib/schema-markup';

export const dynamic = 'force-dynamic';

const servicesData: Record<string, {
  name_es: string; name_en: string; icon: string;
  desc_es: string; desc_en: string;
  treatments: { name: string; desc: string }[];
  benefits: { title: string; desc: string }[];
  specialists: { name: string; specialty: string; slug: string }[];
}> = {
  'rehabilitacion-oral': {
    name_es: 'Rehabilitación Oral', name_en: 'Oral Rehabilitation', icon: '◈',
    desc_es: 'Combinamos múltiples tratamientos para restaurar la función masticatoria, la estética y la salud general de tu boca. Cada plan es personalizado y coordinado por un equipo multidisciplinario.',
    desc_en: 'We combine multiple treatments to restore chewing function, aesthetics and general oral health. Each plan is personalized and coordinated by a multidisciplinary team.',
    treatments: [
      { name: 'Prótesis híbridas', desc: 'Rehabilitación fija sobre implantes para casos de edentulismo completo' },
      { name: 'Sobredentaduras', desc: 'Prótesis removibles asistidas por implantes con mayor retención' },
      { name: 'Coronas de zirconio', desc: 'Restauraciones metal-free de alta resistencia y estética superior' },
      { name: 'Carillas dentales', desc: 'Láminas cerámicas ultrafinas para corregir color, forma y tamaño' },
      { name: 'Diseño de sonrisa', desc: 'Planificación estética personalizada con previsualización digital' },
      { name: 'Blanqueamiento dental', desc: 'Tratamiento profesional en consultorio para resultados inmediatos' },
    ],
    benefits: [
      { title: 'Masticación', desc: 'Recupera la capacidad de comer sin limitaciones' },
      { title: 'Estética', desc: 'Corrige forma, color y alineación para una sonrisa armoniosa' },
      { title: 'Prevención', desc: 'Evita complicaciones futuras al resolver los problemas actuales' },
      { title: 'Autoconfianza', desc: 'Mejora la autoestima y el bienestar emocional' },
    ],
    specialists: [
      { name: 'Dra. Francy Figueroa', specialty: 'Implantología Oral', slug: 'francy-figueroa' },
      { name: 'Dr. Fausto Alarcón Figueroa', specialty: 'Rehabilitación Oral', slug: 'fausto-alarcon' },
      { name: 'Dra. María Camila Velásquez', specialty: 'Rehabilitación Oral', slug: 'maria-camila-velasquez' },
    ],
  },
  'implantologia': {
    name_es: 'Implantología', name_en: 'Implantology', icon: '◎',
    desc_es: 'Los implantes de titanio actúan como raíces artificiales que se integran al hueso para soportar prótesis fijas o removibles. La solución más completa para la pérdida dental.',
    desc_en: 'Titanium implants act as artificial roots that integrate with the bone to support fixed or removable prostheses.',
    treatments: [
      { name: 'Colocación de implantes', desc: 'Sustitución de raíces dentales naturales con fundaciones de titanio' },
      { name: 'Elevación de seno maxilar', desc: 'Procedimiento quirúrgico para recuperar altura ósea en la zona posterior superior' },
      { name: 'Regeneración ósea', desc: 'Técnicas avanzadas para restaurar el volumen óseo perdido' },
      { name: 'Extracciones preparatorias', desc: 'Extracción controlada de dientes no recuperables como preparación para la rehabilitación' },
    ],
    benefits: [
      { title: 'Permanencia', desc: 'Solución a largo plazo con alta tasa de éxito clínico' },
      { title: 'Función natural', desc: 'Recupera la capacidad de comer, reír y vivir sin limitaciones' },
      { title: 'Preservación ósea', desc: 'Previene la reabsorción del hueso que ocurre con la pérdida dental' },
      { title: 'Estética', desc: 'Resultado de aspecto completamente natural' },
    ],
    specialists: [
      { name: 'Dra. Francy Figueroa', specialty: 'Implantología Oral', slug: 'francy-figueroa' },
    ],
  },
  'endodoncia': {
    name_es: 'Endodoncia', name_en: 'Endodontics', icon: '⬡',
    desc_es: 'El tratamiento de conductos permite conservar dientes afectados por caries profundas, fracturas o trauma. Limpiamos, desinfectamos y sellamos el interior del diente eliminando la infección.',
    desc_en: 'Root canal treatment preserves teeth affected by deep cavities, fractures or trauma.',
    treatments: [
      { name: 'Tratamiento de conductos', desc: 'Tratamiento de dientes unirradiculares y multirradiculares' },
      { name: 'Cirugía apical', desc: 'Intervención quirúrgica que elimina infecciones persistentes en el ápice radicular' },
      { name: 'Blanqueamiento intracameral', desc: 'Aclara dientes oscurecidos desde el interior tras tratamiento de conductos' },
    ],
    benefits: [
      { title: 'Conservación', desc: 'Preserva el diente natural evitando la extracción' },
      { title: 'Alivio del dolor', desc: 'Elimina la infección y detiene la progresión del daño' },
      { title: 'Función', desc: 'Mantiene la capacidad masticatoria y el habla' },
      { title: 'Salud integral', desc: 'Previene complicaciones como pérdida ósea' },
    ],
    specialists: [
      { name: 'Dra. Laura Sofía Osorio', specialty: 'Endodoncia', slug: 'laura-sofia-osorio' },
    ],
  },
  'periodoncia': {
    name_es: 'Periodoncia', name_en: 'Periodontics', icon: '◇',
    desc_es: 'La especialidad que previene, diagnostica y trata las enfermedades de los tejidos de soporte: encía, hueso y ligamentos. Las encías sanas son la base de una sonrisa fuerte.',
    desc_en: 'The specialty that prevents, diagnoses and treats diseases of the supporting tissues: gums, bone and ligaments.',
    treatments: [
      { name: 'Raspado y alisado radicular', desc: 'Limpieza profunda subgingival para eliminar sarro y bacterias de las raíces' },
      { name: 'Cirugía periodontal', desc: 'Acceso directo a áreas profundas para eliminar depósitos bacterianos' },
      { name: 'Alargamiento de corona', desc: 'Remodelación de encía y hueso para exponer más estructura dental' },
      { name: 'Injertos de tejido conectivo', desc: 'Cobertura quirúrgica de raíces expuestas y corrección de recesiones gingivales' },
    ],
    benefits: [
      { title: 'Salud gingival', desc: 'Elimina infección y detiene la destrucción ósea' },
      { title: 'Conservación dental', desc: 'Preserva los dientes en boca más tiempo' },
      { title: 'Estética', desc: 'Corrige líneas de sonrisa irregulares' },
      { title: 'Implantes exitosos', desc: 'Las encías sanas son requisito para implantes a largo plazo' },
    ],
    specialists: [
      { name: 'Dr. Sebastián Bernal', specialty: 'Periodoncia', slug: 'sebastian-bernal' },
    ],
  },
  'ortodoncia': {
    name_es: 'Ortodoncia', name_en: 'Orthodontics', icon: '△',
    desc_es: 'Va mucho más allá de la estética. Corregimos la posición de dientes y mandíbula para mejorar la función, facilitar la higiene y optimizar funciones vitales como la masticación y el habla.',
    desc_en: 'Goes far beyond aesthetics. We correct the position of teeth and jaw to improve function, facilitate hygiene and optimize vital functions.',
    treatments: [
      { name: 'Brackets metálicos', desc: 'El sistema más probado y económico. Corrige casos simples a complejos' },
      { name: 'Brackets cerámicos', desc: 'Alternativa discreta que se mimetiza con el color natural del diente' },
      { name: 'Alineadores invisibles', desc: 'Solución más innovadora con alineadores transparentes removibles' },
    ],
    benefits: [
      { title: 'Higiene', desc: 'Dientes alineados son más fáciles de limpiar' },
      { title: 'Salud periodontal', desc: 'Reduce el riesgo de enfermedad de las encías' },
      { title: 'Función', desc: 'Optimiza la masticación y el habla' },
      { title: 'Autoestima', desc: 'Mejora la armonía de la sonrisa y la confianza' },
    ],
    specialists: [
      { name: 'Dra. María Camila del Castillo', specialty: 'Ortodoncia', slug: 'maria-camila-del-castillo' },
      { name: 'Dra. Soraya Serna', specialty: 'Ortodoncia', slug: 'soraya-serna' },
    ],
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData[slug];
  if (!service) return {};
  return {
    title: service.name_es,
    description: service.desc_es.slice(0, 155),
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug } = await params;
  const service = servicesData[slug];
  if (!service) notFound();

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: service.name_es,
    description: service.desc_es,
    procedureType: 'https://health-lifesci.schema.org/Therapeutic',
    bodyLocation: 'Mouth',
    followup: 'Consultar con el especialista',
    provider: {
      '@type': 'MedicalClinic',
      name: 'Clínica Colombiana de Prótesis Dentales',
      url: 'https://clinicacolombiana.com',
    },
  };

  return (
    <>
      <JsonLd data={schema} />

      {/* Hero */}
      <section className="bg-[#1B2A4A] pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Link href="/servicios" className="inline-flex items-center gap-2 text-white/50 hover:text-[#C8974A] text-sm mb-8 transition-colors">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Servicios
          </Link>
          <div className="flex items-start gap-6">
            <span className="text-[#C8974A] text-4xl mt-1">{service.icon}</span>
            <div>
              <h1 className="text-display text-white text-5xl lg:text-6xl font-light leading-tight mb-4">
                {service.name_es}
              </h1>
              <p className="text-white/60 text-lg max-w-2xl leading-relaxed">{service.desc_es}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F3EE] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-14">
            {/* Treatments */}
            <div>
              <h2 className="text-display text-[#1B2A4A] text-3xl font-light mb-8">
                Tratamientos incluidos
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.treatments.map((t) => (
                  <div key={t.name} className="bg-white rounded-xl p-6 border border-[#E5E0D8]">
                    <h3 className="text-[#1B2A4A] font-medium mb-2">{t.name}</h3>
                    <p className="text-[#6B7280] text-sm leading-relaxed">{t.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div>
              <h2 className="text-display text-[#1B2A4A] text-3xl font-light mb-8">
                Beneficios del tratamiento
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {service.benefits.map((b) => (
                  <div key={b.title} className="flex gap-4">
                    <div className="w-2 h-2 rounded-full bg-[#C8974A] mt-2 shrink-0" />
                    <div>
                      <h3 className="text-[#1B2A4A] font-medium mb-1">{b.title}</h3>
                      <p className="text-[#6B7280] text-sm leading-relaxed">{b.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Specialists */}
            <div className="bg-white rounded-2xl p-6 border border-[#E5E0D8]">
              <h3 className="text-[#1B2A4A] font-semibold text-sm uppercase tracking-widest mb-5">
                Especialistas
              </h3>
              {service.specialists.map((s) => (
                <Link
                  key={s.slug}
                  href={`/doctores/${s.slug}`}
                  className="flex items-center gap-3 py-3 border-b border-[#E5E0D8] last:border-0 hover:text-[#C8974A] transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#F7F3EE] flex items-center justify-center shrink-0">
                    <span className="text-[#1B2A4A] text-sm font-medium">
                      {s.name.split(' ').slice(-1)[0][0]}
                    </span>
                  </div>
                  <div>
                    <p className="text-[#1A1A1A] text-sm font-medium group-hover:text-[#C8974A] transition-colors">{s.name}</p>
                    <p className="text-[#6B7280] text-xs">{s.specialty}</p>
                  </div>
                </Link>
              ))}
            </div>

            {/* CTA */}
            <div className="bg-[#1B2A4A] rounded-2xl p-6 text-white">
              <h3 className="text-display text-xl font-light mb-3">¿Listo para empezar?</h3>
              <p className="text-white/60 text-sm mb-5 leading-relaxed">
                Agenda tu evaluación gratuita y recibe un plan de tratamiento personalizado.
              </p>
              <Link
                href="/reservar"
                className="block text-center bg-[#C8974A] text-white py-3 px-5 rounded-lg text-sm font-medium hover:bg-[#B8843A] transition-colors"
              >
                Reservar Cita
              </Link>
              <a
                href="https://wa.me/573005515669"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center border border-white/20 text-white/70 py-3 px-5 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors mt-3"
              >
                Consultar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
