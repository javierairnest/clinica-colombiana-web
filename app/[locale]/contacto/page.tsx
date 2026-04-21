'use client';

import { useState } from 'react';

export default function ContactoPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const services = [
    'Rehabilitación Oral', 'Implantología', 'Endodoncia', 'Periodoncia', 'Ortodoncia', 'Consulta general',
  ];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSent(true);
    setLoading(false);
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-[#1B2A4A] pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <span className="text-[#C8974A] text-sm font-semibold uppercase tracking-widest block mb-4">Contacto</span>
          <h1 className="text-display text-white text-5xl lg:text-6xl font-light leading-tight mb-4">
            Hablemos
          </h1>
          <p className="text-white/60 text-xl max-w-xl leading-relaxed">
            Escríbenos por WhatsApp o déjanos un mensaje. Respondemos antes de 2 horas en horario de atención.
          </p>
        </div>
      </section>

      <section className="bg-[#F7F3EE] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-display text-[#1B2A4A] text-3xl font-light mb-6">Información de contacto</h2>
              <dl className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#1B2A4A]/10 flex items-center justify-center shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-[#1B2A4A]">
                      <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                  </div>
                  <div>
                    <dt className="text-[#1B2A4A] font-medium text-base mb-0.5">Dirección</dt>
                    <dd className="text-[#6B7280] text-base leading-relaxed">
                      Carrera 58 No. 137-34, Pisos 1-2<br />Bogotá, Cundinamarca, Colombia
                    </dd>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#1B2A4A]/10 flex items-center justify-center shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-[#1B2A4A]">
                      <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                  </div>
                  <div>
                    <dt className="text-[#1B2A4A] font-medium text-base mb-0.5">Teléfonos</dt>
                    <dd className="text-[#6B7280] text-base">
                      <a href="tel:+573025555911" className="hover:text-[#C8974A] transition-colors">302-255-5911</a><br />
                      <a href="tel:+573005515669" className="hover:text-[#C8974A] transition-colors">300-551-5669</a>
                    </dd>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#1B2A4A]/10 flex items-center justify-center shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-[#1B2A4A]">
                      <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                  </div>
                  <div>
                    <dt className="text-[#1B2A4A] font-medium text-base mb-0.5">Email</dt>
                    <dd className="text-[#6B7280] text-base">
                      <a href="mailto:clinica.colombianadeprotesisdentales@hotmail.com" className="hover:text-[#C8974A] transition-colors break-all">
                        clinica.colombianadeprotesisdentales@hotmail.com
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#1B2A4A]/10 flex items-center justify-center shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-[#1B2A4A]">
                      <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                  </div>
                  <div>
                    <dt className="text-[#1B2A4A] font-medium text-base mb-0.5">Horarios</dt>
                    <dd className="text-[#6B7280] text-base">
                      Lunes a Viernes: 8:00 AM – 6:00 PM<br />
                      Sábados: 9:00 AM – 1:00 PM<br />
                      Domingos: Cerrado
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/573005515669?text=Hola,%20me%20gustaría%20información%20sobre%20sus%20servicios"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] text-white px-6 py-4 rounded-xl font-medium hover:bg-[#1DB954] transition-colors"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Escribirnos por WhatsApp
            </a>
          </div>

          {/* Contact form */}
          <div className="bg-white rounded-2xl p-8 border border-[#E5E0D8]">
            {sent ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-green-600">
                    <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="text-display text-[#1B2A4A] text-2xl font-light mb-2">¡Mensaje enviado!</h3>
                <p className="text-[#6B7280] text-base">Te contactaremos pronto. También puedes escribirnos por WhatsApp para respuesta inmediata.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="text-display text-[#1B2A4A] text-2xl font-light mb-6">Envíanos un mensaje</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#1B2A4A] uppercase tracking-wide mb-1.5">Nombre</label>
                    <input
                      type="text" required value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-[#F7F3EE] border border-[#E5E0D8] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#C8974A] focus:ring-1 focus:ring-[#C8974A] transition-colors"
                      placeholder="Tu nombre completo"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1B2A4A] uppercase tracking-wide mb-1.5">Teléfono</label>
                    <input
                      type="tel" required value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-[#F7F3EE] border border-[#E5E0D8] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#C8974A] focus:ring-1 focus:ring-[#C8974A] transition-colors"
                      placeholder="300 000 0000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#1B2A4A] uppercase tracking-wide mb-1.5">Email</label>
                  <input
                    type="email" value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-[#F7F3EE] border border-[#E5E0D8] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#C8974A] focus:ring-1 focus:ring-[#C8974A] transition-colors"
                    placeholder="tu@email.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#1B2A4A] uppercase tracking-wide mb-1.5">Motivo de consulta</label>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full bg-[#F7F3EE] border border-[#E5E0D8] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#C8974A] focus:ring-1 focus:ring-[#C8974A] transition-colors"
                  >
                    <option value="">Selecciona una especialidad</option>
                    {services.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#1B2A4A] uppercase tracking-wide mb-1.5">Mensaje</label>
                  <textarea
                    rows={4} value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-[#F7F3EE] border border-[#E5E0D8] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#C8974A] focus:ring-1 focus:ring-[#C8974A] transition-colors resize-none"
                    placeholder="Cuéntanos tu caso..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#1B2A4A] text-white py-3 rounded-lg font-medium hover:bg-[#2C4172] transition-colors disabled:opacity-60"
                >
                  {loading ? 'Enviando...' : 'Enviar mensaje'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3 mb-4">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-[#C8974A] shrink-0">
              <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
            <p className="text-[#1B2A4A] font-medium">Carrera 58 No. 137-34, Pisos 1 y 2 — Bogotá, Colombia</p>
          </div>
        </div>
        <div className="w-full h-[420px]">
          <iframe
            title="Ubicación Clínica Colombiana de Prótesis Dentales"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.0!2d-74.0571!3d4.7458!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sCl%C3%ADnica+Colombiana+de+Pr%C3%B3tesis+Dentales%2C+Cra.+58+%23137-34%2C+Bogot%C3%A1!5e0!3m2!1ses!2sco!4v1700000000000!5m2!1ses!2sco"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
