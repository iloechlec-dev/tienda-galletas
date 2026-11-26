import React from 'react';
import { useCart } from '../context/CartContext';

export default function CookieDetailModal() {
  const { selectedCookieForModal, setSelectedCookieForModal, addIndividualItem } = useCart();

  if (!selectedCookieForModal) return null;

  const cookie = selectedCookieForModal;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-lg bg-surface-container-lowest rounded-3xl shadow-2xl overflow-hidden border border-surface-container-highest max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header image */}
        <div className="relative w-full h-64 sm:h-72 bg-surface-container overflow-hidden">
          <img 
            src={cookie.image} 
            alt={cookie.name} 
            className="w-full h-full object-cover"
          />
          <button
            onClick={() => setSelectedCookieForModal(null)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface-container-lowest/80 backdrop-blur-md text-on-surface flex items-center justify-center shadow-md hover:bg-surface-container-lowest transition-all"
            aria-label="Cerrar"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
          <div className="absolute top-4 left-4 bg-primary-container text-on-primary px-3.5 py-1.5 rounded-full font-label-md text-xs uppercase tracking-wider shadow-sm font-bold">
            {cookie.tag || "Artesanal"}
          </div>
          <div className="absolute bottom-4 right-4 bg-surface/95 backdrop-blur-md text-primary font-headline-md px-4 py-1.5 rounded-full shadow-md font-bold text-lg">
            S/. {cookie.price.toFixed(2)}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-secondary font-label-sm uppercase tracking-wider text-xs block">
                {cookie.category === 'clasicas' ? 'Galleta Clásica' : 'Galleta Especial'}
              </span>
              <h2 className="font-headline-lg text-2xl sm:text-3xl text-on-surface font-extrabold tracking-tight">
                {cookie.name}
              </h2>
            </div>
            <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-2xl">{cookie.icon || 'cookie'}</span>
            </div>
          </div>

          <p className="font-body-md text-base text-on-surface-variant leading-relaxed">
            {cookie.extendedDetails || cookie.description}
          </p>

          {/* Highlights */}
          <div className="grid grid-cols-2 gap-3 p-4 bg-surface-container-low rounded-2xl">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-primary text-xl">local_fire_department</span>
              <span className="font-label-sm text-xs text-on-surface">Horneada en lotes diarios</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-primary text-xl">verified</span>
              <span className="font-label-sm text-xs text-on-surface">100% Mantequilla 82%</span>
            </div>
          </div>

          {/* Heating Guide */}
          {cookie.heatingTips && (
            <div className="p-4 bg-secondary-container/40 rounded-2xl flex items-start gap-3 border border-secondary-container">
              <span className="material-symbols-outlined text-primary text-2xl shrink-0 mt-0.5">
                microwave
              </span>
              <div>
                <h4 className="font-headline-sm text-sm text-primary font-bold">Cómo calentarla en casa</h4>
                <p className="font-body-sm text-xs text-on-surface-variant mt-0.5">
                  {cookie.heatingTips}
                </p>
              </div>
            </div>
          )}

          {/* Allergens */}
          {cookie.allergens && (
            <div>
              <span className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider block mb-2">
                Alérgenos e ingredientes clave:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {cookie.allergens.map((alg, i) => (
                  <span 
                    key={i} 
                    className="px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-xs"
                  >
                    {alg}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Action button */}
          <div className="pt-2">
            <button
              onClick={() => {
                addIndividualItem(cookie, 1);
                setSelectedCookieForModal(null);
              }}
              className="w-full py-4 px-6 rounded-full bg-primary-container text-on-primary font-label-lg text-base shadow-md hover:bg-primary hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-xl">shopping_bag</span>
              <span>Añadir al Pedido • S/. {cookie.price.toFixed(2)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
