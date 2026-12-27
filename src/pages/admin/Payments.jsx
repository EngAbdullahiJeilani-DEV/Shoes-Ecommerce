import React, { useState } from 'react';
import { CheckCircle2, XCircle, Clock } from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import { PAYMENT_METHODS, PAYMENT_STATUSES } from '../../data/brands';
import { formatCurrency, formatDateTime } from '../../utils/format';

export default function AdminPayments() {
  const { orders, updatePaymentStatus } = useOrders();
  const [statusFilter, setStatusFilter] = useState('All');
  const [methodFilter, setMethodFilter] = useState('All');

  const filtered = orders.filter((order) => {
    const matchStatus =
      statusFilter === 'All' || order.paymentStatus === statusFilter;
    const matchMethod =
      methodFilter === 'All' || order.paymentMethod === methodFilter;
    return matchStatus && matchMethod;
  });

  const pendingCount = orders.filter(
    (o) => o.paymentStatus === 'Pending Verification'
  ).length;
  const verifiedTotal = orders
    .filter((o) => o.paymentStatus === 'Verified')
    .reduce((sum, o) => sum + Number(o.total || 0), 0);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#333333]/60">
          Verification Console
        </p>
        <h1 className="mt-1 font-display text-3xl font-black text-[#111111]">
          Payments
        </h1>
        <p className="mt-1 text-sm text-[#333333]/75">
          Verify or reject demonstration Somali mobile-money transaction references. No real gateway funds are processed.
        </p>
      </div>

      {/* Summary Pills */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            Pending Verification
          </p>
          <p className="mt-2 font-display text-3xl font-black text-amber-950">
            {pendingCount}
          </p>
        </div>
        <div className="bg-[#111111] text-white rounded-2xl p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#D6FF00]">
            Verified Demo Volume
          </p>
          <p className="mt-2 font-display text-3xl font-black">
            {formatCurrency(verifiedTotal)}
          </p>
        </div>
        <div className="bg-white border border-neutral-200 rounded-2xl p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#333333]/65">
            Total Payment Records
          </p>
          <p className="mt-2 font-display text-3xl font-black text-[#111111]">
            {orders.length}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-10 px-4 rounded-xl bg-white border border-neutral-200 text-sm font-semibold focus:border-[#111111] focus:outline-none"
        >
          <option value="All">All Payment Statuses</option>
          {PAYMENT_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select
          value={methodFilter}
          onChange={(e) => setMethodFilter(e.target.value)}
          className="h-10 px-4 rounded-xl bg-white border border-neutral-200 text-sm font-semibold focus:border-[#111111] focus:outline-none"
        >
          <option value="All">All Methods</option>
          {PAYMENT_METHODS.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-neutral-200/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F4F4F4] text-[11px] font-bold uppercase tracking-wider text-[#333333]/75">
              <tr>
                <th className="px-5 py-3.5">Order</th>
                <th className="px-4 py-3.5">Customer</th>
                <th className="px-4 py-3.5">Method</th>
                <th className="px-4 py-3.5">Transaction Ref</th>
                <th className="px-4 py-3.5">Amount</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Verify</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {filtered.map((order) => (
                <tr key={order.id} className="hover:bg-[#F4F4F4]/40">
                  <td className="px-5 py-3.5 font-mono font-bold whitespace-nowrap">
                    {order.orderNumber}
                    <p className="font-sans text-[11px] font-normal text-[#333333]/60">
                      {formatDateTime(order.createdAt)}
                    </p>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-[#111111]">{order.customerName}</p>
                    <p className="text-xs text-[#333333]/65">{order.phone}</p>
                  </td>
                  <td className="px-4 py-3.5 font-semibold whitespace-nowrap">
                    {order.paymentMethod}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs font-bold text-[#111111] whitespace-nowrap">
                    {order.transactionRef}
                  </td>
                  <td className="px-4 py-3.5 font-display font-black whitespace-nowrap">
                    {formatCurrency(order.total)}
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        order.paymentStatus === 'Verified'
                          ? 'bg-emerald-100 text-emerald-800'
                          : order.paymentStatus === 'Rejected'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => updatePaymentStatus(order.id, 'Verified')}
                        title="Mark Verified"
                        className="h-8 px-2.5 rounded-lg bg-[#D6FF00] hover:bg-[#111111] hover:text-[#D6FF00] text-[#111111] text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Verify
                      </button>
                      <button
                        type="button"
                        onClick={() => updatePaymentStatus(order.id, 'Rejected')}
                        title="Mark Rejected"
                        className="h-8 px-2.5 rounded-lg bg-red-50 hover:bg-red-600 hover:text-white text-red-600 text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
