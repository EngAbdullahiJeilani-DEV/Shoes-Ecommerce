import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-[#111111] text-white overflow-hidden">
      {/* Full-bleed Campaign Background */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-banner.jpg"
          alt="MAVRO flagship matte black and lime green performance sneaker"
          className="w-full h-full object-cover object-center lg:object-[72%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/85 to-[#111111]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent lg:hidden" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[560px] lg:min-h-[650px] flex items-center py-16 lg:py-24">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-xs text-[11px] font-bold uppercase tracking-[0.2em] text-[#D6FF00]"
          >
            <Sparkles className="w-3.5 h-3.5" />
            New Season 2026 Collection
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.03] text-white"
          >
            STEP INTO YOUR{' '}
            <span className="text-[#D6FF00]">NEXT LEVEL.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-5 text-base sm:text-lg text-white/80 leading-relaxed max-w-lg"
          >
            Discover premium footwear designed for comfort, performance and everyday style.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-8 flex flex-col sm:flex-row gap-3.5"
          >
            <Link
              to="/products"
              className="h-13 px-7 rounded-xl bg-[#D6FF00] text-[#111111] font-display text-sm font-black uppercase tracking-wider inline-flex items-center justify-center gap-2 hover:bg-white transition-colors"
            >
              Shop Collection
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/products?sort=newest"
              className="h-13 px-7 rounded-xl bg-white/10 hover:bg-white hover:text-[#111111] text-white border border-white/25 font-display text-sm font-bold uppercase tracking-wider inline-flex items-center justify-center transition-colors backdrop-blur-xs"
            >
              Explore New Arrivals
            </Link>
          </motion.div>

          {/* Compact Trust Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-10 pt-6 border-t border-white/15 grid grid-cols-3 gap-4 max-w-md"
          >
            <div>
              <p className="font-display text-xl sm:text-2xl font-black text-white">18+</p>
              <p className="text-[11px] uppercase tracking-wider text-white/60">Curated Styles</p>
            </div>
            <div>
              <p className="font-display text-xl sm:text-2xl font-black text-[#D6FF00]">4</p>
              <p className="text-[11px] uppercase tracking-wider text-white/60">Local Payments</p>
            </div>
            <div>
              <p className="font-display text-xl sm:text-2xl font-black text-white">24h</p>
              <p className="text-[11px] uppercase tracking-wider text-white/60">Fast Dispatch</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
