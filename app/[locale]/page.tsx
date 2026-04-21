import type { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { TrustBar } from '@/components/sections/TrustBar';
import { WhyUsSection } from '@/components/sections/WhyUsSection';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { StatsSection } from '@/components/sections/StatsSection';
import { DoctorsPreview } from '@/components/sections/DoctorsPreview';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { CtaSection } from '@/components/sections/CtaSection';
import { JsonLd } from '@/lib/schema-markup';

export const metadata: Metadata = {
  title: 'Clínica Colombiana de Prótesis Dentales | Bogotá',
  description:
    'Especialistas en rehabilitación oral, implantología, endodoncia, periodoncia y ortodoncia en Bogotá. 20 años de experiencia. Reserva tu cita hoy.',
};

const clinicSchema = {
  '@context': 'https://schema.org',
  '@type': ['MedicalClinic', 'Dentist'],
  name: 'Clínica Colombiana de Prótesis Dentales',
  description: 'Especialistas en rehabilitación oral e implantología en Bogotá',
  url: 'https://clinicacolombiana.com',
  telephone: ['+573025555911', '+573005515669'],
  email: 'clinica.colombianadeprotesisdentales@hotmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Carrera 58 No. 137-34, Pisos 1-2',
    addressLocality: 'Bogotá',
    addressRegion: 'Cundinamarca',
    addressCountry: 'CO',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 4.7458,
    longitude: -74.0571,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '09:00',
      closes: '13:00',
    },
  ],
  foundingDate: '2006',
  medicalSpecialty: [
    'Oral Rehabilitation',
    'Implantology',
    'Endodontics',
    'Periodontics',
    'Orthodontics',
  ],
  sameAs: [
    'https://instagram.com/clinicadeprotesis',
    'https://tiktok.com/@ccpd264',
  ],
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <>
      <JsonLd data={clinicSchema} />
      <Hero />
      <TrustBar />
      <WhyUsSection />
      <ServicesGrid />
      <StatsSection />
      <DoctorsPreview />
      <TestimonialsSection />
      <CtaSection />
    </>
  );
}
