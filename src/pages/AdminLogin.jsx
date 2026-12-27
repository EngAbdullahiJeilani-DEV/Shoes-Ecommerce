import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import Logo from '../components/Logo';
import { useAuth } from '../context/AuthContext';

export default function AdminLogin() {
  const { loginAdmin } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError('Please enter administrator username and password.');
      return;
    }
    const result = loginAdmin({ username, password });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    navigate('/admin/dashboard', { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#111111] text-white flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white text-[#111111] rounded-3xl p-8 sm:p-10 shadow-2xl">
        <div className="text-center mb-7">
          <div className="flex justify-center mb-4">
            <Logo to="/" size="md" />
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#111111] text-[#D6FF00] text-[10px] font-black uppercase tracking-widest">
            <ShieldCheck className="w-3.5 h-3.5" />
            Administrator Portal
          </span>
          <h1 className="mt-3 font-display text-2xl font-black text-[#111111]">
            Admin Sign In
          </h1>
          <p className="mt-1 text-sm text-[#333333]/70">
            Authorized personnel only. Admin registration is disabled.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError('');
              }}
              placeholder="Admin"
              className="w-full h-12 px-4 rounded-xl bg-[#F4F4F4] border border-transparent focus:border-[#111111] focus:bg-white text-sm focus:outline-none"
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
                placeholder="Enter password"
                className="w-full h-12 pl-4 pr-11 rounded-xl bg-[#F4F4F4] border border-transparent focus:border-[#111111] focus:bg-white text-sm focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#333333]/60 cursor-pointer"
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
            className="w-full h-12 rounded-xl bg-[#111111] text-[#D6FF00] hover:bg-[#D6FF00] hover:text-[#111111] font-display text-sm font-black uppercase tracking-wider transition-colors cursor-pointer"
          >
            Access Dashboard
          </button>
        </form>

        <div className="mt-6 p-3.5 rounded-2xl bg-[#F4F4F4] text-[11px] text-[#333333]/80">
          <p className="font-bold text-[#111111]">Demo Admin Credentials:</p>
          <p className="mt-0.5">
            Username: <code>Admin</code> · Password: <code>admin123</code>
          </p>
          <p className="mt-1 text-[#333333]/60">
            Strictly for this frontend academic demo. Never use hardcoded credentials in production.
          </p>
        </div>

        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#333333]/70 hover:text-[#111111]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to MAVRO Storefront
        </Link>
      </div>
    </div>
  );
}
