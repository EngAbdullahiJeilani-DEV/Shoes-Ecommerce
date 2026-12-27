import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';
import { useAuth } from '../context/AuthContext';
import { calculateCartTotals } from '../utils/calculations';
import { formatCurrency } from '../utils/format';
import { IMAGE_FALLBACK } from '../data/products';

export default function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    setIsDrawerOpen,
    updateQuantity,
    removeFromCart,
    loginPromptOpen,
    setLoginPromptOpen,
    pendingItem,
    toast,
  } = useCart();
  const { settings } = useProducts();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const { subtotal, shipping, total, itemCount } = calculateCartTotals(
    items,
    'delivery',
    settings.deliveryFee,
    settings.freeDeliveryThreshold
  );

  return (
    <>
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] px-5 py-3 rounded-full shadow-2xl text-sm font-bold flex items-center gap-2 border max-w-[92vw]"
            style={{
              backgroundColor: toast.type === 'error' ? '#DC2626' : '#111111',
              color: toast.type === 'error' ? '#FFFFFF' : '#D6FF00',
              borderColor: toast.type === 'error' ? '#B91C1C' : '#333333',
            }}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span className="truncate">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated Cart Drawer */}
      <AnimatePresence>
        {isDrawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="absolute inset-0 bg-[#111111]/55 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              aria-label="Shopping cart drawer"
              className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
            >
              <div className="px-6 py-5 border-b border-neutral-200 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-5 h-5 text-[#111111]" />
                  <h2 className="font-display text-lg font-extrabold text-[#111111]">
                    Your Bag ({itemCount})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  aria-label="Close bag"
                  className="p-2 rounded-full hover:bg-[#F4F4F4] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-4">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <div className="w-16 h-16 rounded-2xl bg-[#F4F4F4] flex items-center justify-center mb-4">
                      <ShoppingBag className="w-7 h-7 text-[#333333]/50" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#111111]">
                      Your bag is empty
                    </h3>
                    <p className="mt-1.5 text-sm text-[#333333]/70 max-w-xs">
                      Explore our curated sneakers, running shoes, and formal classics.
                    </p>
                    <Link
                      to="/products"
                      onClick={() => setIsDrawerOpen(false)}
                      className="mt-6 px-6 py-3 rounded-xl bg-[#D6FF00] text-[#111111] text-xs font-extrabold uppercase tracking-wider hover:bg-[#111111] hover:text-[#D6FF00] transition-colors"
                    >
                      Start Shopping
                    </Link>
                  </div>
                ) : (
                  <ul className="space-y-4">
                    {items.map((item) => (
                      <li
                        key={item.key}
                        className="flex gap-4 pb-4 border-b border-neutral-100 last:border-b-0"
                      >
                        <img
                          src={item.image || IMAGE_FALLBACK}
                          alt={item.name}
                          onError={(e) => {
                            e.currentTarget.src = IMAGE_FALLBACK;
                          }}
                          className="w-20 h-20 rounded-xl object-cover bg-[#F4F4F4] shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <Link
                                to={`/products/${item.productId}`}
                                onClick={() => setIsDrawerOpen(false)}
                                className="font-display text-sm font-bold text-[#111111] hover:underline truncate block"
                              >
                                {item.name}
                              </Link>
                              <p className="text-xs text-[#333333]/70 mt-0.5">
                                {item.color} · Size {item.size}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.key)}
                              aria-label="Remove item"
                              className="text-neutral-400 hover:text-red-600 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-neutral-200 rounded-lg">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.key, item.quantity - 1)}
                                className="w-7 h-7 flex items-center justify-center hover:bg-[#F4F4F4] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-8 text-center text-xs font-bold">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.key, item.quantity + 1)}
                                className="w-7 h-7 flex items-center justify-center hover:bg-[#F4F4F4] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="font-display text-sm font-extrabold text-[#111111]">
                              {formatCurrency(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {items.length > 0 && (
                <div className="p-6 border-t border-neutral-200 bg-[#F4F4F4]/60 space-y-3">
                  <div className="flex justify-between text-sm text-[#333333]">
                    <span>Subtotal</span>
                    <span className="font-semibold text-[#111111]">
                      {formatCurrency(subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm text-[#333333]">
                    <span>Estimated Delivery</span>
                    <span className="font-semibold text-[#111111]">
                      {shipping === 0 ? 'FREE' : formatCurrency(shipping)}
                    </span>
                  </div>
                  {subtotal < settings.freeDeliveryThreshold && (
                    <p className="text-[11px] text-[#333333]/75">
                      Add {formatCurrency(settings.freeDeliveryThreshold - subtotal)} more for free delivery.
                    </p>
                  )}
                  <div className="pt-2 border-t border-neutral-200 flex justify-between font-display text-base font-extrabold text-[#111111]">
                    <span>Total</span>
                    <span>{formatCurrency(total)}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <Link
                      to="/cart"
                      onClick={() => setIsDrawerOpen(false)}
                      className="h-11 rounded-xl border border-[#111111] text-[#111111] text-xs font-bold uppercase tracking-wider flex items-center justify-center hover:bg-white transition-colors"
                    >
                      View Bag
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setIsDrawerOpen(false);
                        navigate(isAuthenticated ? '/checkout' : '/login?redirect=/checkout');
                      }}
                      className="h-11 rounded-xl bg-[#D6FF00] hover:bg-[#111111] hover:text-[#D6FF00] text-[#111111] text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      Checkout
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Unauthenticated Login Prompt Modal */}
      <AnimatePresence>
        {loginPromptOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLoginPromptOpen(false)}
              className="absolute inset-0 bg-[#111111]/65 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              role="dialog"
              aria-modal="true"
              className="relative w-full max-w-md bg-white rounded-3xl p-7 shadow-2xl text-center"
            >
              <button
                type="button"
                onClick={() => setLoginPromptOpen(false)}
                aria-label="Close prompt"
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-[#F4F4F4] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#111111] text-[#D6FF00] flex items-center justify-center mb-4">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-extrabold text-[#111111]">
                Sign in to Add to Cart
              </h3>
              <p className="mt-2 text-sm text-[#333333]/80">
                Please log in or create a free MAVRO customer account. Your selected pair will be added automatically right after you sign in.
              </p>

              {pendingItem?.product && (
                <div className="mt-4 flex items-center gap-3 p-3 rounded-2xl bg-[#F4F4F4] text-left">
                  <img
                    src={pendingItem.product.images?.[0] || IMAGE_FALLBACK}
                    alt={pendingItem.product.name}
                    className="w-12 h-12 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#111111] truncate">
                      {pendingItem.product.name}
                    </p>
                    <p className="text-xs text-[#333333]/70">
                      {pendingItem.color} · Size {pendingItem.size} ·{' '}
                      {formatCurrency(pendingItem.product.price)}
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setLoginPromptOpen(false);
                    navigate('/login', { state: { from: window.location.pathname } });
                  }}
                  className="h-11 rounded-xl bg-[#111111] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#333333] cursor-pointer"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLoginPromptOpen(false);
                    navigate('/register', { state: { from: window.location.pathname } });
                  }}
                  className="h-11 rounded-xl bg-[#D6FF00] text-[#111111] text-xs font-extrabold uppercase tracking-wider hover:brightness-95 cursor-pointer"
                >
                  Register
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
