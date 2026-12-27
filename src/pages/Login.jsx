import React, { useState } from 'react';
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, ShieldAlert, CheckCircle2 } from 'lucide-react';
import Logo from '../components/Logo';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { loginCustomer } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const successMessage = location.state?.registrationSuccess
    ? location.state?.successMessage || 'Account created successfully! Please log in.'
    : '';

  const [identifier, setIdentifier] = useState(
    location.state?.registeredIdentifier || ''
  );
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');

  const redirectTo =
    searchParams.get('redirect') || location.state?.from || '/';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!identifier.trim() || !password) {
      setError('Please enter your email or phone number and password.');
      return;
    }
    const result = loginCustomer({ identifier, password });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setError('');
    navigate(redirectTo, { replace: true });
  };

  return (
    <div className="min-h-[82vh] bg-[#F4F4F4] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-neutral-200/80">
        <div className="text-center mb-7">
          <div className="flex justify-center mb-4">
            <Logo size="md" />
          </div>
          <h1 className="font-display text-2xl font-black text-[#111111]">
            Welcome Back
          </h1>
          <p className="mt-1.5 text-sm text-[#333333]/75">
            Log in with your email or phone number to continue shopping.
          </p>
        </div>

        {successMessage && (
          <div
            role="status"
            className="mb-5 p-3.5 rounded-2xl bg-[#D6FF00] border border-[#111111]/15 text-xs font-bold text-[#111111] flex items-center gap-2.5 shadow-xs"
          >
            <CheckCircle2 className="w-4.5 h-4.5 shrink-0 text-[#111111]" />
            <span>{successMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
              Email or Phone Number
            </label>
            <input
              type="text"
              value={identifier}
              onChange={(e) => {
                setIdentifier(e.target.value);
                setError('');
              }}
              placeholder="you@example.com or +25261..."
              className="w-full h-12 px-4 rounded-xl bg-[#F4F4F4] border border-transparent focus:border-[#111111] focus:bg-white text-sm focus:outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                placeholder="Enter your password"
                className="w-full h-12 pl-4 pr-11 rounded-xl bg-[#F4F4F4] border border-transparent focus:border-[#111111] focus:bg-white text-sm focus:outline-none transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                aria-label="Toggle password visibility"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#333333]/60 hover:text-[#111111] cursor-pointer"
              >
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full h-12 rounded-xl bg-[#D6FF00] hover:bg-[#111111] hover:text-[#D6FF00] text-[#111111] font-display text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            Log In
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Demo Hint */}
        <div className="mt-6 p-3.5 rounded-2xl bg-[#F4F4F4] text-[11px] text-[#333333]/80 flex gap-2">
          <ShieldAlert className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-[#111111]">Demo Customer Account:</p>
            <p>Email: <code>abdirahman@example.com</code> · Password: <code>password123</code></p>
            <p className="mt-1 text-[#333333]/60">
              Frontend Local Storage demo only. Production authentication requires a secure backend.
            </p>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-neutral-100 text-center space-y-2 text-sm">
          <p className="text-[#333333]/80">
            New to MAVRO?{' '}
            <Link
              to="/register"
              state={{ from: location.state?.from }}
              className="font-bold text-[#111111] underline decoration-[#D6FF00] decoration-2 underline-offset-4"
            >
              Create an Account
            </Link>
          </p>
          <p className="text-xs">
            <Link to="/admin/login" className="font-semibold text-[#333333]/65 hover:text-[#111111]">
              Administrator Login →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
