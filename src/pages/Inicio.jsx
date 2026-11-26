import React, { useState, useEffect } from 'react';
import { COOKIES } from '../data/products';
import { useCart } from '../context/CartContext';

export default function Inicio({ onNavigate }) {
  const { addIndividualItem, setSelectedCookieForModal, setIsRewardsModalOpen } = useCart();
  
  // Weekly Countdown Timer state
  const [timeLeft, setTimeLeft] = useState({
    days: 4,
    hours: 11,
    mins: 28,
    secs: 45
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.secs > 0) {
          return { ...prev, secs: prev.secs - 1 };
        } else if (prev.mins > 0) {
          return { ...prev, mins: prev.mins - 1, secs: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, mins: 59, secs: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, mins: 59, secs: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      q: "¿Cómo funciona el horneo y los despachos diarios en Trujillo?",
      a: "Horneamos en dos turnos: a las 9:00 AM y a las 2:00 PM. Si pides antes de las 2:00 PM, tu pedido sale el mismo día para zonas y distritos seleccionados en Trujillo como El Golf, California, Huanchaco, Víctor Larco y Centro Histórico. También puedes programar tu entrega para cualquier fecha y hora futura."
    },
    {
      q: "¿Cómo recalentar mis galletas para lograr el centro fundido?",
      a: "Todas nuestras cajas incluyen una guía paso a paso. Para una textura idéntica a recién salida del horno: calienta en microondas entre 12 y 15 segundos, o en hornito precalentado a 160°C durante 3 minutos. El centro de Nutella o chocolate quedará perfectamente derretido."
    },
    {
      q: "¿Cuánto duran frescas las galletas una vez recibidas?",
      a: "En su empaque cerrado a temperatura ambiente conservan su textura crujiente y frescura por hasta 4 días. Si deseas guardarlas por más tiempo, puedes congelarlas en una bolsa hermética por hasta 1 mes y calentarlas directamente en el horno cuando gustes."
    }
  ];

  const featuredCookies = COOKIES.slice(0, 4);

  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-surface py-12 lg:py-20">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-secondary-container/40 blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/2 -left-20 w-80 h-80 rounded-full bg-surface-container-high/60 blur-2xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left: Copy & CTAs */}
            <div className="lg:col-span-6 flex flex-col items-start gap-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-xs sm:text-sm font-semibold">
                <span className="material-symbols-outlined text-base text-primary">local_fire_department</span>
                <span>Horneadas frescas cada mañana en Trujillo</span>
              </div>

              <h1 className="font-headline-xl text-4xl sm:text-5xl lg:text-6xl font-extrabold text-on-surface tracking-tight leading-[1.08]">
                ¡Let's Cookie, Directo a tu Puerta!
              </h1>

              <p className="font-body-lg text-lg sm:text-xl text-on-surface-variant max-w-xl leading-relaxed">
                Masa fresca artesanal, chocolate belga al 70%, mantequilla de pastura y toppings de ensueño. Horneadas bajo pedido cada mañana para entregarte ese centro tibio y suave irresistible.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => onNavigate('armar-caja')}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-primary-container text-on-primary font-label-lg text-base shadow-md hover:bg-primary transition-all hover:scale-[1.02] active:scale-[0.98] font-bold"
                >
                  <span>Armar mi Caja Rosa</span>
                  <span className="material-symbols-outlined text-xl">inventory_2</span>
                </button>
                <button
                  onClick={() => onNavigate('menu-semanal')}
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-transparent text-primary-container font-label-lg text-base shadow-[inset_0_0_0_2px_currentColor] hover:bg-secondary-container/50 transition-colors font-bold"
                >
                  <span>Explorar Menú Semanal</span>
                  <span className="material-symbols-outlined text-lg">arrow_downward</span>
                </button>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-full shadow-sm">
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: '"FILL" 1' }}>
                        star
                      </span>
                    ))}
                  </div>
                  <span className="font-label-sm text-xs sm:text-sm text-on-surface font-bold">
                    4.9 / 5.0 en Trujillo
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-full shadow-sm">
                  <span className="material-symbols-outlined text-primary text-base">moped</span>
                  <span className="font-label-sm text-xs text-on-surface font-medium">
                    Delivery express en auto térmico
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Visual Composition */}
            <div className="lg:col-span-6 relative flex justify-center items-center">
              <div className="relative w-full max-w-lg aspect-square">
                {/* Ambient backdrop glow */}
                <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-secondary-fixed-dim/50 to-primary-fixed/60 blur-2xl"></div>

                {/* Cookie Showcase Card */}
                <div className="relative w-full h-full rounded-3xl overflow-hidden bg-surface-container-lowest shadow-xl flex flex-col p-4">
                  <div className="relative w-full h-full rounded-2xl overflow-hidden">
                    <img
                      className="w-full h-full object-cover rounded-2xl"
                      alt="Delightful gourmet cookies inside open pink box"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_MDx-GhUf7Nh6Y7Qo_ZD9v72-V1TZ4OzDWVmnnxQSl8MeH1hpyK30NOWGPwYapTn6ASODiDF18f0qAACFAHqqzAWTtQe4Sp5EAeJKfpNqqPsTp6mrG53jkSpABV1NS4V1g7JbHiUzKRLuWaYHj4A6qgcUr85UUZD6DWJO6SHWrEgkHQWFI-nYwzObtok7fNwtbOK7EO7JCxs98c0mUFV0c4Q1LgBWv2X4lDKxNks"
                    />
                    {/* Floating badge over image */}
                    <div className="absolute bottom-4 left-4 bg-surface/90 backdrop-blur-md px-4 py-2.5 rounded-full shadow-md flex items-center gap-2.5">
                      <span className="flex h-3 w-3 rounded-full bg-primary animate-ping"></span>
                      <span className="font-label-sm text-xs sm:text-sm text-primary tracking-wide font-bold">
                        ¡Horno 3 prendido ahora mismo!
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating Sticker / Pill */}
                <div className="absolute -top-4 -right-4 bg-primary text-on-primary px-5 py-3 rounded-full shadow-xl flex items-center gap-2 transform rotate-6 hover:rotate-0 transition-transform cursor-pointer">
                  <span className="material-symbols-outlined text-xl text-pink-200" style={{ fontVariationSettings: '"FILL" 1' }}>
                    favorite
                  </span>
                  <div className="flex flex-col leading-none">
                    <span className="font-label-sm uppercase text-[10px] tracking-wider text-pink-200 font-bold">
                      100% Artesanal
                    </span>
                    <span className="font-headline-sm text-sm font-extrabold">Chocolate Belga</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BANNER ROTACIÓN & COUNTDOWN */}
      <section className="w-full bg-surface-container-low py-6 px-6 lg:px-12" id="menu-semanal">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 bg-surface-container-lowest p-6 lg:p-8 rounded-2xl shadow-sm">
          <div className="flex flex-col gap-1 text-center md:text-left">
            <span className="font-label-sm text-xs text-primary uppercase tracking-widest font-bold">
              Rotación Semanal Exclusiva
            </span>
            <h2 className="font-headline-md text-2xl text-on-surface font-bold">
              Los Sabores de Esta Semana
            </h2>
            <p className="font-body-sm text-sm text-on-surface-variant">
              Cada lunes renovamos la vitrina en Trujillo. ¡Pruébalos antes de que se agoten los lotes!
            </p>
          </div>

          {/* Counter Blocks */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-surface-container px-4 py-2.5 rounded-xl text-center">
              <span className="font-headline-md text-2xl font-bold text-primary">
                {String(timeLeft.days).padStart(2, '0')}
              </span>
              <span className="font-label-sm text-xs text-on-surface-variant">Días</span>
            </div>
            <span className="font-headline-md text-on-surface-variant font-bold">:</span>
            <div className="flex items-center gap-2 bg-surface-container px-4 py-2.5 rounded-xl text-center">
              <span className="font-headline-md text-2xl font-bold text-primary">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="font-label-sm text-xs text-on-surface-variant">Horas</span>
            </div>
            <span className="font-headline-md text-on-surface-variant font-bold">:</span>
            <div className="flex items-center gap-2 bg-surface-container px-4 py-2.5 rounded-xl text-center">
              <span className="font-headline-md text-2xl font-bold text-primary">
                {String(timeLeft.mins).padStart(2, '0')}
              </span>
              <span className="font-label-sm text-xs text-on-surface-variant">Min</span>
            </div>
            <span className="font-headline-md text-on-surface-variant font-bold">:</span>
            <div className="flex items-center gap-2 bg-surface-container px-4 py-2.5 rounded-xl text-center">
              <span className="font-headline-md text-2xl font-bold text-primary">
                {String(timeLeft.secs).padStart(2, '0')}
              </span>
              <span className="font-label-sm text-xs text-on-surface-variant">Seg</span>
            </div>
          </div>

          <button
            onClick={() => onNavigate('menu-semanal')}
            className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-sm hover:bg-surface-variant transition-colors font-bold"
          >
            <span>Ver los 6 sabores activos</span>
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </button>
        </div>
      </section>

      {/* PRODUCT SHOWCASE (FEATURED 4 OF THE WEEK) */}
      <section className="w-full bg-surface py-14 lg:py-20 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-label-sm text-xs uppercase tracking-wider text-primary font-bold">
                Selección Destacada
              </span>
              <h3 className="font-headline-lg text-2xl sm:text-3xl text-on-surface mt-1 font-extrabold">
                Nuestras Favoritas de la Semana
              </h3>
            </div>
            <div className="flex items-center gap-2 text-on-surface-variant font-label-sm text-xs sm:text-sm">
              <span className="material-symbols-outlined text-primary text-base">timer</span>
              <span>Disponible hasta agotar lote del día (Lunes a Domingo)</span>
            </div>
          </div>

          {/* Cookie Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCookies.map((cookie) => (
              <div
                key={cookie.id}
                className="group relative bg-surface-container-lowest rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between border border-surface-container/60"
              >
                <div>
                  <div 
                    onClick={() => setSelectedCookieForModal(cookie)}
                    className="relative w-full aspect-square rounded-xl overflow-hidden bg-surface-container mb-4 cursor-pointer"
                  >
                    <img
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      src={cookie.image}
                      alt={cookie.name}
                    />
                    <span className="absolute top-3 left-3 bg-primary-container text-on-primary font-label-sm text-xs px-3 py-1 rounded-full uppercase tracking-wider shadow-sm font-bold">
                      {cookie.tag}
                    </span>
                  </div>

                  <div className="flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 
                        onClick={() => setSelectedCookieForModal(cookie)}
                        className="font-headline-sm text-on-surface text-lg sm:text-xl font-bold cursor-pointer hover:text-primary transition-colors"
                      >
                        {cookie.name}
                      </h4>
                      <span className="font-headline-sm text-primary text-base sm:text-lg font-bold shrink-0">
                        S/. {cookie.price.toFixed(2)}
                      </span>
                    </div>
                    <p className="font-body-md text-sm text-on-surface-variant mt-2 line-clamp-2 leading-relaxed">
                      {cookie.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-3 flex items-center justify-between border-t border-surface-container/40">
                  <span className="font-label-md text-secondary font-medium text-xs">
                    {cookie.subtitle}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setSelectedCookieForModal(cookie)}
                      className="w-10 h-10 rounded-full bg-surface-container text-on-surface flex items-center justify-center hover:bg-surface-variant transition-colors"
                      title="Ver información"
                    >
                      <span className="material-symbols-outlined text-lg">info</span>
                    </button>
                    <button
                      onClick={() => addIndividualItem(cookie, 1)}
                      aria-label="Agregar al pedido"
                      className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center shadow hover:bg-primary transition-transform active:scale-95"
                      title="Agregar al pedido"
                    >
                      <span className="material-symbols-outlined text-xl">add</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-4">
            <button
              onClick={() => onNavigate('armar-caja')}
              className="px-8 py-3.5 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-sm hover:bg-surface-variant transition-colors font-bold flex items-center gap-2 shadow-sm"
            >
              <span className="material-symbols-outlined text-lg">inventory_2</span>
              <span>¡Mejor aún! Arma una Pink Box con descuento</span>
            </button>
          </div>
        </div>
      </section>

      {/* CATERING & SPECIAL EVENTS BANNER */}
      <section className="w-full bg-surface py-6 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto bg-gradient-to-r from-surface-container-high via-secondary-container/40 to-surface-container-low rounded-3xl p-8 lg:p-12 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8 border border-secondary-container/50">
          <div className="flex flex-col gap-3 text-center md:text-left max-w-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-container-lowest text-primary font-label-sm text-xs font-bold w-fit mx-auto md:mx-0 shadow-sm">
              <span className="material-symbols-outlined text-sm">celebration</span>
              <span>Catering & Eventos en Trujillo</span>
            </div>
            <h3 className="font-headline-lg text-2xl sm:text-3xl text-on-surface font-extrabold">
              ¿Cumpleaños, boda o evento corporativo?
            </h3>
            <p className="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed">
              Sorprende a tus invitados con nuestras mini cookies gourmet, torres de galletas personalizadas o cajas corporativas con el logo de tu empresa.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <a
              href="https://wa.me/51948268608?text=Hola%20Let's%20Cookies,%20quisiera%20cotizar%20catering%20para%20un%20evento"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary-container text-on-primary font-label-md text-sm shadow hover:bg-primary transition-all font-bold"
            >
              <span className="material-symbols-outlined text-lg">chat</span>
              <span>Cotizar por WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* CLUB LET'S REWARDS BENTO */}
      <section className="w-full bg-surface-container-low py-16 lg:py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="font-label-sm text-xs uppercase tracking-wider text-primary font-bold">
                Comunidad & Lealtad
              </span>
              <h2 className="font-headline-xl text-3xl sm:text-4xl text-on-surface mt-1 font-extrabold">
                Club Let's Rewards
              </h2>
              <p className="font-body-md text-sm sm:text-base text-on-surface-variant max-w-xl mt-2 leading-relaxed">
                Acumula 'Galletitas' en cada pedido online y canjéalas por cajas completas gratis, regalos de cumpleaños y accesos anticipados a sabores secretos.
              </p>
            </div>
            <button
              onClick={() => setIsRewardsModalOpen(true)}
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-primary-container text-on-primary font-label-md text-sm shadow hover:bg-primary transition-transform active:scale-95 font-bold"
            >
              <span>Crear Cuenta Gratis</span>
              <span className="material-symbols-outlined text-lg">person_add</span>
            </button>
          </div>

          {/* Tiers Bento Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Bronce */}
            <div className="bg-surface-container-lowest rounded-2xl p-7 shadow-sm flex flex-col justify-between border border-surface-container">
              <div>
                <div className="w-12 h-12 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed mb-4">
                  <span className="material-symbols-outlined text-2xl">workspace_premium</span>
                </div>
                <span className="font-label-md text-tertiary uppercase tracking-wider text-xs font-bold">
                  Nivel Inicial
                </span>
                <h4 className="font-headline-md text-2xl text-on-surface mt-1 font-bold">
                  Nivel Bronce
                </h4>
                <p className="font-body-md text-sm text-on-surface-variant mt-2 leading-relaxed">
                  Desde tu 1er pedido. Acumula 1 Galletita por cada S/. 2 invertidos.
                </p>
                <ul className="flex flex-col gap-2.5 pt-5 font-body-md text-sm text-on-surface">
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-primary text-base">done</span>
                    <span>Galleta gratis en el mes de tu cumpleaños</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-primary text-base">done</span>
                    <span>Notificación prioritaria de nuevos sabores</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-surface-container">
                <span className="font-label-md text-on-surface-variant text-xs font-semibold">
                  Meta: 0 a 150 Galletitas
                </span>
              </div>
            </div>

            {/* Plata */}
            <div className="bg-surface-container-lowest rounded-2xl p-7 shadow-sm flex flex-col justify-between border border-surface-container">
              <div>
                <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface mb-4">
                  <span className="material-symbols-outlined text-2xl">military_tech</span>
                </div>
                <span className="font-label-md text-secondary uppercase tracking-wider text-xs font-bold">
                  Nivel Frecuente
                </span>
                <h4 className="font-headline-md text-2xl text-on-surface mt-1 font-bold">
                  Nivel Plata
                </h4>
                <p className="font-body-md text-sm text-on-surface-variant mt-2 leading-relaxed">
                  A partir de 150 Galletitas. Acumulas 1.25x en cada compra realizada.
                </p>
                <ul className="flex flex-col gap-2.5 pt-5 font-body-md text-sm text-on-surface">
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-primary text-base">done</span>
                    <span>Pack de 4 gratis al alcanzar el nivel</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-primary text-base">done</span>
                    <span>Delivery con tarifa preferencial plana</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-surface-container">
                <span className="font-label-md text-on-surface-variant text-xs font-semibold">
                  Meta: 151 a 350 Galletitas
                </span>
              </div>
            </div>

            {/* Nivel Rosa VIP */}
            <div className="bg-surface-container-lowest rounded-2xl p-7 shadow-md border-2 border-primary-container/30 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-primary-container text-on-primary text-[11px] font-label-sm uppercase px-3.5 py-1.5 rounded-bl-xl font-bold">
                VIP Exclusivo
              </div>
              <div>
                <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-primary mb-4">
                  <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                    stars
                  </span>
                </div>
                <span className="font-label-md text-primary uppercase tracking-wider text-xs font-bold">
                  Nivel Cookie Lover
                </span>
                <h4 className="font-headline-md text-2xl text-on-surface mt-1 font-bold">
                  Nivel Rosa
                </h4>
                <p className="font-body-md text-sm text-on-surface-variant mt-2 leading-relaxed">
                  Más de 350 Galletitas. Multiplicador 1.5x permanente y catas de prueba.
                </p>
                <ul className="flex flex-col gap-2.5 pt-5 font-body-md text-sm text-on-surface">
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-primary text-base">done</span>
                    <span>Envío 100% gratuito en todos tus pedidos</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-primary text-base">done</span>
                    <span>Prueba los sabores una semana antes del lanzamiento</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-surface-container">
                <span className="font-label-md text-primary text-xs font-bold">
                  +350 Galletitas acumuladas
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PILARES DE CALIDAD */}
      <section className="w-full bg-surface py-12 px-6 lg:px-12 border-b border-surface-container">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-secondary-container flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-2xl">cookie</span>
              </div>
              <div>
                <h4 className="font-headline-sm text-lg text-on-surface font-bold">Horneadas a Diario</h4>
                <p className="font-body-sm text-sm text-on-surface-variant mt-1 leading-relaxed">
                  Masa batida en pequeños lotes cada mañana. Jamás recalentamos galletas de días anteriores.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-secondary-container flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-2xl">verified</span>
              </div>
              <div>
                <h4 className="font-headline-sm text-lg text-on-surface font-bold">100% Mantequilla & Cacao Belga</h4>
                <p className="font-body-sm text-sm text-on-surface-variant mt-1 leading-relaxed">
                  Cero margarinas ni conservantes artificiales. Pureza de sabor y textura irresistible en cada mordisco.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-secondary-container flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-2xl">local_shipping</span>
              </div>
              <div>
                <h4 className="font-headline-sm text-lg text-on-surface font-bold">Entrega Rápida y Segura</h4>
                <p className="font-body-sm text-sm text-on-surface-variant mt-1 leading-relaxed">
                  Despachos acondicionados con empaque térmico rosa para que lleguen intactas y tibias a tu puerta.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ ACORDEÓN INTERACTIVO */}
      <section className="w-full bg-surface py-16 lg:py-24 px-6 lg:px-12">
        <div className="max-w-3xl mx-auto flex flex-col gap-8">
          <div className="text-center">
            <span className="font-label-sm text-xs uppercase tracking-widest text-primary font-bold">
              Resolvemos tus dudas
            </span>
            <h2 className="font-headline-lg text-2xl sm:text-3xl text-on-surface mt-2 font-extrabold">
              Preguntas Frecuentes
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="bg-surface-container-low rounded-2xl p-6 cursor-pointer transition-all duration-200 border border-surface-container"
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-headline-sm text-on-surface text-base sm:text-lg font-bold">
                      {faq.q}
                    </h3>
                    <span
                      className={`material-symbols-outlined text-primary text-2xl transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                    >
                      expand_more
                    </span>
                  </div>
                  {isOpen && (
                    <div className="mt-4 pt-4 border-t border-surface-container text-on-surface-variant font-body-md text-sm sm:text-base leading-relaxed animate-fadeIn">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="text-center pt-4">
            <p className="font-body-sm text-sm text-on-surface-variant">
              ¿Tienes una consulta especial para un evento o pedido corporativo?{' '}
              <a
                className="text-primary font-bold underline hover:text-primary-container transition-colors ml-1"
                href="https://wa.me/51948268608"
                rel="noopener noreferrer"
                target="_blank"
              >
                Escríbenos directamente
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
