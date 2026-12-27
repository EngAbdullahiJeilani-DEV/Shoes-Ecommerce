import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { IMAGE_FALLBACK } from '../data/products';

const VIEW_LABELS = ['Side View', 'Front View', 'Detail View', 'Angle View'];

export default function ProductGallery({ images = [], productName = 'MAVRO Shoe' }) {
  const safeImages = images.length > 0 ? images : [IMAGE_FALLBACK];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [images]);

  const currentSrc = safeImages[activeIndex] || safeImages[0] || IMAGE_FALLBACK;

  return (
    <div className="space-y-4">
      <div className="relative aspect-square rounded-3xl bg-[#F4F4F4] overflow-hidden border border-neutral-200/80">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentSrc + activeIndex}
            src={currentSrc}
            alt={`${productName} - ${VIEW_LABELS[activeIndex] || 'Product image'}`}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.28 }}
            onError={(e) => {
              e.currentTarget.src = IMAGE_FALLBACK;
            }}
            className="w-full h-full object-cover object-center"
          />
        </AnimatePresence>
        <span className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-white/95 text-[#111111] text-[11px] font-bold uppercase tracking-wider shadow-sm">
          {VIEW_LABELS[activeIndex] || `View ${activeIndex + 1}`}
        </span>
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {safeImages.map((src, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`relative aspect-square rounded-2xl overflow-hidden bg-[#F4F4F4] border-2 transition-all cursor-pointer ${
                active
                  ? 'border-[#111111] ring-2 ring-[#D6FF00]'
                  : 'border-transparent hover:border-neutral-300 opacity-80 hover:opacity-100'
              }`}
            >
              <img
                src={src}
                alt={`${productName} thumbnail ${idx + 1}`}
                onError={(e) => {
                  e.currentTarget.src = IMAGE_FALLBACK;
                }}
                className="w-full h-full object-cover"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
