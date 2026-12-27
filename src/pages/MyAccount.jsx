import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Package, Heart, LogOut, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { useProducts } from '../context/ProductContext';
import { formatCurrency } from '../utils/format';

export default function MyAccount() {
  const { currentUser, updateProfile, logout } = useAuth();
  const { getOrdersByUser } = useOrders();
  const { wishlist } = useProducts();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: currentUser?.fullName || '',
    phone: currentUser?.phone || '',
    city: currentUser?.city || 'Mogadishu',
  });
  const [saved, setSaved] = useState(false);

  if (!currentUser) return null;

  const userOrders = getOrdersByUser(currentUser.id);
  const totalSpent = userOrders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + Number(o.total || 0), 0);

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2600);
  };

  return (
    <div className="bg-[#F4F4F4] min-h-screen py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#333333]/65">
              Customer Portal
            </p>
            <h1 className="mt-1 font-display text-3xl font-black text-[#111111]">
              My Account
            </h1>
          </div>
          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="h-10 px-4 rounded-xl border border-red-200 bg-white text-red-600 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 hover:bg-red-50 w-fit cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          <Link
            to="/orders"
            className="bg-white rounded-2xl p-5 border border-neutral-200 hover:border-[#111111] transition-colors"
          >
            <Package className="w-5 h-5 text-[#111111]" />
            <p className="mt-3 font-display text-2xl font-black text-[#111111]">
              {userOrders.length}
            </p>
            <p className="text-xs font-semibold text-[#333333]/70">Total Orders</p>
          </Link>
          <div className="bg-white rounded-2xl p-5 border border-neutral-200">
            <User className="w-5 h-5 text-[#111111]" />
            <p className="mt-3 font-display text-2xl font-black text-[#111111]">
              {formatCurrency(totalSpent)}
            </p>
            <p className="text-xs font-semibold text-[#333333]/70">Total Spend</p>
          </div>
          <Link
            to="/wishlist"
            className="bg-white rounded-2xl p-5 border border-neutral-200 hover:border-[#111111] transition-colors"
          >
            <Heart className="w-5 h-5 text-[#111111]" />
            <p className="mt-3 font-display text-2xl font-black text-[#111111]">
              {wishlist.length}
            </p>
            <p className="text-xs font-semibold text-[#333333]/70">Wishlist Items</p>
          </Link>
        </div>

        {/* Profile Form */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200">
          <h2 className="font-display text-xl font-black text-[#111111] mb-5">
            Profile Information
          </h2>

          {saved && (
            <div className="mb-4 p-3.5 rounded-xl bg-[#D6FF00] text-[#111111] text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Profile updated successfully.
            </div>
          )}

          <form onSubmit={handleSave} className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="w-full h-11 px-4 rounded-xl bg-[#F4F4F4] border border-transparent focus:border-[#111111] focus:bg-white text-sm focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                Email (read-only)
              </label>
              <input
                type="email"
                value={currentUser.email || ''}
                disabled
                className="w-full h-11 px-4 rounded-xl bg-neutral-100 text-neutral-500 text-sm cursor-not-allowed"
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
                className="w-full h-11 px-4 rounded-xl bg-[#F4F4F4] border border-transparent focus:border-[#111111] focus:bg-white text-sm focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                City
              </label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full h-11 px-4 rounded-xl bg-[#F4F4F4] border border-transparent focus:border-[#111111] focus:bg-white text-sm focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2 pt-2">
              <button
                type="submit"
                className="h-11 px-7 rounded-xl bg-[#111111] text-[#D6FF00] hover:bg-[#D6FF00] hover:text-[#111111] text-xs font-black uppercase tracking-wider transition-colors cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
