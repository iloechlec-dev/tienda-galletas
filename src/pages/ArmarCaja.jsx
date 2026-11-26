import React, { useState } from 'react';
import { COOKIES, BOX_CONFIGS } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ArmarCaja({ onNavigate }) {
  const { addBoxToCart, setIsCartOpen } = useCart();

  const [boxSize, setBoxSize] = useState(4); // 4 or 6
  const [counts, setCounts] = useState({
    chocochip: 0,
    brownie: 0,
    redvelvet: 0,
    cinnamon: 0,
    cookiescream: 0,
    pistacho: 0
  });

  const [isGift, setIsGift] = useState(false);
  const [giftMessage, setGiftMessage] = useState('');
  const [pillFeedback, setPillFeedback] = useState(null); // 'clasicas' or 'especiales'

  const currentConfig = BOX_CONFIGS[boxSize];

  const totalClasicas = (counts.chocochip || 0) + (counts.brownie || 0);
  const totalEspeciales = (counts.redvelvet || 0) + (counts.cinnamon || 0) + (counts.cookiescream || 0) + (counts.pistacho || 0);
  const totalSelected = totalClasicas + totalEspeciales;

  const missingClasicas = Math.max(0, currentConfig.reqClasicas - totalClasicas);
  const missingEspeciales = Math.max(0, currentConfig.reqEspeciales - totalEspeciales);
  const isBoxComplete = totalSelected === boxSize && missingClasicas === 0 && missingEspeciales === 0;

  const handleBoxSizeChange = (newSize) => {
    setBoxSize(newSize);
    // If switching sizes, we don't necessarily clear, but let user adjust
  };

  const handleModify = (category, cookieId, delta) => {
    if (delta > 0) {
      if (category === 'clasicas' && totalClasicas >= currentConfig.reqClasicas) {
        triggerShake('clasicas');
        return;
      }
      if (category === 'especiales' && totalEspeciales >= currentConfig.reqEspeciales) {
        triggerShake('especiales');
        return;
      }
      setCounts(prev => ({ ...prev, [cookieId]: (prev[cookieId] || 0) + 1 }));
    } else {
      if ((counts[cookieId] || 0) > 0) {
        setCounts(prev => ({ ...prev, [cookieId]: prev[cookieId] - 1 }));
      }
    }
  };

  const triggerShake = (cat) => {
    setPillFeedback(cat);
    setTimeout(() => {
      setPillFeedback(null);
    }, 400);
  };

  const handleClearBox = () => {
    setCounts({
      chocochip: 0,
      brownie: 0,
      redvelvet: 0,
      cinnamon: 0,
      cookiescream: 0,
      pistacho: 0
    });
    setGiftMessage('');
    setIsGift(false);
  };

  // Construct item array for slots preview
  const filledItems = [];
  const cookieMap = Object.fromEntries(COOKIES.map(c => [c.id, c]));

  Object.entries(counts).forEach(([id, qty]) => {
    for (let i = 0; i < qty; i++) {
      const cookie = cookieMap[id];
      if (cookie) {
        filledItems.push({
          id,
          name: cookie.name,
          category: cookie.category,
          categoryLabel: cookie.category === 'clasicas' ? 'Clásica' : 'Especial'
        });
      }
    }
  });

  const handleAddToCart = () => {
    if (!isBoxComplete) return;

    const flavorSummary = Object.entries(counts)
      .filter(([_, qty]) => qty > 0)
      .map(([id, qty]) => {
        const c = cookieMap[id];
        return {
          id,
          name: c ? c.name : id,
          type: c?.category === 'clasicas' ? 'Clásica' : 'Especial',
          count: qty
        };
      });

    addBoxToCart({
      size: boxSize,
      price: currentConfig.price,
      isGift,
      giftMessage: isGift ? giftMessage : '',
      flavors: flavorSummary
    });

    handleClearBox();
    setIsCartOpen(true);
  };

  const clasicasCookies = COOKIES.filter(c => c.category === 'clasicas');
  const especialesCookies = COOKIES.filter(c => c.category === 'especiales');

  const progressPercent = Math.min(100, Math.round((totalSelected / boxSize) * 100));

  return (
    <div className="flex flex-col w-full pb-16">
      {/* Top Header & Box Switcher */}
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 pt-8 pb-4">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-xs font-bold mb-3 shadow-sm">
            <span className="material-symbols-outlined text-sm">inventory_2</span>
            <span>Personalizador Interactivo</span>
          </div>
          <h1 className="font-headline-xl text-3xl sm:text-5xl text-on-surface font-extrabold tracking-tight">
            Arma tu Pink Box de Felicidad
          </h1>
          <p className="font-body-lg text-sm sm:text-base text-on-surface-variant mt-2 max-w-2xl leading-relaxed">
            Combina tus sabores favoritos de la semana recién salidos del horno en nuestras icónicas cajas térmicas rosadas de Trujillo.
          </p>
        </div>

        {/* Box Size Tabs Switcher */}
        <div className="mt-8 max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 p-2 bg-surface-container rounded-2xl shadow-inner">
          {/* Tab 4 */}
          <button
            onClick={() => handleBoxSizeChange(4)}
            className={`relative p-5 rounded-xl text-left transition-all duration-300 flex flex-col justify-between group ${
              boxSize === 4
                ? 'bg-surface-container-lowest text-on-surface shadow-md'
                : 'bg-transparent text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            <div className="flex items-center justify-between w-full mb-1">
              <span className={`font-headline-sm text-base sm:text-lg font-bold ${boxSize === 4 ? 'text-primary' : 'text-on-surface'}`}>
                Caja de 4 Galletas
              </span>
              <span className="font-headline-sm text-lg font-extrabold text-on-surface">
                S/. 20.00
              </span>
            </div>
            <div className="flex items-center justify-between text-on-surface-variant font-label-md text-xs">
              <span>2 Clásicas + 2 Especiales</span>
              <span className="bg-secondary-container text-on-secondary-container font-label-md px-2.5 py-0.5 rounded-full text-xs font-bold">
                Ahorras S/. 2.00
              </span>
            </div>
            {boxSize === 4 && (
              <div className="absolute -top-3 right-6 bg-primary text-on-primary font-label-sm text-[11px] px-3 py-0.5 rounded-full uppercase tracking-wider shadow-sm font-bold">
                Seleccionada
              </div>
            )}
          </button>

          {/* Tab 6 */}
          <button
            onClick={() => handleBoxSizeChange(6)}
            className={`relative p-5 rounded-xl text-left transition-all duration-300 flex flex-col justify-between group ${
              boxSize === 6
                ? 'bg-surface-container-lowest text-on-surface shadow-md'
                : 'bg-transparent text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            <div className="flex items-center justify-between w-full mb-1">
              <span className={`font-headline-sm text-base sm:text-lg font-bold ${boxSize === 6 ? 'text-primary' : 'text-on-surface'}`}>
                Caja de 6 Galletas
              </span>
              <span className="font-headline-sm text-lg font-extrabold text-on-surface">
                S/. 29.00
              </span>
            </div>
            <div className="flex items-center justify-between text-on-surface-variant font-label-md text-xs">
              <span>3 Clásicas + 3 Especiales</span>
              <span className="bg-secondary-container text-on-secondary-container font-label-md px-2.5 py-0.5 rounded-full text-xs font-bold">
                Ahorras S/. 4.00
              </span>
            </div>
            {boxSize === 6 && (
              <div className="absolute -top-3 right-6 bg-primary text-on-primary font-label-sm text-[11px] px-3 py-0.5 rounded-full uppercase tracking-wider shadow-sm font-bold">
                Seleccionada
              </div>
            )}
          </button>
        </div>
      </section>

      {/* Interactive Two-Column Workspace */}
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: Live Pink Box Visualization & Cart Summary (Sticky on Desktop) */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-28">
            <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-md border border-surface-container">
              {/* Header */}
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-surface-container/60">
                <div>
                  <span className="font-label-md uppercase tracking-wider text-secondary text-xs font-bold block">
                    Vista en Vivo
                  </span>
                  <h2 className="font-headline-sm text-lg sm:text-xl text-on-surface font-extrabold">
                    Tu Pink Box de {boxSize}
                  </h2>
                </div>
                <button
                  onClick={handleClearBox}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-xs font-medium transition-colors"
                  title="Vaciar selección"
                >
                  <span className="material-symbols-outlined text-sm">restart_alt</span>
                  <span>Vaciar</span>
                </button>
              </div>

              {/* Realistic Pink Box Container */}
              <div className="relative w-full bg-[#fdecef] rounded-2xl p-5 shadow-inner border border-[#f5c6d0]">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#f7c2cb]/50">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#e88fa1]"></span>
                    <span className="font-headline-sm text-primary text-xs sm:text-sm uppercase tracking-widest font-extrabold">
                      Let's Cookies • Pink Box
                    </span>
                  </div>
                  <span className="font-label-md text-secondary text-[11px] font-semibold">
                    100% Recién Horneadas
                  </span>
                </div>

                {/* Slots Grid */}
                <div className={`grid ${boxSize === 6 ? 'grid-cols-3 gap-2.5' : 'grid-cols-2 gap-3'} transition-all duration-300`}>
                  {[...Array(boxSize)].map((_, s) => {
                    const isClasicaSlot = s < currentConfig.reqClasicas;
                    const slotCategory = isClasicaSlot ? "Clásica" : "Especial";
                    const item = filledItems[s];

                    if (item) {
                      return (
                        <div
                          key={s}
                          className="relative aspect-square rounded-xl flex flex-col items-center justify-center p-2 text-center bg-surface-container-lowest shadow-sm scale-100 transition-all border border-surface-container"
                        >
                          <div className="w-9 h-9 rounded-full bg-secondary-container/60 flex items-center justify-center text-primary mb-1 shadow-inner">
                            <span className="material-symbols-outlined text-lg">cookie</span>
                          </div>
                          <span className="font-headline-sm text-[11px] leading-tight text-on-surface line-clamp-1 font-bold">
                            {item.name}
                          </span>
                          <span className="text-[9px] font-label-sm text-secondary uppercase mt-0.5 font-bold">
                            {slotCategory}
                          </span>
                          <button
                            onClick={() => handleModify(item.category, item.id, -1)}
                            className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-on-surface text-surface-container-lowest flex items-center justify-center text-[10px] hover:scale-110 shadow-sm"
                            title="Quitar de la caja"
                          >
                            ✕
                          </button>
                        </div>
                      );
                    } else {
                      return (
                        <div
                          key={s}
                          className="relative aspect-square rounded-xl flex flex-col items-center justify-center p-2 text-center border-2 border-dashed border-[#e6b0bc] bg-[#fff5f7]/60 transition-all"
                        >
                          <span className="font-headline-sm text-xs text-[#b87886] mb-0.5 font-semibold">
                            Ranura {s + 1}
                          </span>
                          <span
                            className={`font-label-sm text-[9px] px-2 py-0.5 rounded-full font-bold ${
                              isClasicaSlot
                                ? 'bg-primary-fixed/80 text-on-primary-fixed'
                                : 'bg-secondary-fixed/80 text-on-secondary-fixed'
                            }`}
                          >
                            {slotCategory}
                          </span>
                        </div>
                      );
                    }
                  })}
                </div>

                <div className="mt-4 pt-3 flex items-center justify-center gap-1.5 text-center text-xs text-on-surface-variant font-label-md">
                  <span className="material-symbols-outlined text-sm text-primary">local_shipping</span>
                  <span>Sellada con calor, aroma a mantequilla y vainilla pura</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-5">
                <div className="flex items-center justify-between font-label-lg mb-2 text-xs sm:text-sm">
                  <span className="text-on-surface font-semibold">Progreso de la caja</span>
                  <span className="text-primary font-bold">
                    {totalSelected}/{boxSize} seleccionadas
                  </span>
                </div>
                <div className="w-full h-3 bg-surface-container rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary-container rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Gift Toggle */}
              <div className="mt-5 p-4 rounded-xl bg-surface-container-low transition-colors border border-surface-container">
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={isGift}
                    onChange={(e) => setIsGift(e.target.checked)}
                    className="mt-1 w-5 h-5 rounded text-primary focus:ring-primary accent-primary"
                  />
                  <div className="flex-1 text-left">
                    <span className="font-label-lg text-sm sm:text-base text-on-surface flex items-center gap-1.5 font-bold">
                      <span>¿Es para regalo?</span>
                      <span className="text-lg">🎁</span>
                    </span>
                    <p className="font-body-md text-on-surface-variant text-xs mt-0.5 leading-snug">
                      Incluye tarjeta con dedicatoria personalizada gratis y lazo rosa satinado distintivo.
                    </p>
                  </div>
                </label>

                {isGift && (
                  <div className="mt-3 pt-3 border-t border-surface-container flex flex-col gap-2 animate-fadeIn">
                    <textarea
                      value={giftMessage}
                      onChange={(e) => setGiftMessage(e.target.value)}
                      placeholder="Escribe el mensaje para la tarjeta (ej. ¡Feliz Cumpleaños Mari, disfruta tus galletitas!)..."
                      rows={2}
                      className="w-full p-3 rounded-lg bg-surface-container-lowest text-on-surface font-body-md text-xs sm:text-sm placeholder:text-outline focus:outline-none resize-none shadow-sm border border-surface-container focus:ring-2 focus:ring-primary"
                    />
                  </div>
                )}
              </div>

              {/* Submit Button & Helper */}
              <div className="mt-6">
                <button
                  disabled={!isBoxComplete}
                  onClick={handleAddToCart}
                  className={`w-full py-4 px-6 rounded-full font-label-lg text-sm sm:text-base flex items-center justify-center gap-3 transition-all duration-300 font-bold ${
                    isBoxComplete
                      ? 'bg-primary-container text-on-primary hover:scale-[1.02] active:scale-[0.98] shadow-md hover:shadow-lg cursor-pointer'
                      : 'bg-surface-container text-on-surface-variant cursor-not-allowed opacity-75 shadow-none'
                  }`}
                >
                  <span className="material-symbols-outlined text-xl">shopping_basket</span>
                  <span>
                    {isBoxComplete
                      ? `Agregar Caja al Carrito (S/. ${currentConfig.price.toFixed(2)})`
                      : `Completa tu caja (Faltan ${boxSize - totalSelected})`}
                  </span>
                </button>

                <p
                  className={`text-center font-label-md text-xs mt-2.5 ${
                    isBoxComplete ? 'text-primary font-bold' : 'text-secondary font-medium'
                  }`}
                >
                  {isBoxComplete
                    ? '¡Tu caja cumple las reglas de la casa y está lista para hornearse!'
                    : `Regla: ${currentConfig.reqClasicas} clásicas y ${currentConfig.reqEspeciales} especiales (${
                        missingClasicas > 0 ? missingClasicas + ' clásica(s)' : ''
                      }${missingClasicas > 0 && missingEspeciales > 0 ? ' y ' : ''}${
                        missingEspeciales > 0 ? missingEspeciales + ' especial(es)' : ''
                      } pendientes).`}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Flavor Selection Tray with Grouped Steps & Rules */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {/* STEP 1: Galletas Clásicas */}
            <div className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 shadow-sm border border-surface-container">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 bg-surface-container-low p-5 rounded-xl">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-full bg-primary-container text-on-primary font-label-md text-sm flex items-center justify-center font-bold">
                      1
                    </span>
                    <h3 className="font-headline-sm text-base sm:text-lg text-on-surface font-bold">
                      Paso 1: Elige tus Galletas Clásicas
                    </h3>
                  </div>
                  <p className="font-body-md text-on-surface-variant text-xs sm:text-sm mt-1 ml-9">
                    Masa clásica de azúcar morena y cacao con mantequilla tostada pura.
                  </p>
                </div>

                <div
                  className={`self-start sm:self-center shrink-0 px-4 py-2 rounded-full font-label-md text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-sm transition-all duration-300 ${
                    pillFeedback === 'clasicas'
                      ? 'scale-105 bg-error-container text-on-error-container'
                      : missingClasicas === 0
                      ? 'bg-secondary-container text-on-secondary-container'
                      : 'bg-primary-fixed text-on-primary-fixed'
                  }`}
                >
                  <span className="material-symbols-outlined text-base">bakery_dining</span>
                  <span>{missingClasicas === 0 ? '¡Completas!' : `Faltan ${missingClasicas}`}</span>
                </div>
              </div>

              {/* Clásicas Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {clasicasCookies.map((cookie) => (
                  <div
                    key={cookie.id}
                    className="bg-surface-container-lowest hover:bg-surface-container-low transition-all duration-200 rounded-xl p-5 shadow-sm flex flex-col justify-between group border border-surface-container"
                  >
                    <div>
                      <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden mb-3.5 bg-surface-container">
                        <img
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          src={cookie.image}
                          alt={cookie.name}
                        />
                        <span className="absolute top-2 left-2 bg-surface-container-lowest/90 backdrop-blur-md text-on-surface font-label-md text-xs px-2.5 py-1 rounded-full font-semibold">
                          {cookie.tag}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-headline-sm text-base sm:text-lg text-on-surface font-bold">
                          {cookie.name}
                        </h4>
                        <p className="font-body-md text-on-surface-variant text-xs sm:text-sm mt-1.5 line-clamp-2 leading-relaxed">
                          {cookie.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-surface-container">
                      <span className="font-headline-sm text-sm sm:text-base text-primary font-bold">
                        Incluida en Caja
                      </span>
                      <div className="flex items-center gap-2.5 bg-surface-container rounded-full p-1.5">
                        <button
                          onClick={() => handleModify('clasicas', cookie.id, -1)}
                          className="w-8 h-8 rounded-full bg-surface-container-lowest text-on-surface flex items-center justify-center hover:bg-surface-variant active:scale-95 transition-all text-base font-bold"
                          title="Restar"
                        >
                          <span className="material-symbols-outlined text-base">remove</span>
                        </button>
                        <span className="w-7 text-center font-headline-sm text-sm text-on-surface font-bold">
                          {counts[cookie.id] || 0}
                        </span>
                        <button
                          onClick={() => handleModify('clasicas', cookie.id, 1)}
                          className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center hover:bg-primary active:scale-95 transition-all text-base font-bold shadow-sm"
                          title="Sumar"
                        >
                          <span className="material-symbols-outlined text-base">add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* STEP 2: Galletas Especiales */}
            <div className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 shadow-sm border border-surface-container">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 bg-surface-container-low p-5 rounded-xl">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-full bg-secondary text-on-secondary font-label-md text-sm flex items-center justify-center font-bold">
                      2
                    </span>
                    <h3 className="font-headline-sm text-base sm:text-lg text-on-surface font-bold">
                      Paso 2: Elige tus Galletas Especiales
                    </h3>
                  </div>
                  <p className="font-body-md text-on-surface-variant text-xs sm:text-sm mt-1 ml-9">
                    Toppings gourmet artesanales, rellenos cremosos y glaseados del día.
                  </p>
                </div>

                <div
                  className={`self-start sm:self-center shrink-0 px-4 py-2 rounded-full font-label-md text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-sm transition-all duration-300 ${
                    pillFeedback === 'especiales'
                      ? 'scale-105 bg-error-container text-on-error-container'
                      : missingEspeciales === 0
                      ? 'bg-secondary-container text-on-secondary-container'
                      : 'bg-secondary-fixed text-on-secondary-fixed'
                  }`}
                >
                  <span className="material-symbols-outlined text-base">stars</span>
                  <span>{missingEspeciales === 0 ? '¡Completas!' : `Faltan ${missingEspeciales}`}</span>
                </div>
              </div>

              {/* Especiales Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {especialesCookies.map((cookie) => (
                  <div
                    key={cookie.id}
                    className="bg-surface-container-lowest hover:bg-surface-container-low transition-all duration-200 rounded-xl p-5 shadow-sm flex flex-col justify-between group border border-surface-container"
                  >
                    <div>
                      <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden mb-3.5 bg-surface-container">
                        <img
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          src={cookie.image}
                          alt={cookie.name}
                        />
                        <span className="absolute top-2 left-2 bg-secondary-container text-on-secondary-container font-label-md text-xs px-2.5 py-1 rounded-full font-bold">
                          {cookie.tag}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-headline-sm text-base sm:text-lg text-on-surface font-bold">
                          {cookie.name}
                        </h4>
                        <p className="font-body-md text-on-surface-variant text-xs sm:text-sm mt-1.5 line-clamp-2 leading-relaxed">
                          {cookie.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-surface-container">
                      <span className="font-headline-sm text-sm sm:text-base text-secondary font-bold">
                        Especial
                      </span>
                      <div className="flex items-center gap-2.5 bg-surface-container rounded-full p-1.5">
                        <button
                          onClick={() => handleModify('especiales', cookie.id, -1)}
                          className="w-8 h-8 rounded-full bg-surface-container-lowest text-on-surface flex items-center justify-center hover:bg-surface-variant active:scale-95 transition-all text-base font-bold"
                          title="Restar"
                        >
                          <span className="material-symbols-outlined text-base">remove</span>
                        </button>
                        <span className="w-7 text-center font-headline-sm text-sm text-on-surface font-bold">
                          {counts[cookie.id] || 0}
                        </span>
                        <button
                          onClick={() => handleModify('especiales', cookie.id, 1)}
                          className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center hover:bg-primary active:scale-95 transition-all text-base font-bold shadow-sm"
                          title="Sumar"
                        >
                          <span className="material-symbols-outlined text-base">add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Standards Guarantee */}
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-10 mt-6">
        <div className="bg-surface-container-low rounded-2xl p-8 sm:p-10 shadow-sm border border-surface-container">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="font-label-sm uppercase tracking-widest text-primary font-bold text-xs">
              El Estándar Let's Cookies
            </span>
            <h3 className="font-headline-md text-xl sm:text-2xl text-on-surface mt-1 font-extrabold">
              Nuestra Promesa en Cada Caja
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface-container-lowest rounded-xl p-6 flex items-start gap-4 shadow-sm border border-surface-container">
              <div className="w-12 h-12 rounded-full bg-secondary-container text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">cookie</span>
              </div>
              <div>
                <h4 className="font-headline-sm text-base sm:text-lg text-on-surface font-bold">Horneadas a Diario</h4>
                <p className="font-body-md text-on-surface-variant text-xs sm:text-sm mt-1 leading-relaxed">
                  Producción continua en lotes pequeños cada mañana en Trujillo. Nunca congeladas ni recalentadas.
                </p>
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-xl p-6 flex items-start gap-4 shadow-sm border border-surface-container">
              <div className="w-12 h-12 rounded-full bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">egg_alt</span>
              </div>
              <div>
                <h4 className="font-headline-sm text-base sm:text-lg text-on-surface font-bold">Ingredientes Premium</h4>
                <p className="font-body-md text-on-surface-variant text-xs sm:text-sm mt-1 leading-relaxed">
                  Mantequilla de campo 82% grasa, chocolate belga real y vainas de vainilla seleccionadas a mano.
                </p>
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-xl p-6 flex items-start gap-4 shadow-sm border border-surface-container">
              <div className="w-12 h-12 rounded-full bg-tertiary-fixed text-tertiary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">local_shipping</span>
              </div>
              <div>
                <h4 className="font-headline-sm text-base sm:text-lg text-on-surface font-bold">Envío Express</h4>
                <p className="font-body-md text-on-surface-variant text-xs sm:text-sm mt-1 leading-relaxed">
                  Envío directo a tu dirección en Trujillo en auto acondicionado con empaque térmico rosado.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
