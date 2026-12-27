import React from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import { CheckCircle2, Clock, Package, ArrowRight } from 'lucide-react';
import Logo from '../components/Logo';
import { useOrders } from '../context/OrderContext';
import { formatCurrency, formatDateTime } from '../utils/format';
import { IMAGE_FALLBACK } from '../data/products';

export default function OrderConfirmation() {
  const { orderId } = useParams();
  const location = useLocation();
  const { orders } = useOrders();

  const order =
    location.state?.order || orders.find((o) => o.id === orderId);

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-black text-[#111111]">
          Order Not Found
        </h1>
        <Link
          to="/orders"
          className="mt-6 inline-flex h-12 px-7 rounded-xl bg-[#D6FF00] text-[#111111] text-xs font-black uppercase tracking-wider items-center"
        >
          View My Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#F4F4F4] min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl p-7 sm:p-10 shadow-xl border border-neutral-200/80">
        <div className="flex flex-col items-center text-center pb-8 border-b border-neutral-100">
          <Logo size="md" />
          <div className="mt-6 w-16 h-16 rounded-full bg-[#D6FF00] text-[#111111] flex items-center justify-center">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h1 className="mt-4 font-display text-3xl font-black text-[#111111]">
            Order Received!
          </h1>
          <p className="mt-2 text-sm text-[#333333]/80 max-w-md">
            Your order has been submitted and is currently awaiting payment verification by our team. No real money transfer is implied in this frontend demo.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111111] text-[#D6FF00] font-mono text-sm font-bold">
            Order #{order.orderNumber}
          </div>
        </div>

        {/* Status Grid */}
        <div className="py-6 grid sm:grid-cols-3 gap-4 border-b border-neutral-100 text-sm">
          <div className="p-4 rounded-2xl bg-[#F4F4F4]">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#333333]/65">
              Payment Method
            </p>
            <p className="mt-1 font-display font-extrabold text-[#111111]">
              {order.paymentMethod}
            </p>
            <p className="text-xs font-mono text-[#333333]/75 mt-0.5">
              Ref: {order.transactionRef}
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              Payment Status
            </p>
            <p className="mt-1 font-display font-extrabold text-amber-950">
              {order.paymentStatus}
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#F4F4F4]">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#333333]/65">
              Placed On
            </p>
            <p className="mt-1 font-bold text-[#111111]">
              {formatDateTime(order.createdAt)}
            </p>
          </div>
        </div>

        {/* Ordered Items */}
        <div className="py-6 border-b border-neutral-100">
          <h2 className="font-display text-base font-black text-[#111111] mb-4 flex items-center gap-2">
            <Package className="w-4 h-4" />
            Products Ordered
          </h2>
          <ul className="space-y-3">
            {order.items.map((item, idx) => (
              <li key={idx} className="flex items-center gap-4">
                <img
                  src={item.image || IMAGE_FALLBACK}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.src = IMAGE_FALLBACK;
                  }}
                  className="w-16 h-16 rounded-xl object-cover bg-[#F4F4F4] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm text-[#111111] truncate">{item.name}</p>
                  <p className="text-xs text-[#333333]/70">
                    {item.color} · Size {item.size} · Qty {item.quantity}
                  </p>
                </div>
                <span className="font-display font-extrabold text-sm text-[#111111]">
                  {formatCurrency(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Delivery & Total */}
        <div className="py-6 grid sm:grid-cols-2 gap-6">
          <div className="text-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[#333333]/60 mb-1.5">
              Delivery Information
            </p>
            <p className="font-bold text-[#111111]">{order.customerName}</p>
            <p className="text-[#333333]/80">{order.phone}</p>
            <p className="text-[#333333]/80">{order.email}</p>
            <p className="text-[#333333]/80 mt-1">
              {order.address}, {order.district && `${order.district}, `}
              {order.city}
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#333333]/75">Subtotal</span>
              <span className="font-semibold">{formatCurrency(order.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#333333]/75">Delivery</span>
              <span className="font-semibold">
                {order.shipping === 0 ? 'FREE' : formatCurrency(order.shipping)}
              </span>
            </div>
            <div className="pt-2 border-t border-neutral-200 flex justify-between font-display text-xl font-black text-[#111111]">
              <span>Total</span>
              <span>{formatCurrency(order.total)}</span>
            </div>
          </div>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row gap-3">
          <Link
            to="/orders"
            className="flex-1 h-12 rounded-xl bg-[#111111] text-[#D6FF00] font-display text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#333333] transition-colors"
          >
            Track My Orders
          </Link>
          <Link
            to="/products"
            className="flex-1 h-12 rounded-xl bg-[#D6FF00] text-[#111111] font-display text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 hover:brightness-95 transition-all"
          >
            Continue Shopping
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
