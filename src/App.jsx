import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import CookieDetailModal from './components/CookieDetailModal';
import RewardsModal from './components/RewardsModal';
import Toast from './components/Toast';

import Inicio from './pages/Inicio';
import MenuSemanal from './pages/MenuSemanal';
import ArmarCaja from './pages/ArmarCaja';
import FinalizarPedido from './pages/FinalizarPedido';
import NuestraCalidad from './pages/NuestraCalidad';

export default function App() {
  const [currentPath, setCurrentPath] = useState('inicio');

  const handleNavigate = (path) => {
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPath]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface">
      <Navbar currentPath={currentPath} onNavigate={handleNavigate} />

      <main className="flex-1 w-full pt-20">
        {currentPath === 'inicio' && <Inicio onNavigate={handleNavigate} />}
        {currentPath === 'menu-semanal' && <MenuSemanal onNavigate={handleNavigate} />}
        {currentPath === 'armar-caja' && <ArmarCaja onNavigate={handleNavigate} />}
        {currentPath === 'finalizar-pedido' && <FinalizarPedido onNavigate={handleNavigate} />}
        {currentPath === 'calidad' && <NuestraCalidad onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />

      {/* Global Overlays & Modals */}
      <CartDrawer onNavigate={handleNavigate} />
      <CookieDetailModal />
      <RewardsModal />
      <Toast />
    </div>
  );
}
