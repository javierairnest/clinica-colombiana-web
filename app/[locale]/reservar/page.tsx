'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ServiceIcon } from '@/components/icons/ServiceIcon';

// ─── Data ─────────────────────────────────────────────────────────────────────

const specialties = [
  { slug: 'rehabilitacion-oral', name: 'Rehabilitación Oral' },
  { slug: 'implantologia',       name: 'Implantología' },
  { slug: 'endodoncia',          name: 'Endodoncia' },
  { slug: 'periodoncia',         name: 'Periodoncia' },
  { slug: 'ortodoncia',          name: 'Ortodoncia' },
  { slug: 'general',             name: 'No sé qué necesito' },
];

type Doctor = { name: string; specialty: string; photo: string | null };

const doctorsBySpecialty: Record<string, Doctor[]> = {
  'rehabilitacion-oral': [
    { name: 'Dra. Francy Figueroa',       specialty: 'Implantología Oral',   photo: '/images/doctors/francy-figueroa.jpg' },
    { name: 'Dr. Fausto Alarcón Figueroa',specialty: 'Rehabilitación Oral',  photo: '/images/doctors/fausto-alarcon.jpg' },
    { name: 'Dra. María Camila Velásquez', specialty: 'Rehabilitación Oral',  photo: '/images/doctors/camila-velasquez.jpg' },
  ],
  'implantologia': [
    { name: 'Dra. Francy Figueroa',       specialty: 'Implantología Oral',   photo: '/images/doctors/francy-figueroa.jpg' },
  ],
  'endodoncia': [
    { name: 'Dra. Laura Sofía Osorio',    specialty: 'Endodoncia',           photo: '/images/doctors/sofia.jpg' },
  ],
  'periodoncia': [
    { name: 'Dr. Sebastián Bernal',       specialty: 'Periodoncia',          photo: '/images/doctors/sebastian-bernal.jpg' },
  ],
  'ortodoncia': [
    { name: 'Dra. María Camila del Castillo', specialty: 'Ortodoncia',       photo: '/images/doctors/camila-del-castillo.jpg' },
    { name: 'Dra. Soraya Serna',          specialty: 'Ortodoncia',           photo: null },
  ],
  'general': [
    { name: 'Dra. Nicholl Monroy',        specialty: 'Odontología General',  photo: '/images/doctors/nicholl-monroy.jpg' },
  ],
};

const TIME_SLOTS = ['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];

const STEPS = ['Especialidad', 'Especialista', 'Fecha', 'Datos', 'Confirmar'];
const STEPS_SHORT = ['Esp.', 'Dr.', 'Fecha', 'Datos', 'OK'];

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

// ─── Calendar picker ──────────────────────────────────────────────────────────

const MONTH_NAMES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const DAY_NAMES   = ['Lu','Ma','Mi','Ju','Vi','Sá','Do'];

function formatDateDisplay(iso: string) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return `${parseInt(d)} de ${MONTH_NAMES[parseInt(m) - 1].toLowerCase()} de ${y}`;
}

