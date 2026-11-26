import React, { useState, useEffect } from 'react';
import { COOKIES, BEVERAGES } from '../data/products';
import { useCart } from '../context/CartContext';

export default function MenuSemanal({ onNavigate }) {
  const { addIndividualItem, setSelectedCookieForModal } = useCart();
  const [activeFilter, setActiveFilter] = useState('all');

  // Countdown timer state
  const [timer, setTimer] = useState({
    days: 4,
    hours: 11,
    mins: 3,
    secs: 50
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(prev => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, mins: prev.mins - 1, secs: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, mins: 59, secs: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, mins: 59, secs: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const filteredCookies = COOKIES.filter(cookie => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'clasicas') return cookie.category === 'clasicas';
    if (activeFilter === 'especiales') return cookie.category === 'especiales';
    return false;
  });

  const showBeverages = activeFilter === 'all' || activeFilter === 'bebidas';
  const showCookies = activeFilter !== 'bebidas';

  return (
    <div className="flex flex-col w-full">
      {/* Header & Live Countdown Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pt-8 pb-10 w-full flex flex-col items-center text-center">
        {/* Date Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-on-secondary-container font-label-sm uppercase tracking-wider mb-5 shadow-sm bg-surface-container-low text-xs sm:text-sm font-bold">
          <span className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'FILL' 1" }}>
            calendar_today
          </span>
          <span>Semana del 16 al 22 de Noviembre</span>
        </div>

        {/* Main Headline */}
        <h1 className="font-headline-xl text-3xl sm:text-5xl text-primary tracking-tight max-w-3xl mb-4 font-extrabold">
          Los Sabores de Esta Semana
        </h1>
        <p className="font-body-lg text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed mb-8">
          Cada semana renovamos recetas exclusivas con masa fresca e ingredientes de primera calidad en Trujillo. ¡Pruébalos antes de que se acaben!
        </p>

        {/* Real-Time Countdown Pill */}
        <div className="bg-surface-container-low px-6 py-4 rounded-2xl shadow-sm flex flex-col md:flex-row items-center gap-4 border border-surface-container">
          <div className="flex items-center gap-2 font-label-lg text-primary text-sm sm:text-base font-bold">
            <span className="material-symbols-outlined text-2xl text-primary animate-pulse">timer</span>
            <span>El menú de la semana cambia en:</span>
          </div>
          <div className="flex items-center gap-2 font-headline-md text-primary tracking-tight">
            <div className="flex flex-col items-center bg-surface-container-lowest px-3.5 py-2 rounded-xl shadow-sm min-w-[58px]">
              <span className="text-2xl font-bold">{String(timer.days).padStart(2, '0')}</span>
              <span className="font-label-sm text-[10px] text-on-surface-variant uppercase font-medium">días</span>
            </div>
            <span className="text-outline font-bold text-xl">:</span>
            <div className="flex flex-col items-center bg-surface-container-lowest px-3.5 py-2 rounded-xl shadow-sm min-w-[58px]">
              <span className="text-2xl font-bold">{String(timer.hours).padStart(2, '0')}</span>
              <span className="font-label-sm text-[10px] text-on-surface-variant uppercase font-medium">horas</span>
            </div>
            <span className="text-outline font-bold text-xl">:</span>
            <div className="flex flex-col items-center bg-surface-container-lowest px-3.5 py-2 rounded-xl shadow-sm min-w-[58px]">
              <span className="text-2xl font-bold">{String(timer.mins).padStart(2, '0')}</span>
              <span className="font-label-sm text-[10px] text-on-surface-variant uppercase font-medium">min</span>
            </div>
            <span className="text-outline font-bold text-xl">:</span>
            <div className="flex flex-col items-center bg-surface-container-lowest px-3.5 py-2 rounded-xl shadow-sm min-w-[58px]">
              <span className="text-2xl font-bold">{String(timer.secs).padStart(2, '0')}</span>
              <span className="font-label-sm text-[10px] text-on-surface-variant uppercase font-medium">seg</span>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mt-10">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-6 py-3 rounded-full font-label-lg text-sm sm:text-base transition-all font-bold ${
              activeFilter === 'all'
                ? 'bg-primary-container text-on-primary shadow-sm scale-[1.02]'
                : 'bg-surface-container-low text-on-surface hover:bg-surface-container-high'
            }`}
          >
            Todos los sabores (6)
          </button>
          <button
            onClick={() => setActiveFilter('clasicas')}
            className={`px-6 py-3 rounded-full font-label-lg text-sm sm:text-base transition-all font-bold ${
              activeFilter === 'clasicas'
                ? 'bg-primary-container text-on-primary shadow-sm scale-[1.02]'
                : 'bg-surface-container-low text-on-surface hover:bg-surface-container-high'
            }`}
          >
            Galletas Clásicas (S/. 5.00)
          </button>
          <button
            onClick={() => setActiveFilter('especiales')}
            className={`px-6 py-3 rounded-full font-label-lg text-sm sm:text-base transition-all font-bold ${
              activeFilter === 'especiales'
                ? 'bg-primary-container text-on-primary shadow-sm scale-[1.02]'
                : 'bg-surface-container-low text-on-surface hover:bg-surface-container-high'
            }`}
          >
            Galletas Especiales (S/. 6.00)
          </button>
          <button
            onClick={() => setActiveFilter('bebidas')}
            className={`px-6 py-3 rounded-full font-label-lg text-sm sm:text-base transition-all font-bold ${
              activeFilter === 'bebidas'
                ? 'bg-primary-container text-on-primary shadow-sm scale-[1.02]'
                : 'bg-surface-container-low text-on-surface hover:bg-surface-container-high'
            }`}
          >
            Bebidas y Dirty Sodas
          </button>
        </div>
      </section>

      {/* Weekly Flavors Grid */}
      {showCookies && (
        <section className="max-w-7xl mx-auto px-6 lg:px-12 py-6 w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCookies.map((cookie) => (
              <div
                key={cookie.id}
                className="group bg-surface-container-lowest rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between border border-surface-container"
              >
                <div className="flex flex-col">
                  {/* Image container */}
                  <div
                    onClick={() => setSelectedCookieForModal(cookie)}
                    className="relative w-full h-64 rounded-xl overflow-hidden bg-surface-container mb-5 cursor-pointer"
                  >
                    <img
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      src={cookie.image}
                      alt={cookie.name}
                    />
                    <div className="absolute top-3 left-3 bg-surface-container-lowest/90 backdrop-blur-md px-3.5 py-1.5 rounded-full font-label-md text-primary text-xs shadow-sm font-bold">
                      {cookie.tag}
                    </div>
                    <div className="absolute top-3 right-3 bg-primary-container text-on-primary px-3.5 py-1.5 rounded-full font-label-lg text-sm shadow-sm font-bold">
                      S/. {cookie.price.toFixed(2)}
                    </div>
                  </div>

                  {/* Title & Icon */}
                  <div className="flex items-center justify-between mb-2">
                    <h3 
                      onClick={() => setSelectedCookieForModal(cookie)}
                      className="font-headline-lg text-2xl text-on-surface tracking-tight font-bold hover:text-primary transition-colors cursor-pointer"
                    >
                      {cookie.name}
                    </h3>
                    <span className="material-symbols-outlined text-surface-tint text-2xl">
                      {cookie.icon}
                    </span>
                  </div>

                  <p className="font-body-lg text-sm sm:text-base text-on-surface-variant line-clamp-3 mb-6 leading-relaxed">
                    {cookie.description}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-2 border-t border-surface-container/50">
                  <button
                    onClick={() => addIndividualItem(cookie, 1)}
                    className="flex-1 py-3.5 px-5 rounded-full bg-primary-container text-on-primary font-label-lg text-sm sm:text-base hover:scale-[1.02] active:scale-[0.98] transition-transform flex items-center justify-center gap-2 shadow-sm font-bold"
                  >
                    <span className="material-symbols-outlined text-xl">add</span>
                    <span>Añadir al Pedido</span>
                  </button>
                  <button
                    onClick={() => setSelectedCookieForModal(cookie)}
                    className="w-12 h-12 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center hover:bg-surface-variant transition-colors"
                    title="Ver Detalles"
                  >
                    <span className="material-symbols-outlined text-xl">info</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Dirty Soda & Beverages Section */}
      {showBeverages && (
        <section className="max-w-7xl mx-auto px-6 lg:px-12 py-10 w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-label-sm text-surface-tint uppercase tracking-widest text-xs font-bold">
                Bebidas & Mixers
              </span>
              <h2 className="font-headline-lg text-2xl sm:text-3xl text-primary font-extrabold mt-1">
                Bebidas y Refrescos Sucios (Dirty Sodas)
              </h2>
            </div>
            <p className="font-body-md text-sm text-on-surface-variant max-w-md">
              Inspiradas en las recetas virales con cremas de coco batida, jarabes artesanales y toques cítricos refrescantes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BEVERAGES.map((bev) => (
              <div
                key={bev.id}
                className="bg-surface-container-lowest p-5 rounded-2xl shadow-sm flex flex-col justify-between border border-surface-container hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="relative w-full h-48 rounded-xl overflow-hidden bg-surface-container-low mb-4">
                    <img
                      className="w-full h-full object-cover"
                      src={bev.image}
                      alt={bev.name}
                    />
                    <span className="absolute top-2 right-2 bg-primary-container text-on-primary px-3 py-1 rounded-full font-label-sm text-xs font-bold shadow-sm">
                      S/. {bev.price.toFixed(2)}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-headline-sm text-lg text-on-surface mb-1 font-bold">
                      {bev.name}
                    </h4>
                    <p className="font-body-sm text-sm text-on-surface-variant mb-4 leading-relaxed">
                      {bev.description}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => addIndividualItem(bev, 1)}
                  className="w-full py-2.5 rounded-full bg-surface-container-high text-on-surface font-label-md text-sm hover:bg-primary-container hover:text-on-primary transition-colors font-bold flex items-center justify-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-base">add</span>
                  <span>Añadir al Pedido</span>
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Banner Call to Action for Box Builder */}
      <section className="w-full bg-surface py-12 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto bg-gradient-to-r from-secondary-container/80 to-surface-container-high rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col gap-2 text-center md:text-left">
            <h3 className="font-headline-lg text-2xl sm:text-3xl text-on-surface font-extrabold">
              ¿Quieres probar una variedad de sabores?
            </h3>
            <p className="font-body-md text-base text-on-surface-variant max-w-xl">
              Arma tu Pink Box personalizada de 4 o 6 galletas y ahorra hasta S/. 4.00 con empaque de regalo y dedicatoria gratis.
            </p>
          </div>
          <button
            onClick={() => onNavigate('armar-caja')}
            className="shrink-0 px-8 py-4 rounded-full bg-primary-container text-on-primary font-label-lg text-base shadow-md hover:bg-primary transition-all font-bold flex items-center gap-2"
          >
            <span>Armar Caja Ahora</span>
            <span className="material-symbols-outlined text-lg">inventory_2</span>
          </button>
        </div>
      </section>
    </div>
  );
}
