import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { STORAGE_KEYS, readStorage, writeStorage, removeStorage } from '../utils/storage';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { currentUser } = useAuth();
  const [items, setItems] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.CART, []);
    return Array.isArray(saved) ? saved : [];
  });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [loginPromptOpen, setLoginPromptOpen] = useState(false);
  const [pendingItem, setPendingItem] = useState(() =>
    readStorage(STORAGE_KEYS.PENDING_CART, null)
  );
  const [toast, setToast] = useState(null);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.CART, items);
  }, [items]);

  useEffect(() => {
    if (pendingItem) {
      writeStorage(STORAGE_KEYS.PENDING_CART, pendingItem);
    } else {
      removeStorage(STORAGE_KEYS.PENDING_CART);
    }
  }, [pendingItem]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast((prev) => (prev && prev.message === message ? null : prev));
    }, 3200);
  }, []);

  const commitAddToCart = useCallback(
    (payload, openDrawer = true) => {
      const { product, color, size, quantity = 1 } = payload;
      if (!product) return { ok: false, error: 'Invalid product.' };
      if (!size) return { ok: false, error: 'Please select a shoe size first.' };

      const maxStock = Number(product.stock || 0);
      if (maxStock <= 0) {
        return { ok: false, error: 'This product is currently out of stock.' };
      }

      const key = `${product.id}__${color}__${size}`;
      const image =
        product.colorImages?.[color]?.[0] ||
        product.images?.[0] ||
        '/images/shoe-apex-runner.jpg';

      setItems((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          const nextQty = Math.min(maxStock, existing.quantity + Number(quantity));
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: nextQty, stock: maxStock } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            name: product.name,
            brand: product.brand,
            category: product.category,
            image,
            color,
            size,
            price: Number(product.price),
            previousPrice: product.previousPrice || null,
            quantity: Math.min(maxStock, Number(quantity)),
            stock: maxStock,
          },
        ];
      });

      showToast(`Added ${product.name} (Size ${size}) to your bag`);
      if (openDrawer) setIsDrawerOpen(true);
      return { ok: true };
    },
    [showToast]
  );

  // Restore pending cart item seamlessly once a customer authenticates
  useEffect(() => {
    if (currentUser?.role === 'customer' && pendingItem) {
      commitAddToCart(pendingItem, true);
      setPendingItem(null);
      setLoginPromptOpen(false);
    }
  }, [currentUser, pendingItem, commitAddToCart]);

  const addToCart = useCallback(
    (payload, { openDrawer = true } = {}) => {
      if (!payload?.size) {
        showToast('Please select a shoe size first.', 'error');
        return { ok: false, error: 'Please select a shoe size first.' };
      }
      if (!currentUser) {
        setPendingItem(payload);
        setLoginPromptOpen(true);
        return { ok: false, requiresAuth: true };
      }
      if (currentUser.role === 'admin') {
        showToast('Admin accounts cannot place customer orders. Use a customer account.', 'error');
        return { ok: false, error: 'Admin cannot shop.' };
      }
      return commitAddToCart(payload, openDrawer);
    },
    [currentUser, commitAddToCart, showToast]
  );

  const updateQuantity = useCallback((key, nextQty) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.key !== key) return item;
          const clamped = Math.max(1, Math.min(Number(item.stock || 99), Number(nextQty)));
          return { ...item, quantity: clamped };
        })
    );
  }, []);

  const removeFromCart = useCallback((key) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const itemCount = items.reduce((sum, item) => sum + Number(item.quantity), 0);

  const value = {
    items,
    itemCount,
    isDrawerOpen,
    setIsDrawerOpen,
    loginPromptOpen,
    setLoginPromptOpen,
    pendingItem,
    setPendingItem,
    toast,
    showToast,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
