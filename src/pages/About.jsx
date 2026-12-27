import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Truck, RotateCcw, ShieldCheck, ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-[#111111] text-white py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D6FF00]">
            About MAVRO
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-black tracking-tight max-w-3xl leading-[1.06]">
            Engineered for Comfort. Curated for Bold Everyday Movement.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/75 max-w-2xl leading-relaxed">
            Founded in Mogadishu, Somalia, MAVRO is a modern online footwear destination built to deliver international design quality, clear sizing, and seamless local mobile-money checkout.
          </p>
        </div>
      </section>

      {/* Story + Visual */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-2 gap-12 items-center">
        <div className="rounded-3xl overflow-hidden bg-[#F4F4F4] aspect-[4/3]">
          <img
            src="/images/promo-banner.jpg"
            alt="MAVRO performance footwear in motion"
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h2 className="font-display text-3xl font-black text-[#111111]">
            Our Mission
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#333333]/85 leading-relaxed">
            Buying footwear online should feel effortless, transparent, and exciting. MAVRO brings together sneakers, performance running shoes, court trainers, casual essentials, and polished formal classics in one thoughtfully designed storefront.
          </p>
          <p className="mt-4 text-sm sm:text-base text-[#333333]/85 leading-relaxed">
            This version is a frontend academic demonstration built with React, Vite, Tailwind CSS, Framer Motion, Recharts, and Local Storage. It is architected with clean context providers and modular utilities so a secure production backend and verified payment gateway can be connected seamlessly in the future.
          </p>
          <Link
            to="/products"
            className="mt-7 inline-flex h-12 px-7 rounded-xl bg-[#D6FF00] text-[#111111] text-xs font-black uppercase tracking-wider items-center gap-2 hover:bg-[#111111] hover:text-[#D6FF00] transition-colors"
          >
            Explore Collection
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Policies */}
      <section className="bg-[#F4F4F4] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          <div id="shipping" className="bg-white rounded-2xl p-7 border border-neutral-200 scroll-mt-24">
            <Truck className="w-6 h-6 text-[#111111]" />
            <h3 className="mt-4 font-display text-xl font-extrabold text-[#111111]">
              Shipping Information
            </h3>
            <p className="mt-2 text-sm text-[#333333]/80 leading-relaxed">
              Orders within Mogadishu are dispatched within 24 hours after payment verification. Free delivery applies to orders over $150; otherwise a flat $8 delivery fee applies. Regional delivery is available to Hargeisa, Garowe, Bosaso, and major cities, or pick up directly at our store.
            </p>
          </div>

          <div id="returns" className="bg-white rounded-2xl p-7 border border-neutral-200 scroll-mt-24">
            <RotateCcw className="w-6 h-6 text-[#111111]" />
            <h3 className="mt-4 font-display text-xl font-extrabold text-[#111111]">
              Returns and Refunds
            </h3>
            <p className="mt-2 text-sm text-[#333333]/80 leading-relaxed">
              Unworn shoes in original packaging may be exchanged for another size within 7 days of delivery. Contact our WhatsApp support line (+252619160317) with your order number to arrange a swap.
            </p>
          </div>

          <div id="privacy" className="bg-white rounded-2xl p-7 border border-neutral-200 scroll-mt-24">
            <ShieldCheck className="w-6 h-6 text-[#111111]" />
            <h3 className="mt-4 font-display text-xl font-extrabold text-[#111111]">
              Privacy Policy (Demo Notice)
            </h3>
            <p className="mt-2 text-sm text-[#333333]/80 leading-relaxed">
              In this frontend-only demonstration, all account, cart, order, and newsletter records remain strictly inside your browser’s Local Storage. No personal data or mobile-money PINs are transmitted to external servers.
            </p>
          </div>

          <div id="terms" className="bg-white rounded-2xl p-7 border border-neutral-200 scroll-mt-24">
            <Award className="w-6 h-6 text-[#111111]" />
            <h3 className="mt-4 font-display text-xl font-extrabold text-[#111111]">
              Terms and Conditions
            </h3>
            <p className="mt-2 text-sm text-[#333333]/80 leading-relaxed">
              All brand names displayed in the brand showcase remain the trademarks of their respective owners. MAVRO is showcased as an independent footwear retailer academic project. Demo orders require admin verification and represent no real financial transaction.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
