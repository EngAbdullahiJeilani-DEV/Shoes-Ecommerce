import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';
import Logo from '../components/Logo';
import { useAuth } from '../context/AuthContext';
import { isValidEmail, isValidPhone } from '../utils/format';

export default function Register() {
  const { registerCustomer } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!isValidEmail(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!isValidPhone(form.phone)) {
      next.phone = 'Please enter a valid phone number (e.g. +252619160317).';
    }
    if (form.password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    if (form.password !== form.confirmPassword) {
      next.confirmPassword = 'Passwords do not match.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;

    const result = registerCustomer({
      fullName: form.fullName,
      email: form.email,
      phone: form.phone,
      password: form.password,
    });
    if (!result.ok) {
      setFormError(result.error);
      return;
    }
    navigate('/login', {
      replace: true,
      state: {
        registrationSuccess: true,
        successMessage: 'Account created successfully! Please log in.',
        registeredIdentifier: form.email.trim(),
        from: location.state?.from || '/',
      },
    });
  };

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  return (
    <div className="min-h-[85vh] bg-[#F4F4F4] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-neutral-200/80">
        <div className="text-center mb-7">
          <div className="flex justify-center mb-4">
            <Logo size="md" />
          </div>
          <h1 className="font-display text-2xl font-black text-[#111111]">
            Create Your Account
          </h1>
          <p className="mt-1.5 text-sm text-[#333333]/75">
            Register to add footwear to your bag, check out, and track orders.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              value={form.fullName}
              onChange={(e) => setField('fullName', e.target.value)}
              placeholder="e.g. Mohamed Ali"
              className="w-full h-11 px-4 rounded-xl bg-[#F4F4F4] border border-transparent focus:border-[#111111] focus:bg-white text-sm focus:outline-none"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs font-semibold text-red-600">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setField('email', e.target.value)}
              placeholder="you@example.com"
              className="w-full h-11 px-4 rounded-xl bg-[#F4F4F4] border border-transparent focus:border-[#111111] focus:bg-white text-sm focus:outline-none"
            />
            {errors.email && (
              <p className="mt-1 text-xs font-semibold text-red-600">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
              Phone Number
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setField('phone', e.target.value)}
              placeholder="+25261..."
              className="w-full h-11 px-4 rounded-xl bg-[#F4F4F4] border border-transparent focus:border-[#111111] focus:bg-white text-sm focus:outline-none"
            />
            {errors.phone && (
              <p className="mt-1 text-xs font-semibold text-red-600">{errors.phone}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                type={showPw ? 'text' : 'password'}
                value={form.password}
                onChange={(e) => setField('password', e.target.value)}
                placeholder="Min. 6 characters"
                className="w-full h-11 pl-4 pr-11 rounded-xl bg-[#F4F4F4] border border-transparent focus:border-[#111111] focus:bg-white text-sm focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#333333]/60 cursor-pointer"
              >
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-xs font-semibold text-red-600">{errors.password}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
              Confirm Password
            </label>
            <input
              type={showPw ? 'text' : 'password'}
              value={form.confirmPassword}
              onChange={(e) => setField('confirmPassword', e.target.value)}
              placeholder="Re-enter your password"
              className="w-full h-11 px-4 rounded-xl bg-[#F4F4F4] border border-transparent focus:border-[#111111] focus:bg-white text-sm focus:outline-none"
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-xs font-semibold text-red-600">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          {formError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
              {formError}
            </div>
          )}

          <button
            type="submit"
            className="w-full h-12 rounded-xl bg-[#D6FF00] hover:bg-[#111111] hover:text-[#D6FF00] text-[#111111] font-display text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            Create Account
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="mt-5 text-[11px] text-center text-[#333333]/60">
          Demo frontend accounts are stored in Local Storage. Never rely on client-side storage for real production authentication.
        </p>

        <p className="mt-5 pt-5 border-t border-neutral-100 text-center text-sm text-[#333333]/80">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-[#111111] underline decoration-[#D6FF00] decoration-2 underline-offset-4">
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
}
