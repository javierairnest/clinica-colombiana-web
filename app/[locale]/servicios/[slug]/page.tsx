import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/lib/schema-markup';
import { ServiceIcon } from '@/components/icons/ServiceIcon';

export const dynamic = 'force-dynamic';

const allServices = [
  { slug: 'rehabilitacion-oral', name_es: 'Rehabilitación Oral' },
  { slug: 'implantologia',       name_es: 'Implantología' },
  { slug: 'endodoncia',          name_es: 'Endodoncia' },
  { slug: 'periodoncia',         name_es: 'Periodoncia' },
  { slug: 'ortodoncia',          name_es: 'Ortodoncia' },
];

const servicesData: Record<string, {
  name_es: string; name_en: string; icon: string; subtitle: string;
  desc_es: string; videoId: string | null;
  process: { step: string; title: string; desc: string }[];
  treatments: { name: string; desc: string }[];
  benefits: { title: string; desc: string }[];
  faq: { q: string; a: string }[];
  specialists: { name: string; specialty: string; slug: string; photo: string | null }[];
}> = {
  'rehabilitacion-oral': {
    name_es: 'Rehabilitación Oral',
    name_en: 'Oral Rehabilitation',
    icon: '◈',
    subtitle: 'Restaurando función, armonía y confianza en tu sonrisa',
    desc_es: 'La sonrisa es clave para la seguridad y el bienestar. El desgaste, la pérdida de dientes o problemas estructurales no solo afectan la estética, sino también la masticación, el habla y la salud general. La Rehabilitación Oral recupera de forma integral la salud y funcionalidad de la boca mediante planes personalizados y coordinados por un equipo multidisciplinario.',
    videoId: 'M3AzetkJO74',
    process: [
      { step: '01', title: 'Evaluación completa', desc: 'Diagnóstico clínico y radiográfico de dientes, encías, mordida y estructura ósea.' },
      { step: '02', title: 'Plan personalizado', desc: 'Diseño del plan de tratamiento coordinado entre especialistas según tus necesidades.' },
      { step: '03', title: 'Tratamientos graduales', desc: 'Ejecución en el orden óptimo para maximizar función, estética y durabilidad.' },
      { step: '04', title: 'Seguimiento', desc: 'Controles periódicos para garantizar la salud y longevidad de los resultados.' },
    ],
    treatments: [
      { name: 'Prótesis híbridas', desc: 'Rehabilitación fija sobre implantes que reemplaza dientes y tejido gingival en casos de edentulismo completo.' },
      { name: 'Sobredentaduras', desc: 'Prótesis removibles asistidas por implantes para mayor estabilidad y confort.' },
      { name: 'Coronas de zirconio', desc: 'Restauraciones metal-free de alta resistencia con aspecto completamente natural.' },
      { name: 'Carillas dentales', desc: 'Láminas cerámicas ultrafinas para corregir color, forma y tamaño de forma mínimamente invasiva.' },
      { name: 'Diseño de sonrisa', desc: 'Planificación estética personalizada basada en tus rasgos faciales, con previsualización digital.' },
      { name: 'Blanqueamiento dental', desc: 'Tratamiento profesional en consultorio para resultados inmediatos y duraderos.' },
    ],
    benefits: [
      { title: 'Masticación', desc: 'Recupera la capacidad de comer sin limitaciones, mejorando la digestión.' },
      { title: 'Estética', desc: 'Corrige forma, color y alineación para una sonrisa armoniosa.' },
      { title: 'Prevención', desc: 'Evita complicaciones futuras al resolver los problemas actuales.' },
      { title: 'Autoconfianza', desc: 'Mejora la autoestima y el bienestar emocional.' },
      { title: 'Habla', desc: 'Soluciona dificultades fonéticas causadas por la posición o falta de dientes.' },
      { title: 'Calidad de vida', desc: 'Mejora el bienestar físico, emocional y social del paciente.' },
    ],
    faq: [
      {
        q: '¿Qué es la rehabilitación oral?',
        a: 'Es una especialidad odontológica de enfoque integral que recupera la función, la estabilidad y la estética de la boca. Se recomienda en casos de pérdida dental, desgaste, alteraciones en la mordida o cuando existen múltiples afectaciones que requieren un plan coordinado.',
      },
      {
        q: '¿La rehabilitación oral es solo para estética?',
        a: 'No. Su objetivo principal es restaurar la función masticatoria, la estabilidad estructural y la salud oral. Una rehabilitación bien planificada permite masticar correctamente, hablar con mayor claridad y prevenir complicaciones futuras.',
      },
      {
        q: '¿Qué tratamientos puede incluir?',
        a: 'Dependiendo del caso, puede incluir prótesis sobre implantes, coronas de zirconio, prótesis removibles de alta estética, carillas dentales, diseño de sonrisa o blanqueamiento dental. Cada plan se define tras una evaluación clínica completa.',
      },
      {
        q: '¿Cómo se planifica el tratamiento?',
        a: 'El plan se diseña de forma individual, evaluando dientes, encías, estructura ósea, mordida y necesidades funcionales y estéticas. El objetivo es integrar todos los componentes del sistema oral para lograr resultados duraderos y armónicos.',
      },
    ],
    specialists: [
      { name: 'Dra. Francy Figueroa', specialty: 'Implantología Oral', slug: 'francy-figueroa', photo: '/images/doctors/francy-figueroa.jpg' },
      { name: 'Dr. Fausto Alarcón Figueroa', specialty: 'Rehabilitación Oral', slug: 'fausto-alarcon', photo: '/images/doctors/fausto-alarcon.jpg' },
      { name: 'Dra. María Camila Velásquez', specialty: 'Rehabilitación Oral', slug: 'maria-camila-velasquez', photo: '/images/doctors/camila-velasquez.jpg' },
    ],
  },

  'implantologia': {
    name_es: 'Implantología',
    name_en: 'Implantology',
    icon: '◎',
    subtitle: 'La libertad de volver a comer, reír y vivir sin límites',
    desc_es: 'La pérdida de dientes provoca el desplazamiento de piezas vecinas, altera la mordida y genera desgaste articular. Los implantes de titanio son la solución más completa: se integran al hueso y soportan prótesis fijas o removibles con resultados completamente naturales y a largo plazo.',
    videoId: '6frGJ8S1zs8',
    process: [
      { step: '01', title: 'Evaluación ósea', desc: 'TAC y radiografías para analizar el volumen óseo disponible y planificar la cirugía con precisión.' },
      { step: '02', title: 'Colocación del implante', desc: 'Cirugía ambulatoria bajo anestesia local donde se coloca la raíz de titanio en el hueso.' },
      { step: '03', title: 'Oseointegración', desc: 'Periodo de 3 a 6 meses en que el implante se integra completamente al tejido óseo.' },
      { step: '04', title: 'Corona definitiva', desc: 'Colocación de la prótesis sobre el implante para restaurar función y estética.' },
    ],
    treatments: [
      { name: 'Colocación de implantes', desc: 'Raíces artificiales de titanio que se integran al hueso para soporte permanente.' },
      { name: 'Elevación de seno maxilar', desc: 'Procedimiento para recuperar la altura ósea necesaria en la zona posterior superior.' },
      { name: 'Regeneración ósea', desc: 'Técnicas avanzadas para restaurar el volumen óseo perdido, previo a la colocación del implante.' },
      { name: 'Extracciones preparatorias', desc: 'Extracción controlada de dientes no recuperables como preparación para la rehabilitación.' },
    ],
    benefits: [
      { title: 'Permanencia', desc: 'Solución a largo plazo con tasa de éxito clínico superior al 95% a 10 años.' },
      { title: 'Función natural', desc: 'Recupera la capacidad de comer, reír y vivir sin limitaciones.' },
      { title: 'Preservación ósea', desc: 'Previene la reabsorción del hueso que ocurre inevitablemente con la pérdida dental.' },
      { title: 'Estética', desc: 'Resultado de aspecto completamente natural, indistinguible del diente original.' },
    ],
    faq: [
      {
        q: '¿Qué es un implante dental?',
        a: 'Es un dispositivo de titanio que actúa como una raíz artificial, integrándose al hueso para soportar prótesis fijas o removibles. Los sistemas de conexión interna ofrecen la mayor estabilidad y éxito clínico a largo plazo.',
      },
      {
        q: '¿Cuánto tiempo dura el proceso completo?',
        a: 'Desde la colocación del implante hasta la corona definitiva suelen pasar entre 3 y 6 meses, dependiendo del volumen óseo disponible y si se requieren procedimientos previos como injertos o elevación de seno.',
      },
      {
        q: '¿El procedimiento es doloroso?',
        a: 'La cirugía se realiza bajo anestesia local, por lo que no se siente dolor durante el procedimiento. El postoperatorio puede generar molestias leves durante 2 o 3 días, controlables con analgésicos convencionales.',
      },
      {
        q: '¿Cuánto duran los implantes?',
        a: 'Con los cuidados adecuados —buena higiene oral, controles periódicos y sin tabaco— los implantes pueden durar toda la vida. La tasa de éxito a 10 años supera el 95% en la mayoría de los estudios clínicos.',
      },
    ],
    specialists: [
      { name: 'Dra. Francy Figueroa', specialty: 'Implantología Oral', slug: 'francy-figueroa', photo: '/images/doctors/francy-figueroa.jpg' },
    ],
  },

  'endodoncia': {
    name_es: 'Endodoncia',
    name_en: 'Endodontics',
    icon: '⬡',
    subtitle: 'El tratamiento para salvar tus dientes — porque merecen una segunda oportunidad',
    desc_es: 'La endodoncia permite conservar piezas dentales afectadas por caries profundas, fracturas o traumatismos. Al eliminar la pulpa dental infectada o inflamada, se detiene el dolor y se evita la pérdida ósea, eliminando la necesidad de extracciones o implantes. Conservar el diente natural siempre es la mejor opción.',
    videoId: null,
    process: [
      { step: '01', title: 'Diagnóstico', desc: 'Radiografías y evaluación clínica para determinar el estado de la pulpa y los conductos radiculares.' },
      { step: '02', title: 'Anestesia y apertura', desc: 'Bloqueo anestésico completo y apertura de la cámara pulpar del diente.' },
      { step: '03', title: 'Limpieza y desinfección', desc: 'Eliminación del tejido infectado y desinfección completa de todos los conductos.' },
      { step: '04', title: 'Sellado y restauración', desc: 'Obturación de los conductos y restauración del diente con corona o resina.' },
    ],
    treatments: [
      { name: 'Tratamiento de conductos', desc: 'Limpieza, desinfección y sellado de dientes unirradiculares y multirradiculares.' },
      { name: 'Cirugía apical', desc: 'Intervención quirúrgica que elimina infecciones persistentes en el extremo de la raíz.' },
      { name: 'Blanqueamiento intracameral', desc: 'Aclara desde el interior dientes que se oscurecieron tras perder su vitalidad.' },
    ],
    benefits: [
      { title: 'Conservación', desc: 'Preserva el diente natural, evitando la extracción y tratamientos más invasivos.' },
      { title: 'Alivio del dolor', desc: 'Elimina la infección y detiene la progresión del daño de forma definitiva.' },
      { title: 'Función', desc: 'Mantiene la capacidad masticatoria y el habla normales.' },
      { title: 'Salud integral', desc: 'Previene complicaciones como pérdida ósea e infecciones sistémicas.' },
    ],
    faq: [
      {
        q: '¿Qué es la endodoncia?',
        a: 'Es el procedimiento de limpieza, desinfección y sellado del interior del diente. Cuando la pulpa dental —nervios y vasos sanguíneos— se infecta o inflama, la endodoncia elimina el tejido dañado y sella el conducto para evitar reinfecciones.',
      },
      {
        q: '¿Cuándo se recomienda el tratamiento?',
        a: 'Se recomienda ante caries profundas, fracturas, golpes o infecciones que han comprometido el nervio. Los síntomas más frecuentes son dolor, sensibilidad prolongada al frío/calor o cambio de color del diente. En algunos casos la infección avanza sin molestias evidentes.',
      },
      {
        q: '¿La endodoncia permite conservar el diente natural?',
        a: 'Sí. Su principal objetivo es salvar el diente afectado y mantenerlo funcional en boca. Al tratar la infección a tiempo se evita la extracción y la necesidad de recurrir posteriormente a implantes u otras rehabilitaciones.',
      },
      {
        q: '¿Es un tratamiento doloroso?',
        a: 'Contrario a la creencia popular, la endodoncia se realiza bajo anestesia local y es prácticamente indolora. De hecho, el tratamiento elimina el dolor causado por la infección. Las molestias postoperatorias son leves y ceden con analgésicos comunes.',
      },
    ],
    specialists: [
      { name: 'Dra. Laura Sofía Osorio', specialty: 'Endodoncia', slug: 'laura-sofia-osorio', photo: '/images/doctors/sofia.jpg' },
    ],
  },

  'periodoncia': {
    name_es: 'Periodoncia',
    name_en: 'Periodontics',
    icon: '◇',
    subtitle: 'Encías saludables — la base de una sonrisa fuerte',
    desc_es: 'La salud de las encías es el pilar de una boca funcional. La periodoncia previene, diagnostica y trata las enfermedades de los tejidos de soporte —encía, hueso y ligamentos— que sostienen tus dientes. Ignorar síntomas como el sangrado conduce, a largo plazo, a la pérdida irreversible de piezas dentales.',
    videoId: 'iYElWMiFFmY',
    process: [
      { step: '01', title: 'Diagnóstico periodontal', desc: 'Sondaje y radiografías para evaluar la profundidad de las bolsas y el nivel óseo.' },
      { step: '02', title: 'Tratamiento no quirúrgico', desc: 'Raspado y alisado radicular para eliminar sarro y bacterias subgingivales.' },
      { step: '03', title: 'Reevaluación', desc: 'Control a las 4–6 semanas para valorar la respuesta al tratamiento inicial.' },
      { step: '04', title: 'Mantenimiento', desc: 'Controles periódicos cada 3–6 meses para preservar la salud lograda.' },
    ],
    treatments: [
      { name: 'Raspado y alisado radicular', desc: 'Limpieza profunda subgingival para eliminar sarro y bacterias de las raíces dentales.' },
      { name: 'Cirugía periodontal', desc: 'Acceso directo a zonas profundas para eliminar depósitos bacterianos inaccesibles.' },
      { name: 'Alargamiento de corona', desc: 'Remodelación de encía y hueso para exponer mayor estructura dental.' },
      { name: 'Injertos de tejido conectivo', desc: 'Cobertura quirúrgica de raíces expuestas y corrección de recesiones gingivales.' },
    ],
    benefits: [
      { title: 'Salud gingival', desc: 'Elimina la infección y detiene la destrucción ósea progresiva.' },
      { title: 'Conservación dental', desc: 'Preserva los dientes en boca por mucho más tiempo.' },
      { title: 'Estética', desc: 'Corrige líneas de sonrisa irregulares causadas por encías inflamadas.' },
      { title: 'Implantes exitosos', desc: 'Las encías sanas son requisito fundamental para la longevidad de los implantes.' },
    ],
    faq: [
      {
        q: '¿Cuáles son los síntomas de enfermedad periodontal?',
        a: 'Los síntomas más comunes son sangrado al cepillar, encías rojas o inflamadas, mal aliento persistente, sensibilidad dental, encías que se retraen y dientes que se mueven. En estadios avanzados puede haber pérdida dental.',
      },
      {
        q: '¿Cuál es la diferencia entre gingivitis y periodontitis?',
        a: 'La gingivitis es inflamación superficial de la encía, reversible con tratamiento y buena higiene. La periodontitis es una infección que ya destruyó el hueso y los ligamentos de soporte; se puede tratar, pero el hueso perdido no se recupera completamente.',
      },
      {
        q: '¿El tratamiento periodontal duele?',
        a: 'El raspado y alisado se realiza bajo anestesia local, por lo que no se siente dolor durante el procedimiento. Es normal sentir cierta sensibilidad en los días siguientes, que cede rápidamente.',
      },
      {
        q: '¿Qué relación existe entre las encías y los implantes?',
        a: 'La salud periodontal es un requisito fundamental para el éxito a largo plazo de los implantes. Un paciente con periodontitis activa tiene mayor riesgo de periimplantitis (infección alrededor del implante), por lo que la enfermedad debe controlarse antes de cualquier cirugía.',
      },
    ],
    specialists: [
      { name: 'Dr. Sebastián Bernal', specialty: 'Periodoncia', slug: 'sebastian-bernal', photo: '/images/doctors/sebastian-bernal.jpg' },
    ],
  },

  'ortodoncia': {
    name_es: 'Ortodoncia',
    name_en: 'Orthodontics',
    icon: '△',
    subtitle: 'Mucho más que estética: función, higiene y armonía',
    desc_es: 'La ortodoncia va mucho más allá de una sonrisa bonita. Corregimos la posición de dientes y mandíbula para mejorar la función masticatoria, facilitar la higiene y optimizar funciones vitales como el habla. Cada caso se planifica con tecnología digital para resultados predecibles y duraderos.',
    videoId: 'ioxEDgYAdVs',
    process: [
      { step: '01', title: 'Diagnóstico digital', desc: 'Fotografías, modelos 3D, cefalometría y registros oclusales para planificar el caso.' },
      { step: '02', title: 'Plan de tratamiento', desc: 'Selección del sistema más adecuado y presentación de objetivos con simulación digital.' },
      { step: '03', title: 'Ajustes periódicos', desc: 'Visitas cada 4–8 semanas para activar el movimiento dental controlado.' },
      { step: '04', title: 'Retención', desc: 'Colocación de retenedores para estabilizar los resultados a largo plazo.' },
    ],
    treatments: [
      { name: 'Brackets metálicos', desc: 'El sistema más probado y versátil. Corrige desde casos simples hasta los más complejos.' },
      { name: 'Brackets cerámicos', desc: 'Alternativa estética que se mimetiza con el color natural del diente.' },
      { name: 'Alineadores invisibles', desc: 'Tratamiento con alineadores transparentes removibles, sin brackets ni alambres visibles.' },
    ],
    benefits: [
      { title: 'Higiene', desc: 'Los dientes alineados son más fáciles de limpiar, reduciendo el riesgo de caries.' },
      { title: 'Salud periodontal', desc: 'Reduce el riesgo de enfermedad de las encías a largo plazo.' },
      { title: 'Función', desc: 'Optimiza la masticación, el habla y la distribución de fuerzas en la mordida.' },
      { title: 'Autoestima', desc: 'Mejora la armonía de la sonrisa y la confianza personal.' },
    ],
    faq: [
      {
        q: '¿A qué edad se puede comenzar el tratamiento?',
        a: 'La ortodoncia puede realizarse a cualquier edad. En niños se recomienda una primera evaluación alrededor de los 7 años para detectar problemas tempranos. En adultos no hay límite de edad, aunque el tiempo de tratamiento puede ser algo mayor.',
      },
      {
        q: '¿Cuánto dura el tratamiento?',
        a: 'Depende de la complejidad del caso. En promedio, el tratamiento activo dura entre 18 y 24 meses. Casos simples pueden resolverse en 12 meses; casos complejos pueden requerir hasta 36 meses.',
      },
      {
        q: '¿Cuál es la diferencia entre brackets y alineadores invisibles?',
        a: 'Los brackets están pegados al diente y ejercen fuerza continua; son ideales para casos complejos. Los alineadores son removibles, más cómodos y casi invisibles, pero requieren disciplina en su uso —mínimo 22 horas diarias para obtener resultados.',
      },
      {
        q: '¿Qué ocurre al terminar el tratamiento?',
        a: 'Al finalizar el tratamiento activo es fundamental el uso de retenedores (fijos o removibles) para mantener los resultados. Sin retención, los dientes tienden a volver gradualmente a su posición original.',
      },
    ],
    specialists: [
      { name: 'Dra. María Camila del Castillo', specialty: 'Ortodoncia', slug: 'maria-camila-del-castillo', photo: '/images/doctors/camila-del-castillo.jpg' },
      { name: 'Dra. Soraya Serna', specialty: 'Ortodoncia', slug: 'soraya-serna', photo: null },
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
    title: `${service.name_es} en Bogotá — Clínica Colombiana`,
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

  const related = allServices.filter((s) => s.slug !== slug);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: service.name_es,
    description: service.desc_es,
    procedureType: 'https://health-lifesci.schema.org/Therapeutic',
    bodyLocation: 'Mouth',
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
          <Link
            href="/servicios"
            className="inline-flex items-center gap-2 text-white/50 hover:text-[#C8974A] text-sm mb-8 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Todos los servicios
          </Link>
          <div className="flex items-start gap-6">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-[#C8974A] shrink-0 mt-1">
              <ServiceIcon slug={slug} size={26} />
            </div>
            <div>
              <h1 className="text-display text-white text-5xl lg:text-6xl font-light leading-tight mb-3">
                {service.name_es}
              </h1>
              <p className="text-[#C8974A] text-base font-medium mb-4">{service.subtitle}</p>
              <p className="text-white/60 text-xl max-w-2xl leading-relaxed">{service.desc_es}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Video — only if available */}
      {service.videoId && (
        <section className="bg-white py-16 lg:py-20">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-[#C8974A] text-sm font-semibold uppercase tracking-widest text-center mb-4">
              En video
            </p>
            <h2 className="text-display text-[#1B2A4A] text-3xl font-light text-center mb-10">
              ¿Cómo funciona la {service.name_es}?
            </h2>
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(27,42,74,0.15)]">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${service.videoId}?rel=0&modestbranding=1`}
                title={`Video sobre ${service.name_es}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </div>
        </section>
      )}

      {/* Process steps */}
      <section className="bg-[#F7F3EE] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-[#C8974A] text-sm font-semibold uppercase tracking-widest mb-3">El proceso</p>
          <h2 className="text-display text-[#1B2A4A] text-3xl font-light mb-12">
            ¿Cómo es el tratamiento?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.process.map((p, i) => (
              <div key={p.step} className="relative">
                {i < service.process.length - 1 && (
                  <div className="hidden lg:block absolute top-5 left-full w-full h-px bg-[#E5E0D8] -translate-x-6 z-0" />
                )}
                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-full bg-white border border-[#E5E0D8] flex items-center justify-center mb-4">
                    <span className="text-[#C8974A] text-sm font-semibold">{p.step}</span>
                  </div>
                  <h3 className="text-[#1B2A4A] font-semibold text-base mb-2">{p.title}</h3>
                  <p className="text-[#6B7280] text-base leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main: treatments + benefits + FAQ | sidebar */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">

            {/* Left: main content */}
            <div className="lg:col-span-2 space-y-16">

              {/* Treatments */}
              <div>
                <p className="text-[#C8974A] text-sm font-semibold uppercase tracking-widest mb-3">Tratamientos</p>
                <h2 className="text-display text-[#1B2A4A] text-3xl font-light mb-8">
                  ¿Qué incluye esta especialidad?
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.treatments.map((t) => (
                    <div
                      key={t.name}
                      className="bg-[#F7F3EE] rounded-xl p-6 border border-[#E5E0D8] hover:border-[#C8974A]/40 transition-colors"
                    >
                      <div className="w-6 h-0.5 bg-[#C8974A] mb-3" />
                      <h3 className="text-[#1B2A4A] font-semibold text-base mb-2">{t.name}</h3>
                      <p className="text-[#6B7280] text-base leading-relaxed">{t.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div>
                <p className="text-[#C8974A] text-sm font-semibold uppercase tracking-widest mb-3">Beneficios</p>
                <h2 className="text-display text-[#1B2A4A] text-3xl font-light mb-8">
                  ¿Qué puedes esperar?
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {service.benefits.map((b) => (
                    <div key={b.title} className="flex gap-4">
                      <div className="w-8 h-8 rounded-lg bg-[#C8974A]/10 flex items-center justify-center shrink-0 mt-0.5">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                          <path d="M2.5 7l3 3 6-6" stroke="#C8974A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-[#1B2A4A] font-semibold text-base mb-1">{b.title}</h3>
                        <p className="text-[#6B7280] text-sm leading-relaxed">{b.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ */}
              <div>
                <p className="text-[#C8974A] text-sm font-semibold uppercase tracking-widest mb-3">Preguntas frecuentes</p>
                <h2 className="text-display text-[#1B2A4A] text-3xl font-light mb-8">
                  Resolvemos tus dudas
                </h2>
                <div className="space-y-3">
                  {service.faq.map((item, i) => (
                    <details
                      key={i}
                      className="group bg-[#F7F3EE] rounded-xl border border-[#E5E0D8] overflow-hidden"
                    >
                      <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none select-none hover:bg-[#EFE9E0] transition-colors">
                        <span className="text-[#1B2A4A] font-medium text-base">{item.q}</span>
                        <svg
                          width="18" height="18" viewBox="0 0 18 18" fill="none"
                          className="shrink-0 text-[#C8974A] transition-transform duration-200 group-open:rotate-180"
                        >
                          <path d="M4 6.5l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </summary>
                      <div className="px-6 pb-5">
                        <p className="text-[#6B7280] text-base leading-relaxed">{item.a}</p>
                      </div>
                    </details>
                  ))}
                </div>
              </div>

            </div>

            {/* Right: sticky sidebar */}
            <div className="space-y-6 lg:sticky lg:top-8 lg:self-start">

              {/* Specialists */}
              <div className="bg-[#F7F3EE] rounded-2xl p-6 border border-[#E5E0D8]">
                <h3 className="text-[#1B2A4A] font-semibold text-sm uppercase tracking-widest mb-5">
                  Especialistas
                </h3>
                <div className="space-y-4">
                  {service.specialists.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/doctores/${s.slug}`}
                      className="flex items-center gap-3 group"
                    >
                      <div className="w-12 h-12 rounded-full overflow-hidden bg-[#E5E0D8] shrink-0">
                        {s.photo ? (
                          <Image
                            src={s.photo}
                            alt={s.name}
                            width={48}
                            height={48}
                            className="w-full h-full object-cover object-top"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="text-[#1B2A4A] text-sm font-medium">
                              {s.name.split(' ').slice(-1)[0][0]}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[#1A1A1A] text-sm font-medium group-hover:text-[#C8974A] transition-colors leading-snug">
                          {s.name}
                        </p>
                        <p className="text-[#6B7280] text-xs mt-0.5">{s.specialty}</p>
                      </div>
                      <svg
                        width="14" height="14" viewBox="0 0 14 14" fill="none"
                        className="shrink-0 ml-auto text-[#C8974A] opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </Link>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="bg-[#1B2A4A] rounded-2xl p-6 text-white">
                <h3 className="text-display text-xl font-light mb-2">¿Listo para empezar?</h3>
                <p className="text-white/60 text-sm mb-5 leading-relaxed">
                  Agenda tu evaluación y recibe un plan de tratamiento personalizado sin compromiso.
                </p>
                <Link
                  href="/reservar"
                  className="block text-center bg-[#C8974A] text-white py-3 px-5 rounded-lg text-sm font-medium hover:bg-[#B8843A] transition-colors mb-3"
                >
                  Reservar Cita
                </Link>
                <a
                  href="https://wa.me/573005515669"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 border border-white/20 text-white/70 py-3 px-5 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  Consultar por WhatsApp
                </a>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="bg-[#1B2A4A] py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-[#C8974A] text-sm font-semibold uppercase tracking-widest mb-3">Otras especialidades</p>
          <h2 className="text-display text-white text-2xl font-light mb-8">
            Descubre nuestros otros tratamientos
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {related.map((s) => (
              <Link
                key={s.slug}
                href={`/servicios/${s.slug}`}
                className="group flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#C8974A]/40 rounded-xl px-4 py-4 transition-all"
              >
                <span className="text-[#C8974A]"><ServiceIcon slug={s.slug} size={18} /></span>
                <span className="text-white/80 text-sm font-medium group-hover:text-white transition-colors">
                  {s.name_es}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
