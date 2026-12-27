import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { INITIAL_PRODUCTS } from '../data/products';
import { INITIAL_CATEGORIES } from '../data/categories';
import { INITIAL_SETTINGS } from '../data/seedOrders';
import { STORAGE_KEYS, readStorage, writeStorage } from '../utils/storage';
import { generateId } from '../utils/format';

const ProductContext = createContext(null);

export function ProductProvider({ children }) {
  const [products, setProducts] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.PRODUCTS, null);
    return Array.isArray(saved) && saved.length > 0 ? saved : INITIAL_PRODUCTS;
  });

  const [categories, setCategories] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.CATEGORIES, null);
    return Array.isArray(saved) && saved.length > 0 ? saved : INITIAL_CATEGORIES;
  });

  const [settings, setSettings] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.SETTINGS, null);
    return saved ? { ...INITIAL_SETTINGS, ...saved } : INITIAL_SETTINGS;
  });

  const [wishlist, setWishlist] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.WISHLIST, []);
    return Array.isArray(saved) ? saved : [];
  });

  useEffect(() => {
    writeStorage(STORAGE_KEYS.PRODUCTS, products);
  }, [products]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.CATEGORIES, categories);
  }, [categories]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.SETTINGS, settings);
  }, [settings]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.WISHLIST, wishlist);
  }, [wishlist]);

  const addProduct = useCallback((productData) => {
    const newProduct = {
      ...productData,
      id: generateId('mav'),
      rating: Number(productData.rating) || 4.7,
      reviewCount: Number(productData.reviewCount) || 12,
      createdAt: new Date().toISOString(),
    };
    setProducts((prev) => [newProduct, ...prev]);
    return newProduct;
  }, []);

  const updateProduct = useCallback((id, updates) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  }, []);

  const deleteProduct = useCallback((id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setWishlist((prev) => prev.filter((wId) => wId !== id));
  }, []);

  const reduceStock = useCallback((orderItems) => {
    setProducts((prev) =>
      prev.map((product) => {
        const ordered = orderItems
          .filter((i) => i.productId === product.id)
          .reduce((sum, i) => sum + Number(i.quantity), 0);
        if (!ordered) return product;
        return {
          ...product,
          stock: Math.max(0, Number(product.stock) - ordered),
        };
      })
    );
  }, []);

  const addCategory = useCallback((catData) => {
    const slug = catData.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-');
    const newCat = {
      id: generateId('cat'),
      slug,
      name: catData.name.trim(),
      description: catData.description?.trim() || 'Explore curated footwear in this category.',
      image: catData.image?.trim() || '/images/cat-sneakers.jpg',
    };
    setCategories((prev) => [...prev, newCat]);
    return newCat;
  }, []);

  const updateCategory = useCallback((id, updates) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
  }, []);

  const deleteCategory = useCallback((id) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const toggleWishlist = useCallback((productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const isWishlisted = useCallback(
    (productId) => wishlist.includes(productId),
    [wishlist]
  );

  const updateSettings = useCallback((updates) => {
    setSettings((prev) => ({ ...prev, ...updates }));
  }, []);

  const value = {
    products,
    categories,
    settings,
    wishlist,
    addProduct,
    updateProduct,
    deleteProduct,
    reduceStock,
    addCategory,
    updateCategory,
    deleteCategory,
    toggleWishlist,
    isWishlisted,
    updateSettings,
  };

  return (
    <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error('useProducts must be used inside ProductProvider');
  return ctx;
}
