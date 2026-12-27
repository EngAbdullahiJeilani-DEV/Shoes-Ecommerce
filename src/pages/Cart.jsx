import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';
import { useAuth } from '../context/AuthContext';
import { calculateCartTotals } from '../utils/calculations';
import { formatCurrency } from '../utils/format';
import { IMAGE_FALLBACK } from '../data/products';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, clearCart } = useCart();
  const { settings } = useProducts();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const { subtotal, shipping, total, itemCount } = calculateCartTotals(
    items,
    'delivery',
    settings.deliveryFee,
    settings.freeDeliveryThreshold
  );

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-[#F4F4F4] flex items-center justify-center mb-5">
          <ShoppingBag className="w-9 h-9 text-[#333333]/50" />
        </div>
        <h1 className="font-display text-3xl font-black text-[#111111]">
          Your Shopping Cart is Empty
        </h1>
        <p className="mt-2 text-sm text-[#333333]/75 max-w-md mx-auto">
          Looks like you haven’t added any shoes yet. Explore our latest drops and signature icons.
        </p>
        <Link
          to="/products"
          className="mt-7 inline-flex h-12 px-8 rounded-xl bg-[#D6FF00] text-[#111111] font-display text-xs font-black uppercase tracking-wider items-center gap-2 hover:bg-[#111111] hover:text-[#D6FF00] transition-colors"
        >
          Browse Footwear
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#F4F4F4] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#333333]/65">
              Shopping Bag
            </p>
            <h1 className="mt-1 font-display text-3xl sm:text-4xl font-black text-[#111111]">
              Your Cart ({itemCount})
            </h1>
          </div>
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-bold text-red-600 hover:underline w-fit cursor-pointer"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Items */}
          <div className="lg:col-span-8 space-y-4">
            {items.map((item) => (
              <div
                key={item.key}
                className="bg-white rounded-2xl p-4 sm:p-5 border border-neutral-200/80 flex gap-4 sm:gap-5 items-center"
              >
                <Link to={`/products/${item.productId}`} className="shrink-0">
                  <img
                    src={item.image || IMAGE_FALLBACK}
                    alt={item.name}
                    onError={(e) => {
                      e.currentTarget.src = IMAGE_FALLBACK;
                    }}
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover bg-[#F4F4F4]"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#333333]/60">
                        {item.brand} · {item.category}
                      </p>
                      <Link
                        to={`/products/${item.productId}`}
                        className="font-display text-base sm:text-lg font-extrabold text-[#111111] hover:underline truncate block"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs text-[#333333]/75 mt-0.5">
                        Color: <strong className="text-[#111111]">{item.color}</strong> · Size:{' '}
                        <strong className="text-[#111111]">{item.size}</strong>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      aria-label="Remove item"
                      className="p-2 rounded-lg text-neutral-400 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center border border-neutral-300 rounded-xl overflow-hidden">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity - 1)}
                        className="w-9 h-9 flex items-center justify-center hover:bg-[#F4F4F4] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-10 text-center text-sm font-bold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity + 1)}
                        className="w-9 h-9 flex items-center justify-center hover:bg-[#F4F4F4] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="font-display text-lg font-black text-[#111111]">
                        {formatCurrency(item.price * item.quantity)}
                      </p>
                      <p className="text-[11px] text-[#333333]/60">
                        {formatCurrency(item.price)} each
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#111111] hover:underline pt-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Continue Shopping
            </Link>
          </div>

          {/* Summary */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 bg-white rounded-3xl p-6 sm:p-7 border border-neutral-200/80 shadow-sm">
              <h2 className="font-display text-xl font-black text-[#111111] pb-4 border-b border-neutral-100">
                Order Summary
              </h2>

              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#333333]/80">Subtotal ({itemCount} items)</span>
                  <span className="font-bold text-[#111111]">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#333333]/80">Delivery Fee</span>
                  <span className="font-bold text-[#111111]">
                    {shipping === 0 ? 'FREE' : formatCurrency(shipping)}
                  </span>
                </div>
                {subtotal < settings.freeDeliveryThreshold && (
                  <p className="p-3 rounded-xl bg-[#F4F4F4] text-xs text-[#333333]">
                    Spend{' '}
                    <strong>{formatCurrency(settings.freeDeliveryThreshold - subtotal)}</strong>{' '}
                    more to unlock <strong>free delivery</strong>.
                  </p>
                )}
              </div>

              <div className="mt-5 pt-4 border-t border-neutral-200 flex justify-between font-display text-xl font-black text-[#111111]">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>

              <button
                type="button"
                onClick={() =>
                  navigate(isAuthenticated ? '/checkout' : '/login?redirect=/checkout')
                }
                className="mt-6 w-full h-13 rounded-xl bg-[#D6FF00] hover:bg-[#111111] hover:text-[#D6FF00] text-[#111111] font-display text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="mt-3 text-[11px] text-center text-[#333333]/60">
                Pay securely with EVC Plus, eDahab, ZAAD, or Jeeb instructions on checkout.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
