import React from 'react';
import { useCart } from '../context/CartContext';

export default function CartDrawer({ onNavigate }) {
  const { isCartOpen, setIsCartOpen, cart, cartCount, subtotal, removeFromCart, updateQuantity, clearCart } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-inverse-surface/40 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-surface-container-lowest shadow-2xl flex flex-col border-l border-surface-container-highest">
          {/* Header */}
          <div className="p-6 border-b border-surface-container flex items-center justify-between bg-surface-container-low">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-xl">shopping_bag</span>
              </div>
              <div>
                <h2 className="font-headline-sm text-lg text-on-surface font-bold">Tu Pedido</h2>
                <span className="font-label-sm text-xs text-primary font-medium">
                  {cartCount} {cartCount === 1 ? 'producto' : 'productos'} en tu orden
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {cart.length > 0 && (
                <button
                  onClick={clearCart}
                  className="text-xs font-label-sm text-secondary hover:underline px-2 py-1"
                  title="Vaciar carrito"
                >
                  Vaciar
                </button>
              )}
              <button
                onClick={() => setIsCartOpen(false)}
                className="w-9 h-9 rounded-full bg-surface-container text-on-surface flex items-center justify-center hover:bg-surface-container-high transition-colors"
                aria-label="Cerrar"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
            {cart.length === 0 ? (
              <div className="my-auto flex flex-col items-center text-center py-12">
                <div className="w-20 h-20 rounded-full bg-surface-container flex items-center justify-center text-outline mb-4">
                  <span className="material-symbols-outlined text-4xl text-outline-variant">
                    inventory_2
                  </span>
                </div>
                <h3 className="font-headline-sm text-lg text-on-surface font-bold">
                  Tu carrito está vacío
                </h3>
                <p className="font-body-sm text-sm text-on-surface-variant max-w-xs mt-1.5 leading-relaxed">
                  Añade sabores individuales de la semana o personaliza tu Pink Box de 4 o 6 galletas.
                </p>
                <div className="flex flex-col gap-2.5 mt-6 w-full max-w-xs">
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      onNavigate('armar-caja');
                    }}
                    className="w-full py-3 px-5 rounded-full bg-primary-container text-on-primary font-label-md text-sm shadow hover:bg-primary transition-all font-bold flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-base">inventory_2</span>
                    <span>Armar mi Pink Box</span>
                  </button>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      onNavigate('menu-semanal');
                    }}
                    className="w-full py-2.5 px-5 rounded-full bg-surface-container text-on-surface font-label-md text-sm hover:bg-surface-container-high transition-all"
                  >
                    Ver Menú Semanal
                  </button>
                </div>
              </div>
            ) : (
              cart.map((item) => (
                <div 
                  key={item.id}
                  className="bg-surface-container-low rounded-2xl p-4 flex flex-col gap-3 shadow-sm border border-surface-container"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 bg-surface-container shadow-inner"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="font-headline-sm text-sm text-on-surface font-bold truncate">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-on-surface-variant hover:text-error transition-colors p-1"
                          title="Eliminar"
                        >
                          <span className="material-symbols-outlined text-base">delete</span>
                        </button>
                      </div>

                      <span className="font-headline-sm text-primary text-sm font-bold block mt-0.5">
                        S/. {(item.price * item.quantity).toFixed(2)}
                      </span>

                      {/* Box flavors breakdown */}
                      {item.type === 'box' && item.flavors && (
                        <div className="mt-2 pt-2 border-t border-surface-container-highest/60 flex flex-col gap-1 text-[11px] text-on-surface-variant">
                          <span className="font-label-sm text-[10px] uppercase tracking-wider text-secondary font-bold">
                            Sabores elegidos:
                          </span>
                          <div className="grid grid-cols-1 gap-0.5 pl-1">
                            {item.flavors.map((flv, idx) => (
                              <span key={idx} className="flex items-center justify-between">
                                <span className="truncate">• {flv.name}</span>
                                <span className="font-bold text-on-surface text-[10px]">x{flv.count}</span>
                              </span>
                            ))}
                          </div>
                          {item.isGift && item.giftMessage && (
                            <div className="mt-1 p-2 bg-surface-container-lowest rounded-lg text-[10px] text-primary italic">
                              🎁 Dedicatoria: "{item.giftMessage}"
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Quantity Controller */}
                  <div className="flex items-center justify-between pt-2 border-t border-surface-container-highest/50">
                    <span className="font-label-sm text-xs text-on-surface-variant">
                      Cantidad:
                    </span>
                    <div className="flex items-center gap-2 bg-surface-container-lowest rounded-full p-1 shadow-sm">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-7 h-7 rounded-full bg-surface-container text-on-surface flex items-center justify-center hover:bg-surface-variant active:scale-95 transition-all text-xs"
                      >
                        <span className="material-symbols-outlined text-sm">remove</span>
                      </button>
                      <span className="w-6 text-center font-headline-sm text-xs text-on-surface font-bold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-7 h-7 rounded-full bg-primary-container text-on-primary flex items-center justify-center hover:bg-primary active:scale-95 transition-all text-xs"
                      >
                        <span className="material-symbols-outlined text-sm">add</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Summary */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-surface-container bg-surface-container-low flex flex-col gap-4">
              <div className="flex flex-col gap-2 font-body-sm text-sm">
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span>Subtotal</span>
                  <span className="font-bold text-on-surface font-headline-sm text-base">
                    S/. {subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-on-surface-variant text-xs">
                  <span>Empaque térmico y lazo rosa</span>
                  <span className="text-primary font-bold">Gratis</span>
                </div>
                <div className="flex items-center justify-between text-on-surface-variant text-xs">
                  <span>Delivery Trujillo</span>
                  <span className="italic">Se calcula en checkout</span>
                </div>
              </div>

              <div className="pt-2 border-t border-surface-container flex items-baseline justify-between">
                <div>
                  <span className="font-headline-sm text-sm text-on-surface block font-bold">Total estimado</span>
                  <span className="text-[11px] text-on-surface-variant">Hornadas bajo pedido</span>
                </div>
                <span className="font-headline-xl text-2xl text-primary font-extrabold tracking-tight">
                  S/. {subtotal.toFixed(2)}
                </span>
              </div>

              <button
                onClick={() => {
                  setIsCartOpen(false);
                  onNavigate('finalizar-pedido');
                }}
                className="w-full py-4 px-6 rounded-full bg-primary-container text-on-primary font-label-lg text-base shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all font-bold flex items-center justify-center gap-2"
              >
                <span>Finalizar Pedido</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
