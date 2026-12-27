import React, { useState } from 'react';
import { Search, Eye, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import { formatCurrency, formatDate } from '../../utils/format';

export default function AdminCustomers() {
  const { customers } = useAuth();
  const { orders } = useOrders();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = customers.filter((c) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      c.fullName?.toLowerCase().includes(q) ||
      c.email?.toLowerCase().includes(q) ||
      c.phone?.toLowerCase().includes(q)
    );
  });

  const getCustomerOrders = (userId) => orders.filter((o) => o.userId === userId);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#333333]/60">
          Directory
        </p>
        <h1 className="mt-1 font-display text-3xl font-black text-[#111111]">
          Customers ({customers.length})
        </h1>
      </div>

      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-[#333333]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search customer name, email, or phone..."
          className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-neutral-200 text-sm focus:border-[#111111] focus:outline-none"
        />
      </div>

      <div className="bg-white rounded-2xl border border-neutral-200/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F4F4F4] text-[11px] font-bold uppercase tracking-wider text-[#333333]/75">
              <tr>
                <th className="px-5 py-3.5">Customer</th>
                <th className="px-4 py-3.5">Phone</th>
                <th className="px-4 py-3.5">City</th>
                <th className="px-4 py-3.5">Orders</th>
                <th className="px-4 py-3.5">Lifetime Spend</th>
                <th className="px-4 py-3.5">Joined</th>
                <th className="px-5 py-3.5 text-right">History</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {filtered.map((customer) => {
                const custOrders = getCustomerOrders(customer.id);
                const spend = custOrders
                  .filter((o) => o.status !== 'Cancelled')
                  .reduce((sum, o) => sum + Number(o.total || 0), 0);
                return (
                  <tr key={customer.id} className="hover:bg-[#F4F4F4]/40">
                    <td className="px-5 py-3.5">
                      <p className="font-bold text-[#111111]">{customer.fullName}</p>
                      <p className="text-xs text-[#333333]/65">{customer.email}</p>
                    </td>
                    <td className="px-4 py-3.5 text-[#333333] whitespace-nowrap">{customer.phone}</td>
                    <td className="px-4 py-3.5 text-[#333333]">{customer.city || '—'}</td>
                    <td className="px-4 py-3.5 font-bold">{custOrders.length}</td>
                    <td className="px-4 py-3.5 font-display font-black text-[#111111]">
                      {formatCurrency(spend)}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#333333]/70 whitespace-nowrap">
                      {formatDate(customer.createdAt)}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => setSelected(customer)}
                        className="p-2 rounded-lg hover:bg-[#F4F4F4] text-[#111111] cursor-pointer"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setSelected(null)}
            className="absolute inset-0 bg-[#111111]/60 backdrop-blur-xs"
          />
          <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-7 shadow-2xl max-h-[85vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
              <div>
                <h2 className="font-display text-xl font-black text-[#111111]">
                  {selected.fullName}
                </h2>
                <p className="text-xs text-[#333333]/70">
                  {selected.email} · {selected.phone}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-2 rounded-full hover:bg-[#F4F4F4] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3 className="text-xs font-bold uppercase tracking-wider text-[#333333]/65">
              Order History
            </h3>
            {getCustomerOrders(selected.id).length === 0 ? (
              <p className="text-sm text-[#333333]/70">No orders placed yet.</p>
            ) : (
              <ul className="space-y-2.5">
                {getCustomerOrders(selected.id).map((o) => (
                  <li
                    key={o.id}
                    className="p-3.5 rounded-2xl bg-[#F4F4F4] flex items-center justify-between text-sm"
                  >
                    <div>
                      <p className="font-mono font-bold text-[#111111]">#{o.orderNumber}</p>
                      <p className="text-xs text-[#333333]/70">
                        {formatDate(o.createdAt)} · {o.status}
                      </p>
                    </div>
                    <span className="font-display font-black">{formatCurrency(o.total)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
