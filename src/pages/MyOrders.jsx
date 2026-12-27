import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ChevronDown, ChevronUp } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { formatCurrency, formatDateTime } from '../utils/format';
import { IMAGE_FALLBACK } from '../data/products';

const STATUS_BADGE = {
  Pending: 'bg-amber-100 text-amber-800',
  Confirmed: 'bg-blue-100 text-blue-800',
  Processing: 'bg-indigo-100 text-indigo-800',
  Shipped: 'bg-purple-100 text-purple-800',
  Delivered: 'bg-emerald-100 text-emerald-800',
  Cancelled: 'bg-red-100 text-red-700',
};

const PAYMENT_BADGE = {
  'Pending Verification': 'bg-amber-50 text-amber-800 border-amber-200',
  Verified: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Rejected: 'bg-red-50 text-red-700 border-red-200',
};

export default function MyOrders() {
  const { currentUser } = useAuth();
  const { getOrdersByUser } = useOrders();
  const [expandedId, setExpandedId] = useState(null);

  const orders = currentUser ? getOrdersByUser(currentUser.id) : [];

  return (
    <div className="bg-[#F4F4F4] min-h-screen py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#333333]/65">
              Order History
            </p>
            <h1 className="mt-1 font-display text-3xl font-black text-[#111111]">
              My Orders ({orders.length})
            </h1>
          </div>
          <Link
            to="/account"
            className="text-sm font-bold text-[#111111] hover:underline"
          >
            ← Back to Account
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-3xl p-14 text-center border border-neutral-200">
            <Package className="w-12 h-12 mx-auto text-[#333333]/40 mb-4" />
            <h2 className="font-display text-xl font-black text-[#111111]">
              No Orders Yet
            </h2>
            <p className="mt-2 text-sm text-[#333333]/75">
              Your placed orders and verification statuses will appear here.
            </p>
            <Link
              to="/products"
              className="mt-6 inline-flex h-11 px-7 rounded-xl bg-[#D6FF00] text-[#111111] text-xs font-black uppercase tracking-wider items-center"
            >
              Explore Footwear
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const isOpen = expandedId === order.id;
              return (
                <div
                  key={order.id}
                  className="bg-white rounded-2xl border border-neutral-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : order.id)}
                    className="w-full p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 text-left hover:bg-[#F4F4F4]/50 transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="font-mono text-sm font-black text-[#111111]">
                        #{order.orderNumber}
                      </p>
                      <p className="text-xs text-[#333333]/65 mt-0.5">
                        {formatDateTime(order.createdAt)} · {order.items.length} item(s)
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          STATUS_BADGE[order.status] || 'bg-neutral-100 text-neutral-800'
                        }`}
                      >
                        {order.status}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold border ${
                          PAYMENT_BADGE[order.paymentStatus] || 'bg-neutral-50 border-neutral-200'
                        }`}
                      >
                        {order.paymentStatus}
                      </span>
                      <span className="font-display text-base font-black text-[#111111] pl-2">
                        {formatCurrency(order.total)}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#333333]" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#333333]" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-neutral-100 space-y-4">
                      <ul className="space-y-3 pt-2">
                        {order.items.map((item, idx) => (
                          <li key={idx} className="flex items-center gap-3">
                            <img
                              src={item.image || IMAGE_FALLBACK}
                              alt={item.name}
                              onError={(e) => {
                                e.currentTarget.src = IMAGE_FALLBACK;
                              }}
                              className="w-14 h-14 rounded-xl object-cover bg-[#F4F4F4]"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-bold text-[#111111] truncate">
                                {item.name}
                              </p>
                              <p className="text-xs text-[#333333]/70">
                                {item.color} · Size {item.size} · Qty {item.quantity}
                              </p>
                            </div>
                            <span className="text-sm font-extrabold">
                              {formatCurrency(item.price * item.quantity)}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <div className="p-4 rounded-xl bg-[#F4F4F4] text-xs flex flex-wrap justify-between gap-3">
                        <span>
                          <strong>Payment:</strong> {order.paymentMethod} ({order.transactionRef})
                        </span>
                        <span>
                          <strong>Delivery:</strong> {order.address}, {order.city}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
