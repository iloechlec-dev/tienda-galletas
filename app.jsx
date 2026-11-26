const { useState, useEffect, useContext, createContext } = React;

// ==========================================
// DATA DEFINITIONS
// ==========================================
const COOKIES = [
  {
    id: "chocochip",
    name: "Chocochip Clásica",
    subtitle: "Tibia & Crujiente",
    category: "clasicas",
    price: 5.00,
    tag: "Clásica Favorita",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCwNbU0Mpxj-M5sobTYcTmQ3T8qSYH9UJ6HnzBzo9TCR0_pkZV5QbCi9b7-SxOSTQRJbPl64Ly7RwHb9lHfXde_ARZQizB0hvcAIlcjBtiZ1TAz8GcTKu1ohzQIqBa-GmUvkzzigndph0I4j4pZB7usDHbYlieFkyvTyJLaCLHnfz1PLIBg8v_XyEjgIi7vcd2svYIh-zzoyCo6EAYJahfKZYov6uzK-NY4rH0ebic",
    description: "Masa tibia de vainilla con mantequilla noisette, abundantes chispas de chocolate bitter belga al 70% y corazón derretido de Nutella artesanal que brota al primer mordisco.",
    extendedDetails: "Masa tibia de vainilla con mantequilla pura al 82%, azúcar moreno orgánico, chispas bitter 55% y relleno de Nutella fundida. Horneada en lotes pequeños cada 90 minutos.",
    icon: "favorite",
    allergens: ["Gluten", "Lácteos", "Avellanas", "Huevos"],
    heatingTips: "Microondas: 12-15 seg | Horno a 160°C: 3 min."
  },
  {
    id: "brownie",
    name: "Brownie Cookie",
    subtitle: "Puro Cacao",
    category: "clasicas",
    price: 5.00,
    tag: "Fudge 70% Cacao",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDPRE3gwAHEC0XNTvRLcUsAB42_LTg2CtVSm5gp_CIdiSlm1SDwA-OU6e1kSQ68cb7AIYlyRpysuPc2igLzzl8KjEeyUygeioBbgJb6zDrZtyGkP9cjHg-OH7XoqfFTwn2zqgMrIq-j-XvBqbIVOJpGV2gCWyH6GT3_hMkkJxqZWkl9Sm3btKOikPAVw-PTIC_z_Squ1MWpPqrMlWy8db6RWXxD9_HfR972f2cixhc",
    description: "Galleta densa tipo brownie con centro húmedo de chocolate oscuro al 70%, chispas bitter y corteza brillante crujiente con escamas de sal marina.",
    extendedDetails: "Cacao fino de la selva peruana, chocolate bitter semi-amargo derretido directamente en masa y sal marina en escamas de Maras para equilibrar la dulzura profunda.",
    icon: "local_fire_department",
    allergens: ["Gluten", "Lácteos", "Huevos"],
    heatingTips: "Microondas: 10 seg para centro de volcán fundido."
  },
  {
    id: "redvelvet",
    name: "Red Velvet Cream",
    subtitle: "Relleno Cremoso",
    category: "especiales",
    price: 6.00,
    tag: "Frosting Casero",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAkKjx7eLF3dd8luxqtJfTUbkz8JTyXpoeafRhLgn-qhuIn5NGxHELYmTf_TF8eGBM3L1dtuL_9YJs_5upIJJtNGyYnZRD6O2ZRGW3v1LpM2-wdsz_weU8tRVWsfvW7oP3fjjxwrh9mSpXJZlZ5q0lkeOvI440ElHfA2mMgGqIuZVNESfuRFH7ym_Wm4xCHtcGF6tJ4b2BzL0Z42vgXwQRl-4VEEHMxBXKu1-VRfis",
    description: "Masa aterciopelada Red Velvet con notas sutiles de cacao holandés, gotas de chocolate blanco y coronada con un copete generoso de queso crema casero.",
    extendedDetails: "Elegante textura aterciopelada con notas sutiles de cacao, chispas de manteca de cacao pura y topping fresco de queso crema Philadelphia batido al momento.",
    icon: "star",
    allergens: ["Gluten", "Lácteos", "Huevos"],
    heatingTips: "Consumir a temperatura ambiente o tibia suave (8 seg)."
  },
  {
    id: "cinnamon",
    name: "Cinnamonroll",
    subtitle: "Aroma a Canela",
    category: "especiales",
    price: 6.00,
    tag: "Canela de Ceilán",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCGkqK1l6dUMiDvBlt9CoNoxUJEJX0oacivMEjU0ZfYYkAb3jI_GVXdT6OiWTYwpB9bX7PopQbP5EOfmoIercVXcaunFoQaJ7bxmsyXSt1mK80mVFqQ5R-cfKFRTPIlyO9n7ZD8PURxD5mv1Gru3ShUTi8Zde0QJ0QtQqViHEZ10F0QNJ088OldKXDdfm4hNwrpLG27d06Ffw6fgl3-6aowv82CCoTX0eBGa-bzP-A",
    description: "Galleta infusionada con canela aromática de Ceilán, espiral de azúcar rubia y mantequilla tostada, bañada con un delicado glaseado cremoso de vainilla.",
    extendedDetails: "Inspirada en el clásico rollo de canela nórdico: doble horneado para borde crujiente y centro esponjoso cubierto con glaseado de vainilla Madagascar.",
    icon: "bakery_dining",
    allergens: ["Gluten", "Lácteos", "Huevos"],
    heatingTips: "Microondas: 12 seg para ablandar el glaseado tibio."
  },
  {
    id: "cookiescream",
    name: "Cookies & Cream",
    subtitle: "Trozos Crujientes",
    category: "especiales",
    price: 6.00,
    tag: "Cookies & Cream",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtBetwv7jL9ghzkNzfhZoTWfuXQfM3HHc_TwtCpWdIFVlXPXb5NicPLHpVEDXNZJOc2Ma7yRMuzwVMo5vUnUV8tg37tR9oS7jx6hTyGV0mJypaQNtCj9IQKbLK1d_dv5MuVic2EA8Iq_93INfXdFbWWqnoeBxXFQRpQTYXq24sBOf0eJrNnJRFMPpe8TJq4DJiu0PHetb9oUs1OZMYdSAyFFB2M686_qJC_h7CAVc",
    description: "Masa blanca de mantequilla aireada con trozos crujientes de galleta Oreo original, perlas de chocolate blanco belga y centro cremoso estilo milkshake.",
    extendedDetails: "Mantequilla y vainilla francesa con trozos crujientes de galleta Oreo original, chispas de chocolate blanco y acabado con crema de leche artesanal.",
    icon: "cookie",
    allergens: ["Gluten", "Lácteos", "Soja", "Huevos"],
    heatingTips: "Disfrútala recién calentada con un vaso de leche fría."
  },
  {
    id: "pistacho",
    name: "Pistacho Supreme",
    subtitle: "Pistacho Siciliano",
    category: "especiales",
    price: 6.00,
    tag: "Pistacho Siciliano",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcd6A_IZM5Zn-m7ySX4JOSt_283idzWhy_RvJE-I1gfjc4ytiRDH3pnsEkclKgSlv-AtnRmyEtEIgoZyDi54RznQAriWKjFpm5V-6vwT2R4rIcWGQfhFgFng_veXWH6Ys0JfVtjUplx7-iiLbTg7z7HzhXGUn_vQTHoJHqDr3DuqB6VzQQPYiWxynPGO9tdnI2RJY2Olb08oekKwe3K-nFXD-nr3mBzleJsFHfG5E",
    description: "Masa enriquecida con pasta pura de pistachos tostados seleccionados, trozos enteros crocantes y finos dados de chocolate blanco belga.",
    extendedDetails: "Pistachos tostados a baja temperatura combinados con mantequilla clarificada y chips de chocolate blanco 34% manteca de cacao de origen sostenible.",
    icon: "spa",
    allergens: ["Gluten", "Lácteos", "Frutos secos (Pistacho)", "Huevos"],
    heatingTips: "Microondas: 10 seg."
  }
];

const BEVERAGES = [
  {
    id: "bev-electric-storm",
    name: "Electric Storm",
    category: "bebidas",
    price: 8.50,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD3oqd_wS2zabw3xNU2b1IKxwNy5EKDRfs3tiqPS9eKEekYSx9qVFLydKZmZG8Yoq4DaVeN07c1XeV8TOEyciAJjzZlF29RcNVyECy2OqSVNpK2QJffQbKEer59nUsLH9GQJIftnQmvzuWljnEYQR7Tlu-EdqEccrSNHZVQmY9BOIvhwuMOet-8_ELD15jiwXoncS5UjRa8Hv2YmNhje0lsSI2OdNkgz-eEQmNrLuk",
    description: "Sprite® + Frambuesa Azul artesanal + Crema de Coco espesa batida."
  },
  {
    id: "bev-cherry-bombshell",
    name: "Cherry Bombshell",
    category: "bebidas",
    price: 8.50,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC4v0-yKUXY1KCJj-Gboln0uZ9Pom1UV-4wydigzlTNaHPcqGZU8KLFtQnevoiA8b7RvvBs0umpZdZF5A3mUvpFQ-tfHuO8Pjy3Gms6IiyOa_WmIGsdYLwHXmZevN7D9Pj6Q6BJKfqCTR2VaiUIQwe-nwbmun9m1_CWZpI8CBwmx7Yt2PAcax057lP7oDTEjaG1NdfEVHfmI8qImyW0hjZfveqZJaxThS-F6jKx8_M",
    description: "Dr Pepper® + Jarabe de Cereza Silvestre + Crema de Coco + Gajos de Lima."
  },
  {
    id: "bev-nilla-bean",
    name: "Nilla Bean Cream",
    category: "bebidas",
    price: 8.50,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCZukfjOJVayfUa9lImfg0TgudI5UzWXpwltIZyXbU9PBe-tqNhEobovUmUi6RsInGNfyl8TAF7AuAhU_aQySnwUYVMNDFbBGnlpXyHI_Sbal7GTReKGQ_d0PQltLL5K2RBA3yP8N0k4wxfkBz7uo83dPhImlE-dVWGFMTYBbpYddFXEXdiJIfocEnvhuuTDdQt6ie_37wgVjJadpBJOeuMPz8TaATMoD4whXr-aqY",
    description: "Coca-Cola Zero® + Vainilla Natural de Madagascar + Nata Batida Espesa."
  }
];

const DISTRICTS = [
  { id: "trujillo-centro", name: "Trujillo Centro", fee: 6.00 },
  { id: "california", name: "Víctor Larco / California", fee: 6.00 },
  { id: "el-golf", name: "El Golf", fee: 6.00 },
  { id: "la-merced", name: "La Merced / San Andrés", fee: 6.00 },
  { id: "las-quintanas", name: "Las Quintanas / Primavera", fee: 7.00 },
  { id: "huanchaco", name: "Huanchaco", fee: 9.00 }
];

const BOX_CONFIGS = {
  4: {
    size: 4,
    title: "Caja de 4 Galletas",
    price: 20.00,
    reqClasicas: 2,
    reqEspeciales: 2,
    savingsText: "Ahorras S/. 2.00",
    description: "2 Clásicas + 2 Especiales"
  },
  6: {
    size: 6,
    title: "Caja de 6 Galletas",
    price: 29.00,
    reqClasicas: 3,
    reqEspeciales: 3,
    savingsText: "Ahorras S/. 4.00",
    description: "3 Clásicas + 3 Especiales"
  }
};

