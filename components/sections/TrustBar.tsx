export function TrustBar() {
  const items = [
    { icon: '✦', label: 'Registrada ante la Secretaría de Salud de Bogotá' },
    { icon: '✦', label: '8 especialistas en odontología' },
    { icon: '✦', label: 'Tecnología de última generación' },
    { icon: '✦', label: 'Atención personalizada en cada caso' },
  ];

  return (
    <section className="bg-[#1B2A4A] py-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-[#C8974A] text-sm">{item.icon}</span>
              <span className="text-white/70 text-base">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
