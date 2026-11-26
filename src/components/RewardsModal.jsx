import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function RewardsModal() {
  const { isRewardsModalOpen, setIsRewardsModalOpen, showToast, triggerConfetti } = useCart();
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [joined, setJoined] = useState(false);

  if (!isRewardsModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone) return;
    setJoined(true);
    triggerConfetti();
    showToast('¡Bienvenida al Club Let\'s Cookies! +25 Galletitas de bienvenida', 'stars');
    setTimeout(() => {
      setIsRewardsModalOpen(false);
      setJoined(false);
      setName('');
      setPhone('');
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-md bg-surface-container-lowest rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 border border-surface-container-highest"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setIsRewardsModalOpen(false)}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-surface-container-low text-on-surface flex items-center justify-center hover:bg-surface-container transition-all"
          aria-label="Cerrar"
        >
          <span className="material-symbols-outlined text-lg">close</span>
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center text-primary mb-4 shadow-sm">
            <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              stars
            </span>
          </div>

          <span className="font-label-sm uppercase tracking-widest text-primary font-bold">
            Club Let's Rewards
          </span>
          <h3 className="font-headline-lg text-2xl sm:text-3xl text-on-surface mt-1 font-extrabold">
            Gana Galletitas en cada compra
          </h3>
          <p className="font-body-md text-sm text-on-surface-variant mt-2 max-w-xs">
            Acumula puntos para canjear por packs de 4 gratis, envíos sin costo y sorpresas en tu cumpleaños.
          </p>
        </div>

        {joined ? (
          <div className="my-8 p-6 bg-secondary-container/50 rounded-2xl text-center flex flex-col items-center gap-3">
            <span className="material-symbols-outlined text-primary text-4xl animate-bounce">
              celebration
            </span>
            <h4 className="font-headline-sm text-lg text-on-surface font-bold">
              ¡Cuenta Creada con Éxito!
            </h4>
            <p className="font-body-sm text-xs text-on-surface-variant">
              Hemos acreditado tus primeros <strong>25 puntos</strong> en tu número {phone}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            <div>
              <label className="block font-label-md text-xs text-on-surface mb-1">
                Tu Nombre Completo
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. Sofía Valdivia"
                className="w-full px-4 py-3 rounded-full bg-surface-container-low text-on-surface font-body-md text-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block font-label-md text-xs text-on-surface mb-1">
                Número de WhatsApp (Trujillo / Perú)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-3 font-body-md text-xs text-on-surface-variant">🇵🇪 +51</span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="987 654 321"
                  className="w-full pl-20 pr-4 py-3 rounded-full bg-surface-container-low text-on-surface font-body-md text-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div className="p-3 bg-surface-container-low rounded-xl flex items-center gap-2.5 text-xs text-on-surface-variant">
              <span className="material-symbols-outlined text-primary text-lg">redeem</span>
              <span>Bono de bienvenida: <strong>25 Galletitas gratis</strong> hoy</span>
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3.5 px-6 rounded-full bg-primary-container text-on-primary font-label-lg text-base shadow-md hover:bg-primary hover:scale-[1.02] active:scale-[0.98] transition-all font-bold flex items-center justify-center gap-2"
            >
              <span>Unirme al Club Gratis</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
