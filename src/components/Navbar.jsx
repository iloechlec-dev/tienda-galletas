import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function Navbar({ currentPath, onNavigate }) {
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
      {/* Top Banner Announcement */}
      <div className="bg-secondary-container text-on-secondary-container px-4 py-2 text-center font-label-sm flex items-center justify-center gap-2 text-xs sm:text-sm">
        <span className="material-symbols-outlined text-base">cookie</span>
        <span className="truncate">
          ¡Horneamos bajo pedido! Entregas de Lunes a Domingo en Trujillo | Pide antes de las 2:00 PM para entrega hoy
        </span>
      </div>

      {/* Main Bar */}
      <div className="h-20 bg-surface/95 backdrop-blur-xl border-b border-surface-container-highest/60">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-4">
          {/* Logo */}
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

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-2 px-2 py-1.5 rounded-full">
            {navItems.map((item) => {
              const isActive = currentPath === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2 rounded-full font-label-md transition-all text-sm ${
                    isActive
                      ? 'bg-primary-container text-on-primary font-bold shadow-sm'
                      : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Trujillo Badge */}
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-high text-on-surface font-label-sm text-xs">
              <span className="material-symbols-outlined text-base text-primary">location_on</span>
              <span>Trujillo, Perú</span>
            </div>

            {/* Loyalty club button */}
            <button
              onClick={() => setIsRewardsModalOpen(true)}
              className="hidden md:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-primary/20 text-primary font-label-sm text-xs hover:bg-secondary-container transition-colors"
            >
              <span className="material-symbols-outlined text-sm">stars</span>
              <span>Gana Galletitas</span>
            </button>

            {/* Cart Button */}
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

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden w-10 h-10 rounded-full bg-surface-container text-on-surface flex items-center justify-center hover:bg-surface-container-high transition-colors"
              aria-label="Abrir menú"
            >
              <span className="material-symbols-outlined text-2xl">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-surface-container-lowest border-b border-surface-container shadow-xl px-6 py-4 flex flex-col gap-2 animate-fadeIn">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left px-4 py-3 rounded-2xl font-label-md text-sm transition-all ${
                  currentPath === item.id
                    ? 'bg-primary-container text-on-primary font-bold'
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
                className="flex items-center gap-2 text-primary font-label-sm text-sm"
              >
                <span className="material-symbols-outlined text-base">stars</span>
                <span>Club Let's Rewards</span>
              </button>
              <span className="font-label-sm text-xs text-on-surface-variant">Trujillo, Perú</span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
