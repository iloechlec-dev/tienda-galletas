import React from 'react';
import { useCart } from '../context/CartContext';

export default function Toast() {
  const { toast } = useCart();

  if (!toast.show) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-primary text-on-primary px-5 py-3.5 rounded-full shadow-2xl border border-primary-fixed/20 transform transition-all animate-bounce">
      <span className="material-symbols-outlined text-2xl text-secondary-container">
        {toast.icon || 'check_circle'}
      </span>
      <span className="font-label-md text-sm sm:text-base font-semibold">
        {toast.message}
      </span>
    </div>
  );
}
