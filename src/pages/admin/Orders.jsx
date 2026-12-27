import React, { useState } from 'react';
import { Search, Eye, X } from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import { ORDER_STATUSES } from '../../data/brands';
import { formatCurrency, formatDateTime } from '../../utils/format';
import { IMAGE_FALLBACK } from '../../data/products';

export default function AdminOrders() {
  const { orders, updateOrderStatus } = useOrders();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filtered = orders.filter((order) => {
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      order.orderNumber.toLowerCase().includes(q) ||
      order.customerName.toLowerCase().includes(q) ||
      order.phone.toLowerCase().includes(q);
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#333333]/60">
          Fulfillment
        </p>
        <h1 className="mt-1 font-display text-3xl font-black text-[#111111]">
          Orders ({orders.length})
        </h1>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#333333]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search order #, customer, phone..."
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-neutral-200 text-sm focus:border-[#111111] focus:outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-11 px-4 rounded-xl bg-white border border-neutral-200 text-sm font-semibold focus:border-[#111111] focus:outline-none"
        >
          <option value="All">All Statuses</option>
          {ORDER_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-neutral-200/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F4F4F4] text-[11px] font-bold uppercase tracking-wider text-[#333333]/75">
              <tr>
                <th className="px-5 py-3.5">Order #</th>
                <th className="px-4 py-3.5">Customer</th>
                <th className="px-4 py-3.5">Payment</th>
                <th className="px-4 py-3.5">Total</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {filtered.map((order) => (
                <tr key={order.id} className="hover:bg-[#F4F4F4]/40">
                  <td className="px-5 py-3.5 font-mono font-bold text-[#111111] whitespace-nowrap">
                    {order.orderNumber}
                    <p className="font-sans text-[11px] font-normal text-[#333333]/60">
                      {formatDateTime(order.createdAt)}
                    </p>
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-[#111111]">{order.customerName}</p>
                    <p className="text-xs text-[#333333]/65">{order.city}</p>
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <p className="font-semibold text-[#111111]">{order.paymentMethod}</p>
                    <span
                      className={`text-[10px] font-bold ${
                        order.paymentStatus === 'Verified'
                          ? 'text-emerald-700'
                          : order.paymentStatus === 'Rejected'
                          ? 'text-red-600'
                          : 'text-amber-700'
                      }`}
                    >
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-display font-black text-[#111111] whitespace-nowrap">
                    {formatCurrency(order.total)}
                  </td>
                  <td className="px-4 py-3.5">
                    <select
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                      className="h-9 px-2.5 rounded-lg border border-neutral-300 bg-white text-xs font-bold focus:border-[#111111] focus:outline-none"
                    >
                      {ORDER_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedOrder(order)}
                      className="p-2 rounded-lg hover:bg-[#F4F4F4] text-[#111111] cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setSelectedOrder(null)}
            className="absolute inset-0 bg-[#111111]/60 backdrop-blur-xs"
          />
          <div className="relative w-full max-w-xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
              <div>
                <p className="font-mono text-sm font-black text-[#111111]">
                  #{selectedOrder.orderNumber}
                </p>
                <p className="text-xs text-[#333333]/65">
                  {formatDateTime(selectedOrder.createdAt)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="p-2 rounded-full hover:bg-[#F4F4F4] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-2xl bg-[#F4F4F4]">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#333333]/60">
                  Customer
                </p>
                <p className="font-bold mt-1">{selectedOrder.customerName}</p>
                <p className="text-xs text-[#333333]/75">{selectedOrder.phone}</p>
                <p className="text-xs text-[#333333]/75">{selectedOrder.email}</p>
                <p className="text-xs text-[#333333]/75 mt-1">
                  {selectedOrder.address}, {selectedOrder.city}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-[#F4F4F4]">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#333333]/60">
                  Payment
                </p>
                <p className="font-bold mt-1">{selectedOrder.paymentMethod}</p>
                <p className="text-xs font-mono mt-0.5">{selectedOrder.transactionRef}</p>
                <p className="text-xs font-bold mt-1.5">{selectedOrder.paymentStatus}</p>
              </div>
            </div>

            <ul className="space-y-3">
              {selectedOrder.items.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 pb-3 border-b border-neutral-100 last:border-b-0">
                  <img
                    src={item.image || IMAGE_FALLBACK}
                    alt={item.name}
                    onError={(e) => {
                      e.currentTarget.src = IMAGE_FALLBACK;
                    }}
                    className="w-12 h-12 rounded-xl object-cover bg-[#F4F4F4]"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold truncate">{item.name}</p>
                    <p className="text-xs text-[#333333]/70">
                      {item.color} · Size {item.size} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="font-bold text-sm">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex justify-between font-display text-lg font-black pt-2 border-t border-neutral-200">
              <span>Order Total</span>
              <span>{formatCurrency(selectedOrder.total)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
