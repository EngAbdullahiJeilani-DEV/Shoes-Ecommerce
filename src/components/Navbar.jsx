import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  ShoppingBag,
  User,
  Menu,
  X,
  LogOut,
  Heart,
  Package,
  LayoutDashboard,
  ChevronDown,
} from 'lucide-react';
import Logo from './Logo';
import SearchBar from './SearchBar';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/products' },
  { label: 'Categories', to: '/#categories' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Navbar() {
  const { currentUser, isAuthenticated, isAdmin, logout } = useAuth();
  const { itemCount, setIsDrawerOpen } = useCart();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const accountRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setAccountOpen(false);
    setMobileOpen(false);
    navigate('/');
  };

  return (
    <header
      className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md transition-all border-b ${
        scrolled ? 'border-neutral-200 shadow-sm' : 'border-neutral-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        {/* Left: Official MAVRO Logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="lg:hidden p-2 -ml-2 rounded-xl hover:bg-[#F4F4F4] text-[#111111] cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
          <Logo size="md" />
        </div>

        {/* Center: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            if (link.to === '/#categories') {
              return (
                <a
                  key={link.label}
                  href="/#categories"
                  className="text-sm font-semibold text-[#333333] hover:text-[#111111] relative py-1 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-[#D6FF00] hover:after:w-full after:transition-all"
                >
                  {link.label}
                </a>
              );
            }
            return (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-semibold relative py-1 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:bg-[#D6FF00] after:transition-all ${
                    isActive
                      ? 'text-[#111111] after:w-full'
                      : 'text-[#333333] hover:text-[#111111] after:w-0 hover:after:w-full'
                  }`
                }
              >
                {link.label}
              </NavLink>
            );
          })}
          {isAdmin && (
            <Link
              to="/admin/dashboard"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111111] text-[#D6FF00] text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              Admin
            </Link>
          )}
        </nav>

        {/* Right: Search / Account / Cart */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Search products"
            className="w-10 h-10 rounded-full hover:bg-[#F4F4F4] text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Account Menu */}
          <div className="relative" ref={accountRef}>
            <button
              type="button"
              onClick={() => setAccountOpen((v) => !v)}
              aria-label="Account menu"
              className="h-10 px-2 sm:px-3 rounded-full hover:bg-[#F4F4F4] text-[#111111] flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <User className="w-5 h-5" />
              <span className="hidden xl:inline text-sm font-semibold max-w-[100px] truncate">
                {isAuthenticated ? currentUser.fullName?.split(' ')[0] : 'Account'}
              </span>
              <ChevronDown className="w-3.5 h-3.5 hidden sm:inline text-[#333333]/60" />
            </button>

            <AnimatePresence>
              {accountOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 mt-2 w-60 bg-white rounded-2xl shadow-xl border border-neutral-200 overflow-hidden z-50"
                >
                  {isAuthenticated ? (
                    <>
                      <div className="px-4 py-3 bg-[#F4F4F4] border-b border-neutral-200">
                        <p className="text-sm font-bold text-[#111111] truncate">
                          {currentUser.fullName}
                        </p>
                        <p className="text-xs text-[#333333]/70 truncate">
                          {isAdmin ? 'Administrator' : currentUser.email}
                        </p>
                      </div>
                      <div className="p-1.5">
                        {isAdmin ? (
                          <Link
                            to="/admin/dashboard"
                            onClick={() => setAccountOpen(false)}
                            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-[#111111] hover:bg-[#F4F4F4]"
                          >
                            <LayoutDashboard className="w-4 h-4" />
                            Admin Dashboard
                          </Link>
                        ) : (
                          <>
                            <Link
                              to="/account"
                              onClick={() => setAccountOpen(false)}
                              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-[#111111] hover:bg-[#F4F4F4]"
                            >
                              <User className="w-4 h-4" />
                              My Account
                            </Link>
                            <Link
                              to="/orders"
                              onClick={() => setAccountOpen(false)}
                              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-[#111111] hover:bg-[#F4F4F4]"
                            >
                              <Package className="w-4 h-4" />
                              My Orders
                            </Link>
                            <Link
                              to="/wishlist"
                              onClick={() => setAccountOpen(false)}
                              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-[#111111] hover:bg-[#F4F4F4]"
                            >
                              <Heart className="w-4 h-4" />
                              Wishlist
                            </Link>
                          </>
                        )}
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <LogOut className="w-4 h-4" />
                          Logout
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="p-3 space-y-2">
                      <p className="text-xs font-medium text-[#333333]/75 px-1">
                        Sign in to shop, track orders, and save your bag.
                      </p>
                      <Link
                        to="/login"
                        onClick={() => setAccountOpen(false)}
                        className="block w-full py-2.5 rounded-xl bg-[#111111] text-white text-center text-xs font-bold uppercase tracking-wider hover:bg-[#333333] transition-colors"
                      >
                        Login
                      </Link>
                      <Link
                        to="/register"
                        onClick={() => setAccountOpen(false)}
                        className="block w-full py-2.5 rounded-xl bg-[#D6FF00] text-[#111111] text-center text-xs font-bold uppercase tracking-wider hover:brightness-95 transition-all"
                      >
                        Sign Up
                      </Link>
                      <div className="pt-2 border-t border-neutral-100">
                        <Link
                          to="/admin/login"
                          onClick={() => setAccountOpen(false)}
                          className="block text-center text-[11px] font-semibold text-[#333333]/70 hover:text-[#111111]"
                        >
                          Admin Portal →
                        </Link>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Cart Button */}
          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            aria-label={`Shopping cart with ${itemCount} items`}
            className="relative w-10 h-10 rounded-full hover:bg-[#F4F4F4] text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" />
            {itemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[20px] h-5 px-1 rounded-full bg-[#D6FF00] text-[#111111] text-[10px] font-black flex items-center justify-center border border-[#111111]">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-visible border-t border-neutral-100 bg-white"
          >
            <div className="max-w-2xl mx-auto px-4 py-3">
              <SearchBar autoFocus onClose={() => setSearchOpen(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-[#111111]/60 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="relative w-80 max-w-[85vw] h-full bg-white shadow-2xl flex flex-col"
            >
              <div className="h-18 px-5 flex items-center justify-between border-b border-neutral-100">
                <Logo size="sm" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="p-2 rounded-full hover:bg-[#F4F4F4] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 border-b border-neutral-100">
                <SearchBar onClose={() => setMobileOpen(false)} />
              </div>

              <nav className="flex-1 overflow-y-auto p-4 space-y-1">
                {NAV_LINKS.map((link) =>
                  link.to === '/#categories' ? (
                    <a
                      key={link.label}
                      href="/#categories"
                      onClick={() => setMobileOpen(false)}
                      className="block px-4 py-3 rounded-xl font-display text-base font-bold text-[#111111] hover:bg-[#F4F4F4]"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <NavLink
                      key={link.label}
                      to={link.to}
                      end={link.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `block px-4 py-3 rounded-xl font-display text-base font-bold transition-colors ${
                          isActive
                            ? 'bg-[#D6FF00] text-[#111111]'
                            : 'text-[#111111] hover:bg-[#F4F4F4]'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  )
                )}

                {isAdmin && (
                  <Link
                    to="/admin/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="mt-2 flex items-center gap-2 px-4 py-3 rounded-xl bg-[#111111] text-[#D6FF00] font-bold text-sm uppercase tracking-wider"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Admin Dashboard
                  </Link>
                )}
              </nav>

              <div className="p-4 border-t border-neutral-100 space-y-2">
                {isAuthenticated ? (
                  <>
                    <div className="px-2 pb-1">
                      <p className="text-sm font-bold text-[#111111]">{currentUser.fullName}</p>
                      <p className="text-xs text-[#333333]/65">{currentUser.email}</p>
                    </div>
                    {!isAdmin && (
                      <Link
                        to="/account"
                        onClick={() => setMobileOpen(false)}
                        className="block w-full py-2.5 rounded-xl bg-[#F4F4F4] text-center text-sm font-bold text-[#111111]"
                      >
                        My Account & Orders
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full py-2.5 rounded-xl border border-red-200 text-red-600 text-sm font-bold cursor-pointer"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      className="py-2.5 rounded-xl bg-[#111111] text-white text-center text-xs font-bold uppercase tracking-wider"
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setMobileOpen(false)}
                      className="py-2.5 rounded-xl bg-[#D6FF00] text-[#111111] text-center text-xs font-bold uppercase tracking-wider"
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
