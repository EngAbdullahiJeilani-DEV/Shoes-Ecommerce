import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Sparkles } from 'lucide-react';
import { useProducts } from '../context/ProductContext';

export default function AnnouncementBar() {
  const { settings } = useProducts();
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-[#111111] text-white text-xs tracking-wide relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-center relative">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 font-medium hover:text-[#D6FF00] transition-colors truncate pr-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#D6FF00] shrink-0" />
          <span className="truncate">
            {settings?.announcement ||
              'STEP INTO STYLE — DISCOVER THE LATEST SHOE COLLECTION.'}
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Close announcement"
          className="absolute right-4 text-white/60 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
