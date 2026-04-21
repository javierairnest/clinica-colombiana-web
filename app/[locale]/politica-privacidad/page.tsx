import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de Privacidad — Clínica Colombiana de Prótesis Dentales',
  description: 'Política de tratamiento de datos personales de Clínica Colombiana de Prótesis Dentales, conforme a la Ley 1581 de 2012.',
};

export default function PoliticaPrivacidadPage() {
  return (
    <>
      <section className="bg-[#1B2A4A] pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <span className="text-[#C8974A] text-sm font-semibold uppercase tracking-widest block mb-4">
            Políticas institucionales
          </span>
          <h1 className="text-display text-white text-5xl lg:text-6xl font-light leading-tight">
            Política de Privacidad
          </h1>
        </div>
      </section>

      <section className="bg-[#F7F3EE] py-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 space-y-8">
          <div className="bg-white rounded-2xl p-8 lg:p-10 border border-[#E5E0D8]">
            <p className="text-[#6B7280] text-sm mb-6">
              En cumplimiento de la Ley 1581 de 2012 y del Decreto 1074 de 2015, Clínica Colombiana de Prótesis Dentales informa su política de tratamiento de datos personales.
            </p>
            <h2 className="text-display text-[#1B2A4A] text-2xl font-light mb-4">1. Responsable del tratamiento</h2>
            <p className="text-[#6B7280] leading-relaxed text-base">
              Clínica Colombiana de Prótesis Dentales, ubicada en la Carrera 58 No. 137-34, Pisos 1 y 2, Bogotá, Cundinamarca, Colombia. Correo electrónico: clinica.colombianadeprotesisdentales@hotmail.com. Teléfonos: 302-255-5911 / 300-551-5669.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 lg:p-10 border border-[#E5E0D8]">
            <h2 className="text-display text-[#1B2A4A] text-2xl font-light mb-4">2. Datos recopilados</h2>
            <p className="text-[#6B7280] leading-relaxed text-base mb-4">
              Recopilamos únicamente los datos necesarios para la prestación de nuestros servicios odontológicos:
            </p>
            <ul className="space-y-2 text-[#6B7280] text-base">
              {['Nombre completo', 'Número de teléfono', 'Correo electrónico', 'Historia clínica odontológica', 'Información de contacto de emergencia'].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C8974A] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-8 lg:p-10 border border-[#E5E0D8]">
            <h2 className="text-display text-[#1B2A4A] text-2xl font-light mb-4">3. Finalidades del tratamiento</h2>
            <ul className="space-y-3 text-[#6B7280] text-base">
              {[
                'Gestión de citas y seguimiento de tratamientos odontológicos.',
                'Elaboración y conservación de la historia clínica del paciente.',
                'Comunicación de resultados, recordatorios de citas y seguimiento post-tratamiento.',
                'Facturación y gestión administrativa.',
                'Cumplimiento de obligaciones legales ante autoridades sanitarias.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C8974A] mt-2 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-8 lg:p-10 border border-[#E5E0D8]">
            <h2 className="text-display text-[#1B2A4A] text-2xl font-light mb-4">4. Derechos del titular</h2>
            <p className="text-[#6B7280] leading-relaxed text-base mb-4">
              De conformidad con la Ley 1581 de 2012, el titular de los datos tiene derecho a:
            </p>
            <ul className="space-y-2 text-[#6B7280] text-base">
              {['Conocer, actualizar y rectificar sus datos personales.', 'Solicitar prueba de la autorización otorgada.', 'Ser informado sobre el uso de sus datos.', 'Presentar quejas ante la Superintendencia de Industria y Comercio.', 'Revocar la autorización y/o solicitar la supresión de sus datos.', 'Acceder gratuitamente a sus datos personales.'].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C8974A] mt-2 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-8 lg:p-10 border border-[#E5E0D8]">
            <h2 className="text-display text-[#1B2A4A] text-2xl font-light mb-4">5. Vigencia</h2>
            <p className="text-[#6B7280] leading-relaxed text-base">
              Los datos personales serán conservados durante el tiempo que sea necesario para cumplir las finalidades descritas y las obligaciones legales aplicables. Para ejercer sus derechos o consultas, contáctenos en: clinica.colombianadeprotesisdentales@hotmail.com.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
