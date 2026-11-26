import React, { useState } from 'react';
import { DISTRICTS } from '../data/products';
import { useCart } from '../context/CartContext';

export default function FinalizarPedido({ onNavigate }) {
  const { cart, subtotal, clearCart, triggerConfetti } = useCart();

  // Form states
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');

  const [fulfillment, setFulfillment] = useState('delivery'); // 'delivery' or 'pickup'
  const [address, setAddress] = useState('');
  const [districtId, setDistrictId] = useState('trujillo-centro');
  const [reference, setReference] = useState('');
  const [date, setDate] = useState('¡Hoy Mismo! (Horneo en camino)');
  const [timeSlot, setTimeSlot] = useState('Turno Tarde: 3:00 PM - 7:00 PM');

  const [isGiftOpen, setIsGiftOpen] = useState(false);
  const [recipientName, setRecipientName] = useState('');
  const [giftMsg, setGiftMsg] = useState('');

  const [paymentMethod, setPaymentMethod] = useState('yape'); // 'yape', 'card', 'whatsapp'
  const [cardNumber, setCardNumber] = useState('');
  const [cardExp, setCardExp] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const [invoiceType, setInvoiceType] = useState('boleta'); // 'boleta' or 'factura'
  const [ruc, setRuc] = useState('');
  const [companyName, setCompanyName] = useState('');

  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');

  // Confirmation modal
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [confirmedOrderData, setConfirmedOrderData] = useState(null);

  // Calculate delivery fee
  const selectedDistrict = DISTRICTS.find(d => d.id === districtId) || DISTRICTS[0];
  const shippingFee = fulfillment === 'delivery' ? (appliedCoupon?.freeShipping ? 0 : selectedDistrict.fee) : 0;

  // Calculate discount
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
    e.preventDefault();

    if (!name.trim()) {
      alert('Por favor, ingresa tu nombre y apellido.');
      return;
    }
    if (!whatsapp.trim()) {
      alert('Por favor, ingresa tu teléfono o número de WhatsApp.');
      return;
    }
    if (fulfillment === 'delivery' && !address.trim()) {
      alert('Por favor, ingresa tu dirección de entrega en Trujillo.');
      return;
    }

    const orderNumber = `LC-${Math.floor(1000 + Math.random() * 9000)}`;

    const orderData = {
      orderNumber,
      name,
      whatsapp,
      email,
      fulfillment,
      address,
      district: selectedDistrict.name,
      reference,
      date,
      timeSlot,
      isGift: isGiftOpen,
      recipientName,
      giftMsg,
      paymentMethod,
      invoiceType,
      ruc,
      companyName,
      cart: [...cart],
      subtotal,
      shippingFee,
      discountAmount,
      grandTotal
    };

    setConfirmedOrderData(orderData);
    setOrderConfirmed(true);
    triggerConfetti();
    clearCart();
  };

  // Generate WhatsApp formatted message
  const getWhatsAppLink = (order) => {
    if (!order) return '#';
    let text = `¡Hola Let's Cookies! 👋 Deseo confirmar mi pedido *#${order.orderNumber}*:\n\n`;
    text += `👤 *Cliente:* ${order.name}\n`;
    text += `📱 *WhatsApp:* +51 ${order.whatsapp}\n`;
    text += `🛵 *Modalidad:* ${order.fulfillment === 'delivery' ? `Delivery a ${order.district}` : 'Recojo en Taller California'}\n`;
    if (order.fulfillment === 'delivery') {
      text += `📍 *Dirección:* ${order.address} (${order.reference || 'Sin referencia'})\n`;
    }
    text += `🕒 *Entrega:* ${order.date} | ${order.timeSlot}\n\n`;
    text += `🍪 *Detalle del Pedido:*\n`;
    order.cart.forEach((item) => {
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
    text += `\n💳 *Método de Pago:* ${order.paymentMethod.toUpperCase()}\n`;
    text += `💰 *TOTAL A PAGAR: S/. ${order.grandTotal.toFixed(2)}*\n\n`;
    text += `¿Me confirman para proceder con el horneo? ¡Muchas gracias!`;

    return `https://wa.me/51948268608?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="flex flex-col w-full bg-background pb-16">
      <div className="max-w-7xl mx-auto w-full px-6 lg:px-12 py-8 md:py-12">
        {/* Breadcrumb */}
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

        {/* Header Section */}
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

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT: Guided Form */}
          <form onSubmit={handleConfirmOrder} className="lg:col-span-7 flex flex-col gap-8">
            {/* STEP 1: Contact Information */}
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
                  <label className="block font-label-md text-xs text-on-surface mb-1.5 font-bold">
                    Nombre y Apellido *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Camila Morales"
                    className="w-full px-4 py-3 rounded-full bg-surface-container-low text-on-surface font-body-md text-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary transition border border-transparent focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block font-label-md text-xs text-on-surface mb-1.5 font-bold">
                    Teléfono / WhatsApp *
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3.5 font-body-md text-xs text-on-surface-variant font-bold">
                      🇵🇪 +51
                    </span>
                    <input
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

            {/* STEP 2: Delivery & Scheduling */}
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

              {/* Fulfillment Toggle */}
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

              {/* Delivery fields */}
              {fulfillment === 'delivery' ? (
                <div className="flex flex-col gap-4 animate-fadeIn">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block font-label-md text-xs text-on-surface mb-1.5 font-bold">
                        Dirección de Entrega *
                      </label>
                      <div className="relative">
                        <span className="material-symbols-outlined absolute left-4 top-3.5 text-on-surface-variant text-lg">
                          location_on
                        </span>
                        <input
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
                /* Pickup workshop card */
                <div className="p-5 bg-surface-container-low rounded-2xl mb-4 border border-surface-container animate-fadeIn">
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary text-3xl shrink-0 mt-0.5">
                      bakery_dining
                    </span>
                    <div>
                      <h3 className="font-headline-sm text-base sm:text-lg text-on-surface font-bold">
                        Taller Central Let's Cookies - Trujillo
                      </h3>
                      <p className="font-body-md text-sm text-on-surface-variant mt-1 leading-relaxed">
                        Av. Larco 845, Urb. California, Trujillo (Frente al parque central).
                      </p>
                      <span className="inline-block mt-2 font-label-md text-xs sm:text-sm text-primary font-bold bg-secondary-container px-3 py-1 rounded-full">
                        Horario de retiro: 1:30 PM a 7:30 PM (Gratis)
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Date & Schedule */}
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

            {/* STEP 3: Special Gift Card Option */}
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
                <div className="mt-6 pt-6 bg-surface-container-low p-6 rounded-2xl border border-surface-container animate-fadeIn">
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

                    {/* Live Card Preview */}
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

            {/* STEP 4: Payment Method */}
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

              {/* Payment Radio Options */}
              <div className="flex flex-col gap-3">
                {/* Yape / Plin */}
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
                          Yape / Plin
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-xs font-bold">
                          Más Popular
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-label-sm text-xs px-2 py-0.5 rounded bg-surface-container-lowest text-primary font-bold">
                        Yape
                      </span>
                      <span className="font-label-sm text-xs px-2 py-0.5 rounded bg-surface-container-lowest text-secondary font-bold">
                        Plin
                      </span>
                    </div>
                  </div>

                  {paymentMethod === 'yape' && (
                    <div className="mt-4 pt-4 flex flex-col sm:flex-row items-center gap-6 bg-surface-container-lowest p-4 rounded-xl border border-surface-container animate-fadeIn">
                      <div className="w-28 h-28 bg-white rounded-xl shadow-sm flex flex-col items-center justify-center p-2 shrink-0 border border-surface-container">
                        <span className="material-symbols-outlined text-4xl text-primary mb-1">
                          qr_code_2
                        </span>
                        <span className="font-label-sm text-[9px] text-on-surface-variant font-bold leading-none">
                          YAPE / PLIN QR
                        </span>
                      </div>
                      <div className="flex flex-col gap-1.5 text-center sm:text-left">
                        <span className="font-label-md text-xs sm:text-sm text-on-surface">
                          Número Yape / Plin: <strong className="text-primary font-headline-sm text-base">+51 948 268 608</strong>
                        </span>
                        <span className="font-body-sm text-xs text-on-surface-variant">
                          A nombre de: <strong>Let's Cookies Perú S.A.C.</strong>
                        </span>
                        <p className="font-body-sm text-xs text-outline mt-1 leading-snug">
                          Al hacer clic en confirmar podrás enviar tu comprobante directamente a nuestro WhatsApp oficial.
                        </p>
                      </div>
                    </div>
                  )}
                </label>

                {/* Card Payment */}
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
                    <div className="mt-4 pt-4 flex flex-col gap-3 bg-surface-container-lowest p-4 rounded-xl border border-surface-container animate-fadeIn">
                      <div>
                        <label className="block font-label-md text-xs text-on-surface mb-1">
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
                          <label className="block font-label-md text-xs text-on-surface mb-1">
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
                          <label className="block font-label-md text-xs text-on-surface mb-1">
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

                {/* WhatsApp Coordination */}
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

              {/* Comprobante de Pago Toggle */}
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
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 animate-fadeIn">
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

            {/* Confirm Submit Button for Mobile */}
            <div className="lg:hidden">
              <button
                type="submit"
                className="w-full py-4 px-6 rounded-full bg-primary-container text-on-primary font-headline-sm text-base shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-transform flex items-center justify-center gap-2 font-bold cursor-pointer"
              >
                <span className="material-symbols-outlined text-2xl">cookie</span>
                <span>Confirmar Pedido y Hornear • S/. {grandTotal.toFixed(2)}</span>
              </button>
            </div>
          </form>

          {/* RIGHT COLUMN: Sticky Order Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-6">
            <div className="bg-surface-container-lowest p-6 sm:p-8 rounded-2xl shadow-md border border-surface-container">
              {/* Header */}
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

              {/* Items List */}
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
                        <span className="font-body-sm text-xs text-on-surface-variant">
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

              {/* Coupon Code Input */}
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

              {/* Price Breakdown */}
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

              {/* Grand Total */}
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
              </div>

              {/* Desktop Submit Button */}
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

              {/* Badges footer */}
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

            {/* Quick Contact Help Card */}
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

      {/* ORDER CONFIRMATION MODAL */}
      {orderConfirmed && confirmedOrderData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/60 backdrop-blur-md animate-fadeIn">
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

            {/* Order summary pill */}
            <div className="my-5 p-4 bg-surface-container-low rounded-2xl flex flex-col gap-2 text-xs text-on-surface border border-surface-container overflow-y-auto max-h-48">
              <div className="flex items-center justify-between pb-2 border-b border-surface-container font-bold">
                <span>Total a pagar:</span>
                <span className="text-primary font-headline-sm text-base">
                  S/. {confirmedOrderData.grandTotal.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant">Modalidad:</span>
                <span>{confirmedOrderData.fulfillment === 'delivery' ? `Delivery (${confirmedOrderData.district})` : 'Recojo en Taller'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant">Horario:</span>
                <span>{confirmedOrderData.timeSlot}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant">Método de pago:</span>
                <span className="uppercase font-semibold">{confirmedOrderData.paymentMethod}</span>
              </div>
            </div>

            {/* CTAs */}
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
                className="w-full py-3 rounded-full bg-surface-container text-on-surface font-label-md text-sm hover:bg-surface-container-high transition-colors font-medium"
              >
                Volver a la tienda
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
