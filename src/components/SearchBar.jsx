import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { formatCurrency } from '../utils/format';
import { IMAGE_FALLBACK } from '../data/products';

export default function SearchBar({ onClose, autoFocus = false }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { products } = useProducts();
  const inputRef = useRef(null);

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(trimmed) ||
            p.brand.toLowerCase().includes(trimmed) ||
            p.category.toLowerCase().includes(trimmed)
        )
        .slice(0, 5)
    : [];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/products?search=${encodeURIComponent(query.trim())}`);
    onClose?.();
  };

  return (
    <div className="relative w-full">
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <Search className="w-4 h-4 text-[#333333]/60 absolute left-4 pointer-events-none" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search sneakers, running shoes, brands..."
          className="w-full h-11 pl-11 pr-10 rounded-full bg-[#F4F4F4] text-sm text-[#111111] placeholder:text-[#333333]/50 border border-transparent focus:border-[#111111] focus:bg-white focus:outline-none transition-all"
        />
        {(query || onClose) && (
          <button
            type="button"
            onClick={() => {
              if (query) setQuery('');
              else onClose?.();
            }}
            aria-label="Clear search"
            className="absolute right-3 p-1 text-[#333333]/60 hover:text-[#111111] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </form>

      {trimmed && (
        <div className="mt-2 bg-white border border-neutral-200 rounded-2xl shadow-xl overflow-hidden z-50">
          {matches.length > 0 ? (
            <ul>
              {matches.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => {
                      navigate(`/products/${product.id}`);
                      onClose?.();
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-[#F4F4F4] transition-colors cursor-pointer"
                  >
                    <img
                      src={product.images?.[0] || IMAGE_FALLBACK}
                      alt={product.name}
                      onError={(e) => {
                        e.currentTarget.src = IMAGE_FALLBACK;
                      }}
                      className="w-12 h-12 rounded-xl object-cover bg-[#F4F4F4] shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#111111] truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-[#333333]/70">
                        {product.brand} · {product.category}
                      </p>
                    </div>
                    <span className="text-sm font-bold text-[#111111]">
                      {formatCurrency(product.price)}
                    </span>
                  </button>
                </li>
              ))}
              <li className="border-t border-neutral-100">
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="w-full py-2.5 text-center text-xs font-semibold text-[#111111] hover:bg-[#D6FF00] transition-colors cursor-pointer"
                >
                  View all results for “{query}”
                </button>
              </li>
            </ul>
          ) : (
            <div className="p-5 text-center text-sm text-[#333333]/70">
              No footwear found matching “{query}”.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
