import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function Footer({ onNavigate }) {
  const { showToast } = useCart();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    showToast('¡Gracias por suscribirte al boletín de sabores!', 'mail');
    setEmail('');
  };

  return (
    <footer className="w-full bg-inverse-surface text-inverse-on-surface pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-inverse-on-surface/15">
          {/* Col 1: Brand Info */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-on-primary font-headline-md text-xl font-extrabold shadow-sm">
                LC
              </div>
              <div>
                <span className="font-headline-sm text-xl text-inverse-on-surface tracking-tight block font-bold">
                  Let's Cookies
                </span>
                <span className="font-label-md text-inverse-on-surface/70 text-sm">
                  Freshly Baked Daily
                </span>
              </div>
            </div>
            <p className="font-body-md text-base text-inverse-on-surface/80 leading-relaxed">
              Elaboradas con productos de calidad y horneadas por lotes pequeños cada mañana para garantizar la textura crujiente y centro derretido que enamora.
            </p>
            <div className="flex flex-col gap-2 pt-2">
              <span className="font-label-md text-inverse-on-surface/60 text-sm">
                Comunidad en Instagram: @lets.cookiess_
              </span>
              <a
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-container text-on-primary font-label-md w-fit hover:scale-105 transition-transform font-bold text-sm"
                href="https://wa.me/51948268608"
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="material-symbols-outlined text-base">chat</span>
                <span>WhatsApp: +51 948 268 608</span>
              </a>
            </div>
          </div>

          {/* Col 2: Menú & Pedidos */}
          <div className="flex flex-col gap-3.5">
            <span className="font-headline-sm text-surface-tint tracking-wide text-base uppercase font-bold">
              Menú & Pedidos
            </span>
            <ul className="flex flex-col gap-3 font-body-md text-base text-inverse-on-surface/80">
              <li>
                <button
                  onClick={() => onNavigate('menu-semanal')}
                  className="hover:text-inverse-on-surface transition-colors text-left"
                >
                  Menú Semanal de Sabores
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('armar-caja')}
                  className="hover:text-inverse-on-surface transition-colors text-left"
                >
                  Armar Caja Pack de 4
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('armar-caja')}
                  className="hover:text-inverse-on-surface transition-colors text-left"
                >
                  Armar Caja Pack de 6
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('calidad')}
                  className="hover:text-inverse-on-surface transition-colors text-left"
                >
                  Catering & Mini Cookies
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Sobre Nosotros */}
          <div className="flex flex-col gap-3.5">
            <span className="font-headline-sm text-surface-tint tracking-wide text-base uppercase font-bold">
              Sobre Nosotros
            </span>
            <ul className="flex flex-col gap-3 font-body-md text-base text-inverse-on-surface/80">
              <li>
                <button
                  onClick={() => onNavigate('calidad')}
                  className="hover:text-inverse-on-surface transition-colors text-left"
                >
                  Calidad e Ingredientes Artesanales
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('calidad')}
                  className="hover:text-inverse-on-surface transition-colors text-left"
                >
                  Horarios de Horneo & Delivery Trujillo
                </button>
              </li>
              <li>
                <a
                  href="https://wa.me/51948268608"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-inverse-on-surface transition-colors text-left"
                >
                  Atención Corporativa y Eventos
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="flex flex-col gap-3.5">
            <span className="font-headline-sm text-surface-tint tracking-wide text-base uppercase font-bold">
              Club Let's Cookies
            </span>
            <p className="font-body-md text-base text-inverse-on-surface/80 leading-relaxed">
              Suscríbete para recibir el anuncio del menú de cada lunes y promociones secretas de fin de semana.
            </p>
            <form onSubmit={handleSubscribe} className="flex items-center gap-1.5 mt-2">
              <input
                className="w-full px-4 py-3 rounded-full bg-surface-container-lowest text-on-surface font-body-md text-sm placeholder:text-outline focus:outline-none"
                placeholder="Tu correo electrónico"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button
                className="shrink-0 w-11 h-11 rounded-full bg-primary-container text-on-primary flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
                type="submit"
                aria-label="Suscribirse"
              >
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>
            </form>
            <span className="font-label-sm text-xs text-inverse-on-surface/60 mt-1">
              Cero spam. Solo galletas recién salidas del horno.
            </span>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-body-sm text-inverse-on-surface/60 text-xs">
          <div>© 2026 Let's Cookies Perú S.A.C. Todos los derechos reservados.</div>
          <div className="flex items-center gap-6">
            <span className="hover:text-inverse-on-surface transition-colors cursor-pointer">
              Libro de Reclamaciones
            </span>
            <span className="hover:text-inverse-on-surface transition-colors cursor-pointer">
              Políticas de Privacidad
            </span>
            <span className="hover:text-inverse-on-surface transition-colors cursor-pointer">
              Términos y Condiciones
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
