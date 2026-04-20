'use client';

import { useState } from 'react';
import Link from 'next/link';

const specialties = [
  { slug: 'rehabilitacion-oral', name: 'Rehabilitación Oral', icon: '◈' },
  { slug: 'implantologia', name: 'Implantología', icon: '◎' },
  { slug: 'endodoncia', name: 'Endodoncia', icon: '⬡' },
  { slug: 'periodoncia', name: 'Periodoncia', icon: '◇' },
  { slug: 'ortodoncia', name: 'Ortodoncia', icon: '△' },
  { slug: 'general', name: 'No sé, necesito orientación', icon: '?' },
];

const doctorsBySpecialty: Record<string, { name: string; initials: string }[]> = {
  'rehabilitacion-oral': [
    { name: 'Dra. Francy Figueroa', initials: 'FF' },
    { name: 'Dr. Fausto Alarcón Figueroa', initials: 'FA' },
    { name: 'Dra. María Camila Velásquez', initials: 'MV' },
  ],
  'implantologia': [{ name: 'Dra. Francy Figueroa', initials: 'FF' }],
  'endodoncia': [{ name: 'Dra. Laura Sofía Osorio', initials: 'LO' }],
  'periodoncia': [{ name: 'Dr. Sebastián Bernal', initials: 'SB' }],
  'ortodoncia': [
    { name: 'Dra. María Camila del Castillo', initials: 'MC' },
    { name: 'Dra. Soraya Serna', initials: 'SS' },
  ],
  'general': [{ name: 'Dra. Nicholl Monroy (Odontología General)', initials: 'NM' }],
};

const steps = ['Especialidad', 'Doctor', 'Fecha', 'Tus datos', 'Confirmar'];

type FormData = {
  specialty: string;
  doctor: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
  reason: string;
};

