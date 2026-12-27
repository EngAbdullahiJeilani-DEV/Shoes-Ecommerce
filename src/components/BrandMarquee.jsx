import React from 'react';
import { BRANDS } from '../data/brands';

const BRAND_STYLES = {
  nike: 'font-black italic tracking-tighter text-2xl sm:text-3xl',
  adidas: 'font-extrabold tracking-wide lowercase text-2xl sm:text-3xl',
  puma: 'font-black tracking-widest uppercase text-xl sm:text-2xl',
  'new-balance': 'font-extrabold tracking-tight uppercase text-lg sm:text-xl',
  reebok: 'font-bold italic tracking-tight text-2xl sm:text-3xl',
  asics: 'font-black italic tracking-wider lowercase text-2xl sm:text-3xl',
};

export default function BrandMarquee() {
  const items = [...BRANDS, ...BRANDS];

  return (
    <section
      aria-label="Featured footwear brands"
      className="bg-white border-y border-neutral-200/80 py-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#333333]/60">
          Curated Global Footwear Labels
        </p>
        <p className="text-[11px] text-[#333333]/50">
          Independent retailer — trademarks belong to their respective owners.
        </p>
      </div>

      <div className="marquee-wrapper relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="animate-mavro-marquee flex items-center">
          {items.map((brand, idx) => (
            <div
              key={`${brand.id}-${idx}`}
              className="flex items-center gap-12 sm:gap-20 pr-12 sm:pr-20 shrink-0 group cursor-default"
            >
              <span
                className={`font-display text-[#111111]/75 group-hover:text-[#111111] transition-colors select-none whitespace-nowrap ${
                  BRAND_STYLES[brand.id] || 'font-bold text-2xl'
                }`}
              >
                {brand.name}
              </span>
              <span className="w-2 h-2 rounded-full bg-[#D6FF00] shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
