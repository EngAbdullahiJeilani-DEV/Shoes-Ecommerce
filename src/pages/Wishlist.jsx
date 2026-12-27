import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import { useProducts } from '../context/ProductContext';

export default function Wishlist() {
  const { products, wishlist } = useProducts();
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="bg-[#F4F4F4] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#333333]/65">
              Saved Pairs
            </p>
            <h1 className="mt-1 font-display text-3xl font-black text-[#111111]">
              Wishlist ({savedProducts.length})
            </h1>
          </div>
          <Link to="/products" className="text-sm font-bold text-[#111111] hover:underline">
            Browse More →
          </Link>
        </div>

        {savedProducts.length === 0 ? (
          <div className="bg-white rounded-3xl p-16 text-center border border-neutral-200">
            <Heart className="w-12 h-12 mx-auto text-[#333333]/35 mb-4" />
            <h2 className="font-display text-xl font-black text-[#111111]">
              Your Wishlist is Empty
            </h2>
            <p className="mt-2 text-sm text-[#333333]/75">
              Tap the heart icon on any shoe to save it for later.
            </p>
            <Link
              to="/products"
              className="mt-6 inline-flex h-11 px-7 rounded-xl bg-[#D6FF00] text-[#111111] text-xs font-black uppercase tracking-wider items-center"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {savedProducts.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                index={idx}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        )}
      </div>

      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </div>
  );
}