function CalendarPicker({ value, onChange }: { value: string; onChange: (d: string) => void }) {
  const todayDate = new Date();
  todayDate.setHours(0, 0, 0, 0);

  const [viewYear, setViewYear]   = useState(todayDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(todayDate.getMonth());

  const daysInMonth   = new Date(viewYear, viewMonth + 1, 0).getDate();
  const rawFirstDow   = new Date(viewYear, viewMonth, 1).getDay(); // 0=Sun
  const startOffset   = rawFirstDow === 0 ? 6 : rawFirstDow - 1;  // Monday-based

  const cells: (number | null)[] = [
    ...Array(startOffset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const toISO = (d: number) =>
    `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

  const isDisabled = (d: number) => {
    const dt = new Date(viewYear, viewMonth, d);
    return dt < todayDate || dt.getDay() === 0; // past or Sunday
  };

  const canGoPrev = viewYear > todayDate.getFullYear() ||
    (viewYear === todayDate.getFullYear() && viewMonth > todayDate.getMonth());

  const prevMonth = () => {
    if (!canGoPrev) return;
    if (viewMonth === 0) { setViewYear(y => y - 1); setViewMonth(11); }
    else setViewMonth(m => m - 1);
  };

  const nextMonth = () => {
    if (viewMonth === 11) { setViewYear(y => y + 1); setViewMonth(0); }
    else setViewMonth(m => m + 1);
  };

  return (
    <div className="select-none">
      {/* Month navigation */}
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={prevMonth}
          disabled={!canGoPrev}
          aria-label="Mes anterior"
          className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-[#E5E0D8] disabled:opacity-25 transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 3L5 8l5 5" stroke="#1B2A4A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <span className="text-[#1B2A4A] font-semibold text-sm tracking-wide">
          {MONTH_NAMES[viewMonth]} {viewYear}
        </span>

        <button
          type="button"
          onClick={nextMonth}
          aria-label="Mes siguiente"
          className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-[#E5E0D8] transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M6 3l5 5-5 5" stroke="#1B2A4A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 mb-1">
        {DAY_NAMES.map((d, i) => (
          <div
            key={d}
            className={`text-center text-xs font-semibold py-2 ${i === 6 ? 'text-[#6B7280]/40' : 'text-[#6B7280]'}`}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7">
        {cells.map((day, idx) => {
          if (!day) return <div key={`e${idx}`} className="aspect-square" />;

          const disabled = isDisabled(day);
          const selected = value === toISO(day);
          const isToday  =
            todayDate.getFullYear() === viewYear &&
            todayDate.getMonth()    === viewMonth &&
            todayDate.getDate()     === day;

          return (
            <div key={day} className="aspect-square p-0.5">
              <button
                type="button"
                disabled={disabled}
                onClick={() => !disabled && onChange(toISO(day))}
                className={[
                  'w-full h-full flex items-center justify-center rounded-lg text-sm font-medium transition-all',
                  selected
                    ? 'bg-[#C8974A] text-white shadow-sm'
                    : isToday
                    ? 'ring-1 ring-[#C8974A] text-[#C8974A]'
                    : !disabled
                    ? 'text-[#1B2A4A] hover:bg-[#E5E0D8] active:bg-[#D4C9BC]'
                    : 'text-[#6B7280]/25 cursor-not-allowed',
                ].join(' ')}
              >
                {day}
              </button>
            </div>
          );
        })}
      </div>

      <p className="text-xs text-[#6B7280]/60 mt-3 text-center">
        Lunes a sábado — Domingos no disponibles
      </p>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function ReservarPage() {
  const [step, setStep]           = useState(0);
  const [form, setForm]           = useState<FormData>({
    specialty: '', doctor: '', date: '', time: '',
    name: '', phone: '', email: '', reason: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);
  const topRef                    = useRef<HTMLDivElement>(null);

  const goToStep = (n: number) => {
    setStep(n);
    setTimeout(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30);
  };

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

  // ── Success screen ──────────────────────────────────────────────────────────
  if (submitted) {
    return (
      <div className="min-h-screen bg-[#F7F3EE] flex items-center justify-center px-6 pt-24 pb-16">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 rounded-full bg-[#1B2A4A] flex items-center justify-center mx-auto mb-8">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-[#C8974A]">
              <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h1 className="text-display text-[#1B2A4A] text-4xl font-light mb-3">¡Solicitud recibida!</h1>
          <p className="text-[#6B7280] text-base leading-relaxed mb-2">
            Te contactaremos antes de <strong>2 horas</strong> para confirmar tu cita.
          </p>
          <p className="text-[#6B7280] text-base leading-relaxed mb-8">
            <strong>{form.doctor}</strong> · {form.date ? formatDateDisplay(form.date) : ''} · {form.time}
          </p>
          <a
            href={`https://wa.me/573005515669?text=Hola,%20acabo%20de%20solicitar%20una%20cita%20con%20${encodeURIComponent(form.doctor)}%20para%20el%20${encodeURIComponent(form.date ? formatDateDisplay(form.date) : '')}%20a%20las%20${encodeURIComponent(form.time)}.%20Mi%20nombre%20es%20${encodeURIComponent(form.name)}.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] text-white px-7 py-3.5 rounded-xl font-medium hover:bg-[#1DB954] transition-colors mb-5 text-base"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            Confirmar por WhatsApp
          </a>
          <div>
            <Link href="/" className="text-[#6B7280] text-sm hover:text-[#C8974A] transition-colors">
              Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ── Main layout ─────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#F7F3EE]" ref={topRef}>
      {/* Dark header band */}
      <div className="bg-[#1B2A4A] pt-28 pb-8">
        <div className="max-w-2xl mx-auto px-5 sm:px-6">
          <h1 className="text-display text-white text-2xl sm:text-3xl font-light mb-5">
            Reservar Cita
          </h1>

          {/* Step indicator */}
          <div className="flex items-center">
            {STEPS.map((label, i) => (
              <div key={label} className="flex items-center min-w-0" style={{ flex: i < STEPS.length - 1 ? '1' : 'none' }}>
                <div className="flex items-center gap-1.5 shrink-0">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 transition-colors ${
                      i < step  ? 'bg-[#C8974A] text-white' :
                      i === step? 'bg-[#C8974A] text-white ring-2 ring-[#C8974A]/30' :
                                  'bg-white/10 text-white/30'
                    }`}
                  >
                    {i < step ? (
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    ) : i + 1}
                  </div>
                  {/* Label: full on sm+, abbreviated on xs */}
                  <span className={`text-xs font-medium transition-colors ${
                    i <= step ? 'text-[#C8974A]' : 'text-white/25'
                  } hidden xs:block sm:block`}>
                    <span className="hidden sm:inline">{label}</span>
                    <span className="sm:hidden">{STEPS_SHORT[i]}</span>
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`flex-1 h-px mx-2 transition-colors ${i < step ? 'bg-[#C8974A]/60' : 'bg-white/10'}`} />
                )}
              </div>
            ))}
          </div>

          {/* Active step name on mobile */}
          <p className="text-white/50 text-xs mt-3 sm:hidden">
            Paso {step + 1} de {STEPS.length}: <span className="text-white/80">{STEPS[step]}</span>
          </p>
        </div>
      </div>

      {/* Card */}
      <div className="max-w-2xl mx-auto px-5 sm:px-6 py-8">
        <div className="bg-white rounded-2xl p-5 sm:p-8 border border-[#E5E0D8] shadow-sm">

          {/* ── Step 0: Specialty ──────────────────────────────────────── */}
          {step === 0 && (
            <div>
              <h2 className="text-display text-[#1B2A4A] text-2xl font-light mb-1">
                ¿Qué especialidad necesitas?
              </h2>
              <p className="text-[#6B7280] text-sm mb-6">
                Si no estás seguro, selecciona la última opción y te orientamos.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {specialties.map((sp) => (
                  <button
                    key={sp.slug}
                    onClick={() => setForm({ ...form, specialty: sp.slug, doctor: '' })}
                    className={[
                      'flex flex-col items-start gap-3 p-4 rounded-xl border-2 text-left transition-all',
                      sp.slug === 'general' ? 'col-span-2 sm:col-span-1' : '',
                      form.specialty === sp.slug
                        ? 'border-[#C8974A] bg-[#C8974A]/5'
                        : 'border-[#E5E0D8] hover:border-[#C8974A]/40 hover:bg-[#F7F3EE]',
                    ].join(' ')}
                  >
                    <span className={form.specialty === sp.slug ? 'text-[#C8974A]' : 'text-[#1B2A4A]/40'}>
                      <ServiceIcon slug={sp.slug} size={22} />
                    </span>
                    <span className="text-[#1B2A4A] text-sm font-medium leading-tight">{sp.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ── Step 1: Doctor ─────────────────────────────────────────── */}
          {step === 1 && (
            <div>
              <h2 className="text-display text-[#1B2A4A] text-2xl font-light mb-1">
                Elige tu especialista
              </h2>
              <p className="text-[#6B7280] text-sm mb-6">
                Todos nuestros especialistas están altamente calificados.
              </p>
              <div className="space-y-3">
                {(doctorsBySpecialty[form.specialty] || []).map((doc) => (
                  <button
                    key={doc.name}
                    onClick={() => setForm({ ...form, doctor: doc.name })}
                    className={[
                      'w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all',
                      form.doctor === doc.name
                        ? 'border-[#C8974A] bg-[#C8974A]/5'
                        : 'border-[#E5E0D8] hover:border-[#C8974A]/40 hover:bg-[#F7F3EE]',
                    ].join(' ')}
                  >
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-[#F7F3EE] shrink-0">
                      {doc.photo ? (
                        <Image
                          src={doc.photo}
                          alt={doc.name}
                          width={48}
                          height={48}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-[#1B2A4A] text-sm font-semibold">
                            {doc.name.split(' ').filter((_, i, a) => i === a.length - 2 || i === a.length - 1).map(w => w[0]).join('')}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[#1B2A4A] font-semibold text-sm leading-snug">{doc.name}</p>
                      <p className="text-[#6B7280] text-xs mt-0.5">{doc.specialty}</p>
                    </div>
                    {form.doctor === doc.name && (
                      <div className="w-5 h-5 rounded-full bg-[#C8974A] flex items-center justify-center shrink-0">
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ── Step 2: Date & Time ────────────────────────────────────── */}
          {step === 2 && (
            <div>
              <h2 className="text-display text-[#1B2A4A] text-2xl font-light mb-1">
                ¿Cuándo te viene bien?
              </h2>
              <p className="text-[#6B7280] text-sm mb-6">
                Selecciona el día y la hora preferida.
              </p>

              <div className="mb-6">
                <label className="block text-xs font-semibold text-[#1B2A4A] uppercase tracking-widest mb-3">
                  Fecha preferida
                </label>
                <CalendarPicker
                  value={form.date}
                  onChange={(d) => setForm({ ...form, date: d })}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1B2A4A] uppercase tracking-widest mb-3">
                  Hora preferida
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {TIME_SLOTS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setForm({ ...form, time: t })}
                      className={[
                        'py-3 rounded-xl text-sm font-medium border-2 transition-all',
                        form.time === t
                          ? 'bg-[#C8974A] text-white border-[#C8974A] shadow-sm'
                          : 'border-[#E5E0D8] text-[#1B2A4A] hover:border-[#C8974A]/40 hover:bg-[#F7F3EE] active:bg-[#E5E0D8]',
                      ].join(' ')}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── Step 3: Patient info ───────────────────────────────────── */}
          {step === 3 && (
            <div>
              <h2 className="text-display text-[#1B2A4A] text-2xl font-light mb-1">
                Tus datos de contacto
              </h2>
              <p className="text-[#6B7280] text-sm mb-6">
                Solo necesitamos lo básico para confirmar tu cita.
              </p>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#1B2A4A] uppercase tracking-wide mb-1.5">
                      Nombre completo <span className="text-[#C8974A]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-[#F7F3EE] border border-[#E5E0D8] rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#C8974A] focus:ring-1 focus:ring-[#C8974A] transition-colors placeholder:text-[#6B7280]/50"
                      placeholder="Tu nombre completo"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1B2A4A] uppercase tracking-wide mb-1.5">
                      Teléfono / WhatsApp <span className="text-[#C8974A]">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-[#F7F3EE] border border-[#E5E0D8] rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#C8974A] focus:ring-1 focus:ring-[#C8974A] transition-colors placeholder:text-[#6B7280]/50"
                      placeholder="300 000 0000"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1B2A4A] uppercase tracking-wide mb-1.5">
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-[#F7F3EE] border border-[#E5E0D8] rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#C8974A] focus:ring-1 focus:ring-[#C8974A] transition-colors placeholder:text-[#6B7280]/50"
                    placeholder="tu@email.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1B2A4A] uppercase tracking-wide mb-1.5">
                    Cuéntanos brevemente tu caso
                  </label>
                  <textarea
                    rows={3}
                    value={form.reason}
                    onChange={(e) => setForm({ ...form, reason: e.target.value })}
                    className="w-full bg-[#F7F3EE] border border-[#E5E0D8] rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#C8974A] focus:ring-1 focus:ring-[#C8974A] transition-colors resize-none placeholder:text-[#6B7280]/50"
                    placeholder="Ej: me duele una muela desde hace varios días…"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ── Step 4: Confirm ────────────────────────────────────────── */}
          {step === 4 && (
            <div>
              <h2 className="text-display text-[#1B2A4A] text-2xl font-light mb-1">
                Revisa y confirma
              </h2>
              <p className="text-[#6B7280] text-sm mb-6">
                Verifica los datos antes de enviar.
              </p>

              <dl className="divide-y divide-[#E5E0D8] mb-6">
                {[
                  { label: 'Especialidad',  value: specialties.find(s => s.slug === form.specialty)?.name },
                  { label: 'Especialista',  value: form.doctor },
                  { label: 'Fecha',         value: form.date ? formatDateDisplay(form.date) : '' },
                  { label: 'Hora',          value: form.time },
                  { label: 'Nombre',        value: form.name },
                  { label: 'Teléfono',      value: form.phone },
                  ...(form.email ? [{ label: 'Email', value: form.email }] : []),
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between items-center py-3.5 gap-4">
                    <dt className="text-[#6B7280] text-sm shrink-0">{label}</dt>
                    <dd className="text-[#1B2A4A] font-semibold text-sm text-right">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="bg-[#F7F3EE] rounded-xl p-4 text-sm text-[#6B7280] leading-relaxed">
                Al confirmar, recibirás un mensaje por WhatsApp con los detalles de tu cita.
                Podemos contactarte para ajustar horario si es necesario.
              </div>
            </div>
          )}

          {/* ── Navigation ─────────────────────────────────────────────── */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#E5E0D8]">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => goToStep(step - 1)}
                className="flex items-center gap-2 text-[#6B7280] hover:text-[#1B2A4A] text-sm font-medium transition-colors py-2"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Atrás
              </button>
            ) : (
              <Link href="/" className="flex items-center gap-2 text-[#6B7280] hover:text-[#1B2A4A] text-sm font-medium transition-colors py-2">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Inicio
              </Link>
            )}

            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={() => goToStep(step + 1)}
                disabled={!canProceed}
                className="flex items-center gap-2 bg-[#1B2A4A] text-white px-7 py-3 rounded-xl text-sm font-semibold hover:bg-[#2C4172] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Siguiente
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={loading}
                className="flex items-center gap-2 bg-[#C8974A] text-white px-8 py-3 rounded-xl text-sm font-semibold hover:bg-[#B8843A] transition-colors disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeOpacity="0.3"/>
                      <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                    Confirmando…
                  </>
                ) : (
                  <>
                    Confirmar Cita
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
