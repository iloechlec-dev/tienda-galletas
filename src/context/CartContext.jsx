import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';

const CartContext = createContext();

export function CartProvider({ children }) {
  // Initialize cart from localStorage if present
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('lets_cookies_cart');
      return saved ? JSON.parse(saved) : [
        // Demo initial item so cart is ready to explore, but user can clear or modify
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
            { name: 'Chocochip Clásica', type: 'Clásica', count: 1 },
            { name: 'Brownie Cookie', type: 'Clásica', count: 1 },
            { name: 'Red Velvet Cream', type: 'Especial', count: 1 },
            { name: 'Cinnamonroll', type: 'Especial', count: 1 }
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
      localStorage.setItem('lets_cookies_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  const showToast = (message, icon = 'check_circle') => {
    setToast({ show: true, message, icon });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 3000);
  };

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#7e2e3b', '#f5c6d0', '#ffd9e0', '#3a3126']
      });
    } catch (e) {
      // Ignore if unavailable
    }
  };

  const addIndividualItem = (product, quantity = 1) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.id === product.id && item.type !== 'box');
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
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
      }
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
    setCart(prev => {
      return prev
        .map(item => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean);
    });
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

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
