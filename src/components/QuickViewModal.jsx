import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ShoppingBag, ArrowRight, Star, Check } from 'lucide-react';
import { formatCurrency, getDiscountPercent } from '../utils/format';
import { getSwatchHex, IMAGE_FALLBACK } from '../data/products';
import { useCart } from '../context/CartContext';

export default function QuickViewModal({ product, onClose }) {
  const { addToCart } = useCart();
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors?.[0] || 'Black');
      setSelectedSize(null);
      setError('');
    }
  }, [product]);

  if (!product) return null;

  const activeImage =
    product.colorImages?.[selectedColor]?.[0] ||
    product.images?.[0] ||
    IMAGE_FALLBACK;
  const discount = getDiscountPercent(product.price, product.previousPrice);
  const unavailable = product.unavailableSizes || [];
  const outOfStock = Number(product.stock) <= 0;

  const handleAdd = () => {
    if (!selectedSize) {
      setError('Please select your shoe size before adding to cart.');
      return;
    }
    setError('');
    const result = addToCart({
      product,
      color: selectedColor,
      size: selectedSize,
      quantity: 1,
    });
    if (result.ok || result.requiresAuth) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#111111]/60 backdrop-blur-xs"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${product.name}`}
          className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl grid md:grid-cols-2 max-h-[90vh] overflow-y-auto"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick view"
            className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-[#111111] hover:text-white text-[#111111] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Left Image */}
          <div className="bg-[#F4F4F4] relative aspect-square md:aspect-auto flex items-center justify-center">
            <img
              src={activeImage}
              alt={product.name}
              onError={(e) => {
                e.currentTarget.src = IMAGE_FALLBACK;
              }}
              className="w-full h-full object-cover"
            />
            {discount > 0 && (
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#111111] text-[#D6FF00] text-xs font-bold">
                -{discount}% OFF
              </span>
            )}
          </div>

          {/* Right Controls */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#333333]/65">
                <span>{product.brand} · {product.category}</span>
                {product.rating && (
                  <span className="inline-flex items-center gap-1 text-[#111111]">
                    <Star className="w-3.5 h-3.5 fill-[#111111]" />
                    {Number(product.rating).toFixed(1)}
                  </span>
                )}
              </div>

              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#111111]">
                {product.name}
              </h2>

              <div className="mt-2 flex items-baseline gap-2.5">
                <span className="font-display text-2xl font-black text-[#111111]">
                  {formatCurrency(product.price)}
                </span>
                {product.previousPrice && product.previousPrice > product.price && (
                  <span className="text-sm text-[#333333]/50 line-through">
                    {formatCurrency(product.previousPrice)}
                  </span>
                )}
              </div>

              <p className="mt-3 text-sm text-[#333333]/80 leading-relaxed">
                {product.shortDescription}
              </p>

              {/* Color Selector */}
              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                  Color: <span className="font-medium text-[#333333]">{selectedColor}</span>
                </p>
                <div className="mt-2 flex flex-wrap gap-2.5">
                  {(product.colors || []).map((color) => {
                    const active = color === selectedColor;
                    return (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        title={color}
                        className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer ${
                          active ? 'border-[#111111] scale-110' : 'border-neutral-300'
                        }`}
                        style={{ backgroundColor: getSwatchHex(color) }}
                      >
                        {active && (
                          <Check
                            className={`w-3.5 h-3.5 ${
                              color === 'White' || color === 'Cream' || color === 'Lime Green'
                                ? 'text-[#111111]'
                                : 'text-white'
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selector */}
              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                    Select Size (EU)
                  </p>
                  <span className="text-xs text-[#333333]/65">
                    {outOfStock ? 'Out of stock' : `${product.stock} in stock`}
                  </span>
                </div>
                <div className="mt-2 grid grid-cols-4 gap-2">
                  {(product.sizes || [39, 40, 41, 42, 43, 44, 45]).map((size) => {
                    const isDisabled = unavailable.includes(size) || outOfStock;
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        disabled={isDisabled}
                        onClick={() => {
                          setSelectedSize(size);
                          setError('');
                        }}
                        className={`h-10 rounded-xl text-sm font-bold border transition-all ${
                          isDisabled
                            ? 'bg-neutral-100 text-neutral-400 border-neutral-200 line-through cursor-not-allowed'
                            : active
                            ? 'bg-[#111111] text-[#D6FF00] border-[#111111] cursor-pointer'
                            : 'bg-white text-[#111111] border-neutral-300 hover:border-[#111111] cursor-pointer'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
                {error && (
                  <p className="mt-2 text-xs font-semibold text-red-600">{error}</p>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                disabled={outOfStock}
                onClick={handleAdd}
                className="w-full h-12 rounded-xl bg-[#D6FF00] hover:bg-[#111111] hover:text-[#D6FF00] disabled:bg-neutral-200 disabled:text-neutral-500 text-[#111111] text-sm font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ShoppingBag className="w-4 h-4" />
                {outOfStock ? 'Out of Stock' : 'Add to Cart'}
              </button>

              <Link
                to={`/products/${product.id}`}
                onClick={onClose}
                className="w-full h-11 rounded-xl border border-neutral-300 hover:border-[#111111] text-[#111111] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
              >
                View Full Details
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
