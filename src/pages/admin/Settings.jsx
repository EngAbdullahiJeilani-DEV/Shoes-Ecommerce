import React, { useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { useProducts } from '../../context/ProductContext';
import { STORAGE_KEYS } from '../../utils/storage';

export default function AdminSettings() {
  const { settings, updateSettings } = useProducts();
  const [form, setForm] = useState(settings);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateSettings({
      ...form,
      deliveryFee: Number(form.deliveryFee) || 0,
      freeDeliveryThreshold: Number(form.freeDeliveryThreshold) || 0,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2600);
  };

  const handleResetDemo = () => {
    if (!window.confirm('Reset all demo Local Storage data back to factory defaults?')) {
      return;
    }
    Object.values(STORAGE_KEYS).forEach((key) => {
      window.localStorage.removeItem(key);
    });
    window.location.reload();
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#333333]/60">
          Storefront Configuration
        </p>
        <h1 className="mt-1 font-display text-3xl font-black text-[#111111]">
          Settings
        </h1>
      </div>

      {saved && (
        <div className="p-4 rounded-2xl bg-[#D6FF00] text-[#111111] font-bold text-sm flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" />
          Store settings saved locally.
        </div>
      )}

      <form
        onSubmit={handleSave}
        className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 space-y-5"
      >
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
            Top Announcement Bar Text
          </label>
          <input
            type="text"
            value={form.announcement || ''}
            onChange={(e) => setForm({ ...form, announcement: e.target.value })}
            className="w-full h-11 px-4 rounded-xl bg-[#F4F4F4] border border-transparent focus:border-[#111111] focus:bg-white text-sm focus:outline-none"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
              Store Email
            </label>
            <input
              type="email"
              value={form.email || ''}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full h-11 px-4 rounded-xl bg-[#F4F4F4] text-sm focus:border-[#111111] focus:bg-white border border-transparent focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
              WhatsApp Number
            </label>
            <input
              type="text"
              value={form.whatsapp || ''}
              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
              className="w-full h-11 px-4 rounded-xl bg-[#F4F4F4] text-sm focus:border-[#111111] focus:bg-white border border-transparent focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
              Standard Delivery Fee ($)
            </label>
            <input
              type="number"
              min="0"
              value={form.deliveryFee ?? 8}
              onChange={(e) => setForm({ ...form, deliveryFee: e.target.value })}
              className="w-full h-11 px-4 rounded-xl bg-[#F4F4F4] text-sm focus:border-[#111111] focus:bg-white border border-transparent focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
              Free Delivery Threshold ($)
            </label>
            <input
              type="number"
              min="0"
              value={form.freeDeliveryThreshold ?? 150}
              onChange={(e) =>
                setForm({ ...form, freeDeliveryThreshold: e.target.value })
              }
              className="w-full h-11 px-4 rounded-xl bg-[#F4F4F4] text-sm focus:border-[#111111] focus:bg-white border border-transparent focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
            Business Hours
          </label>
          <input
            type="text"
            value={form.businessHours || ''}
            onChange={(e) => setForm({ ...form, businessHours: e.target.value })}
            className="w-full h-11 px-4 rounded-xl bg-[#F4F4F4] text-sm focus:border-[#111111] focus:bg-white border border-transparent focus:outline-none"
          />
        </div>

        <div className="pt-2 border-t border-neutral-100">
          <h2 className="font-display text-base font-black text-[#111111] mb-3">
            Payment Recipient Numbers
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {['EVC Plus', 'eDahab', 'ZAAD', 'Jeeb'].map((method) => (
              <div key={method}>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1">
                  {method}
                </label>
                <input
                  type="text"
                  value={form.paymentRecipients?.[method] || ''}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      paymentRecipients: {
                        ...(form.paymentRecipients || {}),
                        [method]: e.target.value,
                      },
                    })
                  }
                  className="w-full h-10 px-3 rounded-xl bg-[#F4F4F4] text-sm focus:border-[#111111] focus:bg-white border border-transparent focus:outline-none"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
          <button
            type="submit"
            className="h-11 px-7 rounded-xl bg-[#111111] text-[#D6FF00] hover:bg-[#D6FF00] hover:text-[#111111] text-xs font-black uppercase tracking-wider transition-colors cursor-pointer"
          >
            Save Settings
          </button>

          <button
            type="button"
            onClick={handleResetDemo}
            className="h-11 px-4 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Demo Data
          </button>
        </div>
      </form>
    </div>
  );
}
