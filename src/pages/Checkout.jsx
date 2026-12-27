import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Truck,
  Store,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Lock,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';
import { useOrders } from '../context/OrderContext';
import { PAYMENT_METHODS } from '../data/brands';
import { calculateCartTotals } from '../utils/calculations';
import { formatCurrency, isValidEmail, isValidPhone } from '../utils/format';
import { IMAGE_FALLBACK } from '../data/products';

export default function Checkout() {
  const { currentUser } = useAuth();
  const { items, clearCart } = useCart();
  const { products, settings, reduceStock } = useProducts();
  const { createOrder } = useOrders();
  const navigate = useNavigate();

  const [deliveryType, setDeliveryType] = useState('delivery');
  const [paymentMethod, setPaymentMethod] = useState('EVC Plus');
  const [transactionRef, setTransactionRef] = useState('');
  const [form, setForm] = useState({
    fullName: currentUser?.fullName || '',
    phone: currentUser?.phone || '',
    email: currentUser?.email || '',
    city: currentUser?.city || 'Mogadishu',
    district: 'Hodan',
    address: '',
  });
  const [error, setError] = useState('');

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-black text-[#111111]">
          Nothing to Checkout
        </h1>
        <p className="mt-2 text-sm text-[#333333]/75">
          Add footwear to your bag before proceeding to checkout.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex h-12 px-7 rounded-xl bg-[#D6FF00] text-[#111111] text-xs font-black uppercase tracking-wider items-center"
        >
          Shop Footwear
        </Link>
      </div>
    );
  }

  const { subtotal, shipping, total } = calculateCartTotals(
    items,
    deliveryType,
    settings.deliveryFee,
    settings.freeDeliveryThreshold
  );

  const selectedPM = PAYMENT_METHODS.find((m) => m.id === paymentMethod) || PAYMENT_METHODS[0];
  const recipientNumber =
    settings.paymentRecipients?.[paymentMethod] || selectedPM.recipientNumber;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validate stock and selected sizes
    for (const item of items) {
      if (!item.size) {
        setError(`Please select a size for ${item.name}.`);
        return;
      }
      const liveProduct = products.find((p) => p.id === item.productId);
      if (liveProduct && item.quantity > Number(liveProduct.stock)) {
        setError(
          `Only ${liveProduct.stock} unit(s) of ${liveProduct.name} remain in stock.`
        );
        return;
      }
    }

    if (!form.fullName.trim() || !isValidPhone(form.phone) || !isValidEmail(form.email)) {
      setError('Please enter a valid full name, phone number, and email address.');
      return;
    }

    if (deliveryType === 'delivery' && (!form.city.trim() || !form.address.trim())) {
      setError('Please enter your city and delivery street address.');
      return;
    }

    if (!transactionRef.trim() || transactionRef.trim().length < 4) {
      setError(
        `Please enter your ${paymentMethod} transaction reference (min 4 characters) for admin verification.`
      );
      return;
    }

    const order = createOrder({
      userId: currentUser?.id || 'guest',
      customerName: form.fullName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      city: form.city.trim(),
      district: form.district.trim(),
      address:
        deliveryType === 'pickup'
          ? 'Store Pickup — MAVRO Flagship, Mogadishu'
          : form.address.trim(),
      deliveryType,
      items: items.map((i) => ({
        productId: i.productId,
        name: i.name,
        brand: i.brand,
        image: i.image,
        color: i.color,
        size: i.size,
        price: i.price,
        quantity: i.quantity,
      })),
      subtotal,
      shipping,
      total,
      paymentMethod,
      transactionRef: transactionRef.trim().toUpperCase(),
    });

    reduceStock(items);
    clearCart();
    navigate(`/order-confirmation/${order.id}`, { state: { order } });
  };

  return (
    <div className="bg-[#F4F4F4] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#333333]/65">
            Secure Checkout
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-black text-[#111111]">
            Complete Your Order
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8">
          {/* Left Form */}
          <div className="lg:col-span-7 space-y-6">
            {/* Customer & Delivery Info */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80">
              <h2 className="font-display text-xl font-black text-[#111111]">
                1. Delivery Details
              </h2>

              {/* Delivery vs Pickup */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setDeliveryType('delivery')}
                  className={`p-4 rounded-2xl border-2 text-left flex items-center gap-3 transition-all cursor-pointer ${
                    deliveryType === 'delivery'
                      ? 'border-[#111111] bg-[#F4F4F4]'
                      : 'border-neutral-200 hover:border-neutral-400'
                  }`}
                >
                  <Truck className="w-5 h-5 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-[#111111]">Home Delivery</p>
                    <p className="text-[11px] text-[#333333]/70">
                      {subtotal >= settings.freeDeliveryThreshold
                        ? 'FREE'
                        : formatCurrency(settings.deliveryFee)}
                    </p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryType('pickup')}
                  className={`p-4 rounded-2xl border-2 text-left flex items-center gap-3 transition-all cursor-pointer ${
                    deliveryType === 'pickup'
                      ? 'border-[#111111] bg-[#F4F4F4]'
                      : 'border-neutral-200 hover:border-neutral-400'
                  }`}
                >
                  <Store className="w-5 h-5 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-[#111111]">Store Pickup</p>
                    <p className="text-[11px] text-emerald-700 font-semibold">FREE</p>
                  </div>
                </button>
              </div>

              <div className="mt-5 grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl bg-[#F4F4F4] border border-transparent focus:border-[#111111] focus:bg-white text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+25261..."
                    className="w-full h-11 px-4 rounded-xl bg-[#F4F4F4] border border-transparent focus:border-[#111111] focus:bg-white text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl bg-[#F4F4F4] border border-transparent focus:border-[#111111] focus:bg-white text-sm focus:outline-none"
                  />
                </div>

                {deliveryType === 'delivery' && (
                  <>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                        City *
                      </label>
                      <input
                        type="text"
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        placeholder="Mogadishu"
                        className="w-full h-11 px-4 rounded-xl bg-[#F4F4F4] border border-transparent focus:border-[#111111] focus:bg-white text-sm focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                        District
                      </label>
                      <input
                        type="text"
                        value={form.district}
                        onChange={(e) => setForm({ ...form, district: e.target.value })}
                        placeholder="Hodan"
                        className="w-full h-11 px-4 rounded-xl bg-[#F4F4F4] border border-transparent focus:border-[#111111] focus:bg-white text-sm focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                        Delivery Address *
                      </label>
                      <input
                        type="text"
                        value={form.address}
                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                        placeholder="Street, building, or landmark"
                        className="w-full h-11 px-4 rounded-xl bg-[#F4F4F4] border border-transparent focus:border-[#111111] focus:bg-white text-sm focus:outline-none"
                      />
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Somali Payment Methods */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h2 className="font-display text-xl font-black text-[#111111]">
                  2. Payment Method
                </h2>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#333333]/70">
                  <Lock className="w-3.5 h-3.5" />
                  No PIN Ever Collected
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {PAYMENT_METHODS.map((pm) => {
                  const active = pm.id === paymentMethod;
                  return (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setPaymentMethod(pm.id)}
                      className={`p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer relative ${
                        active
                          ? 'border-[#111111] bg-[#D6FF00]/25'
                          : 'border-neutral-200 hover:border-neutral-400 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: pm.accent }}
                        />
                        {active && <CheckCircle2 className="w-4 h-4 text-[#111111]" />}
                      </div>
                      <p className="font-display text-sm font-black text-[#111111]">
                        {pm.name}
                      </p>
                      <p className="text-[10px] text-[#333333]/65 truncate">
                        {pm.provider}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Payment Instructions Box */}
              <div className="mt-5 p-5 rounded-2xl bg-[#111111] text-white space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#D6FF00] font-bold">
                      {selectedPM.name} Instructions ({selectedPM.shortCode})
                    </p>
                    <p className="text-sm font-bold mt-1">
                      Recipient: {selectedPM.recipientLabel} · {recipientNumber}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-wider text-white/60">
                      Amount to Pay
                    </p>
                    <p className="font-display text-2xl font-black text-[#D6FF00]">
                      {formatCurrency(total)}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-white/80 leading-relaxed">
                  {selectedPM.instructions}
                </p>

                <div className="pt-2">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#D6FF00] mb-1.5">
                    Transaction Reference Code *
                  </label>
                  <input
                    type="text"
                    value={transactionRef}
                    onChange={(e) => {
                      setTransactionRef(e.target.value);
                      setError('');
                    }}
                    placeholder={`e.g. ${selectedPM.id.slice(0, 3).toUpperCase()}-88492014`}
                    className="w-full h-11 px-4 rounded-xl bg-white text-[#111111] placeholder:text-neutral-400 text-sm font-mono font-bold focus:outline-none focus:ring-2 focus:ring-[#D6FF00]"
                  />
                </div>
              </div>

              <div className="mt-4 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex gap-2.5 text-xs text-amber-900">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <p>
                  <strong>Demo Payment Notice:</strong> No real money is transferred in this academic demo. Your order will be recorded with status{' '}
                  <strong>Pending Verification</strong> until reviewed by an administrator in the Admin Payments console.
                </p>
              </div>
            </div>
          </div>

          {/* Right Summary */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-sm">
              <h2 className="font-display text-xl font-black text-[#111111] pb-4 border-b border-neutral-100">
                Order Summary ({items.length})
              </h2>

              <ul className="mt-4 space-y-3 max-h-80 overflow-y-auto pr-1">
                {items.map((item) => (
                  <li key={item.key} className="flex items-center gap-3">
                    <img
                      src={item.image || IMAGE_FALLBACK}
                      alt={item.name}
                      onError={(e) => {
                        e.currentTarget.src = IMAGE_FALLBACK;
                      }}
                      className="w-16 h-16 rounded-xl object-cover bg-[#F4F4F4] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-[#111111] truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#333333]/70">
                        {item.color} · Size {item.size} · Qty {item.quantity}
                      </p>
                    </div>
                    <span className="text-sm font-extrabold text-[#111111]">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 pt-4 border-t border-neutral-100 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#333333]/80">Subtotal</span>
                  <span className="font-bold text-[#111111]">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#333333]/80">
                    {deliveryType === 'pickup' ? 'Store Pickup' : 'Delivery'}
                  </span>
                  <span className="font-bold text-[#111111]">
                    {shipping === 0 ? 'FREE' : formatCurrency(shipping)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#333333]/80">Payment Method</span>
                  <span className="font-bold text-[#111111]">{paymentMethod}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-neutral-200 flex justify-between font-display text-2xl font-black text-[#111111]">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>

              {error && (
                <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="mt-6 w-full h-13 rounded-xl bg-[#D6FF00] hover:bg-[#111111] hover:text-[#D6FF00] text-[#111111] font-display text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-5 h-5" />
                Submit Order for Verification
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
