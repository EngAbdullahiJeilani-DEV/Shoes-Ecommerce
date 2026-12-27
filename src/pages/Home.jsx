import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ShieldCheck,
  Award,
  Footprints,
  Headphones,
  Star,
  Mail,
  CheckCircle2,
  Flame,
} from 'lucide-react';
import Hero from '../components/Hero';
import BrandMarquee from '../components/BrandMarquee';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import { useProducts } from '../context/ProductContext';
import { useOrders } from '../context/OrderContext';
import { getBestSellerIds } from '../utils/calculations';
import { TESTIMONIALS } from '../data/testimonials';
import { STORAGE_KEYS, readStorage, writeStorage } from '../utils/storage';
import { isValidEmail } from '../utils/format';

const WHY_CHOOSE = [
  {
    icon: Award,
    title: 'Premium Quality',
    description:
      'Every pair is inspected for stitching precision, authentic silhouettes, and long-lasting materials.',
  },
  {
    icon: Footprints,
    title: 'Comfortable Footwear',
    description:
      'Engineered midsoles, breathable uppers, and true-to-size fits designed for all-day wear.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Shopping',
    description:
      'Transparent checkout with Somali mobile money reference verification and zero PIN collection.',
  },
  {
    icon: Headphones,
    title: 'Customer Support',
    description:
      'Fast sizing guidance and order updates directly through WhatsApp and email in Mogadishu.',
  },
];

