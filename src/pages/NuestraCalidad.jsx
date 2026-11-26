import React from 'react';

export default function NuestraCalidad({ onNavigate }) {
  return (
    <div className="flex flex-col w-full bg-background pb-16">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-surface py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-xs font-bold mb-4 shadow-sm">
            <span className="material-symbols-outlined text-sm">workspace_premium</span>
            <span>El Secreto de Let's Cookies</span>
          </div>
          <h1 className="font-headline-xl text-3xl sm:text-5xl text-on-surface font-extrabold tracking-tight max-w-3xl">
            Nuestra Calidad, Ingredientes & Taller
          </h1>
          <p className="font-body-lg text-sm sm:text-base text-on-surface-variant max-w-2xl mt-3 leading-relaxed">
            Desde la selección del cacao belga hasta la mantequilla de pastura con 82% de materia grasa. Cada detalle está pensado para darte la galleta perfecta.
          </p>
        </div>
      </section>

      {/* Grid of Pillars */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-10 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-surface-container-lowest p-8 rounded-3xl shadow-sm border border-surface-container flex flex-col">
            <div className="w-14 h-14 rounded-2xl bg-secondary-container flex items-center justify-center text-primary mb-5 shadow-inner">
              <span className="material-symbols-outlined text-3xl">cookie</span>
            </div>
            <h3 className="font-headline-sm text-xl text-on-surface font-bold">
              Mantequilla de Campo 82%
            </h3>
            <p className="font-body-md text-sm text-on-surface-variant mt-2 leading-relaxed">
              Nunca usamos margarinas ni aceites hidrogenados. Toda nuestra masa se elabora con mantequilla pasteurizada de vacas de pastura para lograr esa corteza dorada crujiente y centro fundido.
            </p>
          </div>

          <div className="bg-surface-container-lowest p-8 rounded-3xl shadow-sm border border-surface-container flex flex-col">
            <div className="w-14 h-14 rounded-2xl bg-primary-fixed flex items-center justify-center text-primary mb-5 shadow-inner">
              <span className="material-symbols-outlined text-3xl">local_fire_department</span>
            </div>
            <h3 className="font-headline-sm text-xl text-on-surface font-bold">
              Chocolate Belga al 70%
            </h3>
            <p className="font-body-md text-sm text-on-surface-variant mt-2 leading-relaxed">
              Combinamos cacao holandés de primera prensada y gotas macizas de chocolate belga semi-amargo que conservan su punto de fusión perfecto dentro de la galleta.
            </p>
          </div>

          <div className="bg-surface-container-lowest p-8 rounded-3xl shadow-sm border border-surface-container flex flex-col">
            <div className="w-14 h-14 rounded-2xl bg-tertiary-fixed flex items-center justify-center text-tertiary mb-5 shadow-inner">
              <span className="material-symbols-outlined text-3xl">timer</span>
            </div>
            <h3 className="font-headline-sm text-xl text-on-surface font-bold">
              Horneo en Lotes Pequeños
            </h3>
            <p className="font-body-md text-sm text-on-surface-variant mt-2 leading-relaxed">
              Batimos masa fresca cada 90 minutos para satisfacer exclusivamente los pedidos del día. Jamás recalentamos lotes de días previos.
            </p>
          </div>
        </div>
      </section>

      {/* Workshop Location & Delivery in Trujillo */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-8 w-full">
        <div className="bg-surface-container-low rounded-3xl p-8 lg:p-12 border border-surface-container flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="flex flex-col gap-4 max-w-xl">
            <span className="font-label-sm uppercase tracking-wider text-primary font-bold text-xs">
              Ubicación & Cobertura
            </span>
            <h2 className="font-headline-lg text-2xl sm:text-3xl text-on-surface font-extrabold">
              Nuestro Taller Central en Trujillo
            </h2>
            <p className="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed">
              Ubicados en el corazón de California, Trujillo. Realizamos envíos diarios a California, El Golf, Trujillo Centro, La Merced, San Andrés, Las Quintanas, Primavera y Huanchaco.
            </p>
            <div className="flex flex-col gap-2 pt-2 text-sm text-on-surface font-medium">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-base">location_on</span>
                <span>Av. Larco 845, Urb. California, Trujillo (Frente al parque)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-base">schedule</span>
                <span>Horarios de despacho: Lunes a Domingo de 1:30 PM a 7:30 PM</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-base">chat</span>
                <span>Atención WhatsApp: +51 948 268 608</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <button
              onClick={() => onNavigate('armar-caja')}
              className="px-8 py-4 rounded-full bg-primary-container text-on-primary font-label-lg text-sm sm:text-base shadow-md hover:bg-primary transition-all font-bold flex items-center gap-2"
            >
              <span>Armar mi Pink Box</span>
              <span className="material-symbols-outlined text-lg">inventory_2</span>
            </button>
            <a
              href="https://wa.me/51948268608"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-4 rounded-full bg-surface-container-lowest text-primary font-label-lg text-sm sm:text-base shadow-sm hover:bg-surface-container transition-all font-bold flex items-center gap-2 border border-surface-container"
            >
              <span>Escríbenos</span>
              <span className="material-symbols-outlined text-lg">north_east</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
