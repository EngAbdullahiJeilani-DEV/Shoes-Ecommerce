import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useOrders } from '../../context/OrderContext';
import { useProducts } from '../../context/ProductContext';
import { useAuth } from '../../context/AuthContext';
import {
  computeMonthlyStats,
  computeOrderStatusCounts,
  computePaymentMethodCounts,
  getBestSellerIds,
} from '../../utils/calculations';
import { formatCurrency } from '../../utils/format';

const COLORS = ['#111111', '#D6FF00', '#333333', '#737373'];

export default function AdminReports() {
  const { orders } = useOrders();
  const { products } = useProducts();
  const { customers } = useAuth();

  const [fromDate, setFromDate] = useState('2026-07-01');
  const [toDate, setToDate] = useState('2026-12-31');

  const scopedOrders = useMemo(() => {
    const start = fromDate ? new Date(`${fromDate}T00:00:00Z`) : null;
    const end = toDate ? new Date(`${toDate}T23:59:59Z`) : null;
    return orders.filter((o) => {
      const d = new Date(o.createdAt);
      if (start && d < start) return false;
      if (end && d > end) return false;
      return true;
    });
  }, [orders, fromDate, toDate]);

  const activeOrders = scopedOrders.filter((o) => o.status !== 'Cancelled');
  const revenue = activeOrders.reduce((sum, o) => sum + Number(o.total || 0), 0);
  const avgOrder = activeOrders.length ? revenue / activeOrders.length : 0;

  const monthlyStats = computeMonthlyStats(scopedOrders);
  const statusCounts = computeOrderStatusCounts(scopedOrders);
  const paymentCounts = computePaymentMethodCounts(scopedOrders);
  const bestSellers = getBestSellerIds(scopedOrders, 5).map(({ id, sold }) => {
    const p = products.find((item) => item.id === id);
    return {
      name: p ? p.name : id,
      sold,
      revenue: p ? Number(p.price) * sold : 0,
    };
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#333333]/60">
            Business Intelligence
          </p>
          <h1 className="mt-1 font-display text-3xl font-black text-[#111111]">
            Reports
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="h-10 px-3 rounded-xl bg-white border border-neutral-300 text-xs font-semibold"
          />
          <span className="text-xs font-bold text-[#333333]/60">to</span>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="h-10 px-3 rounded-xl bg-white border border-neutral-300 text-xs font-semibold"
          />
        </div>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#111111] text-white rounded-2xl p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#D6FF00]">
            Period Revenue
          </p>
          <p className="mt-2 font-display text-2xl sm:text-3xl font-black">
            {formatCurrency(revenue)}
          </p>
        </div>
        <div className="bg-white border border-neutral-200 rounded-2xl p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#333333]/65">
            Active Orders
          </p>
          <p className="mt-2 font-display text-2xl sm:text-3xl font-black text-[#111111]">
            {activeOrders.length}
          </p>
        </div>
        <div className="bg-white border border-neutral-200 rounded-2xl p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#333333]/65">
            Avg. Order Value
          </p>
          <p className="mt-2 font-display text-2xl sm:text-3xl font-black text-[#111111]">
            {formatCurrency(avgOrder)}
          </p>
        </div>
        <div className="bg-white border border-neutral-200 rounded-2xl p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#333333]/65">
            Total Customers
          </p>
          <p className="mt-2 font-display text-2xl sm:text-3xl font-black text-[#111111]">
            {customers.length}
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Revenue by Month */}
        <div className="bg-white rounded-2xl p-6 border border-neutral-200/80">
          <h2 className="font-display text-lg font-extrabold text-[#111111] mb-4">
            Sales Performance by Month
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip formatter={(val) => formatCurrency(val)} />
                <Bar dataKey="revenue" fill="#D6FF00" stroke="#111111" strokeWidth={1} radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Payment Methods Breakdown */}
        <div className="bg-white rounded-2xl p-6 border border-neutral-200/80">
          <h2 className="font-display text-lg font-extrabold text-[#111111] mb-4">
            Payment Methods Usage
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentCounts.filter((p) => p.count > 0)}
                  dataKey="count"
                  nameKey="method"
                  cx="50%"
                  cy="50%"
                  outerRadius={88}
                  label={({ method, count }) => `${method}: ${count}`}
                >
                  {paymentCounts.map((_, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Best Sellers Table */}
      <div className="bg-white rounded-2xl p-6 border border-neutral-200/80">
        <h2 className="font-display text-lg font-extrabold text-[#111111] mb-4">
          Top-Selling Products (Filtered Period)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F4F4F4] text-[11px] font-bold uppercase tracking-wider text-[#333333]/75">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Units Sold</th>
                <th className="px-4 py-3 text-right">Est. Revenue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {bestSellers.map((row) => (
                <tr key={row.name}>
                  <td className="px-4 py-3 font-bold text-[#111111]">{row.name}</td>
                  <td className="px-4 py-3">{row.sold}</td>
                  <td className="px-4 py-3 text-right font-display font-black">
                    {formatCurrency(row.revenue)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Status Summary */}
      <div className="bg-white rounded-2xl p-6 border border-neutral-200/80">
        <h2 className="font-display text-lg font-extrabold text-[#111111] mb-4">
          Orders by Status Summary
        </h2>
        <div className="flex flex-wrap gap-3">
          {statusCounts.map((s) => (
            <div
              key={s.name}
              className="px-4 py-3 rounded-xl bg-[#F4F4F4] flex items-center gap-3"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-[#333333]/75">
                {s.name}
              </span>
              <span className="font-display text-lg font-black text-[#111111]">
                {s.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
