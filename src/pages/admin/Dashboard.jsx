import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Package,
  ShoppingCart,
  Users,
  DollarSign,
  Clock,
  CreditCard,
  AlertTriangle,
  ArrowUpRight,
  TrendingUp,
  CheckCircle2,
  BarChart3,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useProducts } from '../../context/ProductContext';
import { useOrders } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import {
  computeMonthlyStats,
  computeOrderStatusCounts,
  computeCategoryInventory,
  computeCustomerGrowth,
  getBestSellerIds,
} from '../../utils/calculations';
import { formatCurrency, formatDateTime } from '../../utils/format';

const PIE_COLORS = ['#111111', '#D6FF00', '#333333', '#737373', '#A3A3A3', '#EF4444'];

const STATUS_STYLE = {
  Pending: 'bg-amber-100 text-amber-800',
  Confirmed: 'bg-blue-100 text-blue-800',
  Processing: 'bg-indigo-100 text-indigo-800',
  Shipped: 'bg-purple-100 text-purple-800',
  Delivered: 'bg-emerald-100 text-emerald-800',
  Cancelled: 'bg-red-100 text-red-700',
};

function DarkTooltip({ active, payload, label, currency = false }) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0];
  return (
    <div className="rounded-xl bg-[#111111] text-white px-3.5 py-2.5 shadow-xl border border-white/10">
      {label && <p className="text-[10px] font-bold uppercase tracking-wider text-white/55">{label}</p>}
      <p className="mt-0.5 font-display text-sm font-black text-[#D6FF00]">
        {item.name ? `${item.name}: ` : ''}
        {currency ? formatCurrency(item.value) : item.value}
      </p>
    </div>
  );
}