export default function Home() {
  const { products, categories } = useProducts();
  const { orders } = useOrders();
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [email, setEmail] = useState('');
  const [subError, setSubError] = useState('');
  const [subSuccess, setSubSuccess] = useState(false);

  const featuredProducts = products.filter((p) => p.featured).slice(0, 8);
  const newArrivals = [...products]
    .filter((p) => p.newArrival)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

  const bestSellerMeta = getBestSellerIds(orders, 4);
  const bestSellers = bestSellerMeta
    .map(({ id, sold }) => {
      const found = products.find((p) => p.id === id);
      return found ? { ...found, soldCount: sold } : null;
    })
    .filter(Boolean);
  const bestSellerFallback =
    bestSellers.length >= 4 ? bestSellers : products.slice(0, 4);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setSubError('Please enter a valid email address.');
      return;
    }
    setSubError('');
    const existing = readStorage(STORAGE_KEYS.NEWSLETTER, []);
    const next = existing.some((s) => s.email === email.trim().toLowerCase())
      ? existing
      : [
          ...existing,
          { email: email.trim().toLowerCase(), subscribedAt: new Date().toISOString() },
        ];
    writeStorage(STORAGE_KEYS.NEWSLETTER, next);
    setSubSuccess(true);
    setEmail('');
  };

  return (
    <div>
      {/* Section 3: Hero */}
      <Hero />

      {/* Section 4: Brand Showcase Marquee */}
      <BrandMarquee />

      {/* Section 5: Shop by Categories */}
      <section id="categories" className="py-16 sm:py-22 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#333333]/60">
                Shop by Category
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-black text-[#111111] tracking-tight">
                Find Your Silhouette
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#111111] hover:underline decoration-[#D6FF00] decoration-2 underline-offset-4"
            >
              Browse All Footwear
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {categories.slice(0, 5).map((cat, idx) => (
              <CategoryCard key={cat.id} category={cat} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Featured Products */}
      <section className="py-16 sm:py-22 bg-[#F4F4F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#333333]/65">
                Handpicked Essentials
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-black text-[#111111] tracking-tight">
                Featured Products
              </h2>
              <p className="mt-2 text-sm text-[#333333]/80 max-w-lg">
                Signature drops and bestselling pairs engineered for crisp aesthetics and all-day comfort.
              </p>
            </div>
            <Link
              to="/products"
              className="h-11 px-6 rounded-xl bg-[#111111] text-[#D6FF00] text-xs font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-2 hover:bg-[#D6FF00] hover:text-[#111111] transition-colors shrink-0"
            >
              View All Products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                index={idx}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: New Arrivals */}
      <section className="py-16 sm:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D6FF00] text-[#111111] text-[10px] font-black uppercase tracking-widest">
                Just Landed
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-black text-[#111111] tracking-tight">
                New Arrivals
              </h2>
            </div>
            <Link
              to="/products?sort=newest"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#111111] hover:underline decoration-[#D6FF00] decoration-2 underline-offset-4"
            >
              See All New Drops
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {newArrivals.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                index={idx}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: Promotional Campaign Banner */}
      <section className="relative bg-[#111111] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/promo-banner.jpg"
            alt="Athlete running in sleek modern shoes"
            className="w-full h-full object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/80 to-[#111111]/25" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="max-w-lg"
          >
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D6FF00]">
              Performance Edit
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-black tracking-tight leading-[1.06]">
              FIND YOUR PERFECT STEP.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/80 leading-relaxed">
              Quality footwear. Exceptional comfort. Everyday confidence.
            </p>
            <Link
              to="/products?category=Running%20Shoes"
              className="mt-8 h-13 px-8 rounded-xl bg-[#D6FF00] text-[#111111] font-display text-sm font-black uppercase tracking-wider inline-flex items-center gap-2 hover:bg-white transition-colors"
            >
              Shop Now
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Section 8: Best Sellers */}
      <section className="py-16 sm:py-22 bg-[#F4F4F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#111111]">
                <Flame className="w-4 h-4 fill-[#D6FF00] text-[#111111]" />
                Customer Favorites
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-black text-[#111111] tracking-tight">
                Best Sellers
              </h2>
              <p className="mt-1.5 text-sm text-[#333333]/75">
                Ranked dynamically from MAVRO demo order volume.
              </p>
            </div>
            <Link
              to="/products?sort=popular"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#111111] hover:underline decoration-[#D6FF00] decoration-2 underline-offset-4"
            >
              View All Best Sellers
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {bestSellerFallback.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                index={idx}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 10: Why Choose MAVRO */}
      <section className="py-16 sm:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#333333]/60">
              The MAVRO Standard
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-black text-[#111111] tracking-tight">
              Why Choose MAVRO?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_CHOOSE.map(({ icon: Icon, title, description }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="p-6 rounded-2xl bg-[#F4F4F4] border border-neutral-200/70 hover:border-[#111111] transition-colors group"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#111111] text-[#D6FF00] flex items-center justify-center group-hover:bg-[#D6FF00] group-hover:text-[#111111] transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-extrabold text-[#111111]">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-[#333333]/80 leading-relaxed">
                  {description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 11: Customer Testimonials */}
      <section className="py-16 sm:py-22 bg-[#F4F4F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#333333]/60">
                Verified Demo Feedback
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-black text-[#111111] tracking-tight">
                What Customers Say
              </h2>
            </div>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-neutral-200 text-[11px] font-semibold text-[#333333]/70 w-fit">
              Sample Demonstration Reviews
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {TESTIMONIALS.map((review, idx) => (
              <motion.article
                key={review.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="bg-white rounded-2xl p-6 border border-neutral-200/80 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-0.5 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating
                            ? 'fill-[#111111] text-[#111111]'
                            : 'text-neutral-300'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-[#333333] leading-relaxed">
                    “{review.quote}”
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#111111] text-[#D6FF00] font-display text-xs font-black flex items-center justify-center shrink-0">
                    {review.avatar}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#111111] truncate">
                      {review.name}
                    </p>
                    <p className="text-[11px] text-[#333333]/65 truncate">
                      {review.location} · {review.role}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 12: Newsletter */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#111111] text-white p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-md">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#D6FF00]">
                <Mail className="w-4 h-4" />
                Newsletter
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-black tracking-tight">
                STAY IN STEP WITH MAVRO.
              </h2>
              <p className="mt-2.5 text-sm text-white/75 leading-relaxed">
                Get early access to fresh drops, seasonal offers, and exclusive styling notes straight to your inbox.
              </p>
            </div>

            <div className="w-full lg:max-w-md">
              {subSuccess ? (
                <div className="p-5 rounded-2xl bg-[#D6FF00] text-[#111111] flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <div>
                    <p className="font-display text-sm font-black">
                      You’re on the list!
                    </p>
                    <p className="text-xs font-medium">
                      Your demo subscription has been saved locally in this browser.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-2.5">
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setSubError('');
                      }}
                      placeholder="Enter your email address"
                      aria-label="Email address"
                      className="flex-1 h-12 px-4 rounded-xl bg-white text-[#111111] placeholder:text-[#333333]/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#D6FF00]"
                    />
                    <button
                      type="submit"
                      className="h-12 px-6 rounded-xl bg-[#D6FF00] text-[#111111] font-display text-xs font-black uppercase tracking-wider hover:bg-white transition-colors shrink-0 cursor-pointer"
                    >
                      Subscribe
                    </button>
                  </div>
                  {subError && (
                    <p className="text-xs font-semibold text-red-400">{subError}</p>
                  )}
                  <p className="text-[11px] text-white/45">
                    Demo mode: email subscriptions are saved locally in Local Storage.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </div>
  );
}