export default function ReservarPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>({
    specialty: '', doctor: '', date: '', time: '',
    name: '', phone: '', email: '', reason: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const availableTimes = ['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];

  const canProceed = [
    !!form.specialty,
    !!form.doctor,
    !!(form.date && form.time),
    !!(form.name && form.phone),
    true,
  ][step];

  async function handleSubmit() {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitted(true);
    setLoading(false);
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#F7F3EE] flex items-center justify-center px-6 pt-20">
        <div className="max-w-lg w-full text-center">
          <div className="w-20 h-20 rounded-full bg-[#1B2A4A] flex items-center justify-center mx-auto mb-6">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-[#C8974A]">
              <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h1 className="text-display text-[#1B2A4A] text-4xl font-light mb-4">¡Cita solicitada!</h1>
          <p className="text-[#6B7280] text-base leading-relaxed mb-6">
            Hemos recibido tu solicitud para el <strong>{form.date}</strong> a las <strong>{form.time}</strong> con <strong>{form.doctor}</strong>.
            Te contactaremos en las próximas 2 horas para confirmar.
          </p>
          <a
            href={`https://wa.me/573005515669?text=Hola,%20acabo%20de%20solicitar%20una%20cita%20con%20${encodeURIComponent(form.doctor)}%20para%20el%20${encodeURIComponent(form.date)}%20a%20las%20${encodeURIComponent(form.time)}.%20Mi%20nombre%20es%20${encodeURIComponent(form.name)}.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#1DB954] transition-colors mb-4"
          >
            Confirmar por WhatsApp
          </a>
          <div className="block">
            <Link href="/" className="text-[#6B7280] text-sm hover:text-[#C8974A] transition-colors">
              Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F3EE]">
      {/* Header */}
      <div className="bg-[#1B2A4A] pt-32 pb-10">
        <div className="max-w-2xl mx-auto px-6">
          <h1 className="text-display text-white text-3xl font-light mb-6">Reservar Cita</h1>
          {/* Step indicator */}
          <div className="flex items-center gap-0">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center flex-1 last:flex-none">
                <div className={`flex items-center gap-2 ${i <= step ? 'text-[#C8974A]' : 'text-white/30'}`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium shrink-0 ${
                    i < step ? 'bg-[#C8974A] text-white' : i === step ? 'bg-[#C8974A] text-white' : 'bg-white/10 text-white/30'
                  }`}>
                    {i < step ? '✓' : i + 1}
                  </div>
                  <span className="text-sm hidden sm:block">{s}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`flex-1 h-px mx-2 ${i < step ? 'bg-[#C8974A]' : 'bg-white/10'}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Step content */}
      <div className="max-w-2xl mx-auto px-6 py-10">
        <div className="bg-white rounded-2xl p-8 border border-[#E5E0D8]">

          {/* Step 0: Specialty */}
          {step === 0 && (
            <div>
              <h2 className="text-display text-[#1B2A4A] text-2xl font-light mb-2">¿Qué especialidad necesitas?</h2>
              <p className="text-[#6B7280] text-base mb-6">Si no estás seguro, selecciona la última opción.</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {specialties.map((sp) => (
                  <button
                    key={sp.slug}
                    onClick={() => setForm({ ...form, specialty: sp.slug, doctor: '' })}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      form.specialty === sp.slug
                        ? 'border-[#C8974A] bg-[#C8974A]/5'
                        : 'border-[#E5E0D8] hover:border-[#C8974A]/50'
                    }`}
                  >
                    <span className="text-xl mb-2 block">{sp.icon}</span>
                    <span className="text-[#1B2A4A] text-base font-medium">{sp.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 1: Doctor */}
          {step === 1 && (
            <div>
              <h2 className="text-display text-[#1B2A4A] text-2xl font-light mb-2">Elige tu especialista</h2>
              <p className="text-[#6B7280] text-base mb-6">Todos nuestros especialistas están altamente calificados.</p>
              <div className="space-y-3">
                {(doctorsBySpecialty[form.specialty] || []).map((doc) => (
                  <button
                    key={doc.name}
                    onClick={() => setForm({ ...form, doctor: doc.name })}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all ${
                      form.doctor === doc.name
                        ? 'border-[#C8974A] bg-[#C8974A]/5'
                        : 'border-[#E5E0D8] hover:border-[#C8974A]/50'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-full bg-[#1B2A4A]/10 flex items-center justify-center shrink-0">
                      <span className="text-[#1B2A4A] font-medium">{doc.initials}</span>
                    </div>
                    <span className="text-[#1B2A4A] font-medium">{doc.name}</span>
                    {form.doctor === doc.name && (
                      <span className="ml-auto text-[#C8974A]">✓</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Date & Time */}
          {step === 2 && (
            <div>
              <h2 className="text-display text-[#1B2A4A] text-2xl font-light mb-6">¿Cuándo te viene bien?</h2>
              <div className="mb-6">
                <label className="block text-sm font-medium text-[#1B2A4A] uppercase tracking-wide mb-2">Fecha preferida</label>
                <input
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full bg-[#F7F3EE] border border-[#E5E0D8] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#C8974A] focus:ring-1 focus:ring-[#C8974A]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1B2A4A] uppercase tracking-wide mb-2">Hora preferida</label>
                <div className="grid grid-cols-4 gap-2">
                  {availableTimes.map((t) => (
                    <button
                      key={t}
                      onClick={() => setForm({ ...form, time: t })}
                      className={`py-2 rounded-lg text-sm font-medium border transition-all ${
                        form.time === t
                          ? 'bg-[#C8974A] text-white border-[#C8974A]'
                          : 'border-[#E5E0D8] text-[#1B2A4A] hover:border-[#C8974A]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Patient info */}
          {step === 3 && (
            <div>
              <h2 className="text-display text-[#1B2A4A] text-2xl font-light mb-6">Tus datos de contacto</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#1B2A4A] uppercase tracking-wide mb-1.5">Nombre completo *</label>
                  <input
                    type="text" required value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-[#F7F3EE] border border-[#E5E0D8] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#C8974A] focus:ring-1 focus:ring-[#C8974A]"
                    placeholder="Tu nombre completo"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1B2A4A] uppercase tracking-wide mb-1.5">Teléfono / WhatsApp *</label>
                  <input
                    type="tel" required value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-[#F7F3EE] border border-[#E5E0D8] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#C8974A] focus:ring-1 focus:ring-[#C8974A]"
                    placeholder="300 000 0000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1B2A4A] uppercase tracking-wide mb-1.5">Email</label>
                  <input
                    type="email" value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-[#F7F3EE] border border-[#E5E0D8] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#C8974A] focus:ring-1 focus:ring-[#C8974A]"
                    placeholder="tu@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1B2A4A] uppercase tracking-wide mb-1.5">Describe brevemente tu caso</label>
                  <textarea
                    rows={3} value={form.reason}
                    onChange={(e) => setForm({ ...form, reason: e.target.value })}
                    className="w-full bg-[#F7F3EE] border border-[#E5E0D8] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#C8974A] focus:ring-1 focus:ring-[#C8974A] resize-none"
                    placeholder="Ej: Me duele una muela desde hace 3 días..."
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Confirm */}
          {step === 4 && (
            <div>
              <h2 className="text-display text-[#1B2A4A] text-2xl font-light mb-6">Confirma tu cita</h2>
              <dl className="space-y-4 mb-8">
                {[
                  { label: 'Especialidad', value: specialties.find(s => s.slug === form.specialty)?.name },
                  { label: 'Especialista', value: form.doctor },
                  { label: 'Fecha', value: form.date },
                  { label: 'Hora', value: form.time },
                  { label: 'Nombre', value: form.name },
                  { label: 'Teléfono', value: form.phone },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between items-center py-3 border-b border-[#E5E0D8] last:border-0">
                    <dt className="text-[#6B7280] text-base">{label}</dt>
                    <dd className="text-[#1B2A4A] font-medium text-base">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-[#6B7280] text-sm mb-6">
                Al confirmar, recibirás un mensaje por WhatsApp con los detalles de tu cita.
              </p>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            {step > 0 ? (
              <button
                onClick={() => setStep(step - 1)}
                className="flex items-center gap-2 text-[#6B7280] hover:text-[#1B2A4A] text-sm transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Atrás
              </button>
            ) : <div />}

            {step < steps.length - 1 ? (
              <button
                onClick={() => setStep(step + 1)}
                disabled={!canProceed}
                className="flex items-center gap-2 bg-[#1B2A4A] text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-[#2C4172] transition-colors disabled:opacity-40"
              >
                Siguiente
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex items-center gap-2 bg-[#C8974A] text-white px-8 py-2.5 rounded-lg text-sm font-medium hover:bg-[#B8843A] transition-colors disabled:opacity-60"
              >
                {loading ? 'Confirmando...' : 'Confirmar Cita'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
