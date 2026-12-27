import React, { useState } from 'react';
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Send,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { isValidEmail } from '../utils/format';
import { STORAGE_KEYS, readStorage, writeStorage } from '../utils/storage';

const FAQS = [
  {
    q: 'How do Somali mobile-money payments work on MAVRO?',
    a: 'Select EVC Plus, eDahab, ZAAD, or Jeeb at checkout. Follow the displayed transfer instructions and submit your SMS transaction reference. We never ask for your PIN. Orders stay Pending Verification until confirmed by an admin.',
  },
  {
    q: 'Do I need an account to browse shoes?',
    a: 'No! You can browse, search, filter, and inspect every product freely. You only need a customer account when adding items to your cart and checking out.',
  },
  {
    q: 'Which shoe sizes do you stock?',
    a: 'Most MAVRO footwear styles are offered in EU sizes 39 through 45. Unavailable sizes are clearly shown as disabled on each product page.',
  },
];

export default function Contact() {
  const { settings } = useProducts();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in your name, email address, and message.');
      return;
    }
    if (!isValidEmail(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    const existing = readStorage(STORAGE_KEYS.MESSAGES, []);
    writeStorage(STORAGE_KEYS.MESSAGES, [
      { ...form, id: Date.now(), createdAt: new Date().toISOString() },
      ...existing,
    ]);
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="bg-white">
      <section className="bg-[#111111] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D6FF00]">
            Contact Support
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-black tracking-tight">
            We’re Here to Help.
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/75 max-w-xl">
            Questions about sizing, stock availability, or order verification? Reach our Mogadishu team anytime.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid lg:grid-cols-12 gap-10">
        {/* Left Info */}
        <div className="lg:col-span-5 space-y-5">
          {[
            { icon: MapPin, label: 'Location', value: settings.location || 'Mogadishu, Somalia' },
            {
              icon: Mail,
              label: 'Email',
              value: settings.email || 'mavro@gmail.com',
              href: `mailto:${settings.email || 'mavro@gmail.com'}`,
            },
            {
              icon: Phone,
              label: 'WhatsApp',
              value: settings.whatsapp || '+252619160317',
              href: 'https://wa.me/252619160317',
            },
            {
              icon: Clock,
              label: 'Business Hours',
              value: settings.businessHours || 'Sat – Thu: 8:00 AM – 9:00 PM (EAT)',
            },
          ].map(({ icon: Icon, label, value, href }) => (
            <div
              key={label}
              className="flex items-start gap-4 p-5 rounded-2xl bg-[#F4F4F4] border border-neutral-200/70"
            >
              <div className="w-11 h-11 rounded-xl bg-[#111111] text-[#D6FF00] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#333333]/65">
                  {label}
                </p>
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    className="mt-0.5 block font-display text-base font-bold text-[#111111] hover:underline"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="mt-0.5 font-display text-base font-bold text-[#111111]">
                    {value}
                  </p>
                )}
              </div>
            </div>
          ))}

          <a
            href="https://wa.me/252619160317"
            target="_blank"
            rel="noreferrer"
            className="w-full h-13 rounded-2xl bg-[#D6FF00] hover:bg-[#111111] hover:text-[#D6FF00] text-[#111111] font-display text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Chat Directly on WhatsApp
          </a>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7">
          <div className="p-7 sm:p-9 rounded-3xl bg-[#F4F4F4] border border-neutral-200/80">
            <h2 className="font-display text-2xl font-black text-[#111111]">
              Send Us a Message
            </h2>
            <p className="mt-1 text-sm text-[#333333]/75">
              Demo contact form — submissions are stored locally in your browser.
            </p>

            {submitted && (
              <div className="mt-5 p-4 rounded-2xl bg-[#D6FF00] text-[#111111] flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <p className="text-sm font-bold">
                  Thank you! Your demonstration message has been saved locally.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full h-11 px-4 rounded-xl bg-white border border-neutral-300 text-sm focus:border-[#111111] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+252 61 ..."
                    className="w-full h-11 px-4 rounded-xl bg-white border border-neutral-300 text-sm focus:border-[#111111] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full h-11 px-4 rounded-xl bg-white border border-neutral-300 text-sm focus:border-[#111111] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                  Message *
                </label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us how we can help..."
                  className="w-full p-4 rounded-xl bg-white border border-neutral-300 text-sm focus:border-[#111111] focus:outline-none resize-none"
                />
              </div>

              {error && <p className="text-xs font-bold text-red-600">{error}</p>}

              <button
                type="submit"
                className="h-12 px-7 rounded-xl bg-[#111111] text-[#D6FF00] hover:bg-[#D6FF00] hover:text-[#111111] font-display text-xs font-black uppercase tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-14 bg-[#F4F4F4] scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-black text-[#111111] text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {FAQS.map((item) => (
              <div key={item.q} className="bg-white rounded-2xl p-6 border border-neutral-200">
                <h3 className="font-display text-base font-extrabold text-[#111111]">
                  {item.q}
                </h3>
                <p className="mt-2 text-sm text-[#333333]/80 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
