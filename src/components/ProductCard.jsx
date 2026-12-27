import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, Heart, ShoppingBag, Star } from 'lucide-react';
import { formatCurrency, getDiscountPercent } from '../utils/format';
import { getSwatchHex, IMAGE_FALLBACK } from '../data/products';
import { useProducts } from '../context/ProductContext';

export default function ProductCard({ product, onQuickView, index = 0 }) {
  const { isWishlisted, toggleWishlist } = useProducts();
  const discount = getDiscountPercent(product.price, product.previousPrice);
  const wishlisted = isWishlisted(product.id);
  const outOfStock = Number(product.stock) <= 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.24) }}
      className="group bg-white rounded-2xl border border-neutral-200/80 overflow-hidden flex flex-col h-full hover:shadow-lg hover:border-[#111111]/20 transition-all duration-300"
    >
      {/* Image Container — Shoe First */}
      <div className="relative aspect-[4/4] bg-[#F4F4F4] overflow-hidden">
        <Link to={`/products/${product.id}`} className="block w-full h-full">
          <img
            src={product.images?.[0] || IMAGE_FALLBACK}
            alt={product.name}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = IMAGE_FALLBACK;
            }}
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-108"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {discount > 0 && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#111111] text-[#D6FF00] text-[10px] font-bold tracking-wider">
              -{discount}%
            </span>
          )}
          {product.newArrival && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#D6FF00] text-[#111111] text-[10px] font-bold uppercase tracking-wider">
              New
            </span>
          )}
          {outOfStock && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white text-[#111111] text-[10px] font-bold uppercase tracking-wider border border-neutral-300">
              Sold Out
            </span>
          )}
        </div>

        {/* Wishlist Icon */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
            wishlisted
              ? 'bg-[#111111] text-[#D6FF00]'
              : 'bg-white/95 text-[#111111] hover:bg-[#111111] hover:text-white shadow-sm'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Hover Reveal Quick View */}
        {onQuickView && (
          <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 flex gap-2">
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="flex-1 h-10 rounded-xl bg-white/95 hover:bg-[#111111] hover:text-white text-[#111111] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              Quick View
            </button>
          </div>
        )}
      </div>

      {/* Product Metadata */}
      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#333333]/65">
            <span>{product.brand}</span>
            <span className="truncate">{product.category}</span>
          </div>

          <Link to={`/products/${product.id}`} className="block mt-1">
            <h3 className="font-display text-base font-bold text-[#111111] line-clamp-1 group-hover:underline decoration-[#D6FF00] decoration-2 underline-offset-4">
              {product.name}
            </h3>
          </Link>

          {/* Rating + Color Dots */}
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {(product.colors || []).slice(0, 4).map((color) => (
                <span
                  key={color}
                  title={color}
                  style={{ backgroundColor: getSwatchHex(color) }}
                  className="w-3.5 h-3.5 rounded-full border border-neutral-300 shrink-0"
                />
              ))}
              {product.colors?.length > 4 && (
                <span className="text-[10px] font-medium text-[#333333]/60">
                  +{product.colors.length - 4}
                </span>
              )}
            </div>

            {product.rating && (
              <div className="flex items-center gap-1 text-xs font-semibold text-[#111111]">
                <Star className="w-3.5 h-3.5 fill-[#111111] text-[#111111]" />
                <span>{Number(product.rating).toFixed(1)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Price + Actions */}
        <div className="mt-4 pt-3 border-t border-neutral-100">
          <div className="flex items-baseline gap-2 mb-3">
            <span className="font-display text-lg font-extrabold text-[#111111]">
              {formatCurrency(product.price)}
            </span>
            {product.previousPrice && product.previousPrice > product.price && (
              <span className="text-xs text-[#333333]/50 line-through">
                {formatCurrency(product.previousPrice)}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              to={`/products/${product.id}`}
              className="h-9 rounded-xl border border-neutral-300 hover:border-[#111111] text-[#111111] text-[11px] font-bold uppercase tracking-wider flex items-center justify-center transition-colors"
            >
              Details
            </Link>
            <button
              type="button"
              disabled={outOfStock}
              onClick={() => onQuickView?.(product)}
              className="h-9 rounded-xl bg-[#D6FF00] hover:bg-[#111111] hover:text-[#D6FF00] disabled:bg-neutral-200 disabled:text-neutral-500 text-[#111111] text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              {outOfStock ? 'Sold Out' : 'Add'}
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
