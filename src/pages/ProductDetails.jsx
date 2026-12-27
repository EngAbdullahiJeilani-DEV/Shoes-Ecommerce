import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Star,
  Heart,
  ShoppingBag,
  Zap,
  Truck,
  RotateCcw,
  ShieldCheck,
  Check,
  ChevronRight,
} from 'lucide-react';
import ProductGallery from '../components/ProductGallery';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { formatCurrency, getDiscountPercent } from '../utils/format';
import { getSwatchHex } from '../data/products';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, isWishlisted, toggleWishlist } = useProducts();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === id);

  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState(null);
  const [sizeError, setSizeError] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors?.[0] || 'Black');
      setSelectedSize(null);
      setSizeError('');
    }
  }, [product]);

  const activeImages = useMemo(() => {
    if (!product) return [];
    const variantImages = product.colorImages?.[selectedColor];
    if (Array.isArray(variantImages) && variantImages.length > 0) {
      return variantImages;
    }
    return product.images || [];
  }, [product, selectedColor]);

  const related = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.id !== product.id && p.category === product.category)
      .slice(0, 4);
  }, [products, product]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-black text-[#111111]">
          Product not found
        </h1>
        <p className="mt-2 text-sm text-[#333333]/75">
          This pair may have been moved or removed from the catalog.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex h-12 px-7 rounded-xl bg-[#D6FF00] text-[#111111] text-xs font-black uppercase tracking-wider items-center"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const discount = getDiscountPercent(product.price, product.previousPrice);
  const unavailable = product.unavailableSizes || [];
  const outOfStock = Number(product.stock) <= 0;
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (buyNow = false) => {
    if (!selectedSize) {
      setSizeError('Please select a shoe size before continuing.');
      return;
    }
    setSizeError('');
    const result = addToCart(
      { product, color: selectedColor, size: selectedSize, quantity: 1 },
      { openDrawer: !buyNow }
    );
    if (result.ok && buyNow) {
      navigate('/checkout');
    }
  };

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <nav className="flex items-center gap-1.5 text-xs font-medium text-[#333333]/65 overflow-x-auto no-scrollbar">
          <Link to="/" className="hover:text-[#111111] shrink-0">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <Link to="/products" className="hover:text-[#111111] shrink-0">
            Shop
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <Link
            to={`/products?category=${encodeURIComponent(product.category)}`}
            className="hover:text-[#111111] shrink-0"
          >
            {product.category}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <span className="text-[#111111] font-semibold truncate">{product.name}</span>
        </nav>
      </div>

      {/* Main Product Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left: Gallery */}
          <div className="lg:col-span-7">
            <ProductGallery images={activeImages} productName={product.name} />
          </div>

          {/* Right: Info & Purchase Controls */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F4F4F4] text-[#111111] text-[11px] font-bold uppercase tracking-wider">
                {product.brand} · {product.quality}
              </span>
              {product.rating && (
                <div className="flex items-center gap-1.5 text-sm font-bold text-[#111111]">
                  <Star className="w-4 h-4 fill-[#111111]" />
                  {Number(product.rating).toFixed(1)}
                  <span className="text-xs font-medium text-[#333333]/60">
                    ({product.reviewCount || 42} reviews)
                  </span>
                </div>
              )}
            </div>

            <h1 className="mt-4 font-display text-3xl sm:text-4xl font-black text-[#111111] tracking-tight">
              {product.name}
            </h1>
            <p className="mt-1 text-sm text-[#333333]/70">{product.category}</p>

            {/* Price */}
            <div className="mt-5 flex items-center gap-3">
              <span className="font-display text-3xl font-black text-[#111111]">
                {formatCurrency(product.price)}
              </span>
              {product.previousPrice && product.previousPrice > product.price && (
                <>
                  <span className="text-lg text-[#333333]/45 line-through">
                    {formatCurrency(product.previousPrice)}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#111111] text-[#D6FF00] text-[11px] font-bold">
                    Save {discount}%
                  </span>
                </>
              )}
            </div>

            <p className="mt-5 text-sm sm:text-base text-[#333333]/85 leading-relaxed">
              {product.description}
            </p>

            {/* Color Selection */}
            <div className="mt-7">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#111111]">
                Selected Color:{' '}
                <span className="text-[#333333] font-semibold normal-case tracking-normal">
                  {selectedColor}
                </span>
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {(product.colors || []).map((color) => {
                  const active = color === selectedColor;
                  return (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      className={`inline-flex items-center gap-2 pl-2 pr-3.5 py-1.5 rounded-full border-2 text-xs font-bold transition-all cursor-pointer ${
                        active
                          ? 'border-[#111111] bg-[#F4F4F4] text-[#111111]'
                          : 'border-neutral-200 hover:border-neutral-400 text-[#333333]'
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full border border-neutral-300 flex items-center justify-center"
                        style={{ backgroundColor: getSwatchHex(color) }}
                      >
                        {active && (
                          <Check
                            className={`w-3 h-3 ${
                              color === 'White' || color === 'Cream' || color === 'Lime Green'
                                ? 'text-[#111111]'
                                : 'text-white'
                            }`}
                          />
                        )}
                      </span>
                      {color}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mt-7">
              <div className="flex items-center justify-between">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#111111]">
                  Select Size (EU)
                </p>
                <span
                  className={`text-xs font-bold ${
                    outOfStock
                      ? 'text-red-600'
                      : product.stock <= 7
                      ? 'text-amber-600'
                      : 'text-emerald-700'
                  }`}
                >
                  {outOfStock
                    ? 'Out of stock'
                    : product.stock <= 7
                    ? `Only ${product.stock} left`
                    : `${product.stock} in stock`}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-4 sm:grid-cols-7 gap-2">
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
                        setSizeError('');
                      }}
                      className={`h-11 rounded-xl text-sm font-bold border transition-all ${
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
              {sizeError && (
                <p className="mt-2 text-xs font-bold text-red-600">{sizeError}</p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-8 space-y-3">
              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={outOfStock}
                  onClick={() => handleAddToCart(false)}
                  className="h-13 rounded-xl bg-[#D6FF00] hover:bg-[#111111] hover:text-[#D6FF00] disabled:bg-neutral-200 disabled:text-neutral-500 text-[#111111] font-display text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Cart
                </button>
                <button
                  type="button"
                  disabled={outOfStock}
                  onClick={() => handleAddToCart(true)}
                  className="h-13 rounded-xl bg-[#111111] hover:bg-[#333333] disabled:bg-neutral-300 text-white font-display text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <Zap className="w-4 h-4 text-[#D6FF00]" />
                  Buy Now
                </button>
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`w-full h-11 rounded-xl border text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  wishlisted
                    ? 'bg-[#111111] text-[#D6FF00] border-[#111111]'
                    : 'border-neutral-300 text-[#111111] hover:border-[#111111]'
                }`}
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
                {wishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
              </button>
            </div>

            {/* Shipping & Returns Info */}
            <div className="mt-8 grid sm:grid-cols-3 gap-3 pt-6 border-t border-neutral-200">
              <div className="p-3.5 rounded-2xl bg-[#F4F4F4]">
                <Truck className="w-4 h-4 text-[#111111]" />
                <p className="mt-2 text-xs font-bold text-[#111111]">Fast Delivery</p>
                <p className="text-[11px] text-[#333333]/70 mt-0.5">
                  Free over $150 in Somalia
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#F4F4F4]">
                <RotateCcw className="w-4 h-4 text-[#111111]" />
                <p className="mt-2 text-xs font-bold text-[#111111]">Easy Exchange</p>
                <p className="text-[11px] text-[#333333]/70 mt-0.5">
                  7-day unworn size swap
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#F4F4F4]">
                <ShieldCheck className="w-4 h-4 text-[#111111]" />
                <p className="mt-2 text-xs font-bold text-[#111111]">Safe Checkout</p>
                <p className="text-[11px] text-[#333333]/70 mt-0.5">
                  EVC, eDahab, ZAAD, Jeeb
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="py-16 bg-[#F4F4F4] border-t border-neutral-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl sm:text-3xl font-black text-[#111111] mb-8">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((item, idx) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  index={idx}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </div>
  );
}