// ==========================================
// CART CONTEXT
// ==========================================
const CartContext = createContext();

function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('lets_cookies_cart_v2');
      return saved ? JSON.parse(saved) : [
        {
          id: 'initial-demo-box',
          type: 'box',
          size: 4,
          name: 'Pink Box • Pack 4 Galletas',
          price: 20.00,
          quantity: 1,
          image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCh-Nsxx2LIIJdzIiAU3uQSFv8nMZM309Kf3TCW7dqX1_EQk5IZDbntu_wbvusuaK50DW4qoSkwH7jgORjy8fIQl5Hy6aEOuQwz_9mJyN6tAdLk-8nT6Wwx8Fs2opnDkUZw-gUTOSYTtlKig5hpkH4ex61tM0frC5HZdBciWOfEC0OcFHrGpBhs8V-LstSKADHR3QusloSgWLAhOSFB-QMGVCV3oEJdvBKWG7hGKmw',
          isGift: false,
          giftMessage: '',
          flavors: [
            { name: 'Chocochip Clásica', count: 1 },
            { name: 'Brownie Cookie', count: 1 },
            { name: 'Red Velvet Cream', count: 1 },
            { name: 'Cinnamonroll', count: 1 }
          ]
        }
      ];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCookieForModal, setSelectedCookieForModal] = useState(null);
  const [isRewardsModalOpen, setIsRewardsModalOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', icon: 'check_circle' });

  useEffect(() => {
    try {
      localStorage.setItem('lets_cookies_cart_v2', JSON.stringify(cart));
    } catch (e) {}
  }, [cart]);

  const showToast = (message, icon = 'check_circle') => {
    setToast({ show: true, message, icon });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 3000);
  };

  const triggerConfetti = () => {
    try {
      if (typeof confetti === 'function') {
        confetti({
          particleCount: 65,
          spread: 70,
          origin: { y: 0.7 },
          colors: ['#7e2e3b', '#f5c6d0', '#ffd9e0', '#3a3126']
        });
      }
    } catch (e) {}
  };

  const addIndividualItem = (product, quantity = 1) => {
    setCart(prev => {
      const idx = prev.findIndex(item => item.id === product.id && item.type !== 'box');
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx].quantity += quantity;
        return updated;
      }
      return [
        ...prev,
        {
          id: product.id,
          type: 'individual',
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: quantity,
          category: product.category
        }
      ];
    });
    showToast(`¡${product.name} añadido a tu pedido!`, 'cookie');
  };

  const addBoxToCart = (boxData) => {
    const newBox = {
      id: `box-${Date.now()}`,
      type: 'box',
      size: boxData.size,
      name: `Pink Box • Pack ${boxData.size} Galletas`,
      price: boxData.price,
      quantity: 1,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCh-Nsxx2LIIJdzIiAU3uQSFv8nMZM309Kf3TCW7dqX1_EQk5IZDbntu_wbvusuaK50DW4qoSkwH7jgORjy8fIQl5Hy6aEOuQwz_9mJyN6tAdLk-8nT6Wwx8Fs2opnDkUZw-gUTOSYTtlKig5hpkH4ex61tM0frC5HZdBciWOfEC0OcFHrGpBhs8V-LstSKADHR3QusloSgWLAhOSFB-QMGVCV3oEJdvBKWG7hGKmw',
      isGift: boxData.isGift,
      giftMessage: boxData.giftMessage,
      flavors: boxData.flavors
    };
    setCart(prev => [...prev, newBox]);
    triggerConfetti();
    showToast(`¡Tu Pink Box de ${boxData.size} fue añadida al carrito!`, 'inventory_2');
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
    showToast('Producto eliminado del pedido', 'delete');
  };

  const updateQuantity = (id, delta) => {
    setCart(prev =>
      prev
        .map(item => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const clearCart = () => {
    setCart([]);
    showToast('El carrito se ha vaciado', 'remove_shopping_cart');
  };

  const cartCount = cart.reduce((total, item) => total + (item.quantity || 1), 0);
  const subtotal = cart.reduce((total, item) => total + (item.price * (item.quantity || 1)), 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        subtotal,
        isCartOpen,
        setIsCartOpen,
        addIndividualItem,
        addBoxToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toast,
        showToast,
        selectedCookieForModal,
        setSelectedCookieForModal,
        isRewardsModalOpen,
        setIsRewardsModalOpen,
        triggerConfetti
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

function useCart() {
  return useContext(CartContext);
}

// ==========================================
// TOAST NOTIFICATION
// ==========================================
function Toast() {
  const { toast } = useCart();
  if (!toast.show) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-primary text-on-primary px-5 py-3.5 rounded-full shadow-2xl border border-primary-fixed/20 animate-bounce">
      <span className="material-symbols-outlined text-2xl text-secondary-container">
        {toast.icon || 'check_circle'}
      </span>
      <span className="font-label-md text-sm sm:text-base font-semibold">
        {toast.message}
      </span>
    </div>
  );
}

// ==========================================
// COOKIE DETAIL MODAL
// ==========================================
function CookieDetailModal() {
  const { selectedCookieForModal, setSelectedCookieForModal, addIndividualItem } = useCart();
  if (!selectedCookieForModal) return null;
  const cookie = selectedCookieForModal;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/60 backdrop-blur-sm">
      <div 
        className="relative w-full max-w-lg bg-surface-container-lowest rounded-3xl shadow-2xl overflow-hidden border border-surface-container-highest max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full h-64 sm:h-72 bg-surface-container overflow-hidden">
          <img src={cookie.image} alt={cookie.name} className="w-full h-full object-cover" />
          <button
            onClick={() => setSelectedCookieForModal(null)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface-container-lowest/80 backdrop-blur-md text-on-surface flex items-center justify-center shadow-md hover:bg-surface-container-lowest transition-all"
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

        <div className="p-6 sm:p-8 overflow-y-auto flex-1 flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-secondary font-label-sm uppercase tracking-wider text-xs block font-bold">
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

          <div className="grid grid-cols-2 gap-3 p-4 bg-surface-container-low rounded-2xl">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-primary text-xl">local_fire_department</span>
              <span className="font-label-sm text-xs text-on-surface font-medium">Horneada en lotes diarios</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-primary text-xl">verified</span>
              <span className="font-label-sm text-xs text-on-surface font-medium">100% Mantequilla 82%</span>
            </div>
          </div>

          {cookie.heatingTips && (
            <div className="p-4 bg-secondary-container/40 rounded-2xl flex items-start gap-3 border border-secondary-container">
              <span className="material-symbols-outlined text-primary text-2xl shrink-0 mt-0.5">microwave</span>
              <div>
                <h4 className="font-headline-sm text-sm text-primary font-bold">Cómo calentarla en casa</h4>
                <p className="font-body-sm text-xs text-on-surface-variant mt-0.5">
                  {cookie.heatingTips}
                </p>
              </div>
            </div>
          )}

          {cookie.allergens && (
            <div>
              <span className="font-label-sm text-xs text-on-surface-variant uppercase tracking-wider block mb-2 font-bold">
                Alérgenos e ingredientes clave:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {cookie.allergens.map((alg, i) => (
                  <span key={i} className="px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-xs">
                    {alg}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="pt-2">
            <button
              onClick={() => {
                addIndividualItem(cookie, 1);
                setSelectedCookieForModal(null);
              }}
              className="w-full py-4 px-6 rounded-full bg-primary-container text-on-primary font-label-lg text-base shadow-md hover:bg-primary hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 font-bold"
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

// ==========================================
// REWARDS MODAL
// ==========================================
function RewardsModal() {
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
    showToast("¡Bienvenida al Club Let's Cookies! +25 Galletitas acumuladas", 'stars');
    setTimeout(() => {
      setIsRewardsModalOpen(false);
      setJoined(false);
      setName('');
      setPhone('');
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/60 backdrop-blur-sm">
      <div 
        className="relative w-full max-w-md bg-surface-container-lowest rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 border border-surface-container-highest"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setIsRewardsModalOpen(false)}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-surface-container-low text-on-surface flex items-center justify-center hover:bg-surface-container transition-all"
        >
          <span className="material-symbols-outlined text-lg">close</span>
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center text-primary mb-4 shadow-sm">
            <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              stars
            </span>
          </div>

          <span className="font-label-sm uppercase tracking-widest text-primary font-bold text-xs">
            Club Let's Rewards
          </span>
          <h3 className="font-headline-lg text-2xl sm:text-3xl text-on-surface mt-1 font-extrabold">
            Gana Galletitas en cada compra
          </h3>
          <p className="font-body-md text-sm text-on-surface-variant mt-2 max-w-xs">
            Acumula puntos para canjear por packs de 4 gratis, envíos sin costo y sorpresas de cumpleaños.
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
              Hemos acreditado tus primeros <strong>25 puntos</strong> en tu número +51 {phone}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            <div>
              <label className="block font-label-md text-xs text-on-surface mb-1 font-bold">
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
              <label className="block font-label-md text-xs text-on-surface mb-1 font-bold">
                Número de WhatsApp (Trujillo / Perú)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-3 font-body-md text-xs text-on-surface-variant font-bold">🇵🇪 +51</span>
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

// ==========================================
// CART DRAWER
// ==========================================
function CartDrawer({ onNavigate }) {
  const { isCartOpen, setIsCartOpen, cart, cartCount, subtotal, removeFromCart, updateQuantity, clearCart } = useCart();
  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div 
        className="absolute inset-0 bg-inverse-surface/40 backdrop-blur-sm"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-surface-container-lowest shadow-2xl flex flex-col border-l border-surface-container-highest">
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
                  className="text-xs font-label-sm text-secondary hover:underline px-2 py-1 font-bold"
                >
                  Vaciar
                </button>
              )}
              <button
                onClick={() => setIsCartOpen(false)}
                className="w-9 h-9 rounded-full bg-surface-container text-on-surface flex items-center justify-center hover:bg-surface-container-high transition-colors"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>
          </div>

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
                    className="w-full py-2.5 px-5 rounded-full bg-surface-container text-on-surface font-label-md text-sm hover:bg-surface-container-high transition-all font-medium"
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

                  <div className="flex items-center justify-between pt-2 border-t border-surface-container-highest/50">
                    <span className="font-label-sm text-xs text-on-surface-variant font-medium">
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
                  <span>Empaque térmico rosa</span>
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
                  <span className="text-[11px] text-on-surface-variant">Horneadas bajo pedido</span>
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

// ==========================================
// NAVBAR
// ==========================================
function Navbar({ currentPath, onNavigate }) {
  const { cartCount, setIsCartOpen, setIsRewardsModalOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'menu-semanal', label: 'Menú Semanal' },
    { id: 'armar-caja', label: 'Armar Caja' },
    { id: 'calidad', label: 'Nuestra Calidad' }
  ];

  const handleNavClick = (id) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full z-40 shadow-[0_1px_8px_rgba(59,30,26,0.06)]">
      <div className="bg-secondary-container text-on-secondary-container px-4 py-2 text-center font-label-sm flex items-center justify-center gap-2 text-xs sm:text-sm">
        <span className="material-symbols-outlined text-base">cookie</span>
        <span className="truncate">
          ¡Horneamos bajo pedido! Entregas de Lunes a Domingo en Trujillo | Pide antes de las 2:00 PM para entrega hoy
        </span>
      </div>

      <div className="h-20 bg-surface/95 backdrop-blur-xl border-b border-surface-container-highest/60">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-4">
          <button 
            onClick={() => handleNavClick('inicio')}
            className="flex items-center gap-3 shrink-0 text-left cursor-pointer group"
          >
            <div className="relative">
              <img
                alt="Let's Cookies Logo"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border-2 border-primary-container shadow-sm group-hover:scale-105 transition-transform"
                src="https://lh3.googleusercontent.com/aida/ALJJyrC9ZDmlSOu-ku5q6tBeBbU5nLeHHtU_qGRGjyU-Vu-NDcqrA54mwdvsb8ZhFz6hhbwSjtek9TbE5oRhfkvNRyGPGJ_axg6Vos0nBZASsp6P5rId88HVTV-tAtRrJw4wmtfW76u2im0TLrZDnBqvp3a10_vIKUYriwfGQvfirq7Xz1MXrIWaWpC0fJuqGJAGwnn9ukMaYKisbwL1NpS544YlQuHkOzE5jycCPty7x6gXKDi2pUGCxZ6sAMc"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-headline-sm text-lg sm:text-xl text-primary tracking-tight leading-none font-extrabold">
                Let's Cookies
              </span>
              <span className="font-label-sm text-xs text-on-surface-variant font-medium leading-tight">
                Artesanal & Fresh
              </span>
            </div>
          </button>

          <nav className="hidden xl:flex items-center gap-2 px-2 py-1.5 rounded-full">
            {navItems.map((item) => {
              const isActive = currentPath === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2 rounded-full font-label-md transition-all text-sm font-bold ${
                    isActive
                      ? 'bg-primary-container text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-high text-on-surface font-label-sm text-xs font-medium">
              <span className="material-symbols-outlined text-base text-primary">location_on</span>
              <span>Trujillo, Perú</span>
            </div>

            <button
              onClick={() => setIsRewardsModalOpen(true)}
              className="hidden md:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-primary/20 text-primary font-label-sm text-xs hover:bg-secondary-container transition-colors font-bold"
            >
              <span className="material-symbols-outlined text-sm">stars</span>
              <span>Gana Galletitas</span>
            </button>

            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2 bg-primary-container text-on-primary px-4 sm:px-5 py-2.5 rounded-full font-label-md text-xs sm:text-sm shadow-md hover:scale-[1.02] active:scale-[0.98] transition-transform font-bold"
            >
              <span className="hidden sm:inline">PEDIR AHORA</span>
              <span className="material-symbols-outlined text-lg">shopping_bag</span>
              <span className="bg-surface-container-lowest text-primary px-2 py-0.5 rounded-full font-label-sm text-xs leading-none font-bold">
                {cartCount}
              </span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden w-10 h-10 rounded-full bg-surface-container text-on-surface flex items-center justify-center hover:bg-surface-container-high transition-colors"
            >
              <span className="material-symbols-outlined text-2xl">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="xl:hidden bg-surface-container-lowest border-b border-surface-container shadow-xl px-6 py-4 flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left px-4 py-3 rounded-2xl font-label-md text-sm transition-all font-bold ${
                  currentPath === item.id
                    ? 'bg-primary-container text-on-primary'
                    : 'text-on-surface hover:bg-surface-container-low'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2 mt-2 border-t border-surface-container flex items-center justify-between">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsRewardsModalOpen(true);
                }}
                className="flex items-center gap-2 text-primary font-label-sm text-sm font-bold"
              >
                <span className="material-symbols-outlined text-base">stars</span>
                <span>Club Let's Rewards</span>
              </button>
              <span className="font-label-sm text-xs text-on-surface-variant font-medium">Trujillo, Perú</span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

// ==========================================
// FOOTER
// ==========================================
function Footer({ onNavigate }) {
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

          <div className="flex flex-col gap-3.5">
            <span className="font-headline-sm text-surface-tint tracking-wide text-base uppercase font-bold">
              Menú & Pedidos
            </span>
            <ul className="flex flex-col gap-3 font-body-md text-base text-inverse-on-surface/80">
              <li>
                <button onClick={() => onNavigate('menu-semanal')} className="hover:text-inverse-on-surface transition-colors text-left">
                  Menú Semanal de Sabores
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('armar-caja')} className="hover:text-inverse-on-surface transition-colors text-left">
                  Armar Caja Pack de 4
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('armar-caja')} className="hover:text-inverse-on-surface transition-colors text-left">
                  Armar Caja Pack de 6
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('calidad')} className="hover:text-inverse-on-surface transition-colors text-left">
                  Catering & Mini Cookies
                </button>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3.5">
            <span className="font-headline-sm text-surface-tint tracking-wide text-base uppercase font-bold">
              Sobre Nosotros
            </span>
            <ul className="flex flex-col gap-3 font-body-md text-base text-inverse-on-surface/80">
              <li>
                <button onClick={() => onNavigate('calidad')} className="hover:text-inverse-on-surface transition-colors text-left">
                  Calidad e Ingredientes Artesanales
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('calidad')} className="hover:text-inverse-on-surface transition-colors text-left">
                  Horarios de Horneo & Delivery Trujillo
                </button>
              </li>
              <li>
                <a href="https://wa.me/51948268608" target="_blank" rel="noreferrer" className="hover:text-inverse-on-surface transition-colors text-left">
                  Atención Corporativa y Eventos
                </a>
              </li>
            </ul>
          </div>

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
              >
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>
            </form>
            <span className="font-label-sm text-xs text-inverse-on-surface/60 mt-1">
              Cero spam. Solo galletas recién salidas del horno.
            </span>
          </div>
        </div>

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

// ==========================================
// PAGE: INICIO
// ==========================================
function Inicio({ onNavigate }) {
  const { addIndividualItem, setSelectedCookieForModal, setIsRewardsModalOpen } = useCart();
  const [timeLeft, setTimeLeft] = useState({ days: 4, hours: 11, mins: 28, secs: 45 });
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, mins: prev.mins - 1, secs: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, mins: 59, secs: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, mins: 59, secs: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const faqs = [
    {
      q: "¿Cómo funciona el horneo y los despachos diarios en Trujillo?",
      a: "Horneamos en dos turnos: a las 9:00 AM y a las 2:00 PM. Si pides antes de las 2:00 PM, tu pedido sale el mismo día para distritos seleccionados en Trujillo como El Golf, California, Huanchaco, Víctor Larco y Centro Histórico. También puedes programar tu entrega para cualquier fecha y hora futura."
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

  const featured = COOKIES.slice(0, 4);

  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-surface py-12 lg:py-20">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-secondary-container/40 blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/2 -left-20 w-80 h-80 rounded-full bg-surface-container-high/60 blur-2xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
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

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-full shadow-sm">
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: '"FILL' }}>star</span>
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

            <div className="lg:col-span-6 relative flex justify-center items-center">
              <div className="relative w-full max-w-lg aspect-square">
                <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-secondary-fixed-dim/50 to-primary-fixed/60 blur-2xl"></div>
                <div className="relative w-full h-full rounded-3xl overflow-hidden bg-surface-container-lowest shadow-xl flex flex-col p-4">
                  <div className="relative w-full h-full rounded-2xl overflow-hidden">
                    <img
                      className="w-full h-full object-cover rounded-2xl"
                      alt="Gourmet cookies inside open pink box"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_MDx-GhUf7Nh6Y7Qo_ZD9v72-V1TZ4OzDWVmnnxQSl8MeH1hpyK30NOWGPwYapTn6ASODiDF18f0qAACFAHqqzAWTtQe4Sp5EAeJKfpNqqPsTp6mrG53jkSpABV1NS4V1g7JbHiUzKRLuWaYHj4A6qgcUr85UUZD6DWJO6SHWrEgkHQWFI-nYwzObtok7fNwtbOK7EO7JCxs98c0mUFV0c4Q1LgBWv2X4lDKxNks"
                    />
                    <div className="absolute bottom-4 left-4 bg-surface/90 backdrop-blur-md px-4 py-2.5 rounded-full shadow-md flex items-center gap-2.5">
                      <span className="flex h-3 w-3 rounded-full bg-primary animate-ping"></span>
                      <span className="font-label-sm text-xs sm:text-sm text-primary tracking-wide font-bold">
                        ¡Horno 3 prendido ahora mismo!
                      </span>
                    </div>
                  </div>
                </div>

                <div 
                  onClick={() => onNavigate('menu-semanal')}
                  className="absolute -top-4 -right-4 bg-primary text-on-primary px-5 py-3 rounded-full shadow-xl flex items-center gap-2 transform rotate-6 hover:rotate-0 transition-transform cursor-pointer"
                >
                  <span className="material-symbols-outlined text-xl text-pink-200" style={{ fontVariationSettings: '"FILL' }}>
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
      <section className="w-full bg-surface-container-low py-6 px-6 lg:px-12">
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

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-surface-container px-4 py-2.5 rounded-xl text-center">
              <span className="font-headline-md text-2xl font-bold text-primary">
                {String(timeLeft.days).padStart(2, '0')}
              </span>
              <span className="font-label-sm text-xs text-on-surface-variant font-medium">Días</span>
            </div>
            <span className="font-headline-md text-on-surface-variant font-bold">:</span>
            <div className="flex items-center gap-2 bg-surface-container px-4 py-2.5 rounded-xl text-center">
              <span className="font-headline-md text-2xl font-bold text-primary">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="font-label-sm text-xs text-on-surface-variant font-medium">Horas</span>
            </div>
            <span className="font-headline-md text-on-surface-variant font-bold">:</span>
            <div className="flex items-center gap-2 bg-surface-container px-4 py-2.5 rounded-xl text-center">
              <span className="font-headline-md text-2xl font-bold text-primary">
                {String(timeLeft.mins).padStart(2, '0')}
              </span>
              <span className="font-label-sm text-xs text-on-surface-variant font-medium">Min</span>
            </div>
            <span className="font-headline-md text-on-surface-variant font-bold">:</span>
            <div className="flex items-center gap-2 bg-surface-container px-4 py-2.5 rounded-xl text-center">
              <span className="font-headline-md text-2xl font-bold text-primary">
                {String(timeLeft.secs).padStart(2, '0')}
              </span>
              <span className="font-label-sm text-xs text-on-surface-variant font-medium">Seg</span>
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

      {/* PRODUCT SHOWCASE (FEATURED 4) */}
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((cookie) => (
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
              Sorprende a tus invitados con nuestras mini cookies gourmet, torres de galletas personalizadas o cajas corporativas con el logo de tu marca.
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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

            <div className="bg-surface-container-lowest rounded-2xl p-7 shadow-md border-2 border-primary-container/30 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-primary-container text-on-primary text-[11px] font-label-sm uppercase px-3.5 py-1.5 rounded-bl-xl font-bold">
                VIP Exclusivo
              </div>
              <div>
                <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-primary mb-4">
                  <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: '"FILL' }}>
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
                  Más de 350 Galletitas. Multiplicador 1.5x permanente y catas de prueba secretas.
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

      {/* FAQ ACORDEÓN */}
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
                    <div className="mt-4 pt-4 border-t border-surface-container text-on-surface-variant font-body-md text-sm sm:text-base leading-relaxed">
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

// ==========================================
// PAGE: MENU SEMANAL
// ==========================================
function MenuSemanal({ onNavigate }) {
  const { addIndividualItem, setSelectedCookieForModal } = useCart();
  const [activeFilter, setActiveFilter] = useState('all');

  const [timer, setTimer] = useState({ days: 4, hours: 11, mins: 3, secs: 50 });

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
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pt-8 pb-10 w-full flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-on-secondary-container font-label-sm uppercase tracking-wider mb-5 shadow-sm bg-surface-container-low text-xs sm:text-sm font-bold">
          <span className="material-symbols-outlined text-base" style={{ fontVariationSettings: '"FILL' }}>
            calendar_today
          </span>
          <span>Semana del 16 al 22 de Noviembre</span>
        </div>

        <h1 className="font-headline-xl text-3xl sm:text-5xl text-primary tracking-tight max-w-3xl mb-4 font-extrabold">
          Los Sabores de Esta Semana
        </h1>
        <p className="font-body-lg text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed mb-8">
          Cada semana renovamos recetas exclusivas con masa fresca e ingredientes de primera calidad en Trujillo. ¡Pruébalos antes de que se acaben!
        </p>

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

      {showCookies && (
        <section className="max-w-7xl mx-auto px-6 lg:px-12 py-6 w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCookies.map((cookie) => (
              <div
                key={cookie.id}
                className="group bg-surface-container-lowest rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between border border-surface-container"
              >
                <div className="flex flex-col">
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
                    <img className="w-full h-full object-cover" src={bev.image} alt={bev.name} />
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

// ==========================================
// PAGE: ARMAR CAJA (PINK BOX BUILDER)
// ==========================================
function ArmarCaja({ onNavigate }) {
  const { addBoxToCart, setIsCartOpen } = useCart();
  const [boxSize, setBoxSize] = useState(4);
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
  const [pillFeedback, setPillFeedback] = useState(null);

  const currentConfig = BOX_CONFIGS[boxSize];

  const totalClasicas = (counts.chocochip || 0) + (counts.brownie || 0);
  const totalEspeciales = (counts.redvelvet || 0) + (counts.cinnamon || 0) + (counts.cookiescream || 0) + (counts.pistacho || 0);
  const totalSelected = totalClasicas + totalEspeciales;

  const missingClasicas = Math.max(0, currentConfig.reqClasicas - totalClasicas);
  const missingEspeciales = Math.max(0, currentConfig.reqEspeciales - totalEspeciales);
  const isBoxComplete = totalSelected === boxSize && missingClasicas === 0 && missingEspeciales === 0;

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
    setTimeout(() => setPillFeedback(null), 400);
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

        <div className="mt-8 max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 p-2 bg-surface-container rounded-2xl shadow-inner">
          <button
            onClick={() => setBoxSize(4)}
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

          <button
            onClick={() => setBoxSize(6)}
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

      <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-28">
            <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-md border border-surface-container">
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
                            title="Quitar"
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
                  <div className="mt-3 pt-3 border-t border-surface-container flex flex-col gap-2">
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

          <div className="lg:col-span-7 flex flex-col gap-8">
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
                        >
                          <span className="material-symbols-outlined text-base">remove</span>
                        </button>
                        <span className="w-7 text-center font-headline-sm text-sm text-on-surface font-bold">
                          {counts[cookie.id] || 0}
                        </span>
                        <button
                          onClick={() => handleModify('clasicas', cookie.id, 1)}
                          className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center hover:bg-primary active:scale-95 transition-all text-base font-bold shadow-sm"
                        >
                          <span className="material-symbols-outlined text-base">add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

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
                        >
                          <span className="material-symbols-outlined text-base">remove</span>
                        </button>
                        <span className="w-7 text-center font-headline-sm text-sm text-on-surface font-bold">
                          {counts[cookie.id] || 0}
                        </span>
                        <button
                          onClick={() => handleModify('especiales', cookie.id, 1)}
                          className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center hover:bg-primary active:scale-95 transition-all text-base font-bold shadow-sm"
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
    </div>
  );
}

// ==========================================
// PAGE: FINALIZAR PEDIDO (CHECKOUT FLOW)
// ==========================================
function FinalizarPedido({ onNavigate }) {
  const { cart, subtotal, clearCart, triggerConfetti } = useCart();

  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');

  const [fulfillment, setFulfillment] = useState('delivery');
  const [address, setAddress] = useState('');
  const [districtId, setDistrictId] = useState('trujillo-centro');
  const [reference, setReference] = useState('');
  const [date, setDate] = useState('¡Hoy Mismo! (Horneo en camino)');
  const [timeSlot, setTimeSlot] = useState('Turno Tarde: 3:00 PM - 7:00 PM');

  const [isGiftOpen, setIsGiftOpen] = useState(false);
  const [recipientName, setRecipientName] = useState('');
  const [giftMsg, setGiftMsg] = useState('');

  const [paymentMethod, setPaymentMethod] = useState('yape');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExp, setCardExp] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const [invoiceType, setInvoiceType] = useState('boleta');
  const [ruc, setRuc] = useState('');
  const [companyName, setCompanyName] = useState('');

  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');

  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [confirmedOrderData, setConfirmedOrderData] = useState(null);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);

  const selectedDistrict = DISTRICTS.find(d => d.id === districtId) || DISTRICTS[0];
  const shippingFee = fulfillment === 'delivery' ? (appliedCoupon?.freeShipping ? 0 : selectedDistrict.fee) : 0;

  let discountAmount = 0;
  if (appliedCoupon?.percent) {
    discountAmount = (subtotal * appliedCoupon.percent) / 100;
  }

  const grandTotal = Math.max(0, subtotal - discountAmount + shippingFee);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    setCouponError('');
    const code = couponCode.trim().toUpperCase();
    if (code === 'COOKIELOVER') {
      setAppliedCoupon({ code, percent: 10, label: '10% de descuento en tu orden' });
      triggerConfetti();
    } else if (code === 'TRUJILLOFREE') {
      setAppliedCoupon({ code, freeShipping: true, label: '¡Envío gratuito en Trujillo!' });
      triggerConfetti();
    } else {
      setCouponError('Cupón no válido. Prueba con COOKIELOVER o TRUJILLOFREE');
    }
  };

  const handleConfirmOrder = (e) => {
    if (e && e.preventDefault) e.preventDefault();

    if (cart.length === 0) {
      alert('Tu carrito está vacío. Agrega una Pink Box o tus galletas favoritas antes de confirmar.');
      return;
    }

    if (!name.trim()) {
      alert('Por favor, ingresa tu Nombre y Apellido para completar el pedido.');
      const el = document.getElementById('customer-name');
      if (el) el.focus();
      return;
    }

    if (!whatsapp.trim()) {
      alert('Por favor, ingresa tu número de Teléfono / WhatsApp para coordinar la entrega en Trujillo.');
      const el = document.getElementById('customer-whatsapp');
      if (el) el.focus();
      return;
    }

    if (fulfillment === 'delivery' && !address.trim()) {
      alert('Por favor, ingresa tu Dirección de Entrega en Trujillo.');
      const el = document.getElementById('customer-address');
      if (el) el.focus();
      return;
    }

    // Método de pago descriptivo
    let paymentLabel = 'Yape';
    if (paymentMethod === 'yape') paymentLabel = 'Yape';
    else if (paymentMethod === 'plin') paymentLabel = 'Plin';
    else if (paymentMethod === 'efectivo') paymentLabel = 'Efectivo';
    else if (paymentMethod === 'card') paymentLabel = 'Tarjeta Débito/Crédito';
    else if (paymentMethod === 'whatsapp') paymentLabel = 'Coordinar por WhatsApp';

    // Construcción del mensaje ordenado, claro y con emojis
    let msg = `🍪 *Nuevo Pedido - Let's Cookies*\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━\n\n`;

    msg += `👤 *Nombre del cliente:* ${name.trim()}\n`;
    msg += `📱 *Teléfono:* +51 ${whatsapp.trim()}\n`;
    if (email.trim()) {
      msg += `📧 *Correo:* ${email.trim()}\n`;
    }

    if (fulfillment === 'delivery') {
      msg += `🛵 *Modalidad:* Delivery a Domicilio\n`;
      msg += `📍 *Dirección de entrega:* ${address.trim()}\n`;
      msg += `🏙️ *Distrito:* ${selectedDistrict.name}\n`;
      msg += `🏷️ *Referencia:* ${reference.trim() ? reference.trim() : 'Sin referencia'}\n`;
    } else {
      msg += `🏪 *Modalidad:* Recojo en Taller (Jirón San Martín 814, Trujillo 13001)\n`;
    }

    msg += `📅 *Día y Turno:* ${date} | ${timeSlot}\n\n`;

    msg += `📦 *Detalle del Pedido:*\n`;
    cart.forEach((item, index) => {
      msg += `• *${item.name}* (x${item.quantity}) — S/ ${(item.price * item.quantity).toFixed(2)}\n`;
      if (item.flavors && item.flavors.length > 0) {
        item.flavors.forEach(f => {
          msg += `   ▫️ ${f.name} x${f.count}\n`;
        });
      }
    });

    if (isGiftOpen && giftMsg.trim()) {
      msg += `\n🎁 *Tarjeta de Regalo:* Para ${recipientName.trim() || 'Alguien especial'}\n`;
      msg += `   Dedicatoria: "${giftMsg.trim()}"\n`;
    }

    msg += `\n💰 *Resumen de Cuenta:*\n`;
    msg += `• Subtotal: S/ ${subtotal.toFixed(2)}\n`;
    if (discountAmount > 0) {
      msg += `• Descuento (${appliedCoupon?.code || 'Cupón'}): -S/ ${discountAmount.toFixed(2)}\n`;
    }
    if (fulfillment === 'delivery') {
      msg += `• Costo de Delivery: ${shippingFee === 0 ? 'S/ 0.00 (Gratis)' : `S/ ${shippingFee.toFixed(2)}`} (${selectedDistrict.name})\n`;
    } else {
      msg += `• Costo de Delivery: S/ 0.00 (Recojo en taller)\n`;
    }
    msg += `*TOTAL A PAGAR: S/ ${grandTotal.toFixed(2)}*\n\n`;

    msg += `💳 *Método de pago seleccionado:* ${paymentLabel}\n`;
    if (paymentMethod === 'yape') {
      msg += `📱 *Número Yape:* +51 948 268 608\n`;
      msg += `👤 *Titular Yape:* Andrea Leticia Rodriguez Ramirez\n`;
      msg += `📸 *Comprobante de pago:* Adjunto la captura / constancia de mi Yape a continuación para iniciar el horneo.\n`;
    }
    msg += `📄 *Comprobante:* ${invoiceType === 'factura' ? `Factura (RUC: ${ruc.trim()} - ${companyName.trim()})` : 'Boleta Electrónica'}\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `✨ *¡Muchas gracias! Quedo a la espera de la confirmación para el horneo.* 🥐🍪`;

    // Codificación segura y completa con encodeURIComponent
    const encoded = encodeURIComponent(msg);
    const whatsappUrl = `https://wa.me/51948268608?text=${encoded}`;

    // Efecto visual festivo
    triggerConfetti();

    // Guardar resumen para modal en pantalla
    const orderNum = `LC-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrderData({
      orderNumber: orderNum,
      name: name.trim(),
      whatsapp: whatsapp.trim(),
      email: email.trim(),
      fulfillment,
      district: selectedDistrict.name,
      address: address.trim(),
      reference: reference.trim(),
      date,
      timeSlot,
      cart: [...cart],
      isGift: isGiftOpen,
      recipientName: recipientName.trim(),
      giftMsg: giftMsg.trim(),
      grandTotal,
      paymentMethod: paymentLabel,
      whatsappUrl,
      orderMessage: msg
    });
    setOrderConfirmed(true);

    // Apertura automática de WhatsApp
    window.open(whatsappUrl, '_blank');

    // Limpiar carrito después de redirigir
    clearCart();
  };

  const getWhatsAppLink = (order) => {
    if (!order) return '#';
    if (order.whatsappUrl) return order.whatsappUrl;
    let text = `¡Hola Let's Cookies! 👋 Deseo confirmar mi pedido *#${order.orderNumber}*:\n\n`;
    text += `👤 *Cliente:* ${order.name}\n`;
    text += `📱 *WhatsApp:* +51 ${order.whatsapp}\n`;
    text += `🛵 *Modalidad:* ${order.fulfillment === 'delivery' ? `Delivery a ${order.district}` : 'Recojo en Taller (Jirón San Martín 814, Trujillo 13001)'}\n`;
    if (order.fulfillment === 'delivery') {
      text += `📍 *Dirección:* ${order.address || ''} (${order.reference || 'Sin referencia'})\n`;
    }
    text += `🕒 *Entrega:* ${order.date || ''} | ${order.timeSlot || ''}\n\n`;
    text += `🍪 *Detalle del Pedido:*\n`;
    (order.cart || []).forEach((item) => {
      text += `• ${item.name} (x${item.quantity}) - S/. ${(item.price * item.quantity).toFixed(2)}\n`;
      if (item.flavors) {
        item.flavors.forEach(f => {
          text += `   - ${f.name} x${f.count}\n`;
        });
      }
    });
    if (order.isGift && order.giftMsg) {
      text += `\n🎁 *Dedicatoria:* "Para ${order.recipientName}: ${order.giftMsg}"\n`;
    }
    text += `\n💳 *Método de Pago:* ${(order.paymentMethod || '').toUpperCase()}\n`;
    if ((order.paymentMethod || '').toLowerCase().includes('yape')) {
      text += `📱 *Número Yape:* +51 948 268 608\n`;
      text += `👤 *Titular:* Andrea Leticia Rodriguez Ramirez\n`;
      text += `📸 Adjunto mi captura de Yape para validar el pago.\n`;
    }
    text += `💰 *TOTAL A PAGAR: S/. ${order.grandTotal ? order.grandTotal.toFixed(2) : '0.00'}*\n\n`;
    text += `¿Me confirman para proceder con el horneo? ¡Muchas gracias!`;

    return `https://wa.me/51948268608?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="flex flex-col w-full bg-background pb-16">
      <div className="max-w-7xl mx-auto w-full px-6 lg:px-12 py-8 md:py-12">
        <div className="flex items-center gap-2 font-label-md text-on-surface-variant mb-6 text-sm">
          <button
            onClick={() => onNavigate('armar-caja')}
            className="inline-flex items-center gap-1.5 hover:text-primary transition-colors text-primary font-bold"
          >
            <span className="material-symbols-outlined text-lg">arrow_back</span>
            <span>Volver a Armar Caja</span>
          </button>
          <span className="text-outline-variant">/</span>
          <span className="text-on-surface-variant/80 font-normal">Finalizar Pedido</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-xs font-bold mb-3 shadow-sm">
              <span className="material-symbols-outlined text-base">local_fire_department</span>
              <span>Hornada Fresca de Hoy</span>
            </div>
            <h1 className="font-headline-xl text-3xl sm:text-5xl text-on-surface tracking-tight font-extrabold">
              Finaliza tu Pedido Dulce
            </h1>
            <p className="font-body-lg text-sm sm:text-base text-on-surface-variant max-w-2xl mt-2 leading-relaxed">
              Horneamos cada galleta bajo pedido para que disfrutes de ese centro tibio y suave irresistible en Trujillo.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-surface-container-low px-4 py-3 rounded-2xl shadow-sm border border-surface-container shrink-0">
            <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">schedule</span>
            </div>
            <div>
              <span className="font-label-sm uppercase tracking-wider text-primary block text-xs font-bold">
                Cierre de Horneo Hoy
              </span>
              <span className="font-headline-sm text-on-surface text-sm sm:text-base font-bold">
                Antes de las 2:00 PM
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <form onSubmit={handleConfirmOrder} className="lg:col-span-7 flex flex-col gap-8">
            <section className="bg-surface-container-lowest p-6 sm:p-8 rounded-2xl shadow-sm border border-surface-container">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-8 rounded-full bg-primary-container text-on-primary font-headline-sm text-sm flex items-center justify-center font-bold">
                  1
                </span>
                <div>
                  <h2 className="font-headline-sm text-lg sm:text-xl text-on-surface font-bold">
                    Información de Contacto
                  </h2>
                  <p className="font-body-md text-xs sm:text-sm text-on-surface-variant">
                    Para enviarte las alertas de horneo y tracking del delivery en Trujillo.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="customer-name" className="block font-label-md text-xs text-on-surface mb-1.5 font-bold">
                    Nombre y Apellido *
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Camila Morales"
                    className="w-full px-4 py-3 rounded-full bg-surface-container-low text-on-surface font-body-md text-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary transition"
                  />
                </div>

                <div>
                  <label htmlFor="customer-whatsapp" className="block font-label-md text-xs text-on-surface mb-1.5 font-bold">
                    Teléfono / WhatsApp *
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3.5 font-body-md text-xs text-on-surface-variant font-bold">
                      🇵🇪 +51
                    </span>
                    <input
                      id="customer-whatsapp"
                      type="tel"
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="987 654 321"
                      className="w-full pl-20 pr-4 py-3 rounded-full bg-surface-container-low text-on-surface font-body-md text-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary transition"
                    />
                  </div>
                  <span className="flex items-center gap-1 font-body-sm text-[11px] text-primary mt-1.5 pl-1">
                    <span className="material-symbols-outlined text-sm">notifications_active</span>
                    <span>Te avisaremos por WhatsApp cuando tu caja salga del horno</span>
                  </span>
                </div>

                <div>
                  <label className="block font-label-md text-xs text-on-surface mb-1.5 font-bold">
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="camila@correo.com"
                    className="w-full px-4 py-3 rounded-full bg-surface-container-low text-on-surface font-body-md text-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary transition"
                  />
                  <span className="font-body-sm text-[11px] text-on-surface-variant mt-1.5 block pl-1">
                    Enviaremos tu boleta y confirmación aquí
                  </span>
                </div>
              </div>
            </section>

            <section className="bg-surface-container-lowest p-6 sm:p-8 rounded-2xl shadow-sm border border-surface-container">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-8 rounded-full bg-primary-container text-on-primary font-headline-sm text-sm flex items-center justify-center font-bold">
                  2
                </span>
                <div>
                  <h2 className="font-headline-sm text-lg sm:text-xl text-on-surface font-bold">
                    Detalles de Entrega en Trujillo
                  </h2>
                  <p className="font-body-md text-xs sm:text-sm text-on-surface-variant">
                    Empacamos en nuestras cajas térmicas para conservar el calor recién salido del horno.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 p-1.5 bg-surface-container-low rounded-full mb-6">
                <button
                  type="button"
                  onClick={() => setFulfillment('delivery')}
                  className={`py-2.5 px-4 rounded-full font-label-md text-xs sm:text-sm transition-all flex items-center justify-center gap-2 font-bold ${
                    fulfillment === 'delivery'
                      ? 'bg-primary-container text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-base">moped</span>
                  <span>Delivery a Domicilio</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFulfillment('pickup')}
                  className={`py-2.5 px-4 rounded-full font-label-md text-xs sm:text-sm transition-all flex items-center justify-center gap-2 font-bold ${
                    fulfillment === 'pickup'
                      ? 'bg-primary-container text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-base">storefront</span>
                  <span>Recojo en Taller</span>
                </button>
              </div>

              {fulfillment === 'delivery' ? (
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label htmlFor="customer-address" className="block font-label-md text-xs text-on-surface mb-1.5 font-bold">
                        Dirección de Entrega *
                      </label>
                      <div className="relative">
                        <span className="material-symbols-outlined absolute left-4 top-3.5 text-on-surface-variant text-lg">
                          location_on
                        </span>
                        <input
                          id="customer-address"
                          type="text"
                          required={fulfillment === 'delivery'}
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="Av. Larco 1230, Dpto 402, Urb. California"
                          className="w-full pl-11 pr-4 py-3 rounded-full bg-surface-container-low text-on-surface font-body-md text-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary transition"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-label-md text-xs text-on-surface mb-1.5 font-bold">
                        Distrito en Trujillo
                      </label>
                      <div className="relative">
                        <select
                          value={districtId}
                          onChange={(e) => setDistrictId(e.target.value)}
                          className="w-full px-4 py-3 rounded-full bg-surface-container-low text-on-surface font-body-md text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-primary transition cursor-pointer pr-10"
                        >
                          {DISTRICTS.map((dist) => (
                            <option key={dist.id} value={dist.id}>
                              {dist.name} (S/. {dist.fee.toFixed(2)})
                            </option>
                          ))}
                        </select>
                        <span className="material-symbols-outlined absolute right-4 top-3.5 text-on-surface-variant pointer-events-none text-base">
                          expand_more
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className="block font-label-md text-xs text-on-surface mb-1.5 font-bold">
                        Referencia de Entrega
                      </label>
                      <input
                        type="text"
                        value={reference}
                        onChange={(e) => setReference(e.target.value)}
                        placeholder="Frente al parque / Portería / Reja blanca"
                        className="w-full px-4 py-3 rounded-full bg-surface-container-low text-on-surface font-body-md text-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary transition"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-5 bg-surface-container-low rounded-2xl mb-4 border border-surface-container">
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary text-3xl shrink-0 mt-0.5">
                      bakery_dining
                    </span>
                    <div>
                      <h3 className="font-headline-sm text-base sm:text-lg text-on-surface font-bold">
                        Taller Central Let's Cookies - Trujillo
                      </h3>
                      <p className="font-body-md text-sm text-on-surface-variant mt-1 leading-relaxed">
                        Jirón San Martín 814, Trujillo 13001.
                      </p>
                      <span className="inline-block mt-2 font-label-md text-xs sm:text-sm text-primary font-bold bg-secondary-container px-3 py-1 rounded-full">
                        Horario de retiro: 1:30 PM a 7:30 PM (Gratis)
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-4 border-t border-surface-container">
                <div>
                  <label className="block font-label-md text-xs text-on-surface mb-1.5 font-bold">
                    Día de Horneo & Entrega
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-3.5 text-on-surface-variant text-lg">
                      calendar_today
                    </span>
                    <select
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full pl-11 pr-8 py-3 rounded-full bg-surface-container-low text-on-surface font-body-md text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-primary transition cursor-pointer"
                    >
                      <option>¡Hoy Mismo! (Horneo en camino)</option>
                      <option>Mañana, Miércoles</option>
                      <option>Jueves Dulce</option>
                      <option>Viernes de Fin de Semana</option>
                      <option>Sábado de Galletas</option>
                      <option>Domingo Familiar</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-4 top-3.5 text-on-surface-variant pointer-events-none text-base">
                      expand_more
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block font-label-md text-xs text-on-surface mb-1.5 font-bold">
                    Rango Horario de Llegada
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-3.5 text-on-surface-variant text-lg">
                      schedule
                    </span>
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full pl-11 pr-8 py-3 rounded-full bg-surface-container-low text-on-surface font-body-md text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-primary transition cursor-pointer"
                    >
                      <option>Turno Tarde: 3:00 PM - 7:00 PM</option>
                      <option>Turno Mañana: 11:00 AM - 2:00 PM</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-4 top-3.5 text-on-surface-variant pointer-events-none text-base">
                      expand_more
                    </span>
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-surface-container-lowest p-6 sm:p-8 rounded-2xl shadow-sm border border-surface-container">
              <div
                className="flex items-center justify-between cursor-pointer select-none"
                onClick={() => setIsGiftOpen(!isGiftOpen)}
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container font-headline-sm text-sm flex items-center justify-center">
                    <span className="material-symbols-outlined text-lg">card_giftcard</span>
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-headline-sm text-base sm:text-lg text-on-surface font-bold">
                        ¿Es un regalo sorpresa?
                      </h2>
                      <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-primary font-label-sm text-xs font-bold">
                        Cortesía Gratis
                      </span>
                    </div>
                    <p className="font-body-sm text-xs sm:text-sm text-on-surface-variant">
                      Agrega una dedicatoria escrita con lazo rosa satinado distintivo.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  className={`w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-primary transition-transform ${
                    isGiftOpen ? 'rotate-180' : 'rotate-0'
                  }`}
                >
                  <span className="material-symbols-outlined">expand_more</span>
                </button>
              </div>

              {isGiftOpen && (
                <div className="mt-6 pt-6 bg-surface-container-low p-6 rounded-2xl border border-surface-container">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                    <div className="flex flex-col gap-4">
                      <div>
                        <label className="block font-label-md text-xs text-on-surface mb-1.5 font-bold">
                          Nombre del Destinatario
                        </label>
                        <input
                          type="text"
                          value={recipientName}
                          onChange={(e) => setRecipientName(e.target.value)}
                          placeholder="Ej. Para Andrea con amor"
                          className="w-full px-4 py-2.5 rounded-full bg-surface-container-lowest text-on-surface font-body-md text-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary transition border border-surface-container"
                        />
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="font-label-md text-xs text-on-surface font-bold">
                            Mensaje para la Tarjetita
                          </label>
                          <span className="font-body-sm text-[11px] text-on-surface-variant">
                            {giftMsg.length} / 140
                          </span>
                        </div>
                        <textarea
                          rows={3}
                          maxLength={140}
                          value={giftMsg}
                          onChange={(e) => setGiftMsg(e.target.value)}
                          placeholder="¡Feliz cumpleaños! Que disfrutes estas galletitas tanto como yo te quiero..."
                          className="w-full px-4 py-3 rounded-2xl bg-surface-container-lowest text-on-surface font-body-md text-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary transition resize-none border border-surface-container"
                        />
                      </div>
                    </div>

                    <div className="bg-surface-container-lowest p-5 rounded-2xl shadow-sm relative overflow-hidden flex flex-col justify-between h-full min-h-[170px] border border-surface-container">
                      <div className="absolute top-0 right-0 w-16 h-16 bg-primary-fixed opacity-40 rounded-bl-full pointer-events-none"></div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-label-sm text-primary tracking-wider uppercase text-[10px] font-bold">
                          Let's Cookies • Card
                        </span>
                        <span className="material-symbols-outlined text-primary text-base">favorite</span>
                      </div>
                      <div className="my-auto py-2">
                        <span className="block font-headline-sm text-sm text-on-surface font-bold">
                          {recipientName ? `Para: ${recipientName}` : 'Para: [Nombre aquí]'}
                        </span>
                        <p className="font-body-sm text-on-surface-variant text-xs italic mt-1.5 line-clamp-3 leading-relaxed">
                          {giftMsg ? `"${giftMsg}"` : '"Tu mensaje dulce aparecerá aquí impreso en cartulina artesanal con tipografía caligráfica..."'}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 pt-2 text-primary font-label-sm text-[11px] font-semibold border-t border-surface-container">
                        <span className="material-symbols-outlined text-xs">loyalty</span>
                        <span>Incluye lazo decorativo Let's Pink</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </section>

            <section className="bg-surface-container-lowest p-6 sm:p-8 rounded-2xl shadow-sm border border-surface-container">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-8 rounded-full bg-primary-container text-on-primary font-headline-sm text-sm flex items-center justify-center font-bold">
                  3
                </span>
                <div>
                  <h2 className="font-headline-sm text-lg sm:text-xl text-on-surface font-bold">
                    Método de Pago Seguro
                  </h2>
                  <p className="font-body-md text-xs sm:text-sm text-on-surface-variant">
                    Elige tu forma preferida de pagar en Trujillo.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                {/* 1. Yape */}
                <label className={`relative flex flex-col p-4 rounded-2xl transition cursor-pointer border ${
                  paymentMethod === 'yape'
                    ? 'ring-2 ring-primary bg-surface-container-high border-primary/20'
                    : 'bg-surface-container-low border-surface-container hover:bg-surface-container-high'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment_method"
                        value="yape"
                        checked={paymentMethod === 'yape'}
                        onChange={() => setPaymentMethod('yape')}
                        className="w-4 h-4 accent-primary"
                      />
                      <div className="flex items-center gap-2">
                        <span className="font-headline-sm text-sm sm:text-base text-on-surface font-bold">
                          Yape
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-xs font-bold">
                          Recomendado
                        </span>
                      </div>
                    </div>
                    <span className="font-label-sm text-xs px-2.5 py-1 rounded-full bg-[#742384] text-white font-bold">
                      Yape
                    </span>
                  </div>

                  {paymentMethod === 'yape' && (
                    <div className="mt-4 pt-4 flex flex-col sm:flex-row items-center gap-5 bg-surface-container-lowest p-4 rounded-xl border border-surface-container">
                      <div
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setIsQrModalOpen(true);
                        }}
                        className="group relative w-28 h-28 sm:w-32 sm:h-32 bg-white rounded-2xl shadow-md p-1.5 shrink-0 border border-surface-container cursor-pointer overflow-hidden transition-all hover:scale-105 hover:shadow-xl hover:ring-2 hover:ring-primary flex flex-col items-center justify-center"
                        title="Clic para ampliar QR"
                      >
                        <img
                          src="/qr-yape.jpg"
                          alt="QR Yape - Andrea Leticia Rodriguez Ramirez"
                          className="w-full h-full object-contain rounded-xl"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center rounded-2xl text-white text-[11px] font-bold gap-1">
                          <span className="material-symbols-outlined text-xl">zoom_in</span>
                          <span>Ampliar QR</span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5 text-center sm:text-left">
                        <div className="flex items-center justify-center sm:justify-start gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#742384] text-white font-label-sm text-xs font-bold">
                            Yape Oficial
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setIsQrModalOpen(true);
                            }}
                            className="text-[11px] text-primary font-bold flex items-center gap-1 hover:underline cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-sm">fullscreen</span>
                            <span>Toca para ampliar QR</span>
                          </button>
                        </div>
                        <div className="text-on-surface font-body-md text-xs sm:text-sm">
                          <span className="text-on-surface-variant text-[11px] block">Titular de la cuenta:</span>
                          <strong className="text-sm sm:text-base text-on-surface font-headline-sm block">
                            Andrea Leticia Rodriguez Ramirez
                          </strong>
                        </div>
                        <div className="text-on-surface font-body-md text-xs sm:text-sm">
                          <span className="text-on-surface-variant text-[11px] block">Número Yape:</span>
                          <strong className="text-primary font-headline-sm text-base sm:text-lg tracking-wide">
                            +51 948 268 608
                          </strong>
                        </div>
                        <p className="font-body-sm text-xs text-outline mt-0.5 leading-snug">
                          📸 Al confirmar tu pedido, recuerda adjuntar la captura o comprobante de tu Yape en el chat de WhatsApp para iniciar el horneo de inmediato.
                        </p>
                      </div>
                    </div>
                  )}
                </label>

                {/* 2. Plin */}
                <label className={`relative flex flex-col p-4 rounded-2xl transition cursor-pointer border ${
                  paymentMethod === 'plin'
                    ? 'ring-2 ring-primary bg-surface-container-high border-primary/20'
                    : 'bg-surface-container-low border-surface-container hover:bg-surface-container-high'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment_method"
                        value="plin"
                        checked={paymentMethod === 'plin'}
                        onChange={() => setPaymentMethod('plin')}
                        className="w-4 h-4 accent-primary"
                      />
                      <div className="flex items-center gap-2">
                        <span className="font-headline-sm text-sm sm:text-base text-on-surface font-bold">
                          Plin
                        </span>
                      </div>
                    </div>
                    <span className="font-label-sm text-xs px-2.5 py-1 rounded-full bg-[#00D1D2] text-white font-bold">
                      Plin
                    </span>
                  </div>

                  {paymentMethod === 'plin' && (
                    <div className="mt-4 pt-4 flex flex-col sm:flex-row items-center gap-5 bg-surface-container-lowest p-4 rounded-xl border border-surface-container">
                      <div className="w-24 h-24 bg-white rounded-xl shadow-sm flex flex-col items-center justify-center p-2 shrink-0 border border-surface-container text-[#00A3A4]">
                        <span className="material-symbols-outlined text-4xl mb-1">
                          qr_code_2
                        </span>
                        <span className="font-label-sm text-[9px] font-bold leading-none">
                          QR PLIN
                        </span>
                      </div>
                      <div className="flex flex-col gap-1 text-center sm:text-left">
                        <span className="font-label-md text-xs sm:text-sm text-on-surface">
                          Número Plin: <strong className="text-primary font-headline-sm text-base">+51 948 268 608</strong>
                        </span>
                        <span className="font-body-sm text-xs text-on-surface-variant">
                          Titular: <strong>Let's Cookies Perú S.A.C.</strong>
                        </span>
                        <p className="font-body-sm text-xs text-outline mt-1 leading-snug">
                          Acepta transferencias interbancarias inmediatas desde BBVA, Interbank y Scotiabank.
                        </p>
                      </div>
                    </div>
                  )}
                </label>

                {/* 3. Efectivo contra entrega */}
                <label className={`relative flex flex-col p-4 rounded-2xl transition cursor-pointer border ${
                  paymentMethod === 'efectivo'
                    ? 'ring-2 ring-primary bg-surface-container-high border-primary/20'
                    : 'bg-surface-container-low border-surface-container hover:bg-surface-container-high'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment_method"
                        value="efectivo"
                        checked={paymentMethod === 'efectivo'}
                        onChange={() => setPaymentMethod('efectivo')}
                        className="w-4 h-4 accent-primary"
                      />
                      <div className="flex items-center gap-2">
                        <span className="font-headline-sm text-sm sm:text-base text-on-surface font-bold">
                          Efectivo contra entrega
                        </span>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-primary text-2xl">
                      payments
                    </span>
                  </div>

                  {paymentMethod === 'efectivo' && (
                    <div className="mt-4 pt-4 bg-surface-container-lowest p-4 rounded-xl border border-surface-container flex items-start gap-3">
                      <span className="material-symbols-outlined text-primary text-2xl shrink-0 mt-0.5">
                        local_atm
                      </span>
                      <div className="flex flex-col gap-1">
                        <span className="font-label-md text-xs sm:text-sm text-on-surface font-bold">
                          Pago al recibir en Trujillo
                        </span>
                        <p className="font-body-sm text-xs text-on-surface-variant leading-snug">
                          Pagas el total exacto (S/. {grandTotal.toFixed(2)}) al repartidor cuando llegue con tus galletas recién horneadas o al recoger en nuestro taller en Jirón San Martín 814, Trujillo 13001.
                        </p>
                      </div>
                    </div>
                  )}
                </label>

                {/* 4. Tarjeta */}
                <label className={`relative flex flex-col p-4 rounded-2xl transition cursor-pointer border ${
                  paymentMethod === 'card'
                    ? 'ring-2 ring-primary bg-surface-container-high border-primary/20'
                    : 'bg-surface-container-low border-surface-container hover:bg-surface-container-high'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment_method"
                        value="card"
                        checked={paymentMethod === 'card'}
                        onChange={() => setPaymentMethod('card')}
                        className="w-4 h-4 accent-primary"
                      />
                      <div className="flex items-center gap-2">
                        <span className="font-headline-sm text-sm sm:text-base text-on-surface font-bold">
                          Tarjeta Débito o Crédito
                        </span>
                        <span className="material-symbols-outlined text-on-surface-variant text-base">
                          lock
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-on-surface-variant text-xs">
                      <span className="px-1.5 py-0.5 rounded bg-surface-container-lowest font-medium">Visa</span>
                      <span className="px-1.5 py-0.5 rounded bg-surface-container-lowest font-medium">Mastercard</span>
                    </div>
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="mt-4 pt-4 flex flex-col gap-3 bg-surface-container-lowest p-4 rounded-xl border border-surface-container">
                      <div>
                        <label className="block font-label-md text-xs text-on-surface mb-1 font-bold">
                          Número de Tarjeta
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            placeholder="4214 •••• •••• 1234"
                            className="w-full px-4 py-2.5 rounded-full bg-surface-container-low text-on-surface font-body-sm text-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                          <span className="material-symbols-outlined absolute right-4 top-2.5 text-on-surface-variant text-base">
                            credit_card
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block font-label-md text-xs text-on-surface mb-1 font-bold">
                            Vencimiento (MM/AA)
                          </label>
                          <input
                            type="text"
                            value={cardExp}
                            onChange={(e) => setCardExp(e.target.value)}
                            placeholder="08/27"
                            className="w-full px-4 py-2.5 rounded-full bg-surface-container-low text-on-surface font-body-sm text-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                        </div>
                        <div>
                          <label className="block font-label-md text-xs text-on-surface mb-1 font-bold">
                            CVV
                          </label>
                          <input
                            type="password"
                            maxLength={4}
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value)}
                            placeholder="123"
                            className="w-full px-4 py-2.5 rounded-full bg-surface-container-low text-on-surface font-body-sm text-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </label>

                {/* 5. WhatsApp */}
                <label className={`relative flex flex-col p-4 rounded-2xl transition cursor-pointer border ${
                  paymentMethod === 'whatsapp'
                    ? 'ring-2 ring-primary bg-surface-container-high border-primary/20'
                    : 'bg-surface-container-low border-surface-container hover:bg-surface-container-high'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment_method"
                        value="whatsapp"
                        checked={paymentMethod === 'whatsapp'}
                        onChange={() => setPaymentMethod('whatsapp')}
                        className="w-4 h-4 accent-primary"
                      />
                      <div>
                        <span className="font-headline-sm text-sm sm:text-base text-on-surface font-bold">
                          Coordinar y Pagar por WhatsApp
                        </span>
                        <span className="font-body-sm text-xs text-on-surface-variant block">
                          Te atenderá una pastelera de nuestro equipo en tiempo real.
                        </span>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-primary text-2xl">
                      chat
                    </span>
                  </div>
                </label>
              </div>

              <div className="mt-6 pt-6 border-t border-surface-container">
                <span className="block font-label-md text-xs text-on-surface mb-3 font-bold">
                  Comprobante de Pago
                </span>
                <div className="flex items-center gap-6">
                  <label className="inline-flex items-center gap-2 cursor-pointer font-body-md text-sm">
                    <input
                      type="radio"
                      name="invoice_type"
                      value="boleta"
                      checked={invoiceType === 'boleta'}
                      onChange={() => setInvoiceType('boleta')}
                      className="w-4 h-4 accent-primary"
                    />
                    <span>Boleta Electrónica</span>
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer font-body-md text-sm">
                    <input
                      type="radio"
                      name="invoice_type"
                      value="factura"
                      checked={invoiceType === 'factura'}
                      onChange={() => setInvoiceType('factura')}
                      className="w-4 h-4 accent-primary"
                    />
                    <span>Factura (con RUC)</span>
                  </label>
                </div>

                {invoiceType === 'factura' && (
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={ruc}
                      onChange={(e) => setRuc(e.target.value)}
                      placeholder="Número de RUC (11 dígitos)"
                      className="w-full px-4 py-2.5 rounded-full bg-surface-container-low text-on-surface font-body-sm text-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Razón Social"
                      className="w-full px-4 py-2.5 rounded-full bg-surface-container-low text-on-surface font-body-md text-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                )}
              </div>
            </section>

            <div className="lg:hidden">
              <button
                type="submit"
                disabled={cart.length === 0}
                className={`w-full py-4 px-6 rounded-full font-headline-sm text-base shadow-lg transition-transform flex items-center justify-center gap-2 font-bold cursor-pointer ${
                  cart.length > 0
                    ? 'bg-primary-container text-on-primary hover:scale-[1.02] active:scale-[0.98]'
                    : 'bg-surface-container text-outline opacity-60 cursor-not-allowed'
                }`}
              >
                <span className="material-symbols-outlined text-2xl">cookie</span>
                <span>Confirmar Pedido y Hornear • S/. {grandTotal.toFixed(2)}</span>
              </button>
            </div>
          </form>

          <aside className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-6">
            <div className="bg-surface-container-lowest p-6 sm:p-8 rounded-2xl shadow-md border border-surface-container">
              <div className="flex items-center justify-between pb-4 border-b border-surface-container-high">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-xl">shopping_bag</span>
                  <h2 className="font-headline-sm text-lg text-on-surface font-bold">
                    Resumen de Tu Pedido
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('armar-caja')}
                  className="font-label-sm text-primary hover:underline flex items-center gap-1 text-xs font-bold"
                >
                  <span className="material-symbols-outlined text-base">edit</span>
                  <span>Modificar</span>
                </button>
              </div>

              <div className="flex flex-col py-4 gap-4 border-b border-surface-container-high">
                {cart.length === 0 ? (
                  <div className="py-6 text-center text-on-surface-variant font-body-sm text-xs">
                    Tu carrito está vacío. Agrega galletas o una Pink Box para continuar.
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="flex items-start gap-3">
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
                          <span className="font-headline-sm text-primary text-sm font-bold shrink-0">
                            S/. {(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                        <span className="font-body-sm text-xs text-on-surface-variant font-medium">
                          Cantidad: {item.quantity}
                        </span>

                        {item.type === 'box' && item.flavors && (
                          <div className="mt-1 flex flex-wrap gap-1">
                            {item.flavors.map((f, i) => (
                              <span
                                key={i}
                                className="text-[10px] px-2 py-0.5 rounded-full bg-secondary-container/60 text-on-secondary-container"
                              >
                                {f.name} x{f.count}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="py-4 border-b border-surface-container-high">
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Código de Cupón o Regalo"
                      className="w-full pl-4 pr-3 py-2.5 rounded-full bg-surface-container-low text-on-surface font-body-sm text-xs placeholder:text-outline uppercase tracking-wider focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="px-4 py-2.5 rounded-full bg-surface-container-high text-on-surface font-label-sm text-xs hover:bg-surface-variant transition font-bold"
                  >
                    Aplicar
                  </button>
                </div>
                {appliedCoupon && (
                  <div className="mt-2 text-xs text-primary font-bold flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">check_circle</span>
                    <span>{appliedCoupon.label}</span>
                  </div>
                )}
                {couponError && (
                  <div className="mt-2 text-xs text-error font-medium">
                    {couponError}
                  </div>
                )}
              </div>

              <div className="py-4 flex flex-col gap-2.5 font-body-md text-sm border-b border-surface-container-high">
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span>Subtotal</span>
                  <span className="font-bold text-on-surface">S/. {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-on-surface-variant">
                  <div className="flex items-center gap-1.5">
                    <span>Empaque y lazo térmico</span>
                    <span className="material-symbols-outlined text-base text-primary">loyalty</span>
                  </div>
                  <span className="text-primary font-bold">S/. 0.00 (Gratis)</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex items-center justify-between text-primary font-bold">
                    <span>Descuento de cupón</span>
                    <span>- S/. {discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-on-surface-variant">
                  <div className="flex items-center gap-1">
                    <span>Delivery en Trujillo</span>
                    <span className="text-xs text-on-surface-variant/70">
                      ({fulfillment === 'delivery' ? selectedDistrict.name : 'Recojo en Taller'})
                    </span>
                  </div>
                  <span className="font-bold text-on-surface">
                    {shippingFee === 0 ? 'Gratis' : `S/. ${shippingFee.toFixed(2)}`}
                  </span>
                </div>
              </div>

              <div className="pt-5 pb-6">
                <div className="flex items-baseline justify-between mb-1">
                  <div>
                    <span className="font-headline-sm text-base sm:text-lg text-on-surface font-bold">
                      Total a Pagar
                    </span>
                    <span className="block font-body-sm text-[11px] text-on-surface-variant">
                      Impuestos y empaque incluidos
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-headline-xl text-3xl sm:text-4xl text-primary font-extrabold tracking-tight">
                      S/. {grandTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Info de Recojo en Taller si aplica */}
                {fulfillment === 'pickup' && (
                  <div className="mt-3 p-3 bg-secondary-container/40 rounded-xl border border-secondary-container/60 flex items-center gap-2.5 text-xs text-on-surface">
                    <span className="material-symbols-outlined text-primary text-lg shrink-0">storefront</span>
                    <div>
                      <strong className="block text-primary font-bold">Recojo en Taller Central:</strong>
                      <span className="font-medium">Jirón San Martín 814, Trujillo 13001</span>
                    </div>
                  </div>
                )}

                {/* Info de Yape en resumen si está seleccionado */}
                {paymentMethod === 'yape' && (
                  <div className="mt-3 p-3 bg-[#742384]/5 rounded-2xl border border-[#742384]/20 flex items-center gap-3">
                    <div
                      onClick={(e) => {
                        e.preventDefault();
                        setIsQrModalOpen(true);
                      }}
                      className="group relative w-14 h-14 bg-white rounded-xl shadow-sm p-1 shrink-0 border border-surface-container cursor-pointer overflow-hidden hover:scale-105 transition"
                      title="Clic para ampliar QR"
                    >
                      <img src="/qr-yape.jpg" alt="QR Yape" className="w-full h-full object-contain rounded-lg" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl text-white">
                        <span className="material-symbols-outlined text-sm">zoom_in</span>
                      </div>
                    </div>
                    <div className="flex flex-col text-xs text-on-surface">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-[#742384]">Yape:</span>
                        <button
                          type="button"
                          className="text-[10px] text-primary underline cursor-pointer font-semibold"
                          onClick={() => setIsQrModalOpen(true)}
                        >
                          (Ampliar QR)
                        </button>
                      </div>
                      <strong className="font-headline-sm text-xs text-on-surface leading-tight">
                        Andrea Leticia Rodriguez Ramirez
                      </strong>
                      <span className="font-headline-sm text-primary font-bold text-sm tracking-wide mt-0.5">
                        +51 948 268 608
                      </span>
                      <span className="text-[10px] text-outline">
                        📸 Recuerda enviar tu captura por WhatsApp
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleConfirmOrder}
                disabled={cart.length === 0}
                className={`hidden lg:flex w-full py-4 px-6 rounded-full font-headline-sm text-base shadow-lg transition-transform duration-200 items-center justify-center gap-2 font-bold cursor-pointer ${
                  cart.length > 0
                    ? 'bg-primary-container text-on-primary hover:scale-[1.02] active:scale-[0.98]'
                    : 'bg-surface-container text-outline opacity-60 cursor-not-allowed'
                }`}
              >
                <span className="material-symbols-outlined text-2xl">cookie</span>
                <span>Confirmar Pedido y Hornear • S/. {grandTotal.toFixed(2)}</span>
              </button>

              <div className="grid grid-cols-3 gap-2 mt-6 pt-5 border-t border-surface-container-high text-center">
                <div className="flex flex-col items-center">
                  <span className="material-symbols-outlined text-primary text-xl mb-1">verified</span>
                  <span className="font-label-sm text-[10px] text-on-surface leading-tight font-medium">
                    100% Mantequilla Pura
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="material-symbols-outlined text-primary text-xl mb-1">oven_gen</span>
                  <span className="font-label-sm text-[10px] text-on-surface leading-tight font-medium">
                    Horneado Diario
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="material-symbols-outlined text-primary text-xl mb-1">lock</span>
                  <span className="font-label-sm text-[10px] text-on-surface leading-tight font-medium">
                    Pago 100% Seguro
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-low p-4 rounded-2xl flex items-center justify-between border border-surface-container">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-lg">support_agent</span>
                </div>
                <div>
                  <span className="font-label-md text-xs sm:text-sm text-on-surface block font-bold">
                    ¿Dudas con tu entrega?
                  </span>
                  <span className="font-body-sm text-[11px] text-on-surface-variant">
                    Chatea directo con el taller de horneo
                  </span>
                </div>
              </div>
              <a
                className="px-4 py-2 rounded-full bg-surface-container-lowest text-primary font-label-sm text-xs shadow-sm hover:scale-105 transition-transform flex items-center gap-1 font-bold border border-surface-container"
                href="https://wa.me/51948268608"
                rel="noopener noreferrer"
                target="_blank"
              >
                <span>WhatsApp</span>
                <span className="material-symbols-outlined text-sm">north_east</span>
              </a>
            </div>
          </aside>
        </div>
      </div>

      {orderConfirmed && confirmedOrderData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/60 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-surface-container-lowest rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 border border-surface-container max-h-[90vh] flex flex-col">
            <div className="text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-secondary-container text-primary flex items-center justify-center mb-4 shadow-sm animate-bounce">
                <span className="material-symbols-outlined text-4xl">check_circle</span>
              </div>
              <span className="font-label-sm uppercase tracking-widest text-primary font-bold text-xs">
                ¡Pedido Registrado con Éxito!
              </span>
              <h2 className="font-headline-lg text-2xl sm:text-3xl text-on-surface font-extrabold mt-1">
                Orden #{confirmedOrderData.orderNumber}
              </h2>
              <p className="font-body-md text-xs sm:text-sm text-on-surface-variant mt-1.5 max-w-sm">
                ¡Gracias {confirmedOrderData.name}! Tu tanda está programada para entrar al horno en Trujillo.
              </p>
            </div>

            <div className="my-5 p-4 bg-surface-container-low rounded-2xl flex flex-col gap-2 text-xs text-on-surface border border-surface-container overflow-y-auto max-h-56">
              <div className="flex items-center justify-between pb-2 border-b border-surface-container font-bold">
                <span>Total a pagar:</span>
                <span className="text-primary font-headline-sm text-base">
                  S/. {confirmedOrderData.grandTotal.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant">Modalidad:</span>
                <span className="font-medium text-right max-w-[200px]">
                  {confirmedOrderData.fulfillment === 'delivery'
                    ? `Delivery (${confirmedOrderData.district})`
                    : 'Recojo en Taller (Jirón San Martín 814, Trujillo 13001)'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant">Horario:</span>
                <span>{confirmedOrderData.timeSlot}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant">Método de pago:</span>
                <span className="uppercase font-semibold">{confirmedOrderData.paymentMethod}</span>
              </div>

              {/* Bloque especial de Yape con QR y datos de Andrea Leticia */}
              {(confirmedOrderData.paymentMethod || '').toLowerCase().includes('yape') && (
                <div className="mt-2 pt-2 border-t border-surface-container flex items-center gap-3 bg-[#742384]/10 p-3 rounded-xl border border-[#742384]/20">
                  <div
                    onClick={(e) => {
                      e.preventDefault();
                      setIsQrModalOpen(true);
                    }}
                    className="group relative w-16 h-16 bg-white rounded-xl shadow-sm p-1 shrink-0 border border-surface-container cursor-pointer overflow-hidden hover:scale-105 transition flex items-center justify-center"
                    title="Toca para ampliar QR"
                  >
                    <img src="/qr-yape.jpg" alt="QR Yape" className="w-full h-full object-contain rounded-lg" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl text-white">
                      <span className="material-symbols-outlined text-sm">zoom_in</span>
                    </div>
                  </div>
                  <div className="flex flex-col text-left">
                    <div className="flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-full bg-[#742384] text-white font-bold text-[10px]">
                        Yape
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsQrModalOpen(true)}
                        className="text-[10px] text-primary underline font-bold cursor-pointer"
                      >
                        (Ampliar QR)
                      </button>
                    </div>
                    <span className="font-bold text-on-surface text-[11px] mt-0.5">
                      Andrea Leticia Rodriguez Ramirez
                    </span>
                    <strong className="text-primary font-headline-sm text-sm">
                      +51 948 268 608
                    </strong>
                    <span className="text-[10px] text-primary/80 font-medium">
                      📸 Recuerda enviar tu captura por WhatsApp
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={getWhatsAppLink(confirmedOrderData)}
                target="_blank"
                rel="noreferrer"
                className="w-full py-4 px-6 rounded-full bg-[#25D366] text-white font-headline-sm text-sm sm:text-base shadow-md hover:brightness-105 transition-all flex items-center justify-center gap-2 font-bold"
              >
                <span className="material-symbols-outlined text-xl">chat</span>
                <span>Enviar Confirmación a WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setOrderConfirmed(false);
                  onNavigate('inicio');
                }}
                className="w-full py-3 rounded-full bg-surface-container text-on-surface font-label-md text-sm hover:bg-surface-container-high transition-colors font-medium cursor-pointer"
              >
                Volver a la tienda
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal QR Ampliado para escanear fácilmente */}
      {isQrModalOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
          onClick={() => setIsQrModalOpen(false)}
        >
          <div
            className="relative max-w-sm w-full bg-white rounded-3xl shadow-2xl p-6 flex flex-col items-center border border-surface-container text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsQrModalOpen(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center hover:bg-surface-container-highest transition cursor-pointer"
              title="Cerrar"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>

            <div className="flex items-center gap-2 mb-3">
              <span className="w-3 h-3 rounded-full bg-[#742384]"></span>
              <span className="font-headline-sm text-base text-on-surface font-bold">
                QR Oficial de Yape
              </span>
            </div>

            <div className="w-64 h-auto max-h-[380px] bg-white rounded-2xl shadow-inner border border-surface-container p-2 flex items-center justify-center overflow-hidden">
              <img
                src="/qr-yape.jpg"
                alt="QR Yape Ampliado - Andrea Leticia Rodriguez Ramirez"
                className="w-full h-auto object-contain rounded-xl"
              />
            </div>

            <div className="mt-4">
              <span className="font-body-sm text-xs text-on-surface-variant block">Titular:</span>
              <strong className="font-headline-sm text-base text-on-surface block mt-0.5">
                Andrea Leticia Rodriguez Ramirez
              </strong>
              <span className="font-headline-sm text-primary text-xl font-extrabold mt-1 block tracking-wider">
                +51 948 268 608
              </span>
              <p className="text-[11px] text-outline mt-2 leading-relaxed">
                Abre tu app Yape, pulsa <strong>Escanear QR</strong> y enfoca esta pantalla, o transfiere al número directo.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsQrModalOpen(false)}
              className="mt-5 w-full py-3 rounded-full bg-[#742384] text-white font-label-md text-sm font-bold shadow-md hover:brightness-110 transition cursor-pointer"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// PAGE: NUESTRA CALIDAD
// ==========================================
function NuestraCalidad({ onNavigate }) {
  return (
    <div className="flex flex-col w-full bg-background pb-16">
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
              Batimos masa fresca cada 90 minutos para satisfacer exclusivamente los pedidos del día en Trujillo. Jamás recalentamos lotes de días previos.
            </p>
          </div>
        </div>
      </section>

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
              Ubicados en Jirón San Martín 814, Trujillo 13001. Realizamos envíos diarios a California, El Golf, Trujillo Centro, La Merced, San Andrés, Las Quintanas, Primavera y Huanchaco.
            </p>
            <div className="flex flex-col gap-2 pt-2 text-sm text-on-surface font-medium">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-base">location_on</span>
                <span>Jirón San Martín 814, Trujillo 13001</span>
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

// ==========================================
// MAIN APP COMPONENT
// ==========================================
function App() {
  const [currentPath, setCurrentPath] = useState('inicio');

  const handleNavigate = (path) => {
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPath]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface font-body-md antialiased selection:bg-secondary-container selection:text-primary">
      <Navbar currentPath={currentPath} onNavigate={handleNavigate} />

      <main className="flex-1 w-full pt-20">
        {currentPath === 'inicio' && <Inicio onNavigate={handleNavigate} />}
        {currentPath === 'menu-semanal' && <MenuSemanal onNavigate={handleNavigate} />}
        {currentPath === 'armar-caja' && <ArmarCaja onNavigate={handleNavigate} />}
        {currentPath === 'finalizar-pedido' && <FinalizarPedido onNavigate={handleNavigate} />}
        {currentPath === 'calidad' && <NuestraCalidad onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />

      <CartDrawer onNavigate={handleNavigate} />
      <CookieDetailModal />
      <RewardsModal />
      <Toast />
    </div>
  );
}

// Render into DOM
const rootElement = document.getElementById('root');
const root = ReactDOM.createRoot(rootElement);
root.render(
  <CartProvider>
    <App />
  </CartProvider>
);