export default function AdminDashboard() {
  const { products } = useProducts();
  const { orders } = useOrders();
  const { customers, users } = useAuth();

  const activeOrders = orders.filter((o) => o.status !== 'Cancelled');
  const totalRevenue = activeOrders.reduce((sum, o) => sum + Number(o.total || 0), 0);
  const avgOrderValue = activeOrders.length ? totalRevenue / activeOrders.length : 0;
  const pendingOrders = orders.filter((o) => o.status === 'Pending').length;
  const pendingPayments = orders.filter(
    (o) => o.paymentStatus === 'Pending Verification'
  ).length;
  const verifiedRevenue = orders
    .filter((o) => o.paymentStatus === 'Verified')
    .reduce((sum, o) => sum + Number(o.total || 0), 0);
  const lowStockProducts = products.filter((p) => Number(p.stock) <= 7);
  const totalStockUnits = products.reduce((sum, p) => sum + Number(p.stock || 0), 0);

  const monthlyStats = computeMonthlyStats(orders);
  const orderStatusData = computeOrderStatusCounts(orders);
  const categoryData = computeCategoryInventory(products);
  const customerGrowth = computeCustomerGrowth(users);
  const bestSellersData = getBestSellerIds(orders, 6).map(({ id, sold }) => {
    const p = products.find((item) => item.id === id);
    return {
      name: p ? p.name.split(' ').slice(0, 2).join(' ') : id,
      sold,
    };
  });
  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const kpiCards = [
    {
      label: 'Total Orders',
      value: orders.length,
      caption: `${activeOrders.length} active · Avg ${formatCurrency(avgOrderValue)}`,
      icon: ShoppingCart,
      to: '/admin/orders',
    },
    {
      label: 'Total Products',
      value: products.length,
      caption: `${totalStockUnits} total units in stock`,
      icon: Package,
      to: '/admin/products',
    },
    {
      label: 'Total Customers',
      value: customers.length,
      caption: 'Registered demo buyers',
      icon: Users,
      to: '/admin/customers',
    },
    {
      label: 'Pending Orders',
      value: pendingOrders,
      caption: 'Awaiting fulfillment update',
      icon: Clock,
      to: '/admin/orders',
      accent: pendingOrders > 0 ? 'amber' : 'neutral',
    },
    {
      label: 'Pending Payments',
      value: pendingPayments,
      caption: 'Mobile-money refs to review',
      icon: CreditCard,
      to: '/admin/payments',
      accent: pendingPayments > 0 ? 'amber' : 'neutral',
    },
    {
      label: 'Low Stock Items',
      value: lowStockProducts.length,
      caption: 'Products with 7 or fewer units',
      icon: AlertTriangle,
      to: '/admin/products',
      accent: lowStockProducts.length > 0 ? 'red' : 'neutral',
    },
  ];

  return (
    <div className="space-y-7">
      {/* Executive Dark Hero Summary */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-3xl bg-[#111111] text-white p-6 sm:p-8 lg:p-9 shadow-lg"
      >
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[#D6FF00]/6 skew-x-[-14deg] translate-x-16 pointer-events-none hidden md:block" />

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-7">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-[0.2em] text-[#D6FF00]">
              <TrendingUp className="w-3.5 h-3.5" />
              Live Store Snapshot
            </span>
            <h1 className="mt-4 font-display text-3xl sm:text-4xl font-black tracking-tight">
              Welcome back, <span className="text-[#D6FF00]">Admin.</span>
            </h1>
            <p className="mt-2 text-sm text-white/70 leading-relaxed">
              Monitor sales momentum, verify Somali mobile-money references, and keep MAVRO footwear inventory balanced.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link
                to="/admin/products"
                className="h-10 px-5 rounded-xl bg-[#D6FF00] text-[#111111] hover:bg-white text-xs font-black uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
              >
                <Package className="w-4 h-4" />
                Manage Products
              </Link>
              <Link
                to="/admin/payments"
                className="h-10 px-5 rounded-xl bg-white/10 hover:bg-white hover:text-[#111111] text-white border border-white/20 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
              >
                <CheckCircle2 className="w-4 h-4" />
                Verify Payments ({pendingPayments})
              </Link>
              <Link
                to="/admin/reports"
                className="h-10 px-5 rounded-xl bg-white/10 hover:bg-white hover:text-[#111111] text-white border border-white/20 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
              >
                <BarChart3 className="w-4 h-4" />
                Reports
              </Link>
            </div>
          </div>

          {/* Primary Revenue Callout */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-4 lg:min-w-[260px]">
            <div className="p-5 rounded-2xl bg-white/8 border border-white/12 backdrop-blur-xs flex-1">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-white/60">
                <span>Total Revenue</span>
                <DollarSign className="w-4 h-4 text-[#D6FF00]" />
              </div>
              <p className="mt-2 font-display text-3xl sm:text-4xl font-black text-[#D6FF00] tracking-tight">
                {formatCurrency(totalRevenue)}
              </p>
              <p className="mt-1 text-[11px] text-white/60">
                Verified volume: <strong className="text-white">{formatCurrency(verifiedRevenue)}</strong>
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Secondary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {kpiCards.map(({ label, value, caption, icon: Icon, to, accent }, idx) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.04 }}
          >
            <Link
              to={to}
              className="group block h-full p-5 rounded-2xl bg-white border border-neutral-200/80 hover:border-[#111111] hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#333333]/60">
                    {label}
                  </p>
                  <p className="mt-2 font-display text-3xl font-black text-[#111111] tracking-tight">
                    {value}
                  </p>
                </div>
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                    accent === 'amber'
                      ? 'bg-amber-100 text-amber-800 group-hover:bg-[#111111] group-hover:text-[#D6FF00]'
                      : accent === 'red'
                      ? 'bg-red-100 text-red-700 group-hover:bg-[#111111] group-hover:text-[#D6FF00]'
                      : 'bg-[#F4F4F4] text-[#111111] group-hover:bg-[#D6FF00]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-neutral-100 flex items-center justify-between text-xs text-[#333333]/65">
                <span className="truncate">{caption}</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Primary Analytics Row */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Monthly Revenue Area Chart */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-xs">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <h2 className="font-display text-lg font-extrabold text-[#111111]">
                Revenue by Month
              </h2>
              <p className="text-xs text-[#333333]/65">
                Derived live from active non-cancelled demo orders.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#D6FF00] text-[#111111] text-[10px] font-black uppercase tracking-wider">
              6 Months
            </span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyStats} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="mavroLimeFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D6FF00" stopOpacity={0.85} />
                    <stop offset="95%" stopColor="#D6FF00" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#EFEFEF" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#555' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#555' }} tickFormatter={(v) => `$${v}`} />
                <Tooltip content={<DarkTooltip currency />} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  stroke="#111111"
                  strokeWidth={2.5}
                  fill="url(#mavroLimeFill)"
                  activeDot={{ r: 6, fill: '#D6FF00', stroke: '#111111', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Order Status Donut */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-xs flex flex-col">
          <h2 className="font-display text-lg font-extrabold text-[#111111]">
            Orders by Status
          </h2>
          <p className="text-xs text-[#333333]/65 mb-2">
            Distribution across fulfillment stages.
          </p>

          <div className="relative h-52 my-auto">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={orderStatusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={56}
                  outerRadius={82}
                  paddingAngle={3}
                  stroke="none"
                >
                  {orderStatusData.map((_, idx) => (
                    <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<DarkTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-3xl font-black text-[#111111]">
                {orders.length}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#333333]/60">
                Total Orders
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-3 border-t border-neutral-100">
            {orderStatusData.map((entry, idx) => (
              <div key={entry.name} className="flex items-center justify-between text-xs px-2 py-1 rounded-lg bg-[#F4F4F4]">
                <span className="flex items-center gap-1.5 font-semibold text-[#111111] truncate">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/15"
                    style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                  />
                  {entry.name}
                </span>
                <span className="font-black text-[#111111]">{entry.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Secondary Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Monthly Sales Orders */}
        <div className="bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-xs">
          <h2 className="font-display text-lg font-extrabold text-[#111111]">
            Monthly Sales (Orders)
          </h2>
          <p className="text-xs text-[#333333]/65 mb-4">
            Volume of active orders placed per month.
          </p>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyStats} margin={{ top: 6, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EFEFEF" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#555' }} />
                <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#555' }} />
                <Tooltip content={<DarkTooltip />} cursor={{ fill: '#F4F4F4' }} />
                <Bar dataKey="orders" name="Orders" fill="#111111" radius={[8, 8, 0, 0]} maxBarSize={44} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stock by Category */}
        <div className="bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-xs">
          <h2 className="font-display text-lg font-extrabold text-[#111111]">
            Inventory by Category
          </h2>
          <p className="text-xs text-[#333333]/65 mb-4">
            Total available footwear units per category.
          </p>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} layout="vertical" margin={{ top: 0, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EFEFEF" horizontal={false} />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#555' }} />
                <YAxis dataKey="category" type="category" width={105} axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#111111', fontWeight: 600 }} />
                <Tooltip content={<DarkTooltip />} cursor={{ fill: '#F4F4F4' }} />
                <Bar dataKey="stock" name="Units" fill="#D6FF00" stroke="#111111" strokeWidth={1.2} radius={[0, 8, 8, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Customer Growth */}
        <div className="bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-xs">
          <h2 className="font-display text-lg font-extrabold text-[#111111]">
            Customer Growth
          </h2>
          <p className="text-xs text-[#333333]/65 mb-4">
            Cumulative registered customer accounts over time.
          </p>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={customerGrowth} margin={{ top: 6, right: 12, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EFEFEF" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#555' }} />
                <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#555' }} />
                <Tooltip content={<DarkTooltip />} />
                <Line
                  type="monotone"
                  dataKey="totalCustomers"
                  name="Customers"
                  stroke="#111111"
                  strokeWidth={3}
                  dot={{ r: 4.5, fill: '#D6FF00', stroke: '#111111', strokeWidth: 2 }}
                  activeDot={{ r: 6.5, fill: '#D6FF00', stroke: '#111111', strokeWidth: 2.5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Best-Selling Products */}
        <div className="bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-xs">
          <h2 className="font-display text-lg font-extrabold text-[#111111]">
            Best-Selling Products
          </h2>
          <p className="text-xs text-[#333333]/65 mb-4">
            Top footwear styles ranked by units ordered.
          </p>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bestSellersData} margin={{ top: 6, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EFEFEF" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#555' }} />
                <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#555' }} />
                <Tooltip content={<DarkTooltip />} cursor={{ fill: '#F4F4F4' }} />
                <Bar dataKey="sold" name="Units Sold" fill="#111111" radius={[8, 8, 0, 0]} maxBarSize={44} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Activity Row: Recent Orders + Low Stock Alerts */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white rounded-3xl border border-neutral-200/80 shadow-xs overflow-hidden">
          <div className="px-6 py-5 border-b border-neutral-100 flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-extrabold text-[#111111]">
                Recent Orders
              </h2>
              <p className="text-xs text-[#333333]/65">
                Latest customer checkouts across all channels.
              </p>
            </div>
            <Link
              to="/admin/orders"
              className="text-xs font-bold uppercase tracking-wider text-[#111111] hover:underline decoration-[#D6FF00] decoration-2 underline-offset-4 shrink-0"
            >
              View All →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#F4F4F4]/70 text-[10px] font-bold uppercase tracking-wider text-[#333333]/65">
                <tr>
                  <th className="px-6 py-3">Order</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Method</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-[#F4F4F4]/40 transition-colors">
                    <td className="px-6 py-3.5 font-mono text-xs font-bold text-[#111111] whitespace-nowrap">
                      {order.orderNumber}
                      <p className="font-sans text-[10px] font-normal text-[#333333]/55">
                        {formatDateTime(order.createdAt)}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-[#111111] text-xs">{order.customerName}</p>
                      <p className="text-[11px] text-[#333333]/60">{order.city}</p>
                    </td>
                    <td className="px-4 py-3.5 text-xs font-semibold text-[#333333] whitespace-nowrap">
                      {order.paymentMethod}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          STATUS_STYLE[order.status] || 'bg-neutral-100 text-neutral-800'
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-right font-display font-black text-[#111111] whitespace-nowrap">
                      {formatCurrency(order.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-xs flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <h2 className="font-display text-lg font-extrabold text-[#111111]">
                Low Stock
              </h2>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-black">
              {lowStockProducts.length}
            </span>
          </div>

          {lowStockProducts.length === 0 ? (
            <div className="my-auto py-8 text-center text-sm text-[#333333]/70">
              All products are well stocked.
            </div>
          ) : (
            <ul className="space-y-2.5 flex-1">
              {lowStockProducts.map((p) => (
                <li
                  key={p.id}
                  className="p-3 rounded-2xl bg-[#F4F4F4] flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#111111] truncate">{p.name}</p>
                    <p className="text-[11px] text-[#333333]/65">{p.brand} · {p.category}</p>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-black shrink-0 ${
                      p.stock <= 4
                        ? 'bg-red-100 text-red-700'
                        : 'bg-amber-200 text-amber-900'
                    }`}
                  >
                    {p.stock} left
                  </span>
                </li>
              ))}
            </ul>
          )}

          <Link
            to="/admin/products"
            className="mt-5 h-10 rounded-xl bg-[#111111] text-[#D6FF00] hover:bg-[#D6FF00] hover:text-[#111111] text-xs font-black uppercase tracking-wider flex items-center justify-center transition-colors"
          >
            Restock Inventory
          </Link>
        </div>
      </div>
    </div>
  );
}
