import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, Instagram, Facebook, Twitter } from 'lucide-react';
import Logo from './Logo';
import { PAYMENT_METHODS } from '../data/brands';

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: MAVRO */}
          <div>
            <Logo variant="dark" size="md" />
            <p className="mt-4 text-sm text-white/70 leading-relaxed max-w-xs">
              Premium international footwear curated for comfort, athletic performance, and timeless everyday style — delivered across Somalia.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {[
                { icon: Instagram, label: 'Instagram', href: '#' },
                { icon: Facebook, label: 'Facebook', href: '#' },
                { icon: Twitter, label: 'Twitter', href: '#' },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/75 hover:border-[#D6FF00] hover:bg-[#D6FF00] hover:text-[#111111] transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-[#D6FF00] mb-5">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {[
                { label: 'Home', to: '/' },
                { label: 'Shop', to: '/products' },
                { label: 'Categories', to: '/products?view=categories' },
                { label: 'About Us', to: '/about' },
                { label: 'Contact Us', to: '/contact' },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="hover:text-[#D6FF00] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Customer Service */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-[#D6FF00] mb-5">
              Customer Service
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {[
                { label: 'My Account', to: '/account' },
                { label: 'My Orders', to: '/orders' },
                { label: 'Shopping Cart', to: '/cart' },
                { label: 'Shipping Information', to: '/about#shipping' },
                { label: 'Returns and Refunds', to: '/about#returns' },
                { label: 'Frequently Asked Questions', to: '/contact#faq' },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="hover:text-[#D6FF00] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Payments */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-[#D6FF00] mb-5">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D6FF00] mt-0.5 shrink-0" />
                <span>Mogadishu, Somalia</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D6FF00] shrink-0" />
                <a
                  href="mailto:mavro@gmail.com"
                  className="hover:text-[#D6FF00] transition-colors"
                >
                  mavro@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D6FF00] shrink-0" />
                <a
                  href="https://wa.me/252619160317"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#D6FF00] transition-colors"
                >
                  WhatsApp: +252619160317
                </a>
              </li>
            </ul>

            <div className="mt-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/50 mb-2.5">
                Accepted Payment Methods
              </p>
              <div className="flex flex-wrap gap-2">
                {PAYMENT_METHODS.map((pm) => (
                  <span
                    key={pm.id}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 border border-white/10 text-xs font-bold text-white"
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: pm.accent }}
                    />
                    {pm.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>© 2026 MAVRO. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/about#privacy" className="hover:text-[#D6FF00] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/about#terms" className="hover:text-[#D6FF00] transition-colors">
              Terms and Conditions
            </Link>
            <Link to="/admin/login" className="hover:text-[#D6FF00] transition-colors">
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
